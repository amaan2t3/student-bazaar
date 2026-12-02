import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import logo from '../../assets/Logo-Icon.png';

import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import Button from './Button';
import { BookOpenIcon, CartIcon, CreditCardIcon, DashboardIcon, FolderIcon, MessageIcon, PlusIcon, SearchIcon } from './Icons';

export const Navbar = () => {
  const { user, role, logout } = useAuth();
  const { cartCount } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [logoutError, setLogoutError] = useState('');
  const navigate = useNavigate();
  const whatsappNumber = '+923281923524';

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/browse?search=${encodeURIComponent(searchQuery.trim())}`);
      setMobileMenuOpen(false);
    }
  };

  const handleLogout = async () => {
    setLogoutError('');
    try {
      await logout();
      setUserDropdownOpen(false);
      navigate('/');
    } catch (error) {
      setLogoutError(error.message || 'Unable to sign out. Please try again.');
    }
  };

  const navLinkClass = ({ isActive }) =>
      `px-2.5 xl:px-3 py-2 text-sm font-medium transition-colors rounded-full whitespace-nowrap inline-flex items-center ${
      isActive
        ? 'text-navy bg-gold-soft font-semibold'
        : 'text-slate-600 hover:text-navy hover:bg-slate-50'
    }`;

  const adminNavLinkClass = ({ isActive }) =>
      `px-2.5 xl:px-3 py-2 text-sm font-medium transition-colors rounded-full whitespace-nowrap inline-flex items-center ${
      isActive
        ? 'text-navy bg-gold-soft font-semibold'
        : 'text-slate-600 hover:text-navy hover:bg-slate-50'
    }`;

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-slate-200/90 shadow-subtle">
      {/* ── 1. Contact and Social Bar ── */}
      <div className="w-full border-b border-gold/40 bg-navy text-white">
        <div className="mx-auto flex min-h-[34px] max-w-7xl items-center justify-between gap-3 px-4 text-xs sm:px-6 lg:px-8">
          <a href="mailto:studentbazaar.pk@gmail.com" title="Email StudentBazaar" className="inline-flex items-center gap-2 whitespace-nowrap hover:text-gold-soft">
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m4 7 8 6 8-6" />
            </svg>
            <span>studentbazaar.pk@gmail.com</span>
          </a>

          <a href={`https://wa.me/${whatsappNumber.replace('+', '')}`} target="_blank" rel="noreferrer" title="Open WhatsApp chat" className="hidden truncate text-center font-bold sm:block hover:text-gold-soft">
            Student Bazaar Official WhatsApp Number : {whatsappNumber}
          </a>

          <div className="flex shrink-0 items-center gap-3" aria-label="Social media links">
            <a href="https://www.facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook" className="text-[#1877F2] hover:brightness-125">
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="12" r="10" /><path fill="white" d="M13.3 20v-7h2.4l.4-2.7h-2.8V8.6c0-.8.2-1.4 1.4-1.4h1.5V4.8c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v1.8H8v2.7h2.3v7h3Z" /></svg>
            </a>
            <a href="https://www.instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram" className="text-[#E4405F] hover:brightness-125">
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a href="https://www.youtube.com" target="_blank" rel="noreferrer" aria-label="YouTube" className="text-[#FF0000] hover:brightness-125">
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.6 7.2a2.8 2.8 0 0 0-2-2C17.8 4.7 12 4.7 12 4.7s-5.8 0-7.6.5a2.8 2.8 0 0 0-2 2A29 29 0 0 0 2 12a29 29 0 0 0 .4 4.8 2.8 2.8 0 0 0 2 2c1.8.5 7.6.5 7.6.5s5.8 0 7.6-.5a2.8 2.8 0 0 0 2-2A29 29 0 0 0 22 12a29 29 0 0 0-.4-4.8ZM10 15.4V8.6l6 3.4-6 3.4Z" /></svg>
            </a>
            <a href="https://www.tiktok.com" target="_blank" rel="noreferrer" aria-label="TikTok" className="hover:brightness-125">
              <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
                <path fill="#25F4EE" d="M14.5 3h3.1c.2 1.8 1.2 3 3 3.5v3.1c-1.1-.1-2.1-.4-3-1v6.1a5.6 5.6 0 1 1-5.6-5.6c.4 0 .8 0 1.2.1v3.2a2.5 2.5 0 1 0 1.3 2.3V3Z" />
                <path fill="#FE2C55" d="M13 4.2h2.5c.2 1.8 1.2 3 3 3.5v2.1c-1.1-.1-2.1-.4-3-1v6.1a5.6 5.6 0 1 1-5.6-5.6c.4 0 .8 0 1.2.1v2.2a2.5 2.5 0 1 0 1.9 2.4V4.2Z" />
                <path fill="white" d="M13.7 3.5h2.4c.2 1.8 1.2 3 3 3.5v2.1c-1.1-.1-2.1-.4-3-1v6.1a5.6 5.6 0 1 1-5.6-5.6c.4 0 .8 0 1.2.1v2.3a2.5 2.5 0 1 0 2 2.4V3.5Z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* ── 2. Main Standard-Height Navigation Bar ── */}
      <div className="w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[76px] gap-4">

          {/* Left: Brand Logo & Desktop Nav Links */}
          <div className="flex items-center gap-6 xl:gap-8 min-w-0">
            <Link
              to={role === 'admin' ? '/admin/dashboard' : '/'}
              className="flex items-center gap-3 shrink-0 group focus:outline-none"
            >
              <img
                src={logo}
                alt="StudentBazaar Logo"
                className="h-11 w-11 object-contain rounded-xl border border-slate-200 shadow-xs group-hover:scale-105 transition-transform"
              />
              <div className="flex flex-col">
                <span className="text-xl font-extrabold text-slate-900 tracking-tight leading-tight">
                  Student<span className="text-[#C89D42]">Bazaar</span>
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  {role === 'admin' ? 'Admin Portal' : 'Academic Marketplace'}
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links (Pure clean text without prefix icon clutter) */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-1.5 shrink-0">
              {role === 'admin' ? (
                <>
                  <NavLink to="/admin/dashboard" className={adminNavLinkClass}><DashboardIcon className="mr-1.5 h-4 w-4" />Control Panel</NavLink>
                  <NavLink to="/admin/projects" className={adminNavLinkClass}><FolderIcon className="mr-1.5 h-4 w-4" />Projects</NavLink>
                  <NavLink to="/admin/custom-requests" className={adminNavLinkClass}><MessageIcon className="mr-1.5 h-4 w-4" />Requests</NavLink>
                  <NavLink to="/admin/seller-applications" className={adminNavLinkClass}>Applications</NavLink>
                  <NavLink to="/admin/contact-messages" className={adminNavLinkClass}><MessageIcon className="mr-1.5 h-4 w-4" />Messages</NavLink>
                  <NavLink to="/admin/notes" className={adminNavLinkClass}><BookOpenIcon className="mr-1.5 h-4 w-4" />Notes</NavLink>
                  <NavLink to="/admin/payment-reviews" className={adminNavLinkClass}><CreditCardIcon className="mr-1.5 h-4 w-4" />Payments</NavLink>
                  <NavLink to="/admin/team" className={adminNavLinkClass}>Team</NavLink>
                  <NavLink to="/admin/contact-settings" className={adminNavLinkClass}>Settings</NavLink>
                </>
              ) : (
                <>
                  <NavLink to="/browse" className={navLinkClass}>Project</NavLink>
                  <NavLink to="/notes" className={navLinkClass}>Subject Notes</NavLink>
                  <NavLink to="/resume-templates" className={navLinkClass}>CV Templates</NavLink>
                  <NavLink to="/custom-request" className={navLinkClass}>Project Request</NavLink>

                  {role === 'seller' ? (
                    <>
                      <NavLink to="/seller/my-projects" className={navLinkClass}>My Projects</NavLink>
                      <NavLink
                        to="/upload"
                        className="px-3 py-2 text-sm font-semibold rounded-lg bg-[#F5EFE6] text-[#8C6B23] border border-[#E8DBC5] hover:bg-[#E8DBC5] transition-colors whitespace-nowrap inline-flex items-center ml-1"
                      >
                        <PlusIcon className="mr-1 h-4 w-4" /> Upload
                      </NavLink>
                    </>
                  ) : (
                    <>
                      {user && (
                        <NavLink to="/my-downloads" className={navLinkClass}>My Downloads</NavLink>
                      )}
                      <NavLink
                        to="/upload"
                        className="px-2.5 xl:px-3 py-2 text-sm font-medium rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors whitespace-nowrap inline-flex items-center"
                      >
                        Upload
                      </NavLink>
                    </>
                  )}

                  <NavLink to="/how-it-works" className={navLinkClass}>How It Works</NavLink>
                  <NavLink to="/contact" className={navLinkClass}>Contact</NavLink>
                </>
              )}
            </nav>
          </div>

          {/* Right Action Group: Search, Cart & Account/Auth Buttons */}
          <div className="flex items-center gap-3 shrink-0">
            {role !== 'admin' && (
              <form onSubmit={handleSearchSubmit} className="hidden xl:flex items-center relative w-44 2xl:w-60 shrink-0">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search projects..."
                  className="w-full pl-8 pr-6 py-2 text-xs xl:text-sm bg-slate-50 hover:bg-slate-100/70 focus:bg-white border border-slate-200 focus:border-gold rounded-full placeholder:text-slate-400 focus:outline-none transition-all"
                />

                <div className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
                  <SearchIcon className="h-4 w-4" />
                </div>

                <div className="absolute right-2 top-1.5 xl:top-2 flex items-center pointer-events-none text-[10px] text-slate-400 bg-white border border-slate-200 rounded px-1.5 py-0.5">
                  /
                </div>
              </form>
            )}

            {role !== 'admin' && (
              <Link
                to="/cart"
                className="relative p-2.5 rounded-full border border-slate-200/90 hover:bg-gold-soft text-slate-700 hover:text-navy transition-colors shrink-0"
                title="Cart &amp; Orders"
                aria-label="View shopping cart"
              >
                <CartIcon className="h-5 w-5" />
                {cartCount > 0 && (
                    <span className="absolute -top-1.5 -right-1.5 text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center bg-gold text-white shadow-xs">
                    {cartCount}
                  </span>
                )}
              </Link>
            )}

            {user ? (
              <div className="relative flex items-center pl-3 border-l border-slate-200">
                <button
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center gap-2.5 p-1 rounded-lg hover:bg-slate-50 transition-colors focus:outline-none"
                  aria-expanded={userDropdownOpen}
                >
                  <div className="hidden md:block text-right">
                    <div className="text-sm font-semibold text-slate-900 truncate max-w-[130px]">
                      {user.full_name || user.name}
                    </div>
                    <div className="text-[11px] font-medium text-slate-500 uppercase tracking-wider">
                      {role}
                    </div>
                  </div>
                  <img
                    src={user.avatar_url || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150'}
                    alt="User Avatar"
                    className="w-9 h-9 rounded-full object-cover border border-slate-200"
                  />

                </button>

                {userDropdownOpen && (
                  <div
                    className="absolute right-0 top-14 w-60 bg-white rounded-lg shadow-elevated border border-slate-200 py-2 z-50 text-sm"
                    onClick={() => setUserDropdownOpen(false)}
                  >
                    <div className="px-4 py-2.5 border-b border-slate-100">
                      <div className="font-semibold text-slate-900 truncate">{user.full_name || user.name}</div>
                      <div className="text-xs text-slate-500 truncate mt-0.5">{user.email}</div>
                    </div>

                    <div className="py-1.5">
                      {role === 'admin' ? (
                        <>
                          <Link to="/admin/dashboard" className="px-4 py-2 hover:bg-slate-50 flex items-center gap-2.5 text-slate-700">
                             <span>Control Panel</span>
                          </Link>
                          <Link to="/admin/contact-messages" className="px-4 py-2 hover:bg-slate-50 flex items-center gap-2.5 text-slate-700">
                             <span>Inquiries Inbox</span>
                          </Link>
                          <Link to="/admin/team" className="px-4 py-2 hover:bg-slate-50 flex items-center gap-2.5 text-slate-700">

                            <span>Manage Team</span>
                          </Link>
                        </>
                      ) : (
                        <>
                          <Link to="/my-downloads" className="px-4 py-2 hover:bg-slate-50 flex items-center gap-2.5 text-slate-700">
                             <span>My Downloads</span>
                          </Link>
                          <Link to="/custom-request" className="px-4 py-2 hover:bg-slate-50 flex items-center gap-2.5 text-slate-700">
                             <span>Custom Requests</span>
                          </Link>
                        </>
                      )}
                    </div>

                    <div className="pt-1.5 border-t border-slate-100">
                      <button
                        onClick={handleLogout}
                        className="w-full text-left px-4 py-2 text-rose-600 hover:bg-rose-50 flex items-center gap-2.5 font-medium"
                      >
                         <span>Sign Out</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="hidden sm:flex items-center gap-3 pl-3 border-l border-slate-200">
                <Link to="/login">
                  <span className="px-3.5 py-2 text-sm font-medium text-slate-700 hover:text-slate-900 transition-colors">
                    Sign In
                  </span>
                </Link>
                <Link to="/register">
                  <Button variant="primary" size="md">
                    Register
                  </Button>
                </Link>
              </div>
            )}

            {/* Mobile Hamburger Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? 'Close' : 'Menu'}
            </button>
          </div>

        </div>

        {/* ── 3. Mobile Navigation Drawer ── */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 py-4 space-y-3 bg-white">
            {role !== 'admin' && (
              <form onSubmit={handleSearchSubmit} className="relative pb-1">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search projects..."
                  className="w-full pl-9 pr-4 py-2.5 text-sm bg-slate-50 rounded-lg focus:outline-none focus:border-slate-400 border border-slate-200"
                />
               </form>
            )}

            <div className="space-y-1">
              {(role === 'admin'
                ? [
                    { to: '/admin/dashboard', label: 'Control Panel' },
                    { to: '/admin/projects', label: 'Projects Moderation' },
                    { to: '/admin/custom-requests', label: 'Buyer Requests' },
                    { to: '/admin/seller-applications', label: 'Seller Applications' },
                    { to: '/admin/contact-messages', label: 'Contact Messages' },
                    { to: '/admin/notes', label: 'Subject Notes' },
                    { to: '/admin/team', label: 'Our Team' },
                    { to: '/admin/contact-settings', label: 'Contact Settings' }
                  ]
                : [
                    { to: '/browse', label: 'Project' },
                    { to: '/notes', label: 'Subject Notes' },
                    { to: '/resume-templates', label: 'Resume & CV Templates' },
                    { to: '/custom-request', label: 'Project Request' },
                    { to: '/how-it-works', label: 'How It Works' },
                    { to: '/academic-integrity', label: 'Academic Integrity' },
                    { to: '/team', label: 'Our Team' },
                    { to: '/contact', label: 'Contact Us' },
                    ...(role === 'seller' ? [
                      { to: '/seller/my-projects', label: 'My Projects' },
                      { to: '/upload', label: 'Upload' }
                    ] : []),
                    ...(role === 'buyer' ? [
                      { to: '/my-downloads', label: 'My Downloads' },
                      { to: '/upload', label: 'Upload' }
                    ] : [])
                  ]
              ).map(({ to, label,}) => (
                <NavLink
                  key={to}
                  to={to}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-slate-100 text-slate-900 font-semibold'
                        : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
                    }`
                  }
                >

                  <span>{label}</span>
                </NavLink>
              ))}
            </div>

            {/* Mobile Auth Buttons */}
            <div className="pt-3 border-t border-slate-100 flex gap-2">
              {!user ? (
                <>
                  <Link to="/login" className="flex-1" onClick={() => setMobileMenuOpen(false)}>
                    <Button className="w-full" variant="outline" size="md">Sign In</Button>
                  </Link>
                  <Link to="/register" className="flex-1" onClick={() => setMobileMenuOpen(false)}>
                    <Button className="w-full" variant="primary" size="md">Register</Button>
                  </Link>
                </>
              ) : (
                <Button
                  variant="outline"
                  size="md"
                  className="w-full text-rose-600 border-rose-200 hover:bg-rose-50 flex items-center justify-center gap-2"
                  onClick={() => { void handleLogout(); setMobileMenuOpen(false); }}
                >
                   <span>Sign Out</span>
                </Button>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
