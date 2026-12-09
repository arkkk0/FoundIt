import React from 'react';
import { useLocation } from 'react-router-dom';
import { Header } from './Header';

// The frame around every page: header on top, page content in the middle, footer at the bottom.
// The landing page runs edge to edge; every other page sits in a centred column.
export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { pathname } = useLocation();
  return (
    <div className="layout">
      <Header />
      <main className={pathname === '/' ? 'page page-wide' : 'page'}>{children}</main>
      <footer className="footer">FoundIt · Campus Lost and Found</footer>
    </div>
  );
};
