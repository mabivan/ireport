import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  FaHome,
  FaFlag,
  FaTools,
  FaPlus,
  FaUser,
  FaSignOutAlt,
} from 'react-icons/fa';
import './Sidebar.css';

// ✅ Logo located in ireport/public/ireportlogo.png
const logo = '/ireportlogo.png';

const Sidebar: React.FC = () => {
  const location = useLocation();

  const menuItems = [
    { path: '/dashboard', icon: <FaHome />, label: 'Dashboard' },
    { path: '/red-flags', icon: <FaFlag />, label: 'Red Flags' },
    { path: '/interventions', icon: <FaTools />, label: 'Interventions' },
    { path: '/create-report', icon: <FaPlus />, label: 'Create Report' },
    { path: '/profile', icon: <FaUser />, label: 'Profile' },
  ];

  const isActive = (path: string) =>
    location.pathname === path || location.pathname.startsWith(path + '/');

  return (
    <div className="sidebar">
      <div className="sidebar__header">
        <div className="sidebar__logo">
          <img src={logo} alt="iReporter Logo" className="sidebar__logo-img" />
      <span className="sidebar__logo-label">VoiceUp Africa</span>
        </div>
      </div>

      <nav className="sidebar__nav">
        <ul className="sidebar__menu">
          {menuItems.map((item) => (
            <li key={item.path} className="sidebar__menu-item">
              <Link
                to={item.path}
                className={`sidebar__link ${
                  isActive(item.path) ? 'sidebar__link--active' : ''
                }`}
              >
                <span className="sidebar__link-icon">{item.icon}</span>
                <span className="sidebar__link-text">{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="sidebar__footer">
        <button className="sidebar__logout">
          <FaSignOutAlt className="sidebar__logout-icon" />
          <span className="sidebar__logout-text">Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
