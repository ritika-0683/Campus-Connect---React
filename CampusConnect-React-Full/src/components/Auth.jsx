import { useState } from 'react';

const courses = ['B.Tech CSE', 'B.Tech ECE', 'BBA', 'BCA', 'MBA'];
const semesters = ['1st Semester', '2nd Semester', '3rd Semester', '4th Semester', '5th Semester', '6th Semester', '7th Semester', '8th Semester'];

export function Auth({ onLogin, notify }) {
  const [mode, setMode] = useState('login');
  const [showPassword, setShowPassword] = useState(false);
  const [login, setLogin] = useState({ identity: '', password: '' });
  const [register, setRegister] = useState({ name: '', studentId: '', email: '', phone: '', course: '', semester: '', password: '', confirm: '' });
  const updateRegister = (key, value) => setRegister(old => ({ ...old, [key]: value }));

  function submitLogin(e) {
    e.preventDefault();
    const students = JSON.parse(localStorage.getItem('students') || '[]');
    const student = students.find(s => (s.email.toLowerCase() === login.identity.trim().toLowerCase() || s.studentId.toLowerCase() === login.identity.trim().toLowerCase()) && s.password === login.password);
    if (!student) return notify('Invalid email/Student ID or password. Please register first.');
    localStorage.setItem('currentUser', student.email);
    localStorage.setItem('loggedIn', 'true');
    onLogin(student);
    notify(`Login successful! Welcome, ${student.name}!`);
  }

  function submitRegister(e) {
    e.preventDefault();
    if (register.password.length < 6) return notify('Password must contain at least 6 characters.');
    if (register.password !== register.confirm) return notify('Passwords do not match.');
    const students = JSON.parse(localStorage.getItem('students') || '[]');
    const exists = students.some(s => s.email.toLowerCase() === register.email.trim().toLowerCase() || s.studentId.toLowerCase() === register.studentId.trim().toLowerCase());
    if (exists) return notify('This email or Student ID is already registered.');
    const student = { ...register, email: register.email.trim().toLowerCase() };
    delete student.confirm;
    students.push(student);
    localStorage.setItem('students', JSON.stringify(students));
    notify('Account created successfully!');
    setRegister({ name: '', studentId: '', email: '', phone: '', course: '', semester: '', password: '', confirm: '' });
    setMode('login');
  }

  if (mode === 'register') return <section className="register-page">
    <div className="register-box"><div className="login-logo">CC</div><h1>Create Account</h1><p>Join your college event community</p>
      <form onSubmit={submitRegister}>
        <input required placeholder="Full Name" value={register.name} onChange={e => updateRegister('name', e.target.value)} />
        <input required placeholder="Student ID" value={register.studentId} onChange={e => updateRegister('studentId', e.target.value)} />
        <input required type="email" placeholder="College Email" value={register.email} onChange={e => updateRegister('email', e.target.value)} />
        <input required type="tel" placeholder="Phone Number" value={register.phone} onChange={e => updateRegister('phone', e.target.value)} />
        <select required value={register.course} onChange={e => updateRegister('course', e.target.value)}><option value="">Select Course</option>{courses.map(x => <option key={x}>{x}</option>)}</select>
        <select required value={register.semester} onChange={e => updateRegister('semester', e.target.value)}><option value="">Select Semester</option>{semesters.map(x => <option key={x}>{x}</option>)}</select>
        <input required type="password" placeholder="Password" value={register.password} onChange={e => updateRegister('password', e.target.value)} />
        <input required type="password" placeholder="Confirm Password" value={register.confirm} onChange={e => updateRegister('confirm', e.target.value)} />
        <button type="submit" className="login-btn">Create Account</button>
      </form>
      <p className="login-register">Already have an account? <a href="#login" onClick={e => { e.preventDefault(); setMode('login'); }}>Login</a></p>
    </div>
  </section>;

  return <section className="login-page">
    <div className="login-image"><div className="image-overlay"><div className="login-brand"><div className="small-logo">CC</div><h2>CampusConnect</h2><p>Discover. Participate. Celebrate.</p></div></div></div>
    <div className="login-container"><div className="login-box"><div className="login-logo">CC</div><h1>Welcome Back</h1><p className="login-subtitle">Sign in to explore your college events</p>
      <form onSubmit={submitLogin}>
        <div className="form-group"><label>Email / Student ID</label><input required value={login.identity} onChange={e => setLogin(v => ({ ...v, identity: e.target.value }))} placeholder="Enter email or student ID" /></div>
        <div className="form-group"><label>Password</label><div className="password-wrapper"><input required type={showPassword ? 'text' : 'password'} value={login.password} onChange={e => setLogin(v => ({ ...v, password: e.target.value }))} placeholder="Enter password" /><button type="button" className="password-toggle" onClick={() => setShowPassword(v => !v)}>{showPassword ? '🙈' : '👁'}</button></div></div>
        <div className="login-options"><label className="remember"><input type="checkbox" /><span>Remember me</span></label><a href="#forgot" onClick={e => { e.preventDefault(); notify('Demo portal: password reset is not connected to a backend.'); }}>Forgot Password?</a></div>
        <button type="submit" className="login-btn">Login</button>
      </form>
      <p className="login-register">Don't have an account? <a href="#register" onClick={e => { e.preventDefault(); setMode('register'); }}>Register</a></p>
    </div></div>
  </section>;
}
