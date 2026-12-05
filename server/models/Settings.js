import mongoose from 'mongoose';

const settingsSchema = new mongoose.Schema(
  {
    // There should only be one settings document
    type: {
      type: String,
      default: 'global',
      unique: true
    },
    
    // Store Settings
    store: {
      name: { type: String, default: 'ShopAdmin Store' },
      logo: { type: String, default: '' },
      email: { type: String, default: '' },
      phone: { type: String, default: '' },
      address: { type: String, default: '' },
      currency: { type: String, default: 'USD' },
      taxRate: { type: Number, default: 0 }
    },

    // Store Status
    storeStatus: {
      isOpen: { type: Boolean, default: true },
      maintenanceMode: { type: Boolean, default: false },
      maintenanceMessage: { 
        type: String, 
        default: 'We are currently undergoing maintenance. Please check back soon!' 
      }
    },

    // Notification Settings
    notifications: {
      emailNotifications: { type: Boolean, default: true },
      orderNotifications: { type: Boolean, default: true },
      lowStockAlerts: { type: Boolean, default: true },
      reviewNotifications: { type: Boolean, default: true }
    },

    // Payment Methods
    paymentMethods: {
      cashOnDelivery: { type: Boolean, default: true },
      creditCard: { type: Boolean, default: true },
      paypal: { type: Boolean, default: false },
      telebirr: { type: Boolean, default: true },
      cbeBirr: { type: Boolean, default: true },
      bankTransfer: { type: Boolean, default: true }
    },

    // Email Templates
    emailTemplates: {
      orderConfirmation: {
        subject: { type: String, default: 'Order Confirmation - {{orderId}}' },
        body: { 
          type: String, 
          default: 'Thank you for your order! Your order {{orderId}} has been confirmed and will be processed soon.' 
        }
      },
      orderShipped: {
        subject: { type: String, default: 'Your Order Has Been Shipped - {{orderId}}' },
        body: { 
          type: String, 
          default: 'Great news! Your order {{orderId}} has been shipped and is on its way to you.' 
        }
      },
      orderDelivered: {
        subject: { type: String, default: 'Order Delivered - {{orderId}}' },
        body: { 
          type: String, 
          default: 'Your order {{orderId}} has been successfully delivered. Thank you for shopping with us!' 
        }
      }
    },

    // System Info
    version: {
      type: String,
      default: '1.0.0'
    }
  },
  {
    timestamps: true
  }
);

const Settings = mongoose.model('Settings', settingsSchema);

export default Settings;
