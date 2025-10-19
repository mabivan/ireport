import React from 'react';
import Sidebar from './Sidebar/Sidebar';
import Header from './Header/Header';

interface LayoutProps {
  children: React.ReactNode;
  onSearch: (query: string) => void;
  searchQuery: string;
  userName: string;
}

const Layout: React.FC<LayoutProps> = ({ 
  children, 
  onSearch, 
  searchQuery, 
  userName 
}) => {
  return (
    <div className="layout">
      <Sidebar />
      <div className="layout__main">
        <Header 
          onSearch={onSearch}
          searchQuery={searchQuery}
          userName={userName}
        />
        <main className="layout__content">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;