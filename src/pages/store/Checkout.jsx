import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CreditCard, MapPin, User, Banknote, Smartphone, Building2, Upload, AlertCircle, CheckCircle } from 'lucide-react';
import { toast } from 'react-toastify';
import StoreLayout from '../../components/store/StoreLayout';
import { useCart } from '../../contexts/CartContext';
import { useAuth } from '../../contexts/AuthContext';
import { orderAPI } from '../../services/orderService';
import { customerAPI } from '../../services/customerService';
import { settingsAPI } from '../../services/settingsService';

const Checkout = () => {
  const navigate = useNavigate();
  const { cart, getCartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [paymentSettings, setPaymentSettings] = useState(null);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    street: '',
    city: '',
    state: '',
    zipCode: '',
    country: '',
    paymentMethod: 'cod'
  });
  const [paymentDetails, setPaymentDetails] = useState({
    transactionRef: '',
    bankName: '',
    accountNumber: '',
    receiptFile: null,
    telebirrPhone: '',
    cbePhone: '',
    cardNumber: '',
    cardName: '',
    cardExpiry: '',
    cardCVV: ''
  });

  useEffect(() => {
    if (cart.length === 0) {
      navigate('/store/cart');
    }
    fetchPaymentSettings();
  }, []);

  const fetchPaymentSettings = async () => {
    try {
      const response = await settingsAPI.getSettings();
      if (response.success) {
        setPaymentSettings(response.data?.paymentMethods);
      }
    } catch (error) {
      console.error('Failed to fetch payment settings');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Create customer
      const customerData = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        address: {
          street: formData.street,
          city: formData.city,
          state: formData.state,
          zipCode: formData.zipCode,
          country: formData.country
        }
      };
      
      const customerRes = await customerAPI.create(customerData);
      const customerId = customerRes.data?._id;
      
      if (!customerId) {
        throw new Error('Failed to create customer');
      }

      // Prepare payment details based on method
      let paymentInfo = {};
      let paymentStatus = 'pending';

      switch(formData.paymentMethod) {
        case 'cod':
          paymentStatus = 'pending';
          break;
        
        case 'bank_transfer':
          if (!paymentDetails.transactionRef) {
            toast.error('Please enter transaction reference');
            setLoading(false);
            return;
          }
          paymentInfo = {
            transactionRef: paymentDetails.transactionRef,
            bankName: paymentDetails.bankName || 'Bank',
            accountNumber: paymentDetails.accountNumber
          };
          paymentStatus = 'awaiting_verification';
          break;
        
        case 'telebirr':
          if (!paymentDetails.telebirrPhone) {
            toast.error('Please enter Telebirr phone number');
            setLoading(false);
            return;
          }
          paymentInfo = {
            telebirrRef: `TLB-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            phoneNumber: paymentDetails.telebirrPhone
          };
          // In production, integrate with Telebirr API
          paymentStatus = 'awaiting_verification';
          toast.info('Telebirr integration pending. Order will be awaiting verification.');
          break;
        
        case 'cbe_birr':
          if (!paymentDetails.cbePhone) {
            toast.error('Please enter CBE Birr phone number');
            setLoading(false);
            return;
          }
          paymentInfo = {
            cbeRef: `CBE-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            phoneNumber: paymentDetails.cbePhone
          };
          // In production, integrate with CBE Birr API
          paymentStatus = 'awaiting_verification';
          toast.info('CBE Birr integration pending. Order will be awaiting verification.');
          break;
        
        case 'card':
          if (!paymentDetails.cardNumber || !paymentDetails.cardExpiry || !paymentDetails.cardCVV) {
            toast.error('Please fill in all card details');
            setLoading(false);
            return;
          }
          // Never store full card details - only last 4 digits
          const last4 = paymentDetails.cardNumber.slice(-4);
          paymentInfo = {
            cardLast4: last4
          };
          // In production, use Stripe/PayPal/etc. payment gateway
          paymentStatus = 'awaiting_verification';
          toast.info('Card payment gateway integration pending. Order will be awaiting verification.');
          break;
      }

      // Create order
      const orderData = {
        customer: customerId,
        items: cart.map(item => ({
          product: item._id,
          quantity: item.quantity
        })),
        paymentMethod: formData.paymentMethod,
        paymentStatus: paymentStatus,
        paymentDetails: paymentInfo,
        shippingAddress: {
          street: formData.street,
          city: formData.city,
          state: formData.state,
          zipCode: formData.zipCode,
          country: formData.country
        }
      };

      const orderRes = await orderAPI.create(orderData);
      const order = orderRes.data;

      toast.success('Order placed successfully!');
      
      navigate('/store/order-success', { 
        state: { 
          orderId: order.orderId,
          orderDetails: order,
          paymentMethod: formData.paymentMethod,
          paymentStatus: paymentStatus
        },
        replace: true
      });
      
      clearCart();

    } catch (error) {
      console.error('Checkout error:', error);
      const errorMessage = error.response?.data?.message || error.message || 'Failed to place order';
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePaymentDetailChange = (e) => {
    setPaymentDetails({ ...paymentDetails, [e.target.name]: e.target.value });
  };

  const subtotal = getCartTotal();
  const shipping = 0;
  const tax = subtotal * 0.1;
  const total = subtotal + shipping + tax;

  const paymentMethods = [
    {
      id: 'cod',
      name: 'Cash on Delivery',
      icon: Banknote,
      description: 'Pay with cash when your order is delivered',
      enabled: paymentSettings?.cashOnDelivery !== false
    },
    {
      id: 'telebirr',
      name: 'Telebirr',
      icon: Smartphone,
      description: 'Pay securely with Telebirr mobile wallet',
      enabled: paymentSettings?.telebirr !== false,
      requiresSetup: false
    },
    {
      id: 'cbe_birr',
      name: 'CBE Birr',
      icon: Building2,
      description: 'Pay with Commercial Bank of Ethiopia Birr',
      enabled: paymentSettings?.cbeBirr !== false,
      requiresSetup: false
    },
    {
      id: 'bank_transfer',
      name: 'Bank Transfer',
      icon: Building2,
      description: 'Transfer funds directly to our bank account',
      enabled: paymentSettings?.bankTransfer !== false
    },
    {
      id: 'card',
      name: 'Card Payment',
      icon: CreditCard,
      description: 'Pay with credit or debit card',
      enabled: paymentSettings?.creditCard !== false,
      requiresSetup: false
    }
  ];

  const renderPaymentInstructions = () => {
    switch(formData.paymentMethod) {
      case 'cod':
        return (
          <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-semibold text-green-900 mb-1">Cash on Delivery</h4>
                <p className="text-sm text-green-800">
                  You will pay with cash when your order is delivered to your address. 
                  Please keep the exact amount ready for a smooth delivery experience.
                </p>
              </div>
            </div>
          </div>
        );

      case 'bank_transfer':
        return (
          <div className="mt-4 space-y-4">
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <h4 className="font-semibold text-blue-900 mb-2">Bank Account Details</h4>
              <div className="space-y-1 text-sm text-blue-800">
                <p><span className="font-medium">Bank Name:</span> Commercial Bank of Ethiopia</p>
                <p><span className="font-medium">Account Name:</span> ShopAdmin Store</p>
                <p><span className="font-medium">Account Number:</span> 1000123456789</p>
                <p><span className="font-medium">Amount:</span> ${total.toFixed(2)}</p>
              </div>
            </div>
            
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Transaction Reference *
                </label>
                <input
                  type="text"
                  name="transactionRef"
                  required
                  value={paymentDetails.transactionRef}
                  onChange={handlePaymentDetailChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                  placeholder="Enter transaction/reference number"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Bank Name (Optional)
                </label>
                <input
                  type="text"
                  name="bankName"
                  value={paymentDetails.bankName}
                  onChange={handlePaymentDetailChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                  placeholder="Your bank name"
                />
              </div>
            </div>
            
            <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
              <p className="text-sm text-yellow-800">
                <AlertCircle className="w-4 h-4 inline mr-1" />
                Your order will be processed after payment verification by our team (usually within 24 hours).
              </p>
            </div>
          </div>
        );

      case 'telebirr':
        return (
          <div className="mt-4 space-y-4">
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <h4 className="font-semibold text-blue-900 mb-2">Telebirr Payment Instructions</h4>
              <ol className="list-decimal list-inside space-y-1 text-sm text-blue-800">
                <li>Open your Telebirr app</li>
                <li>Select "Pay"</li>
                <li>Enter merchant code: <span className="font-mono font-bold">SHOP2024</span></li>
                <li>Enter amount: <span className="font-bold">${total.toFixed(2)}</span></li>
                <li>Complete payment and note the transaction reference</li>
              </ol>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Your Telebirr Phone Number *
              </label>
              <input
                type="tel"
                name="telebirrPhone"
                required
                value={paymentDetails.telebirrPhone}
                onChange={handlePaymentDetailChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                placeholder="+251 9XX XXX XXX"
              />
            </div>
            
            <div className="p-3 bg-orange-50 border border-orange-200 rounded-lg">
              <p className="text-sm text-orange-800">
                <AlertCircle className="w-4 h-4 inline mr-1" />
                <strong>Integration Pending:</strong> Telebirr API integration is under development. 
                Your order will be marked as "Awaiting Verification" and processed manually.
              </p>
            </div>
          </div>
        );

      case 'cbe_birr':
        return (
          <div className="mt-4 space-y-4">
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <h4 className="font-semibold text-blue-900 mb-2">CBE Birr Payment Instructions</h4>
              <ol className="list-decimal list-inside space-y-1 text-sm text-blue-800">
                <li>Open CBE Birr app</li>
                <li>Select "Pay to Merchant"</li>
                <li>Enter merchant number: <span className="font-mono font-bold">9876543210</span></li>
                <li>Enter amount: <span className="font-bold">${total.toFixed(2)}</span></li>
                <li>Complete payment</li>
              </ol>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Your CBE Birr Phone Number *
              </label>
              <input
                type="tel"
                name="cbePhone"
                required
                value={paymentDetails.cbePhone}
                onChange={handlePaymentDetailChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                placeholder="+251 9XX XXX XXX"
              />
            </div>
            
            <div className="p-3 bg-orange-50 border border-orange-200 rounded-lg">
              <p className="text-sm text-orange-800">
                <AlertCircle className="w-4 h-4 inline mr-1" />
                <strong>Integration Pending:</strong> CBE Birr API integration is under development. 
                Your order will be marked as "Awaiting Verification".
              </p>
            </div>
          </div>
        );

      case 'card':
        return (
          <div className="mt-4 space-y-4">
            <div className="p-3 bg-orange-50 border border-orange-200 rounded-lg mb-4">
              <p className="text-sm text-orange-800">
                <AlertCircle className="w-4 h-4 inline mr-1" />
                <strong>Gateway Integration Pending:</strong> Secure payment gateway integration (Stripe/PayPal) 
                is under development. Test orders will be awaiting verification.
              </p>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Cardholder Name *
              </label>
              <input
                type="text"
                name="cardName"
                required
                value={paymentDetails.cardName}
                onChange={handlePaymentDetailChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                placeholder="John Doe"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Card Number *
              </label>
              <input
                type="text"
                name="cardNumber"
                required
                value={paymentDetails.cardNumber}
                onChange={handlePaymentDetailChange}
                maxLength={16}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                placeholder="1234 5678 9012 3456"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Expiry Date *
                </label>
                <input
                  type="text"
                  name="cardExpiry"
                  required
                  value={paymentDetails.cardExpiry}
                  onChange={handlePaymentDetailChange}
                  placeholder="MM/YY"
                  maxLength={5}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  CVV *
                </label>
                <input
                  type="text"
                  name="cardCVV"
                  required
                  value={paymentDetails.cardCVV}
                  onChange={handlePaymentDetailChange}
                  maxLength={3}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                  placeholder="123"
                />
              </div>
            </div>
            
            <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-xs text-green-800">
                <CheckCircle className="w-3 h-3 inline mr-1" />
                Your card information is secure. We never store full card details.
              </p>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <StoreLayout>
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Checkout</h1>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              {/* Customer Information */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center gap-2 mb-4">
                  <User className="w-5 h-5 text-purple-600" />
                  <h2 className="text-xl font-semibold text-gray-900">Customer Information</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
                    <input type="text" name="name" required value={formData.name} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500" placeholder="John Doe" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email Address *</label>
                    <input type="email" name="email" required value={formData.email} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500" placeholder="john@example.com" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number *</label>
                    <input type="tel" name="phone" required value={formData.phone} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500" placeholder="+251 9XX XXX XXX" />
                  </div>
                </div>
              </div>

              {/* Shipping Address */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center gap-2 mb-4">
                  <MapPin className="w-5 h-5 text-purple-600" />
                  <h2 className="text-xl font-semibold text-gray-900">Shipping Address</h2>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Street Address *</label>
                    <input type="text" name="street" required value={formData.street} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500" placeholder="123 Main Street" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">City *</label>
                      <input type="text" name="city" required value={formData.city} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500" placeholder="Addis Ababa" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">State/Region *</label>
                      <input type="text" name="state" required value={formData.state} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500" placeholder="Addis Ababa" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">ZIP/Postal Code *</label>
                      <input type="text" name="zipCode" required value={formData.zipCode} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500" placeholder="1000" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Country *</label>
                      <input type="text" name="country" required value={formData.country} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500" placeholder="Ethiopia" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center gap-2 mb-4">
                  <CreditCard className="w-5 h-5 text-purple-600" />
                  <h2 className="text-xl font-semibold text-gray-900">Payment Method</h2>
                </div>
                
                <div className="space-y-3 mb-4">
                  {paymentMethods.map(method => (
                    <label 
                      key={method.id} 
                      className={`flex items-start p-4 border-2 rounded-lg cursor-pointer transition-all ${
                        formData.paymentMethod === method.id 
                          ? 'border-purple-500 bg-purple-50' 
                          : 'border-gray-200 hover:border-purple-300'
                      } ${!method.enabled ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        value={method.id}
                        checked={formData.paymentMethod === method.id}
                        onChange={handleChange}
                        disabled={!method.enabled}
                        className="mt-1 w-4 h-4 text-purple-600"
                      />
                      <div className="ml-3 flex-1">
                        <div className="flex items-center gap-2">
                          <method.icon className="w-5 h-5 text-gray-700" />
                          <span className="font-medium text-gray-900">{method.name}</span>
                          {method.requiresSetup && (
                            <span className="text-xs bg-orange-100 text-orange-800 px-2 py-0.5 rounded">Setup Required</span>
                          )}
                        </div>
                        <p className="text-sm text-gray-600 mt-1">{method.description}</p>
                      </div>
                    </label>
                  ))}
                </div>

                {/* Payment Instructions */}
                {renderPaymentInstructions()}
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 sticky top-24">
                <h2 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h2>
                <div className="space-y-3 mb-6 max-h-64 overflow-y-auto">
                  {cart.map(item => (
                    <div key={item._id} className="flex gap-3">
                      <img src={item.image || 'https://via.placeholder.com/60'} alt={item.name} className="w-16 h-16 object-cover rounded-lg border" />
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900 truncate">{item.name}</p>
                        <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                        <p className="text-sm font-semibold text-purple-600">${(item.price * item.quantity).toFixed(2)}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span className="font-semibold">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Shipping</span>
                    <span className="font-semibold text-green-600">FREE</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Tax (10%)</span>
                    <span className="font-semibold">${tax.toFixed(2)}</span>
                  </div>
                </div>
                <div className="border-t border-gray-200 pt-4 mb-6">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold text-gray-900">Total</span>
                    <span className="text-2xl font-bold text-purple-600">${total.toFixed(2)}</span>
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-purple-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      Processing...
                    </span>
                  ) : 'Place Order'}
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </StoreLayout>
  );
};

export default Checkout;
