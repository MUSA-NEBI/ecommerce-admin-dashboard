import { useState } from 'react';
import { X, ArrowLeft, Check, Eye, EyeOff } from 'lucide-react';
import { settingsAPI } from '../../services/settingsService';
import { toast } from 'react-toastify';

// Profile Modal
export const ProfileModal = ({ user, onClose, onUpdate }) => {
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || ''
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await settingsAPI.updateProfile(formData);
      if (response.success) {
        toast.success('Profile updated successfully');
        onUpdate(response.data);
        onClose();
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ModalContainer title="Profile Settings" onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Name</label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-4 py-2 bg-[#1a1d2e] border border-[#2d3250] rounded-lg text-white focus:outline-none focus:border-purple-500"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full px-4 py-2 bg-[#1a1d2e] border border-[#2d3250] rounded-lg text-white focus:outline-none focus:border-purple-500"
            required
          />
        </div>
        <div className="flex gap-3 pt-4">
          <button type="button" onClick={onClose} className="flex-1 px-4 py-2 bg-[#1a1d2e] border border-[#2d3250] rounded-lg text-gray-300 hover:bg-[#2d3250] transition-colors">
            Cancel
          </button>
          <button type="submit" disabled={loading} className="flex-1 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors disabled:opacity-50">
            {loading ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </form>
    </ModalContainer>
  );
};

// Security Modal
export const SecurityModal = ({ onClose }) => {
  const [formData, setFormData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (formData.newPassword !== formData.confirmPassword) {
      toast.error('New passwords do not match');
      return;
    }

    if (formData.newPassword.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }

    setLoading(true);
    try {
      const response = await settingsAPI.changePassword({
        currentPassword: formData.currentPassword,
        newPassword: formData.newPassword
      });
      if (response.success) {
        toast.success('Password changed successfully');
        onClose();
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to change password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ModalContainer title="Change Password" onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <PasswordField
          label="Current Password"
          value={formData.currentPassword}
          onChange={(e) => setFormData({ ...formData, currentPassword: e.target.value })}
          show={showPasswords.current}
          onToggle={() => setShowPasswords({ ...showPasswords, current: !showPasswords.current })}
        />
        <PasswordField
          label="New Password"
          value={formData.newPassword}
          onChange={(e) => setFormData({ ...formData, newPassword: e.target.value })}
          show={showPasswords.new}
          onToggle={() => setShowPasswords({ ...showPasswords, new: !showPasswords.new })}
        />
        <PasswordField
          label="Confirm New Password"
          value={formData.confirmPassword}
          onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
          show={showPasswords.confirm}
          onToggle={() => setShowPasswords({ ...showPasswords, confirm: !showPasswords.confirm })}
        />
        <div className="flex gap-3 pt-4">
          <button type="button" onClick={onClose} className="flex-1 px-4 py-2 bg-[#1a1d2e] border border-[#2d3250] rounded-lg text-gray-300 hover:bg-[#2d3250] transition-colors">
            Cancel
          </button>
          <button type="submit" disabled={loading} className="flex-1 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors disabled:opacity-50">
            {loading ? 'Changing...' : 'Change Password'}
          </button>
        </div>
      </form>
    </ModalContainer>
  );
};

// Store Settings Modal
export const StoreSettingsModal = ({ settings, onClose, onUpdate }) => {
  const [formData, setFormData] = useState({
    name: settings?.store?.name || '',
    email: settings?.store?.email || '',
    phone: settings?.store?.phone || '',
    address: settings?.store?.address || '',
    currency: settings?.store?.currency || 'USD'
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const success = await onUpdate({ store: formData });
    setLoading(false);
    if (success) onClose();
  };

  return (
    <ModalContainer title="Store Settings" onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <FormField label="Store Name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
        <FormField label="Email" type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
        <FormField label="Phone" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} />
        <FormField label="Address" value={formData.address} onChange={(e) => setFormData({ ...formData, address: e.target.value })} />
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Currency</label>
          <select value={formData.currency} onChange={(e) => setFormData({ ...formData, currency: e.target.value })} className="w-full px-4 py-2 bg-[#1a1d2e] border border-[#2d3250] rounded-lg text-white focus:outline-none focus:border-purple-500">
            <option value="USD">USD ($)</option>
            <option value="EUR">EUR (€)</option>
            <option value="GBP">GBP (£)</option>
          </select>
        </div>
        <ActionButtons onCancel={onClose} loading={loading} />
      </form>
    </ModalContainer>
  );
};

// Notifications Modal
export const NotificationsModal = ({ settings, onClose, onUpdate }) => {
  const [formData, setFormData] = useState({
    emailNotifications: settings?.notifications?.emailNotifications || false,
    orderNotifications: settings?.notifications?.orderNotifications || false,
    lowStockAlerts: settings?.notifications?.lowStockAlerts || false,
    reviewNotifications: settings?.notifications?.reviewNotifications || false
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const success = await onUpdate({ notifications: formData });
    setLoading(false);
    if (success) onClose();
  };

  return (
    <ModalContainer title="Notification Preferences" onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <ToggleField label="Email Notifications" description="Receive general email notifications" checked={formData.emailNotifications} onChange={(e) => setFormData({ ...formData, emailNotifications: e.target.checked })} />
        <ToggleField label="Order Notifications" description="Get notified when new orders are placed" checked={formData.orderNotifications} onChange={(e) => setFormData({ ...formData, orderNotifications: e.target.checked })} />
        <ToggleField label="Low Stock Alerts" description="Receive alerts when products are low in stock" checked={formData.lowStockAlerts} onChange={(e) => setFormData({ ...formData, lowStockAlerts: e.target.checked })} />
        <ToggleField label="Review Notifications" description="Get notified about new product reviews" checked={formData.reviewNotifications} onChange={(e) => setFormData({ ...formData, reviewNotifications: e.target.checked })} />
        <ActionButtons onCancel={onClose} loading={loading} />
      </form>
    </ModalContainer>
  );
};

// Payment Methods Modal
export const PaymentMethodsModal = ({ settings, onClose, onUpdate }) => {
  const [formData, setFormData] = useState({
    cashOnDelivery: settings?.paymentMethods?.cashOnDelivery !== false,
    telebirr: settings?.paymentMethods?.telebirr !== false,
    cbeBirr: settings?.paymentMethods?.cbeBirr !== false,
    bankTransfer: settings?.paymentMethods?.bankTransfer !== false,
    creditCard: settings?.paymentMethods?.creditCard !== false,
    paypal: settings?.paymentMethods?.paypal || false
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const success = await onUpdate({ paymentMethods: formData });
    setLoading(false);
    if (success) onClose();
  };

  return (
    <ModalContainer title="Payment Methods" onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="mb-4 p-3 bg-blue-500/10 border border-blue-500/30 rounded-lg">
          <p className="text-sm text-blue-400">Configure which payment methods customers can use at checkout.</p>
        </div>
        <ToggleField label="Cash on Delivery" description="Accept cash payments upon delivery" checked={formData.cashOnDelivery} onChange={(e) => setFormData({ ...formData, cashOnDelivery: e.target.checked })} />
        <ToggleField label="Telebirr" description="Accept Telebirr mobile wallet payments" checked={formData.telebirr} onChange={(e) => setFormData({ ...formData, telebirr: e.target.checked })} />
        <ToggleField label="CBE Birr" description="Accept CBE Birr mobile wallet payments" checked={formData.cbeBirr} onChange={(e) => setFormData({ ...formData, cbeBirr: e.target.checked })} />
        <ToggleField label="Bank Transfer" description="Accept direct bank transfers" checked={formData.bankTransfer} onChange={(e) => setFormData({ ...formData, bankTransfer: e.target.checked })} />
        <ToggleField label="Credit/Debit Card" description="Accept credit/debit card payments (requires payment gateway)" checked={formData.creditCard} onChange={(e) => setFormData({ ...formData, creditCard: e.target.checked })} />
        <ToggleField label="PayPal" description="Accept PayPal payments (requires PayPal integration)" checked={formData.paypal} onChange={(e) => setFormData({ ...formData, paypal: e.target.checked })} />
        <ActionButtons onCancel={onClose} loading={loading} />
      </form>
    </ModalContainer>
  );
};

// Email Templates Modal
export const EmailTemplatesModal = ({ settings, onClose, onUpdate }) => {
  const [activeTemplate, setActiveTemplate] = useState('orderConfirmation');
  const [formData, setFormData] = useState({
    orderConfirmation: {
      subject: settings?.emailTemplates?.orderConfirmation?.subject || '',
      body: settings?.emailTemplates?.orderConfirmation?.body || ''
    },
    orderShipped: {
      subject: settings?.emailTemplates?.orderShipped?.subject || '',
      body: settings?.emailTemplates?.orderShipped?.body || ''
    },
    orderDelivered: {
      subject: settings?.emailTemplates?.orderDelivered?.subject || '',
      body: settings?.emailTemplates?.orderDelivered?.body || ''
    }
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const success = await onUpdate({ emailTemplates: formData });
    setLoading(false);
    if (success) onClose();
  };

  const templates = [
    { key: 'orderConfirmation', label: 'Order Confirmation' },
    { key: 'orderShipped', label: 'Order Shipped' },
    { key: 'orderDelivered', label: 'Order Delivered' }
  ];

  return (
    <ModalContainer title="Email Templates" onClose={onClose} large>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex gap-2 mb-4">
          {templates.map(({ key, label }) => (
            <button key={key} type="button" onClick={() => setActiveTemplate(key)} className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeTemplate === key ? 'bg-purple-600 text-white' : 'bg-[#1a1d2e] text-gray-300 hover:bg-[#2d3250]'}`}>
              {label}
            </button>
          ))}
        </div>
        <div className="p-3 bg-blue-500/10 border border-blue-500/30 rounded-lg mb-4">
          <p className="text-xs text-blue-400">Use &#123;&#123;orderId&#125;&#125; to insert order ID, &#123;&#123;customerName&#125;&#125; for customer name</p>
        </div>
        <FormField label="Subject Line" value={formData[activeTemplate].subject} onChange={(e) => setFormData({ ...formData, [activeTemplate]: { ...formData[activeTemplate], subject: e.target.value } })} required />
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Email Body</label>
          <textarea value={formData[activeTemplate].body} onChange={(e) => setFormData({ ...formData, [activeTemplate]: { ...formData[activeTemplate], body: e.target.value } })} rows={6} className="w-full px-4 py-2 bg-[#1a1d2e] border border-[#2d3250] rounded-lg text-white focus:outline-none focus:border-purple-500" required />
        </div>
        <ActionButtons onCancel={onClose} loading={loading} />
      </form>
    </ModalContainer>
  );
};

// Helper Components
const ModalContainer = ({ title, children, onClose, large }) => (
  <>
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40" onClick={onClose}></div>
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="min-h-screen px-4 py-6 flex items-start justify-center">
        <div className={`bg-[#252941] rounded-xl border border-[#2d3250] w-full ${large ? 'max-w-3xl' : 'max-w-md'} shadow-2xl my-8`}>
          <div className="sticky top-0 z-10 bg-[#252941] px-6 py-4 border-b border-[#2d3250] rounded-t-xl">
            <button onClick={onClose} className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 border border-purple-500 rounded-lg text-white transition-colors mb-4">
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium">Back</span>
            </button>
            <h2 className="text-xl md:text-2xl font-bold text-white text-center">{title}</h2>
          </div>
          <div className="p-6">{children}</div>
        </div>
      </div>
    </div>
  </>
);

const FormField = ({ label, type = 'text', value, onChange, required }) => (
  <div>
    <label className="block text-sm font-medium text-gray-300 mb-2">{label}</label>
    <input type={type} value={value} onChange={onChange} required={required} className="w-full px-4 py-2 bg-[#1a1d2e] border border-[#2d3250] rounded-lg text-white focus:outline-none focus:border-purple-500" />
  </div>
);

const PasswordField = ({ label, value, onChange, show, onToggle }) => (
  <div>
    <label className="block text-sm font-medium text-gray-300 mb-2">{label}</label>
    <div className="relative">
      <input type={show ? 'text' : 'password'} value={value} onChange={onChange} required className="w-full px-4 py-2 pr-12 bg-[#1a1d2e] border border-[#2d3250] rounded-lg text-white focus:outline-none focus:border-purple-500" />
      <button type="button" onClick={onToggle} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white">
        {show ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
      </button>
    </div>
  </div>
);

const ToggleField = ({ label, description, checked, onChange }) => (
  <div className="flex items-start justify-between gap-4 p-3 bg-[#1a1d2e] rounded-lg border border-[#2d3250]">
    <div className="flex-1">
      <p className="text-sm font-medium text-white mb-1">{label}</p>
      <p className="text-xs text-gray-400">{description}</p>
    </div>
    <label className="relative inline-flex items-center cursor-pointer flex-shrink-0">
      <input type="checkbox" className="sr-only peer" checked={checked} onChange={onChange} />
      <div className="w-11 h-6 bg-[#2d3250] peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-800 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
    </label>
  </div>
);

const ActionButtons = ({ onCancel, loading }) => (
  <div className="flex gap-3 pt-4">
    <button type="button" onClick={onCancel} className="flex-1 px-4 py-2 bg-[#1a1d2e] border border-[#2d3250] rounded-lg text-gray-300 hover:bg-[#2d3250] transition-colors">
      Cancel
    </button>
    <button type="submit" disabled={loading} className="flex-1 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors disabled:opacity-50">
      {loading ? 'Saving...' : 'Save Changes'}
    </button>
  </div>
);
