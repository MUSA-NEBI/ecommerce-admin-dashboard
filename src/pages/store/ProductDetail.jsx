import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ShoppingCart, ArrowLeft, Plus, Minus } from 'lucide-react';
import { toast } from 'react-toastify';
import StoreLayout from '../../components/store/StoreLayout';
import { productAPI } from '../../services/productService';
import { useCart } from '../../contexts/CartContext';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      const response = await productAPI.getOne(id);
      // Handle response structure: { success: true, data: {...} }
      const productData = response.data?.data || response.data;
      setProduct(productData);
    } catch (error) {
      toast.error('Failed to load product');
      navigate('/store');
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    if (product.stock === 0) {
      toast.error('This product is out of stock');
      return;
    }
    if (quantity > product.stock) {
      toast.error(`Only ${product.stock} items available`);
      return;
    }
    addToCart(product, quantity);
    navigate('/store/cart');
  };

  const increaseQuantity = () => {
    if (quantity < product.stock) {
      setQuantity(quantity + 1);
    } else {
      toast.warning(`Only ${product.stock} items available`);
    }
  };

  const decreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  if (loading) {
    return (
      <StoreLayout>
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
        </div>
      </StoreLayout>
    );
  }

  if (!product) {
    return (
      <StoreLayout>
        <div className="text-center py-16">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Product not found</h2>
          <Link to="/store" className="text-purple-600 hover:text-purple-700 font-medium">
            Return to Shop
          </Link>
        </div>
      </StoreLayout>
    );
  }

  return (
    <StoreLayout>
      {/* Back Button */}
      <button
        onClick={() => navigate('/store')}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 font-medium"
      >
        <ArrowLeft className="w-5 h-5" />
        Back to Shop
      </button>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-6 lg:p-8">
          {/* Product Image */}
          <div className="relative">
            <div className="aspect-square bg-gray-100 rounded-xl overflow-hidden">
              <img 
                src={product.image || 'https://via.placeholder.com/600x600?text=No+Image'} 
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            {product.stock === 0 && (
              <div className="absolute top-4 left-4 bg-red-600 text-white px-4 py-2 rounded-lg font-bold">
                Out of Stock
              </div>
            )}
            {product.status === 'low_stock' && product.stock > 0 && (
              <div className="absolute top-4 left-4 bg-orange-500 text-white px-4 py-2 rounded-lg font-bold">
                Low Stock
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            <div className="flex-1">
              {/* Category */}
              <p className="text-sm font-medium text-purple-600 mb-2">
                {product.category?.name || 'Uncategorized'}
              </p>

              {/* Product Name */}
              <h1 className="text-3xl font-bold text-gray-900 mb-4">
                {product.name}
              </h1>

              {/* SKU */}
              <p className="text-sm text-gray-500 mb-4">
                SKU: <span className="font-mono font-medium">{product.sku}</span>
              </p>

              {/* Price */}
              <div className="mb-6">
                <span className="text-4xl font-bold text-purple-600">
                  ${product.price.toFixed(2)}
                </span>
              </div>

              {/* Stock Status */}
              <div className="mb-6">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-gray-700">Availability:</span>
                  {product.stock > 0 ? (
                    <span className="text-sm font-semibold text-green-600">
                      In Stock ({product.stock} available)
                    </span>
                  ) : (
                    <span className="text-sm font-semibold text-red-600">
                      Out of Stock
                    </span>
                  )}
                </div>
              </div>

              {/* Description */}
              {product.description && (
                <div className="mb-6">
                  <h3 className="text-sm font-semibold text-gray-900 mb-2">Description</h3>
                  <p className="text-gray-600 leading-relaxed">
                    {product.description}
                  </p>
                </div>
              )}
            </div>

            {/* Quantity Selector & Add to Cart */}
            {product.stock > 0 && (
              <div className="border-t border-gray-200 pt-6">
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-sm font-medium text-gray-700">Quantity:</span>
                  <div className="flex items-center border border-gray-300 rounded-lg">
                    <button
                      onClick={decreaseQuantity}
                      className="p-2 hover:bg-gray-100 transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="px-6 py-2 font-semibold text-gray-900 border-x border-gray-300">
                      {quantity}
                    </span>
                    <button
                      onClick={increaseQuantity}
                      className="p-2 hover:bg-gray-100 transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <button
                  onClick={handleAddToCart}
                  className="w-full bg-purple-600 text-white py-4 px-6 rounded-lg font-semibold text-lg hover:bg-purple-700 transition-colors flex items-center justify-center gap-2"
                >
                  <ShoppingCart className="w-5 h-5" />
                  Add to Cart - ${(product.price * quantity).toFixed(2)}
                </button>
              </div>
            )}

            {product.stock === 0 && (
              <div className="border-t border-gray-200 pt-6">
                <button
                  disabled
                  className="w-full bg-gray-300 text-gray-500 py-4 px-6 rounded-lg font-semibold text-lg cursor-not-allowed"
                >
                  Out of Stock
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </StoreLayout>
  );
};

export default ProductDetail;
