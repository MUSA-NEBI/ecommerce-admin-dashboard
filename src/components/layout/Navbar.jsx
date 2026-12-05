import { useState, useRef, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useAuth } from '../../contexts/AuthContext';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

const Navbar = ({ onMenuClick, pageTitle }) => {
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const dropdownRef = useRef(null);
  const notificationsRef = useRef(null);
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowProfileMenu(false);
      }
      if (notificationsRef.current && !notificationsRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/store/login');
    setShowProfileMenu(false);
  };

  const handleProfileClick = () => {
    setShowProfileMenu(false);
    navigate('/profile');
  };

  const handleSettingsClick = () => {
    setShowProfileMenu(false);
    navigate('/settings');
  };

  // Mock notifications
  const notifications = [
    { id: 1, type: 'order', message: 'New order #1234 received', time: '5 min ago', unread: true },
    { id: 2, type: 'product', message: 'Low stock alert: iPhone 14 Pro', time: '1 hour ago', unread: true },
    { id: 3, type: 'review', message: 'New review on Samsung Galaxy S23', time: '2 hours ago', unread: false }
  ];

  const unreadCount = notifications.filter(n => n.unread).length;

  return (
    <>
      <style>{`
        .admin-navbar {
          background: linear-gradient(135deg, #2d3250 0%, #252941 100%);
          border-bottom: 1px solid rgba(139, 92, 246, 0.1);
          height: 64px;
          position: fixed;
          top: 0;
          right: 0;
          left: 0;
          z-index: 1000;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
        }

        @media (min-width: 1024px) {
          .admin-navbar {
            left: 256px;
          }
        }

        .navbar-content {
          height: 100%;
          padding: 0 1.5rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          max-width: 100%;
        }

        .page-title {
          font-size: 1.25rem;
          font-weight: 600;
          color: white;
          margin: 0;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .menu-toggle {
          background: transparent;
          border: none;
          color: #9ca3af;
          padding: 0.5rem;
          border-radius: 8px;
          transition: all 0.2s ease;
          cursor: pointer;
        }

        .menu-toggle:hover {
          color: white;
          background: rgba(139, 92, 246, 0.1);
        }

        .search-container {
          position: relative;
          width: 320px;
          max-width: 100%;
        }

        .search-input {
          width: 100%;
          height: 40px;
          padding: 0 1rem 0 2.75rem;
          background: #1a1d2e;
          border: 1px solid #3d4260;
          border-radius: 10px;
          color: #e5e7eb;
          font-size: 0.9rem;
          transition: all 0.3s ease;
        }

        .search-input:focus {
          outline: none;
          border-color: #8b5cf6;
          box-shadow: 0 0 0 3px rgba(139, 92, 246, 0.1);
          background: #252941;
        }

        .search-input::placeholder {
          color: #6b7280;
        }

        .search-icon {
          position: absolute;
          left: 1rem;
          top: 50%;
          transform: translateY(-50%);
          color: #9ca3af;
          font-size: 1.1rem;
          pointer-events: none;
        }

        .icon-button {
          position: relative;
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: transparent;
          border: none;
          border-radius: 10px;
          color: #9ca3af;
          transition: all 0.2s ease;
          cursor: pointer;
        }

        .icon-button:hover {
          background: rgba(139, 92, 246, 0.1);
          color: white;
        }

        .notification-badge {
          position: absolute;
          top: 6px;
          right: 6px;
          width: 18px;
          height: 18px;
          background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
          border-radius: 50%;
          border: 2px solid #252941;
          font-size: 0.65rem;
          font-weight: 700;
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .profile-button {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.5rem 0.75rem;
          background: transparent;
          border: none;
          border-radius: 10px;
          transition: all 0.2s ease;
          cursor: pointer;
        }

        .profile-button:hover {
          background: rgba(139, 92, 246, 0.1);
        }

        .profile-avatar {
          width: 36px;
          height: 36px;
          background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: 600;
          font-size: 0.9rem;
          flex-shrink: 0;
          box-shadow: 0 2px 8px rgba(139, 92, 246, 0.3);
        }

        .profile-info {
          text-align: left;
          display: none;
        }

        @media (min-width: 1024px) {
          .profile-info {
            display: block;
          }
        }

        .profile-name {
          font-size: 0.9rem;
          font-weight: 600;
          color: white;
          margin: 0;
          line-height: 1.3;
        }

        .profile-email {
          font-size: 0.75rem;
          color: #9ca3af;
          margin: 0;
          line-height: 1.3;
        }

        .dropdown-menu-custom {
          position: absolute;
          right: 0;
          top: calc(100% + 8px);
          min-width: 220px;
          background: linear-gradient(135deg, #2d3250 0%, #252941 100%);
          border: 1px solid rgba(139, 92, 246, 0.2);
          border-radius: 12px;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
          padding: 0.5rem;
          z-index: 1050;
          animation: dropdownFadeIn 0.2s ease-out;
        }

        @keyframes dropdownFadeIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .dropdown-item-custom {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.75rem 1rem;
          color: #e5e7eb;
          text-decoration: none;
          border-radius: 8px;
          font-size: 0.9rem;
          font-weight: 500;
          transition: all 0.2s ease;
          cursor: pointer;
          border: none;
          background: transparent;
          width: 100%;
          text-align: left;
        }

        .dropdown-item-custom:hover {
          background: rgba(139, 92, 246, 0.15);
          color: white;
        }

        .dropdown-item-custom i {
          font-size: 1.1rem;
          width: 20px;
          text-align: center;
        }

        .dropdown-item-danger {
          color: #fca5a5;
        }

        .dropdown-item-danger:hover {
          background: rgba(239, 68, 68, 0.1);
          color: #ef4444;
        }

        .dropdown-divider-custom {
          height: 1px;
          background: rgba(139, 92, 246, 0.1);
          margin: 0.5rem 0;
        }

        .notification-item {
          padding: 0.75rem 1rem;
          border-radius: 8px;
          transition: all 0.2s ease;
          cursor: pointer;
          border-left: 3px solid transparent;
        }

        .notification-item:hover {
          background: rgba(139, 92, 246, 0.1);
        }

        .notification-item.unread {
          background: rgba(139, 92, 246, 0.05);
          border-left-color: #8b5cf6;
        }

        .notification-message {
          font-size: 0.85rem;
          color: #e5e7eb;
          margin-bottom: 0.25rem;
          font-weight: 500;
        }

        .notification-time {
          font-size: 0.75rem;
          color: #9ca3af;
        }

        .notifications-header {
          padding: 0.75rem 1rem;
          border-bottom: 1px solid rgba(139, 92, 246, 0.1);
          margin-bottom: 0.5rem;
        }

        .notifications-title {
          font-size: 0.95rem;
          font-weight: 700;
          color: white;
          margin: 0;
        }

        .notifications-empty {
          padding: 2rem 1rem;
          text-align: center;
          color: #9ca3af;
          font-size: 0.9rem;
        }

        @media (max-width: 767px) {
          .search-container {
            display: none;
          }

          .page-title {
            font-size: 1.1rem;
          }
        }

        @media (max-width: 576px) {
          .navbar-content {
            padding: 0 1rem;
          }
        }
      `}</style>

      <header className="admin-navbar">
        <div className="navbar-content">
          {/* Left Side */}
          <div className="d-flex align-items-center gap-3 min-w-0 flex-grow-1">
            <button
              onClick={onMenuClick}
              className="menu-toggle d-lg-none"
              aria-label="Toggle menu"
            >
              <i className="bi bi-list" style={{ fontSize: '1.5rem' }}></i>
            </button>
            <h1 className="page-title">{pageTitle}</h1>
          </div>

          {/* Right Side */}
          <div className="d-flex align-items-center gap-2 gap-sm-3">
            {/* Search Bar */}
            <div className="search-container d-none d-md-block">
              <i className="bi bi-search search-icon"></i>
              <input
                type="text"
                className="search-input"
                placeholder="Search..."
              />
            </div>

            {/* Notifications */}
            <div className="position-relative" ref={notificationsRef}>
              <button
                className="icon-button"
                onClick={() => setShowNotifications(!showNotifications)}
                aria-label="Notifications"
              >
                <i className="bi bi-bell" style={{ fontSize: '1.2rem' }}></i>
                {unreadCount > 0 && (
                  <span className="notification-badge">{unreadCount}</span>
                )}
              </button>

              {showNotifications && (
                <div className="dropdown-menu-custom" style={{ width: '320px', maxWidth: '90vw' }}>
                  <div className="notifications-header">
                    <h6 className="notifications-title">Notifications</h6>
                  </div>
                  {notifications.length > 0 ? (
                    <>
                      {notifications.map(notif => (
                        <div
                          key={notif.id}
                          className={`notification-item ${notif.unread ? 'unread' : ''}`}
                          onClick={() => setShowNotifications(false)}
                        >
                          <p className="notification-message">{notif.message}</p>
                          <p className="notification-time">{notif.time}</p>
                        </div>
                      ))}
                    </>
                  ) : (
                    <div className="notifications-empty">
                      <i className="bi bi-bell-slash" style={{ fontSize: '2rem', marginBottom: '0.5rem' }}></i>
                      <p>No notifications</p>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Profile Dropdown */}
            <div className="position-relative" ref={dropdownRef}>
              <button
                className="profile-button"
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                aria-label="User menu"
              >
                <div className="profile-avatar">
                  {user?.name?.substring(0, 2).toUpperCase() || 'AD'}
                </div>
                <div className="profile-info">
                  <p className="profile-name">{user?.name || 'Admin User'}</p>
                  <p className="profile-email">{user?.email || 'admin@shopadmin.com'}</p>
                </div>
                <i className="bi bi-chevron-down d-none d-sm-block" style={{ color: '#9ca3af', fontSize: '0.9rem' }}></i>
              </button>

              {showProfileMenu && (
                <div className="dropdown-menu-custom">
                  <button
                    className="dropdown-item-custom"
                    onClick={handleProfileClick}
                  >
                    <i className="bi bi-person"></i>
                    <span>My Profile</span>
                  </button>
                  <Link
                    to="/settings"
                    className="dropdown-item-custom"
                    onClick={() => setShowProfileMenu(false)}
                  >
                    <i className="bi bi-gear"></i>
                    <span>Settings</span>
                  </Link>
                  <div className="dropdown-divider-custom"></div>
                  <button
                    className="dropdown-item-custom dropdown-item-danger"
                    onClick={handleLogout}
                  >
                    <i className="bi bi-box-arrow-right"></i>
                    <span>Logout</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

export default Navbar;
