import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, Menu, X, LogIn, UserPlus, LogOut, LayoutDashboard, Package, UserCircle } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '../../contexts/CartContext';
import { useAuth } from '../../contexts/AuthContext';
import { toast } from 'react-toastify';

const StoreHeader = () => {
  const { getCartCount } = useCart();
  const { user, logout, isAuthenticated, isAdmin } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const cartCount = getCartCount();

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/store');
    setMobileMenuOpen(false);
  };

  return (
    <>
      <style>{`
        /* Responsive logo styling */
        @media (max-width: 768px) {
          .brand-text {
            font-size: 18px !important;
          }
          .brand-logo-icon {
            width: 36px !important;
            height: 36px !important;
          }
          .brand-logo-icon svg {
            width: 20px !important;
            height: 20px !important;
          }
        }
        
        @media (max-width: 480px) {
          .brand-text {
            font-size: 16px !important;
          }
          .brand-logo-icon {
            width: 32px !important;
            height: 32px !important;
          }
        }
      `}</style>
      <header style={{ background: 'white', borderBottom: '1px solid #e5e7eb', position: 'sticky', top: 0, zIndex: 50, boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
        <div className="container-fluid px-4">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '64px' }}>
          {/* Logo */}
          <Link 
            to="/store" 
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '12px', 
              textDecoration: 'none',
              transition: 'transform 0.2s ease'
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-1px)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
          >
            <div 
              className="brand-logo-icon"
              style={{ 
                width: '44px', 
                height: '44px', 
                background: 'linear-gradient(135deg, #7c3aed 0%, #6d28d9 100%)', 
                borderRadius: '10px', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                boxShadow: '0 2px 8px rgba(124, 58, 237, 0.25)',
                transition: 'all 0.2s ease'
              }}
            >
              <ShoppingCart style={{ width: '24px', height: '24px', color: 'white', strokeWidth: 2.5 }} />
            </div>
            <span 
              className="brand-text"
              style={{ 
                fontSize: '23px', 
                fontWeight: '700', 
                background: 'linear-gradient(135deg, #7c3aed 0%, #6d28d9 100%)', 
                WebkitBackgroundClip: 'text', 
                WebkitTextFillColor: 'transparent', 
                backgroundClip: 'text',
                letterSpacing: '-0.5px',
                lineHeight: 1
              }}
            >
              ShopAdmin Store
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav style={{ display: 'flex', alignItems: 'center', gap: '1rem' }} className="d-none d-md-flex">
            <Link to="/store" style={{ color: '#374151', fontWeight: '500', textDecoration: 'none', transition: 'color 0.2s' }} onMouseEnter={(e) => e.target.style.color = '#7c3aed'} onMouseLeave={(e) => e.target.style.color = '#374151'}>
              Shop
            </Link>
            <Link to="/store/cart" style={{ color: '#374151', fontWeight: '500', textDecoration: 'none', position: 'relative', transition: 'color 0.2s' }} onMouseEnter={(e) => e.target.style.color = '#7c3aed'} onMouseLeave={(e) => e.target.style.color = '#374151'}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <ShoppingCart style={{ width: '20px', height: '20px' }} />
                <span>Cart</span>
                {cartCount > 0 && (
                  <span style={{ position: 'absolute', top: '-8px', right: '-8px', background: '#7c3aed', color: 'white', fontSize: '0.75rem', borderRadius: '50%', width: '20px', height: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                    {cartCount}
                  </span>
                )}
              </div>
            </Link>

            {/* Auth Navigation */}
            {isAuthenticated() ? (
              <>
                <Link to="/store/orders" style={{ color: '#374151', fontWeight: '500', textDecoration: 'none', transition: 'color 0.2s' }} onMouseEnter={(e) => e.target.style.color = '#7c3aed'} onMouseLeave={(e) => e.target.style.color = '#374151'}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Package style={{ width: '20px', height: '20px' }} />
                    <span>Orders</span>
                  </div>
                </Link>
                <Link to="/store/profile" style={{ color: '#374151', fontWeight: '500', textDecoration: 'none', transition: 'color 0.2s' }} onMouseEnter={(e) => e.target.style.color = '#7c3aed'} onMouseLeave={(e) => e.target.style.color = '#374151'}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <UserCircle style={{ width: '20px', height: '20px' }} />
                    <span>Profile</span>
                  </div>
                </Link>
                {isAdmin() && (
                  <Link 
                    to="/" 
                    style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', background: 'linear-gradient(135deg, #7c3aed 0%, #6d28d9 100%)', color: 'white', borderRadius: '8px', textDecoration: 'none', fontWeight: '500', transition: 'transform 0.2s' }}
                    onMouseEnter={(e) => e.target.style.transform = 'translateY(-1px)'}
                    onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
                  >
                    <LayoutDashboard style={{ width: '16px', height: '16px' }} />
                    <span>Admin Dashboard</span>
                  </Link>
                )}
                <button
                  onClick={handleLogout}
                  style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', border: '1px solid #d1d5db', background: 'white', borderRadius: '8px', color: '#374151', fontWeight: '500', cursor: 'pointer', transition: 'all 0.2s' }}
                  onMouseEnter={(e) => { e.target.style.background = '#f9fafb'; e.target.style.borderColor = '#7c3aed'; }}
                  onMouseLeave={(e) => { e.target.style.background = 'white'; e.target.style.borderColor = '#d1d5db'; }}
                >
                  <LogOut style={{ width: '16px', height: '16px' }} />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <>
                <Link 
                  to="/store/login" 
                  style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', border: '1px solid #7c3aed', color: '#7c3aed', borderRadius: '8px', textDecoration: 'none', fontWeight: '500', transition: 'all 0.2s' }}
                  onMouseEnter={(e) => { e.target.style.background = '#f3e8ff'; }}
                  onMouseLeave={(e) => { e.target.style.background = 'transparent'; }}
                >
                  <LogIn style={{ width: '16px', height: '16px' }} />
                  <span>Login</span>
                </Link>
                <Link 
                  to="/store/register" 
                  style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', background: 'linear-gradient(135deg, #7c3aed 0%, #6d28d9 100%)', color: 'white', borderRadius: '8px', textDecoration: 'none', fontWeight: '500', transition: 'transform 0.2s' }}
                  onMouseEnter={(e) => e.target.style.transform = 'translateY(-1px)'}
                  onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
                >
                  <UserPlus style={{ width: '16px', height: '16px' }} />
                  <span>Register</span>
                </Link>
              </>
            )}
          </nav>

          {/* Mobile Menu Button */}
          <button 
            style={{ padding: '0.5rem', background: 'transparent', border: 'none', cursor: 'pointer' }}
            className="d-md-none"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X style={{ width: '24px', height: '24px' }} /> : <Menu style={{ width: '24px', height: '24px' }} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav style={{ padding: '1rem 0', borderTop: '1px solid #e5e7eb' }} className="d-md-none">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <Link 
                to="/store" 
                style={{ color: '#374151', fontWeight: '500', textDecoration: 'none' }}
                onClick={() => setMobileMenuOpen(false)}
              >
                Shop
              </Link>
              <Link 
                to="/store/cart" 
                style={{ color: '#374151', fontWeight: '500', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                onClick={() => setMobileMenuOpen(false)}
              >
                <ShoppingCart style={{ width: '20px', height: '20px' }} />
                Cart {cartCount > 0 && `(${cartCount})`}
              </Link>

              {isAuthenticated() ? (
                <>
                  <div style={{ padding: '0.5rem 0', borderTop: '1px solid #e5e7eb' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#7c3aed', fontWeight: '500' }}>
                      <User style={{ width: '16px', height: '16px' }} />
                      <span>{user?.name}</span>
                    </div>
                  </div>
                  <Link 
                    to="/store/orders" 
                    style={{ color: '#374151', fontWeight: '500', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <Package style={{ width: '16px', height: '16px' }} />
                    My Orders
                  </Link>
                  <Link 
                    to="/store/profile" 
                    style={{ color: '#374151', fontWeight: '500', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <UserCircle style={{ width: '16px', height: '16px' }} />
                    My Profile
                  </Link>
                  {isAdmin() && (
                    <Link 
                      to="/" 
                      style={{ color: '#7c3aed', fontWeight: '500', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <LayoutDashboard style={{ width: '16px', height: '16px' }} />
                      Admin Dashboard
                    </Link>
                  )}
                  <button
                    onClick={handleLogout}
                    style={{ color: '#374151', fontWeight: '500', display: 'flex', alignItems: 'center', gap: '0.5rem', textAlign: 'left', background: 'transparent', border: 'none', padding: 0, cursor: 'pointer' }}
                  >
                    <LogOut style={{ width: '16px', height: '16px' }} />
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link 
                    to="/store/login" 
                    style={{ color: '#374151', fontWeight: '500', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <LogIn style={{ width: '16px', height: '16px' }} />
                    Login
                  </Link>
                  <Link 
                    to="/store/register" 
                    style={{ color: '#374151', fontWeight: '500', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <UserPlus style={{ width: '16px', height: '16px' }} />
                    Register
                  </Link>
                </>
              )}
            </div>
          </nav>
        )}
      </div>
    </header>
    </>
  );
};

export default StoreHeader;
