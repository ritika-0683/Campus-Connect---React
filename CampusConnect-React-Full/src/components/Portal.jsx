import { useMemo, useState } from 'react';
import { announcements } from '../data/events';

const categories = [
  { name: 'Technology', icon: '💻', desc: 'Hackathons & coding' },
  { name: 'Cultural', icon: '🎭', desc: 'Fests & performances' },
  { name: 'Sports', icon: '🏆', desc: 'Games & tournaments' },
  { name: 'Workshop', icon: '🎓', desc: 'Learn & grow' }
];
const dateLabel = value => new Date(`${value}T00:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

function SectionHeading({ label, title, action }) {
  return <div className="section-heading"><div><span className="section-label">{label}</span><h2>{title}</h2></div>{action}</div>;
}

function EventCard({ event, onDetails }) {
  return <article className="event-card"><img className="event-image" src={event.image} alt={event.name} /><div className="event-content"><span className="event-category">{event.category}</span><h3>{event.name}</h3><div className="event-meta"><span>📅 {dateLabel(event.date)}</span><span>🕐 {event.time}</span><span>📍 {event.venue}</span></div><p className="event-description">{event.description}</p><button className="register-event" onClick={() => onDetails(event)}>View Details</button></div></article>;
}

export default function Portal({ user, events, setEvents, registrations, setRegistrations, notify, onLogout }) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [date, setDate] = useState('');
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [calendarDate, setCalendarDate] = useState(new Date(2026, 8, 1));
  const [menuOpen, setMenuOpen] = useState(false);
  const [dark, setDark] = useState(localStorage.getItem('theme') === 'dark');
  const [newEvent, setNewEvent] = useState({ name: '', date: '', venue: '', category: 'Technology' });
  const [profileName, setProfileName] = useState(localStorage.getItem('profileName') || user.name);

  const filteredEvents = useMemo(() => events.filter(event => event.name.toLowerCase().includes(search.toLowerCase()) && (category === 'all' || event.category === category) && (!date || event.date === date)), [events, search, category, date]);
  const registeredEvents = events.filter(event => registrations.includes(event.id));
  const monthTitle = calendarDate.toLocaleString('default', { month: 'long', year: 'numeric' });
  const daysInMonth = new Date(calendarDate.getFullYear(), calendarDate.getMonth() + 1, 0).getDate();
  const firstDay = new Date(calendarDate.getFullYear(), calendarDate.getMonth(), 1).getDay();

  function toggleTheme() {
    const next = !dark;
    setDark(next);
    localStorage.setItem('theme', next ? 'dark' : 'light');
    document.body.classList.toggle('dark', next);
  }
  function registerEvent(id) {
    if (registrations.includes(id)) return notify('You are already registered for this event.');
    const updated = [...registrations, id];
    setRegistrations(updated);
    localStorage.setItem('registrations', JSON.stringify(updated));
    setSelectedEvent(null);
    notify('Successfully registered for the event!');
  }
  function cancelRegistration(id) {
    const updated = registrations.filter(eventId => eventId !== id);
    setRegistrations(updated);
    localStorage.setItem('registrations', JSON.stringify(updated));
    notify('Registration cancelled.');
  }
  function addEvent(e) {
    e.preventDefault();
    if (!newEvent.name.trim() || !newEvent.date || !newEvent.venue.trim()) return notify('Please fill all event fields.');
    const created = { id: Date.now(), ...newEvent, time: '10:00 AM', organizer: 'CampusConnect Admin', image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=80', description: 'A new college event created through the CampusConnect admin dashboard.' };
    const updated = [...events, created];
    setEvents(updated);
    localStorage.setItem('campusEvents', JSON.stringify(updated));
    setNewEvent({ name: '', date: '', venue: '', category: 'Technology' });
    notify('Event added successfully!');
  }
  function editProfile() {
    const next = window.prompt('Enter your name:', profileName);
    if (!next?.trim()) return;
    setProfileName(next.trim());
    localStorage.setItem('profileName', next.trim());
    const students = JSON.parse(localStorage.getItem('students') || '[]');
    const updated = students.map(student => student.email === user.email ? { ...student, name: next.trim() } : student);
    localStorage.setItem('students', JSON.stringify(updated));
    notify('Profile updated successfully.');
  }
  function selectCategory(name) {
    setCategory(name); setSearch(''); setDate('');
    document.getElementById('events')?.scrollIntoView({ behavior: 'smooth' });
  }

  return <div className={dark ? 'portal dark-portal' : 'portal'}>
    <nav className="navbar">
      <a className="nav-logo" href="#home"><span className="nav-logo-icon">CC</span><span>CampusConnect</span></a>
      <button className="hamburger" onClick={() => setMenuOpen(v => !v)} aria-label="Toggle navigation">☰</button>
      <div className={`nav-links ${menuOpen ? 'active' : ''}`}>
        {['Home', 'Events', 'Calendar', 'My Registrations', 'Announcements', 'Profile', 'Admin'].map((item, index) => <a key={item} href={`#${['home', 'events', 'calendar', 'registrations', 'announcements', 'profile', 'admin'][index]}`} onClick={() => setMenuOpen(false)}>{item}</a>)}
        <button className="theme-btn" onClick={toggleTheme}>{dark ? '☀️' : '🌙'}</button>
        <button className="logout-btn" onClick={onLogout}>Logout</button>
      </div>
    </nav>

    <main id="home">
      <section className="hero"><div className="hero-content"><span className="hero-tag">YOUR CAMPUS. YOUR EVENTS.</span><h1>Discover.<br />Participate.<br /><span>Celebrate.</span></h1><p>Explore exciting college events, workshops, competitions, cultural fests and sports activities happening around your campus.</p><div className="hero-buttons"><button className="primary-btn" onClick={() => document.getElementById('events')?.scrollIntoView({ behavior: 'smooth' })}>Explore Events →</button><button className="secondary-btn" onClick={() => notify('Welcome to CampusConnect!')}>Learn More</button></div></div></section>
      <section className="stats"><div><strong>48+</strong><span>Events</span></div><div><strong>2,500+</strong><span>Students</span></div><div><strong>18</strong><span>Clubs</span></div><div><strong>12</strong><span>Categories</span></div></section>

      <section id="events" className="section"><SectionHeading label="EXPLORE" title="Upcoming Events" action={<button className="view-all" onClick={() => { setSearch(''); setCategory('all'); setDate(''); notify('Showing all events'); }}>View All →</button>} />
        <div className="filters"><input value={search} onChange={e => setSearch(e.target.value)} placeholder="🔍 Search events..." /><select value={category} onChange={e => setCategory(e.target.value)}><option value="all">All Categories</option>{categories.map(c => <option key={c.name}>{c.name}</option>)}</select><input type="date" value={date} onChange={e => setDate(e.target.value)} /></div>
        <div className="event-grid">{filteredEvents.length ? filteredEvents.map(event => <EventCard key={event.id} event={event} onDetails={setSelectedEvent} />) : <p className="empty-message">No events found.</p>}</div>
      </section>

      <section className="section category-section"><SectionHeading label="DISCOVER" title="Event Categories" /><div className="category-grid">{categories.map(c => <button className="category-card" key={c.name} onClick={() => selectCategory(c.name)}><div>{c.icon}</div><h3>{c.name === 'Workshop' ? 'Workshops' : c.name}</h3><p>{c.desc}</p></button>)}</div></section>

      <section id="registrations" className="section"><SectionHeading label="YOUR ACTIVITY" title="My Registrations" />{registeredEvents.length ? registeredEvents.map(event => <div className="registration-card" key={event.id}><div><h3>{event.name}</h3><p>📅 {dateLabel(event.date)}</p><p>📍 {event.venue}</p></div><span className="status">Registered</span><button className="cancel-btn" onClick={() => cancelRegistration(event.id)}>Cancel</button></div>) : <p className="empty-message">You haven't registered for any events yet.</p>}</section>

      <section id="calendar" className="section"><SectionHeading label="SCHEDULE" title="Event Calendar" /><div className="calendar-box"><div className="calendar-header"><button onClick={() => setCalendarDate(new Date(calendarDate.getFullYear(), calendarDate.getMonth() - 1, 1))}>‹</button><h3>{monthTitle}</h3><button onClick={() => setCalendarDate(new Date(calendarDate.getFullYear(), calendarDate.getMonth() + 1, 1))}>›</button></div><div className="calendar-grid">{['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => <div key={day}><strong>{day}</strong></div>)}{Array.from({ length: firstDay }, (_, i) => <div key={`blank-${i}`} />)}{Array.from({ length: daysInMonth }, (_, i) => { const day = i + 1; const dateKey = `${calendarDate.getFullYear()}-${String(calendarDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`; const event = events.find(item => item.date === dateKey); return <div key={dateKey} className={`calendar-day ${event ? 'event-day' : ''}`} title={event?.name || ''}><strong>{day}</strong>{event && <><br /><small>{event.name}</small></>}</div>; })}</div></div></section>

      <section id="announcements" className="section announcements"><SectionHeading label="CAMPUS NEWS" title="Announcements" /><div className="announcement-list">{announcements.map(item => <article className="announcement" key={item.title}><div className="announcement-icon">{item.icon}</div><div><span>{item.date}</span><h3>{item.title}</h3><p>{item.description}</p></div></article>)}</div></section>

      <section id="profile" className="section"><SectionHeading label="ACCOUNT" title="Student Profile" /><div className="profile-card"><div className="profile-avatar">{profileName.trim().split(/\s+/).map(part => part[0]).join('').slice(0, 2).toUpperCase()}</div><div className="profile-info"><h2>{profileName}</h2><p>Student ID: <strong>{user.studentId}</strong></p><p>Course: <strong>{user.course}</strong></p><p>Semester: <strong>{user.semester}</strong></p><p>Email: <strong>{user.email}</strong></p><button className="primary-btn" onClick={editProfile}>Edit Profile</button></div></div></section>

      <section id="admin" className="section"><SectionHeading label="MANAGEMENT" title="Admin Dashboard" /><div className="admin-stats"><div><span>Students</span><strong>2,500</strong></div><div><span>Events</span><strong>{events.length}</strong></div><div><span>Registrations</span><strong>{registrations.length}</strong></div><div><span>Upcoming</span><strong>{events.filter(event => event.date >= new Date().toISOString().slice(0, 10)).length}</strong></div></div><form className="admin-panel" onSubmit={addEvent}><h3>Add New Event</h3><input required placeholder="Event name" value={newEvent.name} onChange={e => setNewEvent(v => ({ ...v, name: e.target.value }))} /><input required type="date" value={newEvent.date} onChange={e => setNewEvent(v => ({ ...v, date: e.target.value }))} /><input required placeholder="Venue" value={newEvent.venue} onChange={e => setNewEvent(v => ({ ...v, venue: e.target.value }))} /><select value={newEvent.category} onChange={e => setNewEvent(v => ({ ...v, category: e.target.value }))}>{categories.map(c => <option key={c.name}>{c.name}</option>)}</select><button className="primary-btn" type="submit">+ Add Event</button></form></section>
    </main>

    <footer><div className="footer-logo"><div className="nav-logo-icon">CC</div><span>CampusConnect</span></div><p>Connecting students with experiences that matter.</p><div className="footer-bottom">© 2026 CampusConnect. All rights reserved.</div></footer>

    {selectedEvent && <div className="modal" onMouseDown={e => { if (e.target === e.currentTarget) setSelectedEvent(null); }}><div className="modal-content"><button className="modal-close" onClick={() => setSelectedEvent(null)}>×</button><img src={selectedEvent.image} alt={selectedEvent.name} /><div className="modal-body"><span className="event-category">{selectedEvent.category}</span><h2>{selectedEvent.name}</h2><div className="modal-details"><p>📅 Date: {dateLabel(selectedEvent.date)}</p><p>🕐 Time: {selectedEvent.time}</p><p>📍 Venue: {selectedEvent.venue}</p><p>👤 Organizer: {selectedEvent.organizer}</p></div><p>{selectedEvent.description}</p><h3>Rules</h3><ul><li>Carry valid college ID.</li><li>Report 15 minutes before the event.</li><li>Follow organizer instructions.</li></ul><button className="primary-btn" onClick={() => registerEvent(selectedEvent.id)}>{registrations.includes(selectedEvent.id) ? 'Already Registered' : 'Register Now'}</button></div></div></div>}
  </div>;
}
