import { useState, useEffect } from 'react';
import { AlertTriangle, PackageCheck, PackageX, Search, Download } from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import Table from '../components/common/Table';
import StatusBadge from '../components/common/StatusBadge';
import { productAPI } from '../services/productService';
import { toast } from 'react-toastify';

const Inventory = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [showRestockModal, setShowRestockModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [restockQuantity, setRestockQuantity] = useState('');
  const [restocking, setRestocking] = useState(false);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await productAPI.getAll({ limit: 1000 });
      const productsData = Array.isArray(response.data) ? response.data : (response.data?.data || []);
      setProducts(productsData);
    } catch (error) {
      toast.error('Failed to load products');
      console.error('Fetch error:', error);
    } finally {
      setLoading(false);
    }
  };

  const lowStockItems = products.filter(p => p.stock < 10 && p.stock > 0).length;
  const outOfStockItems = products.filter(p => p.stock === 0).length;
  const totalValue = products.reduce((sum, p) => sum + (p.price * p.stock), 0);

  const filteredProducts = products.filter(product => {
    const searchLower = searchTerm.toLowerCase();
    return (
      product.name?.toLowerCase().includes(searchLower) ||
      product.sku?.toLowerCase().includes(searchLower) ||
      product.category?.name?.toLowerCase().includes(searchLower)
    );
  });

  const criticalProducts = filteredProducts.filter(p => p.stock === 0 || p.stock < 10);
  const allProducts = filteredProducts;

  const handleRestockClick = (product) => {
    setSelectedProduct(product);
    setRestockQuantity('');
    setShowRestockModal(true);
  };

  const handleRestockSubmit = async () => {
    if (!restockQuantity || restockQuantity <= 0) {
      toast.error('Please enter a valid quantity');
      return;
    }

    try {
      setRestocking(true);
      await productAPI.restock(selectedProduct._id, parseInt(restockQuantity));
      toast.success(`Successfully restocked ${restockQuantity} units of ${selectedProduct.name}`);
      setShowRestockModal(false);
      setSelectedProduct(null);
      setRestockQuantity('');
      fetchProducts(); // Refresh the product list
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to restock product');
      console.error('Restock error:', error);
    } finally {
      setRestocking(false);
    }
  };

  const getNewStock = () => {
    if (!selectedProduct || !restockQuantity || restockQuantity <= 0) {
      return selectedProduct?.stock || 0;
    }
    return selectedProduct.stock + parseInt(restockQuantity);
  };

  const formatDate = (date) => {
    if (!date) return 'Never';
    return new Date(date).toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-full">
      <PageHeader
        title="Inventory Management"
        subtitle="Monitor and manage your stock levels"
        action={
          <button className="flex items-center gap-2 px-4 py-2 border border-[#2d3250] rounded-lg hover:bg-[#2d3250] transition-colors text-gray-300">
            <Download className="w-5 h-5" />
            Export Report
          </button>
        }
      />

      {/* Inventory Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
        <div className="bg-[#252941] rounded-xl shadow-lg border border-[#2d3250] p-4 sm:p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400 mb-1">Total Inventory Value</p>
              <p className="text-2xl font-bold text-white">${totalValue.toLocaleString()}</p>
            </div>
            <div className="p-3 bg-green-500/20 rounded-lg">
              <PackageCheck className="w-6 h-6 text-green-400" />
            </div>
          </div>
        </div>

        <div className="bg-[#252941] rounded-xl shadow-lg border border-[#2d3250] p-4 sm:p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400 mb-1">Low Stock Items</p>
              <p className="text-2xl font-bold text-yellow-400">{lowStockItems}</p>
            </div>
            <div className="p-3 bg-yellow-500/20 rounded-lg">
              <AlertTriangle className="w-6 h-6 text-yellow-400" />
            </div>
          </div>
        </div>

        <div className="bg-[#252941] rounded-xl shadow-lg border border-[#2d3250] p-4 sm:p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400 mb-1">Out of Stock</p>
              <p className="text-2xl font-bold text-red-400">{outOfStockItems}</p>
            </div>
            <div className="p-3 bg-red-500/20 rounded-lg">
              <PackageX className="w-6 h-6 text-red-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="bg-[#252941] rounded-xl shadow-lg border border-[#2d3250] p-4">
        <div className="flex items-center bg-[#1a1d2e] border border-[#2d3250] rounded-lg px-4 py-2">
          <Search className="w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search inventory..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="ml-2 bg-transparent outline-none text-sm w-full text-gray-300 placeholder-gray-500"
          />
        </div>
      </div>

      {/* Critical Stock Alerts */}
      {criticalProducts.length > 0 && (
        <div className="bg-red-500/20 border border-red-500/30 rounded-xl p-4">
          <div className="flex items-center gap-2 text-red-400">
            <AlertTriangle className="w-5 h-5" />
            <span className="font-medium">Stock Alerts: {criticalProducts.length} items need immediate attention</span>
          </div>
        </div>
      )}

      {/* Inventory Table - Critical Items */}
      {criticalProducts.length > 0 && (
        <div className="bg-[#252941] rounded-xl shadow-lg border border-[#2d3250] w-full overflow-hidden">
          <div className="px-4 sm:px-6 py-4 border-b border-[#2d3250]">
            <h3 className="text-lg font-semibold text-white">Critical Stock Items</h3>
          </div>
          <Table headers={['Product', 'SKU', 'Category', 'Stock', 'Status', 'Last Restocked', 'Actions']}>
            {criticalProducts.map((product) => (
              <tr key={product._id} className="hover:bg-[#2d3250] transition-colors">
                <td className="px-4 sm:px-6 py-3 sm:py-4 text-sm font-medium text-white">
                  {product.name}
                </td>
                <td className="px-4 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-sm text-gray-300">
                  {product.sku}
                </td>
                <td className="px-4 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-sm text-gray-300">
                  {product.category?.name || 'N/A'}
                </td>
                <td className="px-4 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-sm font-medium text-white">
                  {product.stock}
                </td>
                <td className="px-4 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-sm">
                  <StatusBadge status={product.status} />
                </td>
                <td className="px-4 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-sm text-gray-400">
                  {formatDate(product.lastRestocked)}
                </td>
                <td className="px-4 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-sm">
                  <button 
                    onClick={() => handleRestockClick(product)}
                    className="text-purple-400 hover:text-purple-300 font-medium transition-colors"
                  >
                    Restock
                  </button>
                </td>
              </tr>
            ))}
          </Table>
        </div>
      )}

      {/* All Products Inventory */}
      <div className="bg-[#252941] rounded-xl shadow-lg border border-[#2d3250] w-full overflow-hidden">
        <div className="px-4 sm:px-6 py-4 border-b border-[#2d3250]">
          <h3 className="text-lg font-semibold text-white">All Products</h3>
        </div>
        <Table headers={['Product', 'SKU', 'Category', 'Price', 'Stock', 'Status', 'Last Restocked', 'Actions']}>
          {allProducts.map((product) => (
            <tr key={product._id} className="hover:bg-[#2d3250] transition-colors">
              <td className="px-4 sm:px-6 py-3 sm:py-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-600/20 to-purple-500/20 border border-purple-500/30 flex items-center justify-center flex-shrink-0">
                    <span className="text-xs font-medium text-purple-400">
                      {product.name.substring(0, 2).toUpperCase()}
                    </span>
                  </div>
                  <span className="text-sm font-medium text-white">{product.name}</span>
                </div>
              </td>
              <td className="px-4 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-sm text-gray-300">
                {product.sku}
              </td>
              <td className="px-4 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-sm text-gray-300">
                {product.category?.name || 'N/A'}
              </td>
              <td className="px-4 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-sm font-medium text-white">
                ${product.price}
              </td>
              <td className="px-4 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-sm text-gray-300">
                {product.stock}
              </td>
              <td className="px-4 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-sm">
                <StatusBadge status={product.status} />
              </td>
              <td className="px-4 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-sm text-gray-400">
                {formatDate(product.lastRestocked)}
              </td>
              <td className="px-4 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-sm">
                <button 
                  onClick={() => handleRestockClick(product)}
                  className="text-purple-400 hover:text-purple-300 font-medium transition-colors"
                >
                  Restock
                </button>
              </td>
            </tr>
          ))}
        </Table>
      </div>

      {/* Restock Modal */}
      {showRestockModal && selectedProduct && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
            onClick={() => setShowRestockModal(false)}
          ></div>

          {/* Modal */}
          <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
            <div className="bg-[#252941] rounded-xl shadow-2xl border border-[#2d3250] w-full max-w-md">
              {/* Modal Header */}
              <div className="px-6 py-4 border-b border-[#2d3250]">
                <h3 className="text-xl font-semibold text-white">Restock Product</h3>
              </div>

              {/* Modal Body */}
              <div className="px-6 py-4 space-y-4">
                {/* Product Info */}
                <div className="bg-[#1a1d2e] rounded-lg p-4 border border-[#2d3250]">
                  <div className="space-y-2">
                    <div className="flex justify-between items-start">
                      <span className="text-sm text-gray-400">Product Name:</span>
                      <span className="text-sm font-medium text-white text-right">{selectedProduct.name}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-400">SKU:</span>
                      <span className="text-sm font-medium text-gray-300">{selectedProduct.sku}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-400">Current Stock:</span>
                      <span className="text-sm font-bold text-purple-400">{selectedProduct.stock} units</span>
                    </div>
                  </div>
                </div>

                {/* Quantity Input */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Quantity to Add *
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={restockQuantity}
                    onChange={(e) => setRestockQuantity(e.target.value)}
                    placeholder="Enter quantity"
                    className="w-full bg-[#1a1d2e] border border-[#2d3250] rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
                  />
                </div>

                {/* New Stock Preview */}
                {restockQuantity > 0 && (
                  <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-green-400">New Stock:</span>
                      <span className="text-lg font-bold text-green-400">{getNewStock()} units</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Modal Footer */}
              <div className="px-6 py-4 border-t border-[#2d3250] flex gap-3 justify-end">
                <button
                  onClick={() => setShowRestockModal(false)}
                  disabled={restocking}
                  className="px-4 py-2 border border-[#2d3250] rounded-lg text-gray-300 hover:bg-[#2d3250] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Cancel
                </button>
                <button
                  onClick={handleRestockSubmit}
                  disabled={restocking || !restockQuantity || restockQuantity <= 0}
                  className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  {restocking ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                      <span>Restocking...</span>
                    </>
                  ) : (
                    <span>Confirm Restock</span>
                  )}
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Inventory;
