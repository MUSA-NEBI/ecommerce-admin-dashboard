import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import 'bootstrap/dist/css/bootstrap.min.css';

const Layout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  const pageTitles = {
    '/': 'Dashboard',
    '/products': 'Products',
    '/categories': 'Categories',
    '/orders': 'Orders',
    '/customers': 'Customers',
    '/analytics': 'Analytics',
    '/inventory': 'Inventory',
    '/reviews': 'Reviews',
    '/settings': 'Settings',
  };

  const pageTitle = pageTitles[location.pathname] || 'Dashboard';

  return (
    <>
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          background: #1a1d2e;
          overflow-x: hidden;
        }

        .admin-layout {
          min-height: 100vh;
          background: #1a1d2e;
          display: flex;
          position: relative;
        }

        .admin-main-content {
          flex: 1;
          min-width: 0;
          display: flex;
          flex-direction: column;
          margin-left: 0;
          transition: margin-left 0.3s ease;
        }

        @media (min-width: 1024px) {
          .admin-main-content {
            margin-left: 256px;
          }
        }

        .admin-content-wrapper {
          flex: 1;
          padding: 1.5rem;
          margin-top: 64px;
          width: 100%;
          max-width: 100%;
          overflow-x: hidden;
        }

        @media (max-width: 767px) {
          .admin-content-wrapper {
            padding: 1rem;
          }
        }

        .content-inner {
          max-width: 1600px;
          margin: 0 auto;
          width: 100%;
        }
      `}</style>

      <div className="admin-layout">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        
        <div className="admin-main-content">
          <Navbar onMenuClick={() => setSidebarOpen(true)} pageTitle={pageTitle} />
          
          <main className="admin-content-wrapper">
            <div className="content-inner">
              {children}
            </div>
          </main>
        </div>
      </div>
    </>
  );
};

export default Layout;
