import { useLocation, Link, useNavigate } from 'react-router-dom';
import { CheckCircle, Package, ArrowRight } from 'lucide-react';
import { useEffect } from 'react';
import StoreLayout from '../../components/store/StoreLayout';

const OrderSuccess = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { orderId, orderDetails } = location.state || {};

  useEffect(() => {
    if (!orderId) {
      navigate('/store');
    }
  }, [orderId, navigate]);

  if (!orderId) {
    return null;
  }

  return (
    <StoreLayout>
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8 text-center">
          {/* Success Icon */}
          <div className="mb-6">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>
          </div>

          {/* Success Message */}
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Order Placed Successfully!</h1>
          <p className="text-gray-600 mb-8">
            Thank you for your purchase. Your order has been confirmed and will be shipped soon.
          </p>

          {/* Order Details */}
          <div className="bg-purple-50 rounded-xl p-6 mb-8">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Package className="w-5 h-5 text-purple-600" />
              <h2 className="text-lg font-semibold text-gray-900">Order Details</h2>
            </div>

            <div className="space-y-3 text-left">
              <div className="flex justify-between py-2 border-b border-purple-100">
                <span className="text-gray-600 font-medium">Order Number:</span>
                <span className="font-bold text-purple-600">{orderId}</span>
              </div>

              {orderDetails && (
                <>
                  <div className="flex justify-between py-2 border-b border-purple-100">
                    <span className="text-gray-600 font-medium">Total Amount:</span>
                    <span className="font-bold text-gray-900">
                      ${orderDetails.totalAmount?.toFixed(2)}
                    </span>
                  </div>

                  <div className="flex justify-between py-2 border-b border-purple-100">
                    <span className="text-gray-600 font-medium">Items:</span>
                    <span className="font-medium text-gray-900">
                      {orderDetails.items?.length} item(s)
                    </span>
                  </div>

                  <div className="flex justify-between py-2">
                    <span className="text-gray-600 font-medium">Status:</span>
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold bg-green-100 text-green-700">
                      Confirmed
                    </span>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Email Confirmation Notice */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-8">
            <p className="text-sm text-blue-800">
              <span className="font-semibold">📧 Confirmation Email Sent</span>
              <br />
              A confirmation email with order details has been sent to your email address.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/store"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition-colors"
            >
              Continue Shopping
              <ArrowRight className="w-5 h-5" />
            </Link>
            
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:border-gray-400 hover:bg-gray-50 transition-colors"
            >
              View in Admin
            </Link>
          </div>

          {/* Additional Info */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <p className="text-sm text-gray-500">
              Need help? Contact our support team at{' '}
              <a href="mailto:support@shopadmin.com" className="text-purple-600 hover:text-purple-700 font-medium">
                support@shopadmin.com
              </a>
            </p>
          </div>
        </div>
      </div>
    </StoreLayout>
  );
};

export default OrderSuccess;
