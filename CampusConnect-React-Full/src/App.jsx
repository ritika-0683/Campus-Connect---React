import { useCallback, useEffect, useRef, useState } from 'react';
import LoadingScreen from './components/LoadingScreen';
import { Auth } from './components/Auth';
import Portal from './components/Portal';
import { defaultEvents } from './data/events';
import './styles/style.css';

function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

// Restore the signed-in student when the page is refreshed or reopened.
function getSavedUser() {
  try {
    if (localStorage.getItem('loggedIn') !== 'true') return null;
    const savedEmail = localStorage.getItem('currentUser');
    if (!savedEmail) return null;
    const students = readStorage('students', []);
    return students.find(
      student => student.email?.toLowerCase() === savedEmail.toLowerCase()
    ) || null;
  } catch {
    return null;
  }
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(() => getSavedUser());
  const [events, setEvents] = useState(() => readStorage('campusEvents', defaultEvents));
  const [registrations, setRegistrations] = useState(() => readStorage('registrations', []));
  const [toast, setToast] = useState('');
  const toastTimer = useRef(null);

  const notify = useCallback(message => {
    setToast(message);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(''), 3000);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('dark', localStorage.getItem('theme') === 'dark');
    return () => window.clearTimeout(toastTimer.current);
  }, []);

  function handleLogin(student) {
    localStorage.setItem('currentUser', student.email);
    localStorage.setItem('loggedIn', 'true');
    setUser(student);
    setEvents(readStorage('campusEvents', defaultEvents));
    setRegistrations(readStorage('registrations', []));
  }

  function handleLogout() {
    localStorage.removeItem('loggedIn');
    localStorage.removeItem('currentUser');
    setUser(null);
    notify('You have been logged out.');
  }

  return <>
    {loading ? <LoadingScreen onComplete={() => setLoading(false)} /> : user ? <Portal user={user} events={events} setEvents={setEvents} registrations={registrations} setRegistrations={setRegistrations} notify={notify} onLogout={handleLogout} /> : <Auth onLogin={handleLogin} notify={notify} />}
    <div className={`toast ${toast ? 'show' : ''}`} role="status" aria-live="polite"><span>{toast}</span></div>
  </>;
}
