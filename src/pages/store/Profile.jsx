import { useState, useEffect } from 'react';
import { User, Mail, Shield, Calendar, Package, ShoppingBag } from 'lucide-react';
import { toast } from 'react-toastify';
import StoreLayout from '../../components/store/StoreLayout';
import { useAuth } from '../../contexts/AuthContext';
import { orderAPI } from '../../services/orderService';

const Profile = () => {
  const { user, logout } = useAuth();
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalSpent: 0,
    pendingOrders: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUserStats();
  }, []);

  const fetchUserStats = async () => {
    try {
      setLoading(true);
      const response = await orderAPI.getAll();
      if (response.success) {
        // Filter orders by user email
        const userOrders = response.data.filter(
          order => order.customer?.email === user?.email
        );
        
        const totalOrders = userOrders.length;
        const totalSpent = userOrders.reduce((sum, order) => sum + order.totalAmount, 0);
        const pendingOrders = userOrders.filter(order => 
          order.status === 'pending' || order.status === 'processing'
        ).length;

        setStats({ totalOrders, totalSpent, pendingOrders });
      }
    } catch (error) {
      console.error('Error fetching user stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteAccount = () => {
    if (window.confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
      toast.info('Account deletion feature coming soon!');
    }
  };

  const statCards = [
    {
      icon: ShoppingBag,
      label: 'Total Orders',
      value: stats.totalOrders,
      color: '#3b82f6',
      bgColor: '#eff6ff'
    },
    {
      icon: Package,
      label: 'Pending Orders',
      value: stats.pendingOrders,
      color: '#eab308',
      bgColor: '#fefce8'
    },
    {
      icon: Mail,
      label: 'Total Spent',
      value: `$${stats.totalSpent.toFixed(2)}`,
      color: '#8b5cf6',
      bgColor: '#f5f3ff'
    }
  ];

  return (
    <StoreLayout>
      <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem 1rem' }}>
        {/* Header */}
        <div style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#111827', marginBottom: '0.5rem' }}>My Profile</h1>
          <p style={{ color: '#6b7280' }}>Manage your account information and preferences</p>
        </div>

        {/* Profile Card */}
        <div className="card shadow-sm" style={{ marginBottom: '1.5rem', border: '1px solid #e5e7eb', borderRadius: '12px', overflow: 'hidden' }}>
          {/* Banner */}
          <div style={{ height: '128px', background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)' }}></div>
          
          {/* Profile Info */}
          <div className="card-body" style={{ padding: '0 1.5rem 1.5rem' }}>
            <div className="row align-items-end g-3" style={{ marginTop: '-64px', marginBottom: '1.5rem' }}>
              {/* Avatar */}
              <div className="col-auto">
                <div style={{ width: '128px', height: '128px', background: 'white', borderRadius: '50%', border: '4px solid white', boxShadow: '0 4px 12px rgba(0,0,0,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <User style={{ width: '64px', height: '64px', color: '#8b5cf6' }} />
                </div>
              </div>
              
              {/* Info */}
              <div className="col">
                <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#111827', marginBottom: '0.25rem' }}>{user?.name}</h2>
                <p style={{ color: '#6b7280', marginBottom: '0' }}>{user?.email}</p>
              </div>

              {/* Role Badge */}
              <div className="col-auto">
                <span className="badge" style={{ 
                  padding: '0.5rem 1rem', 
                  borderRadius: '8px', 
                  fontWeight: '500',
                  fontSize: '0.9rem',
                  background: user?.role === 'admin' ? '#f3e8ff' : '#dbeafe',
                  color: user?.role === 'admin' ? '#7c3aed' : '#2563eb',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}>
                  <Shield style={{ width: '16px', height: '16px' }} />
                  {user?.role === 'admin' ? 'Administrator' : 'Customer'}
                </span>
              </div>
            </div>

            {/* Details Grid */}
            <div className="row g-4">
              <div className="col-md-6">
                <div style={{ marginBottom: '1rem' }}>
                  <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#6b7280', marginBottom: '0.5rem' }}>Full Name</label>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem', background: '#f9fafb', borderRadius: '8px' }}>
                    <User style={{ width: '20px', height: '20px', color: '#9ca3af' }} />
                    <span style={{ color: '#111827' }}>{user?.name}</span>
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#6b7280', marginBottom: '0.5rem' }}>Email Address</label>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem', background: '#f9fafb', borderRadius: '8px' }}>
                    <Mail style={{ width: '20px', height: '20px', color: '#9ca3af' }} />
                    <span style={{ color: '#111827' }}>{user?.email}</span>
                  </div>
                </div>
              </div>

              <div className="col-md-6">
                <div style={{ marginBottom: '1rem' }}>
                  <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#6b7280', marginBottom: '0.5rem' }}>Account Type</label>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem', background: '#f9fafb', borderRadius: '8px' }}>
                    <Shield style={{ width: '20px', height: '20px', color: '#9ca3af' }} />
                    <span style={{ color: '#111827', textTransform: 'capitalize' }}>{user?.role}</span>
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#6b7280', marginBottom: '0.5rem' }}>Member Since</label>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem', background: '#f9fafb', borderRadius: '8px' }}>
                    <Calendar style={{ width: '20px', height: '20px', color: '#9ca3af' }} />
                    <span style={{ color: '#111827' }}>
                      {user?.createdAt ? new Date(user.createdAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      }) : 'Not available'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Statistics */}
        {loading ? (
          <div className="card shadow-sm" style={{ padding: '2rem', textAlign: 'center', border: '1px solid #e5e7eb', borderRadius: '12px' }}>
            <div className="spinner-border text-primary" role="status" style={{ margin: '0 auto', width: '2rem', height: '2rem' }}>
              <span className="visually-hidden">Loading...</span>
            </div>
            <p style={{ marginTop: '1rem', color: '#6b7280' }}>Loading statistics...</p>
          </div>
        ) : (
          <div className="row g-3 mb-4">
            {statCards.map((stat, index) => (
              <div key={index} className="col-md-4">
                <div className="card shadow-sm h-100" style={{ border: '1px solid #e5e7eb', borderRadius: '12px', padding: '1.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                    <div style={{ width: '48px', height: '48px', background: stat.bgColor, borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <stat.icon style={{ width: '24px', height: '24px', color: stat.color }} />
                    </div>
                  </div>
                  <p style={{ fontSize: '1.75rem', fontWeight: 'bold', color: '#111827', marginBottom: '0.25rem' }}>{stat.value}</p>
                  <p style={{ fontSize: '0.875rem', color: '#6b7280', margin: 0 }}>{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Actions */}
        <div className="card shadow-sm" style={{ border: '1px solid #e5e7eb', borderRadius: '12px', padding: '1.5rem' }}>
          <h3 style={{ fontSize: '1.125rem', fontWeight: '600', color: '#111827', marginBottom: '1rem' }}>Account Actions</h3>
          <div className="d-grid gap-3">
            <button
              onClick={() => toast.info('Update profile feature coming soon!')}
              className="btn btn-lg text-start"
              style={{ background: '#f5f3ff', color: '#7c3aed', border: 'none', borderRadius: '8px', fontWeight: '500' }}
            >
              Edit Profile Information
            </button>
            <button
              onClick={() => toast.info('Change password feature coming soon!')}
              className="btn btn-lg text-start"
              style={{ background: '#eff6ff', color: '#2563eb', border: 'none', borderRadius: '8px', fontWeight: '500' }}
            >
              Change Password
            </button>
            <button
              onClick={handleDeleteAccount}
              className="btn btn-lg text-start"
              style={{ background: '#fef2f2', color: '#dc2626', border: 'none', borderRadius: '8px', fontWeight: '500' }}
            >
              Delete Account
            </button>
          </div>
        </div>
      </div>
    </StoreLayout>
  );
};

export default Profile;
