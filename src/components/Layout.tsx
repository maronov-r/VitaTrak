import { NavLink, Outlet } from 'react-router-dom';
import { Home, PlusCircle, Calendar, Pill } from 'lucide-react';

export default function Layout() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="logo">
          <Pill size={22} />
          <span>VitaTrak</span>
        </div>
      </header>

      <main className="app-main">
        <Outlet />
      </main>

      <nav className="app-nav">
        <NavLink to="/" end className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
          <Home size={20} />
          <span>Today</span>
        </NavLink>
        <NavLink to="/add" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
          <PlusCircle size={20} />
          <span>Log</span>
        </NavLink>
        <NavLink to="/history" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
          <Calendar size={20} />
          <span>History</span>
        </NavLink>
      </nav>
    </div>
  );
}
