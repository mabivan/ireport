import React from 'react';
import SearchBar from '../../ui/SearchBar/SearchBar';
import { FaBell, FaUserCircle } from 'react-icons/fa';
import './Header.css';

interface HeaderProps {
  onSearch: (query: string) => void;
  searchQuery: string;
  userName: string;
}

const Header: React.FC<HeaderProps> = ({ onSearch, searchQuery, userName }) => {
  return (
    <header className="header">
      <div className="header__content">
        <div className="header__search">
          <SearchBar
            placeholder="Search reports..."
            value={searchQuery}
            onChange={onSearch}
          />
        </div>
        
        <div className="header__actions">
          <button className="header__notification">
            <FaBell />
            <span className="header__notification-badge">3</span>
          </button>
          
          <div className="header__user">
            <FaUserCircle className="header__user-avatar" />
            <span className="header__user-name">{userName}</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;