import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { toast } from 'react-toastify';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

const Sidebar = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const menuItems = [
    { icon: 'bi-speedometer2', label: 'Dashboard', path: '/' },
    { icon: 'bi-box-seam', label: 'Products', path: '/products' },
    { icon: 'bi-folder', label: 'Categories', path: '/categories' },
    { icon: 'bi-cart3', label: 'Orders', path: '/orders' },
    { icon: 'bi-people', label: 'Customers', path: '/customers' },
    { icon: 'bi-bar-chart-line', label: 'Analytics', path: '/analytics' },
    { icon: 'bi-boxes', label: 'Inventory', path: '/inventory' },
    { icon: 'bi-star', label: 'Reviews', path: '/reviews' },
    { icon: 'bi-gear', label: 'Settings', path: '/settings' },
  ];

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/store/login');
    onClose();
  };

  return (
    <>
      <style>{`
        .sidebar-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.5);
          z-index: 1040;
          display: none;
        }

        .sidebar-overlay.show {
          display: block;
        }

        @media (min-width: 1024px) {
          .sidebar-overlay {
            display: none !important;
          }
        }

        .admin-sidebar {
          position: fixed;
          top: 0;
          left: 0;
          bottom: 0;
          width: 256px;
          background: linear-gradient(180deg, #2d3250 0%, #252941 100%);
          z-index: 1050;
          display: flex;
          flex-direction: column;
          transform: translateX(-100%);
          transition: transform 0.3s ease;
          box-shadow: 2px 0 8px rgba(0, 0, 0, 0.15);
        }

        .admin-sidebar.show {
          transform: translateX(0);
        }

        @media (min-width: 1024px) {
          .admin-sidebar {
            transform: translateX(0);
          }
        }

        .sidebar-header {
          height: 64px;
          padding: 0 1.5rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid rgba(139, 92, 246, 0.1);
          flex-shrink: 0;
        }

        .sidebar-logo {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          text-decoration: none;
        }

        .sidebar-logo-icon {
          width: 36px;
          height: 36px;
          background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%);
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          box-shadow: 0 4px 12px rgba(139, 92, 246, 0.3);
        }

        .sidebar-logo-text {
          font-size: 1.25rem;
          font-weight: 700;
          color: white;
        }

        .sidebar-close {
          background: transparent;
          border: none;
          color: #9ca3af;
          padding: 0.5rem;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .sidebar-close:hover {
          background: rgba(139, 92, 246, 0.1);
          color: white;
        }

        @media (min-width: 1024px) {
          .sidebar-close {
            display: none;
          }
        }

        .sidebar-nav {
          flex: 1;
          padding: 1.5rem 1rem;
          overflow-y: auto;
          overflow-x: hidden;
        }

        .sidebar-nav::-webkit-scrollbar {
          width: 6px;
        }

        .sidebar-nav::-webkit-scrollbar-track {
          background: transparent;
        }

        .sidebar-nav::-webkit-scrollbar-thumb {
          background: rgba(139, 92, 246, 0.3);
          border-radius: 3px;
        }

        .sidebar-nav::-webkit-scrollbar-thumb:hover {
          background: rgba(139, 92, 246, 0.5);
        }

        .sidebar-nav-list {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .sidebar-nav-item {
          margin-bottom: 0.25rem;
        }

        .sidebar-nav-link {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.75rem 1rem;
          color: #d1d5db;
          text-decoration: none;
          border-radius: 10px;
          font-weight: 500;
          font-size: 0.95rem;
          transition: all 0.2s ease;
          position: relative;
        }

        .sidebar-nav-link:hover {
          background: rgba(139, 92, 246, 0.1);
          color: white;
          transform: translateX(2px);
        }

        .sidebar-nav-link.active {
          background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%);
          color: white;
          box-shadow: 0 4px 12px rgba(139, 92, 246, 0.4);
        }

        .sidebar-nav-link i {
          font-size: 1.2rem;
          width: 20px;
          text-align: center;
        }

        .sidebar-footer {
          padding: 1rem;
          border-top: 1px solid rgba(139, 92, 246, 0.1);
          flex-shrink: 0;
        }

        .sidebar-logout-btn {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          width: 100%;
          padding: 0.75rem 1rem;
          background: transparent;
          border: none;
          color: #fca5a5;
          text-decoration: none;
          border-radius: 10px;
          font-weight: 500;
          font-size: 0.95rem;
          transition: all 0.2s ease;
          cursor: pointer;
          text-align: left;
        }

        .sidebar-logout-btn:hover {
          background: rgba(239, 68, 68, 0.1);
          color: #ef4444;
        }

        .sidebar-logout-btn i {
          font-size: 1.2rem;
        }
      `}</style>

      {/* Mobile Overlay */}
      <div 
        className={`sidebar-overlay ${isOpen ? 'show' : ''}`}
        onClick={onClose}
      ></div>

      {/* Sidebar */}
      <aside className={`admin-sidebar ${isOpen ? 'show' : ''}`}>
        {/* Header */}
        <div className="sidebar-header">
          <div className="sidebar-logo">
            <div className="sidebar-logo-icon">
              <i className="bi bi-shop" style={{ fontSize: '1.25rem' }}></i>
            </div>
            <span className="sidebar-logo-text">ShopAdmin</span>
          </div>
          <button 
            className="sidebar-close"
            onClick={onClose}
            aria-label="Close sidebar"
          >
            <i className="bi bi-x-lg" style={{ fontSize: '1.25rem' }}></i>
          </button>
        </div>

        {/* Navigation */}
        <nav className="sidebar-nav">
          <ul className="sidebar-nav-list">
            {menuItems.map((item) => (
              <li key={item.path} className="sidebar-nav-item">
                <NavLink
                  to={item.path}
                  onClick={() => {
                    if (window.innerWidth < 1024) {
                      onClose();
                    }
                  }}
                  className={({ isActive }) => 
                    `sidebar-nav-link ${isActive ? 'active' : ''}`
                  }
                  end={item.path === '/'}
                >
                  <i className={`bi ${item.icon}`}></i>
                  <span>{item.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Footer - Logout */}
        <div className="sidebar-footer">
          <button
            className="sidebar-logout-btn"
            onClick={handleLogout}
          >
            <i className="bi bi-box-arrow-right"></i>
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
