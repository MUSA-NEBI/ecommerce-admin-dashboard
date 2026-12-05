import { useState, useEffect } from 'react';
import { User, Bell, Lock, Globe, CreditCard, Mail, Shield, X, ArrowLeft, Check, AlertTriangle, Database, Activity } from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import { settingsAPI, healthAPI } from '../services/settingsService';
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'react-toastify';
import {
  ProfileModal,
  SecurityModal,
  StoreSettingsModal,
  NotificationsModal,
  PaymentMethodsModal,
  EmailTemplatesModal
} from '../components/settings/SettingsModals';

const Settings = () => {
  const { user, updateUser } = useAuth();
  const [settings, setSettings] = useState(null);
  const [health, setHealth] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeModal, setActiveModal] = useState(null);
  const [showConfirmModal, setShowConfirmModal] = useState(null);

  useEffect(() => {
    fetchSettings();
    fetchHealth();
  }, []);

  const fetchSettings = async () => {
    try {
      setLoading(true);
      const response = await settingsAPI.getSettings();
      if (response.success) {
        setSettings(response.data);
      }
    } catch (error) {
      toast.error('Failed to load settings');
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchHealth = async () => {
    try {
      const response = await healthAPI.getHealth();
      if (response.success) {
        setHealth(response);
      }
    } catch (error) {
      console.error('Health check failed:', error);
    }
  };

  const handleUpdateSettings = async (updates) => {
    try {
      const response = await settingsAPI.updateSettings(updates);
      if (response.success) {
        setSettings(response.data);
        toast.success('Settings updated successfully');
        return true;
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update settings');
      return false;
    }
  };

  const handleToggle = async (field, subfield) => {
    if (field === 'storeStatus' && subfield === 'isOpen' && settings.storeStatus.isOpen) {
      setShowConfirmModal({ type: 'storeClose', field, subfield });
      return;
    }
    if (field === 'storeStatus' && subfield === 'maintenanceMode' && !settings.storeStatus.maintenanceMode) {
      setShowConfirmModal({ type: 'maintenance', field, subfield });
      return;
    }

    const newValue = !settings[field][subfield];
    await handleUpdateSettings({ [field]: { ...settings[field], [subfield]: newValue } });
  };

  const confirmToggle = async () => {
    const { field, subfield } = showConfirmModal;
    const newValue = !settings[field][subfield];
    const success = await handleUpdateSettings({ [field]: { ...settings[field], [subfield]: newValue } });
    if (success) {
      setShowConfirmModal(null);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-400">Loading settings...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-full">
      <PageHeader
        title="Settings"
        subtitle="Manage your store settings and preferences"
      />

      {/* Settings Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
        <SettingCard
          icon={User}
          title="Profile Settings"
          description="Manage your profile information and preferences"
          action="Edit Profile"
          color="purple"
          onClick={() => setActiveModal('profile')}
        />
        <SettingCard
          icon={Bell}
          title="Notifications"
          description="Configure email and push notification preferences"
          action="Manage"
          color="blue"
          onClick={() => setActiveModal('notifications')}
        />
        <SettingCard
          icon={Lock}
          title="Security"
          description="Password, two-factor authentication, and security settings"
          action="Configure"
          color="green"
          onClick={() => setActiveModal('security')}
        />
        <SettingCard
          icon={Globe}
          title="Store Settings"
          description="General store configuration and business information"
          action="Edit"
          color="orange"
          onClick={() => setActiveModal('store')}
        />
        <SettingCard
          icon={CreditCard}
          title="Payment Methods"
          description="Configure payment gateways and billing information"
          action="Manage"
          color="purple"
          onClick={() => setActiveModal('payment')}
        />
        <SettingCard
          icon={Mail}
          title="Email Templates"
          description="Customize order confirmation and notification emails"
          action="Edit Templates"
          color="blue"
          onClick={() => setActiveModal('email')}
        />
      </div>

      {/* Quick Settings */}
      <div className="bg-[#252941] rounded-xl shadow-lg border border-[#2d3250] p-4 sm:p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Quick Settings</h3>
        <div className="space-y-4">
          <ToggleItem
            title="Store Status"
            description={settings?.storeStatus?.isOpen ? "Store is currently open" : "Store is currently closed"}
            checked={settings?.storeStatus?.isOpen || false}
            onChange={() => handleToggle('storeStatus', 'isOpen')}
          />
          <ToggleItem
            title="Maintenance Mode"
            description={settings?.storeStatus?.maintenanceMode ? "Maintenance mode is active" : "Put your store in maintenance mode"}
            checked={settings?.storeStatus?.maintenanceMode || false}
            onChange={() => handleToggle('storeStatus', 'maintenanceMode')}
          />
          <ToggleItem
            title="Email Notifications"
            description="Receive order notifications via email"
            checked={settings?.notifications?.emailNotifications || false}
            onChange={() => handleToggle('notifications', 'emailNotifications')}
            last
          />
        </div>
      </div>

      {/* System Information */}
      <div className="bg-[#252941] rounded-xl shadow-lg border border-[#2d3250] p-4 sm:p-6">
        <h3 className="text-lg font-semibold text-white mb-4">System Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <SystemInfo icon={Shield} label="Version" value={settings?.version || '1.0.0'} />
          <SystemInfo icon={Activity} label="Server Status" value={health?.server?.status || 'Unknown'} status={health?.server?.status === 'running'} />
          <SystemInfo icon={Database} label="Database" value={health?.database?.status || 'Unknown'} status={health?.database?.status === 'connected'} />
          <SystemInfo icon={Activity} label="API Status" value="Active" status={true} />
        </div>
      </div>

      {/* Modals */}
      {activeModal === 'profile' && <ProfileModal user={user} onClose={() => setActiveModal(null)} onUpdate={updateUser} />}
      {activeModal === 'security' && <SecurityModal onClose={() => setActiveModal(null)} />}
      {activeModal === 'store' && <StoreSettingsModal settings={settings} onClose={() => setActiveModal(null)} onUpdate={handleUpdateSettings} />}
      {activeModal === 'notifications' && <NotificationsModal settings={settings} onClose={() => setActiveModal(null)} onUpdate={handleUpdateSettings} />}
      {activeModal === 'payment' && <PaymentMethodsModal settings={settings} onClose={() => setActiveModal(null)} onUpdate={handleUpdateSettings} />}
      {activeModal === 'email' && <EmailTemplatesModal settings={settings} onClose={() => setActiveModal(null)} onUpdate={handleUpdateSettings} />}

      {/* Confirmation Modal */}
      {showConfirmModal && (
        <ConfirmModal
          type={showConfirmModal.type}
          onConfirm={confirmToggle}
          onCancel={() => setShowConfirmModal(null)}
        />
      )}
    </div>
  );
};

// Setting Card Component
const SettingCard = ({ icon: Icon, title, description, action, color, onClick }) => {
  const colorClasses = {
    purple: { bg: 'bg-purple-500/20', icon: 'text-purple-400' },
    blue: { bg: 'bg-blue-500/20', icon: 'text-blue-400' },
    green: { bg: 'bg-green-500/20', icon: 'text-green-400' },
    orange: { bg: 'bg-orange-500/20', icon: 'text-orange-400' }
  };

  return (
    <div
      onClick={onClick}
      className="bg-[#252941] rounded-xl shadow-lg border border-[#2d3250] p-4 sm:p-6 hover:shadow-xl transition-all hover:border-purple-500/50 cursor-pointer"
    >
      <div className="flex items-start gap-4">
        <div className={`p-3 ${colorClasses[color].bg} rounded-lg flex-shrink-0`}>
          <Icon className={`w-6 h-6 ${colorClasses[color].icon}`} />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-semibold text-white mb-1">{title}</h3>
          <p className="text-sm text-gray-400 mb-4">{description}</p>
          <button className="text-purple-400 hover:text-purple-300 font-medium text-sm transition-colors">
            {action} →
          </button>
        </div>
      </div>
    </div>
  );
};

// Toggle Item Component
const ToggleItem = ({ title, description, checked, onChange, last }) => (
  <div className={`flex items-center justify-between py-3 ${!last ? 'border-b border-[#2d3250]' : ''}`}>
    <div>
      <p className="text-sm font-medium text-white">{title}</p>
      <p className="text-xs text-gray-400">{description}</p>
    </div>
    <label className="relative inline-flex items-center cursor-pointer">
      <input type="checkbox" className="sr-only peer" checked={checked} onChange={onChange} />
      <div className="w-11 h-6 bg-[#1a1d2e] peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-800 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
    </label>
  </div>
);

// System Info Component
const SystemInfo = ({ icon: Icon, label, value, status }) => (
  <div className="flex items-center gap-3">
    <div className={`p-2 ${status !== undefined ? (status ? 'bg-green-500/20' : 'bg-red-500/20') : 'bg-gray-500/20'} rounded-lg`}>
      <Icon className={`w-5 h-5 ${status !== undefined ? (status ? 'text-green-400' : 'text-red-400') : 'text-gray-400'}`} />
    </div>
    <div>
      <p className="text-sm text-gray-400">{label}</p>
      <p className={`text-sm font-medium ${status !== undefined ? (status ? 'text-green-400' : 'text-red-400') : 'text-white'}`}>
        {typeof value === 'string' ? value.charAt(0).toUpperCase() + value.slice(1) : value}
      </p>
    </div>
  </div>
);

// Confirmation Modal
const ConfirmModal = ({ type, onConfirm, onCancel }) => {
  const configs = {
    storeClose: {
      title: 'Close Store?',
      message: 'Customers will not be able to place orders while the store is closed. Are you sure?',
      icon: AlertTriangle,
      color: 'text-orange-400'
    },
    maintenance: {
      title: 'Enable Maintenance Mode?',
      message: 'Your store will display a maintenance page to all customers. Only administrators can access the site.',
      icon: AlertTriangle,
      color: 'text-yellow-400'
    }
  };

  const config = configs[type];

  return (
    <>
      <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40" onClick={onCancel}></div>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="bg-[#252941] rounded-xl border border-[#2d3250] w-full max-w-md p-6">
          <div className="text-center mb-6">
            <div className={`w-12 h-12 ${config.color.replace('text', 'bg').replace('400', '500/20')} rounded-full flex items-center justify-center mx-auto mb-4`}>
              <config.icon className={`w-6 h-6 ${config.color}`} />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">{config.title}</h3>
            <p className="text-gray-400">{config.message}</p>
          </div>
          <div className="flex gap-3">
            <button onClick={onCancel} className="flex-1 px-4 py-2 bg-[#1a1d2e] border border-[#2d3250] rounded-lg text-gray-300 hover:bg-[#2d3250] transition-colors">
              Cancel
            </button>
            <button onClick={onConfirm} className="flex-1 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors">
              Confirm
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

// Continue in next message due to length...
export default Settings;
