import React, { useContext, useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { useSelector } from 'react-redux';
import '../styles/navbar.css';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const cartItems = useSelector((state) => state.cart.cartItems);
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [headerSearch, setHeaderSearch] = useState('');

  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSidebarOpen(false);
    };
    if (sidebarOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [sidebarOpen]);

  const handleLogout = () => {
    logout();
    setSidebarOpen(false);
    navigate('/login');
  };

  const handleHeaderSearch = (e) => {
    e.preventDefault();
    const query = headerSearch.trim();
    setSidebarOpen(false);
    navigate(query ? `/shop?q=${encodeURIComponent(query)}` : '/shop');
  };

  const isActive = (path) => location.pathname === path;

  const brandIcon = (
    <span className="navbar-logo-icon" aria-hidden="true">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
        <line x1="3" y1="6" x2="21" y2="6" />
        <path d="M16 10a4 4 0 0 1-8 0" />
      </svg>
    </span>
  );

  const searchIcon = (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );

  return (
    <>
      <nav className="navbar">
        <div className="navbar-brand">
          <Link to="/">
            {brandIcon}
            <span className="brand-text">
              OurShop<span className="brand-dot">.</span>
            </span>
          </Link>
        </div>

        {/* Desktop Search Bar */}
        <form onSubmit={handleHeaderSearch} className="header-search-form desktop-only">
          <input
            type="text"
            className="header-search-input"
            placeholder="Search products..."
            value={headerSearch}
            onChange={(e) => setHeaderSearch(e.target.value)}
            aria-label="Search products"
          />
          <button type="submit" className="header-search-btn" aria-label="Submit search">
            {searchIcon}
          </button>
        </form>

        {/* Desktop Links */}
        <ul className="navbar-links">
          <li><Link to="/" className={isActive('/') ? 'active' : ''}>Home</Link></li>
          <li><Link to="/shop" className={isActive('/shop') ? 'active' : ''}>Shop</Link></li>
          <li>
            <Link to="/cart" className={isActive('/cart') ? 'active' : ''}>
              Cart
              <span className="cart-badge">{cartItems.length}</span>
            </Link>
          </li>
          {user ? (
            <>
              <li><Link to="/profile" className={isActive('/profile') ? 'active' : ''}>Hi, {user.name}</Link></li>
              {user.role === 'admin' && (
                <li><Link to="/admin" className={location.pathname.startsWith('/admin') ? 'active' : ''}>Admin</Link></li>
              )}
              <li><button onClick={handleLogout} className="btn-logout">Logout</button></li>
            </>
          ) : (
            <li><Link to="/login" className={isActive('/login') ? 'active' : ''}>Login</Link></li>
          )}
        </ul>

        {/* Mobile / Compact Actions: Cart Shortcut + Hamburger */}
        <div className="navbar-mobile-actions">
          <Link to="/cart" className="mobile-cart-link" aria-label="Cart">
            Cart <span className="cart-badge">{cartItems.length}</span>
          </Link>
          <button
            type="button"
            className={`hamburger-btn ${sidebarOpen ? 'open' : ''}`}
            onClick={() => setSidebarOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={sidebarOpen}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>

      {/* Backdrop Overlay */}
      <div
        className={`sidebar-backdrop ${sidebarOpen ? 'visible' : ''}`}
        onClick={() => setSidebarOpen(false)}
      />

      {/* Slide-out Sidebar Drawer */}
      <aside className={`mobile-sidebar ${sidebarOpen ? 'open' : ''}`} aria-hidden={!sidebarOpen}>
        <div className="sidebar-header">
          <Link to="/" className="sidebar-brand" onClick={() => setSidebarOpen(false)}>
            {brandIcon}
            <span className="brand-text">
              OurShop<span className="brand-dot">.</span>
            </span>
          </Link>
          <button
            type="button"
            className="sidebar-close-btn"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close menu"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleHeaderSearch} className="header-search-form sidebar-search-form">
          <input
            type="text"
            className="header-search-input"
            placeholder="Search products..."
            value={headerSearch}
            onChange={(e) => setHeaderSearch(e.target.value)}
            aria-label="Search products in menu"
          />
          <button type="submit" className="header-search-btn" aria-label="Submit search">
            {searchIcon}
          </button>
        </form>

        {user && (
          <div className="sidebar-user-card">
            <div className="sidebar-user-name">{user.name}</div>
            <div className="sidebar-user-role">{user.role.toUpperCase()}</div>
          </div>
        )}

        <nav className="sidebar-nav">
          <Link to="/" className={`sidebar-link ${isActive('/') ? 'active' : ''}`}>Home</Link>
          <Link to="/shop" className={`sidebar-link ${isActive('/shop') ? 'active' : ''}`}>Shop</Link>
          <Link to="/cart" className={`sidebar-link ${isActive('/cart') ? 'active' : ''}`}>
            <span>Cart</span>
            <span className="cart-badge">{cartItems.length}</span>
          </Link>
          {user && (
            <Link to="/profile" className={`sidebar-link ${isActive('/profile') ? 'active' : ''}`}>
              My Profile
            </Link>
          )}
          {user?.role === 'admin' && (
            <Link
              to="/admin"
              className={`sidebar-link ${location.pathname.startsWith('/admin') ? 'active' : ''}`}
            >
              Admin Dashboard
            </Link>
          )}
          <Link to="/about" className={`sidebar-link ${isActive('/about') ? 'active' : ''}`}>About Us</Link>
        </nav>

        <div className="sidebar-footer">
          {user ? (
            <button onClick={handleLogout} className="btn-logout sidebar-logout-btn">
              Logout
            </button>
          ) : (
            <Link to="/login" className="btn sidebar-login-btn">
              Login / Register
            </Link>
          )}
        </div>
      </aside>
    </>
  );
};

export default Navbar;
