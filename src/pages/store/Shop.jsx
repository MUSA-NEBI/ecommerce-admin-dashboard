import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { toast } from 'react-toastify';
import StoreLayout from '../../components/store/StoreLayout';
import { productAPI } from '../../services/productService';
import { categoryAPI } from '../../services/categoryService';
import { useCart } from '../../contexts/CartContext';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

const Shop = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const { addToCart } = useCart();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [productsRes, categoriesRes] = await Promise.all([
        productAPI.getAll({ limit: 1000 }),
        categoryAPI.getAll({ limit: 1000 })
      ]);
      const productsData = Array.isArray(productsRes.data) ? productsRes.data : (productsRes.data?.data || []);
      const categoriesData = Array.isArray(categoriesRes.data) ? categoriesRes.data : (categoriesRes.data?.data || []);
      
      setProducts(productsData);
      setCategories(categoriesData);
    } catch (error) {
      toast.error('Failed to load products');
      console.error('Fetch error:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.sku?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !selectedCategory || product.category?._id === selectedCategory;
    const isActive = product.status === 'active' || product.status === 'low_stock';
    return matchesSearch && matchesCategory && isActive;
  });

  const handleAddToCart = (product) => {
    if (product.stock === 0) {
      toast.error('This product is out of stock');
      return;
    }
    addToCart(product, 1);
  };

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedCategory('');
  };

  if (loading) {
    return (
      <StoreLayout>
        <div className="d-flex align-items-center justify-content-center" style={{ minHeight: '400px' }}>
          <div className="spinner-border" role="status" style={{ width: '3rem', height: '3rem', color: '#8b5cf6' }}>
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </StoreLayout>
    );
  }

  return (
    <>
      <style>{`
        /* Store-specific styles - scoped to avoid conflicts with Admin */
        .store-page {
          background: #f9fafb;
          min-height: 100vh;
        }

        .store-hero {
          position: relative;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #8b5cf6 100%);
          border-radius: 24px;
          padding: 0;
          margin-bottom: 2rem;
          overflow: hidden;
          box-shadow: 0 20px 60px rgba(139, 92, 246, 0.3);
          min-height: 400px;
        }

        .hero-pattern {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          opacity: 0.1;
          background-image: 
            radial-gradient(circle at 20% 50%, rgba(255, 255, 255, 0.3) 0%, transparent 50%),
            radial-gradient(circle at 80% 80%, rgba(255, 255, 255, 0.2) 0%, transparent 50%);
        }

        .hero-content {
          position: relative;
          z-index: 2;
          padding: 4rem 3rem;
          display: flex;
          align-items: center;
          gap: 4rem;
        }

        .hero-text {
          flex: 1;
          max-width: 580px;
        }

        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(255, 255, 255, 0.2);
          backdrop-filter: blur(10px);
          padding: 0.5rem 1rem;
          border-radius: 50px;
          color: white;
          font-size: 0.875rem;
          font-weight: 600;
          margin-bottom: 1.5rem;
          border: 1px solid rgba(255, 255, 255, 0.3);
        }

        .hero-badge i {
          font-size: 1rem;
        }

        .store-hero h1 {
          font-size: 3.5rem;
          font-weight: 800;
          margin-bottom: 1.25rem;
          color: white !important;
          line-height: 1.1;
          letter-spacing: -0.02em;
        }

        .hero-gradient-text {
          background: linear-gradient(135deg, #ffffff 0%, #e9d5ff 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .store-hero p {
          color: rgba(255, 255, 255, 0.95);
          font-size: 1.25rem;
          margin-bottom: 2rem;
          line-height: 1.6;
          font-weight: 400;
        }

        .hero-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.75rem;
          background: white;
          color: #8b5cf6;
          padding: 1rem 2.5rem;
          border-radius: 12px;
          font-weight: 700;
          font-size: 1.125rem;
          text-decoration: none;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
          border: none;
          cursor: pointer;
        }

        .hero-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 15px 40px rgba(0, 0, 0, 0.3);
          color: #7c3aed;
        }

        .hero-btn i {
          font-size: 1.25rem;
          transition: transform 0.3s ease;
        }

        .hero-btn:hover i {
          transform: translateX(4px);
        }

        .hero-stats {
          display: flex;
          gap: 2rem;
          margin-top: 2rem;
        }

        .hero-stat {
          display: flex;
          flex-direction: column;
        }

        .hero-stat-number {
          font-size: 2rem;
          font-weight: 800;
          color: white;
          line-height: 1;
          margin-bottom: 0.25rem;
        }

        .hero-stat-label {
          font-size: 0.875rem;
          color: rgba(255, 255, 255, 0.8);
          font-weight: 500;
        }

        .hero-image {
          flex: 1;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem 2rem 0 0;
        }

        .hero-image-wrapper {
          position: relative;
          width: 100%;
          max-width: 500px;
          height: 380px;
        }

        .hero-product-card {
          position: absolute;
          background: white;
          border-radius: 20px;
          padding: 1.5rem;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15);
          transition: transform 0.3s ease;
        }

        .hero-product-card:hover {
          transform: translateY(-5px);
        }

        .hero-product-card-1 {
          top: 20px;
          right: 40px;
          width: 240px;
          z-index: 3;
          animation: float 3s ease-in-out infinite;
        }

        .hero-product-card-2 {
          bottom: 40px;
          left: 20px;
          width: 200px;
          z-index: 2;
          animation: float 3s ease-in-out infinite 1.5s;
        }

        .hero-product-img {
          width: 100%;
          height: 160px;
          object-fit: cover;
          border-radius: 12px;
          margin-bottom: 1rem;
          background: linear-gradient(135deg, #f3f4f6, #e5e7eb);
        }

        .hero-product-img-sm {
          height: 120px;
        }

        .hero-product-title {
          font-size: 1rem;
          font-weight: 700;
          color: #1f2937;
          margin-bottom: 0.5rem;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .hero-product-price {
          font-size: 1.25rem;
          font-weight: 800;
          color: #8b5cf6;
        }

        .hero-floating-icon {
          position: absolute;
          width: 60px;
          height: 60px;
          background: rgba(255, 255, 255, 0.95);
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
          animation: float 2s ease-in-out infinite;
        }

        .hero-floating-icon i {
          font-size: 1.75rem;
          color: #8b5cf6;
        }

        .hero-floating-icon-1 {
          top: 50px;
          left: 0;
          animation-delay: 0s;
        }

        .hero-floating-icon-2 {
          bottom: 80px;
          right: 0;
          animation-delay: 1s;
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        .hero-decorative-circle {
          position: absolute;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.1);
          animation: pulse 4s ease-in-out infinite;
        }

        .hero-circle-1 {
          width: 300px;
          height: 300px;
          top: -100px;
          right: -50px;
        }

        .hero-circle-2 {
          width: 200px;
          height: 200px;
          bottom: -50px;
          left: 100px;
          animation-delay: 2s;
        }

        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
            opacity: 0.1;
          }
          50% {
            transform: scale(1.1);
            opacity: 0.15;
          }
        }

        /* Category Shortcuts Section */
        .category-shortcuts {
          margin-bottom: 2.5rem;
        }

        .category-shortcuts-title {
          font-size: 1.75rem;
          font-weight: 700;
          color: #1f2937;
          margin-bottom: 1.5rem;
          text-align: center;
        }

        .categories-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.25rem;
        }

        .category-card {
          background: white;
          border: 2px solid #e5e7eb;
          border-radius: 16px;
          overflow: hidden;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          height: 240px;
          display: flex;
          flex-direction: column;
        }

        .category-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(180deg, transparent 0%, rgba(0, 0, 0, 0.7) 100%);
          opacity: 0;
          transition: opacity 0.3s ease;
          z-index: 1;
        }

        .category-card:hover::before {
          opacity: 1;
        }

        .category-card:hover {
          transform: translateY(-4px);
          border-color: #8b5cf6;
          box-shadow: 0 12px 24px rgba(139, 92, 246, 0.15);
        }

        .category-card.active {
          border-color: #7c3aed;
          box-shadow: 0 8px 20px rgba(139, 92, 246, 0.3);
        }

        .category-card.active::before {
          opacity: 0.4;
          background: linear-gradient(180deg, rgba(139, 92, 246, 0.1) 0%, rgba(124, 58, 237, 0.6) 100%);
        }

        .category-image {
          width: 100%;
          height: 160px;
          object-fit: cover;
          transition: transform 0.3s ease;
        }

        .category-card:hover .category-image {
          transform: scale(1.1);
        }

        .category-info {
          position: relative;
          z-index: 2;
          padding: 1rem 1.25rem;
          background: white;
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: center;
          transition: all 0.3s ease;
        }

        .category-card:hover .category-info {
          background: rgba(255, 255, 255, 0.98);
        }

        .category-card.active .category-info {
          background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%);
        }

        .category-name {
          position: relative;
          z-index: 2;
          font-size: 1.125rem;
          font-weight: 600;
          color: #1f2937;
          margin-bottom: 0.375rem;
          transition: color 0.3s ease;
          text-align: center;
        }

        .category-card.active .category-name {
          color: white;
        }

        .category-count {
          position: relative;
          z-index: 2;
          font-size: 0.875rem;
          color: #6b7280;
          transition: color 0.3s ease;
          text-align: center;
        }

        .category-card.active .category-count {
          color: rgba(255, 255, 255, 0.9);
        }

        .search-toolbar {
          background: white;
          border-radius: 16px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
          padding: 1.25rem;
          margin-bottom: 1.5rem;
          border: 1px solid #e5e7eb;
        }

        .search-input-wrapper {
          position: relative;
          flex: 1;
          min-width: 0;
        }

        .search-icon {
          position: absolute;
          left: 18px;
          top: 50%;
          transform: translateY(-50%);
          color: #9ca3af;
          font-size: 1.2rem;
          pointer-events: none;
          z-index: 2;
        }

        .search-input {
          height: 52px;
          padding-left: 3.5rem;
          padding-right: 3rem;
          border: 2px solid #e5e7eb;
          border-radius: 12px;
          font-size: 1rem;
          transition: all 0.3s ease;
          background-color: #fafafa;
          width: 100%;
          color: #1f2937;
        }

        .search-input:focus {
          background-color: white;
          border-color: #8b5cf6;
          box-shadow: 0 0 0 4px rgba(139, 92, 246, 0.1);
          outline: none;
        }

        .search-input::placeholder {
          color: #9ca3af;
        }

        .clear-search {
          position: absolute;
          right: 12px;
          top: 50%;
          transform: translateY(-50%);
          background: #e5e7eb;
          border: none;
          border-radius: 50%;
          width: 28px;
          height: 28px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          color: #6b7280;
          transition: all 0.2s ease;
          padding: 0;
          z-index: 2;
        }

        .clear-search:hover {
          background: #d1d5db;
          color: #374151;
        }

        .filter-select {
          height: 52px;
          padding: 0 2.5rem 0 3rem;
          border: 2px solid #e5e7eb;
          border-radius: 12px;
          font-size: 1rem;
          background-color: #fafafa;
          transition: all 0.3s ease;
          cursor: pointer;
          appearance: none;
          color: #1f2937;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='%239ca3af' viewBox='0 0 16 16'%3E%3Cpath d='M7.247 11.14L2.451 5.658C1.885 5.013 2.345 4 3.204 4h9.592a1 1 0 0 1 .753 1.659l-4.796 5.48a1 1 0 0 1-1.506 0z'/%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 1rem center;
          background-size: 14px;
        }

        .filter-select:focus {
          background-color: white;
          border-color: #8b5cf6;
          box-shadow: 0 0 0 4px rgba(139, 92, 246, 0.1);
          outline: none;
        }

        .filter-icon-wrapper {
          position: absolute;
          left: 14px;
          top: 50%;
          transform: translateY(-50%);
          color: #9ca3af;
          font-size: 1.1rem;
          pointer-events: none;
        }

        .select-wrapper {
          position: relative;
          min-width: 200px;
        }

        .btn-clear-filters {
          height: 52px;
          padding: 0 1.5rem;
          border: 2px solid #e5e7eb;
          border-radius: 12px;
          background: white;
          color: #6b7280;
          font-weight: 600;
          font-size: 0.95rem;
          transition: all 0.2s ease;
          white-space: nowrap;
        }

        .btn-clear-filters:hover {
          background: #f9fafb;
          border-color: #d1d5db;
          color: #374151;
        }

        .results-count {
          color: #6b7280;
          font-size: 0.95rem;
          margin-bottom: 1.5rem;
        }

        .results-count span {
          font-weight: 700;
          color: #1f2937;
        }

        /* Product Grid */
        .products-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.5rem;
          margin-bottom: 3rem;
        }

        @media (max-width: 1199px) {
          .products-grid {
            grid-template-columns: repeat(3, 1fr);
            gap: 1.25rem;
          }
        }

        @media (max-width: 991px) {
          .products-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 1.25rem;
          }
        }

        @media (max-width: 575px) {
          .products-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 1rem;
          }
        }

        @media (max-width: 400px) {
          .products-grid {
            grid-template-columns: 1fr;
          }
        }

        /* Improved Product Card */
        .product-card {
          background: white;
          border-radius: 16px;
          overflow: hidden;
          border: 2px solid #f3f4f6;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          display: flex;
          flex-direction: column;
          height: 100%;
        }

        .product-card:hover {
          border-color: #e9d5ff;
          box-shadow: 0 12px 24px rgba(139, 92, 246, 0.15);
          transform: translateY(-4px);
        }

        /* Improved Product Image Container */
        .product-image-container {
          position: relative;
          width: 100%;
          height: 220px;
          background: linear-gradient(135deg, #fafafa 0%, #f3f4f6 100%);
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1rem;
        }

        .product-image {
          width: 100%;
          height: 100%;
          object-fit: contain;
          transition: transform 0.3s ease;
        }

        .product-card:hover .product-image {
          transform: scale(1.08);
        }

        .product-badge {
          position: absolute;
          top: 0.75rem;
          right: 0.75rem;
          padding: 0.375rem 0.875rem;
          border-radius: 20px;
          font-size: 0.75rem;
          font-weight: 700;
          backdrop-filter: blur(8px);
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        }

        .badge-low-stock {
          background: rgba(249, 115, 22, 0.95);
          color: white;
        }

        .product-overlay {
          position: absolute;
          inset: 0;
          background: rgba(0, 0, 0, 0.6);
          backdrop-filter: blur(2px);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .out-of-stock-badge {
          background: #ef4444;
          color: white;
          padding: 0.625rem 1.25rem;
          border-radius: 12px;
          font-weight: 700;
          font-size: 0.875rem;
          box-shadow: 0 4px 12px rgba(239, 68, 68, 0.3);
        }

        /* Improved Product Info */
        .product-info {
          padding: 1.25rem;
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .product-name {
          font-size: 1rem;
          font-weight: 600;
          color: #1f2937;
          line-height: 1.4;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
          text-decoration: none;
          transition: color 0.2s ease;
          min-height: 2.8em;
        }

        .product-name:hover {
          color: #8b5cf6;
        }

        .product-category {
          font-size: 0.875rem;
          color: #9ca3af;
          font-weight: 500;
          display: flex;
          align-items: center;
          gap: 0.375rem;
        }

        .product-category i {
          font-size: 0.75rem;
        }

        .product-rating {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.875rem;
          color: #f59e0b;
          margin-bottom: 0.25rem;
        }

        .product-rating i {
          font-size: 1rem;
        }

        .product-rating-text {
          color: #6b7280;
          font-weight: 500;
        }

        .product-price-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: auto;
          padding-top: 0.75rem;
          border-top: 1px solid #f3f4f6;
        }

        .product-price {
          font-size: 1.5rem;
          font-weight: 800;
          background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .product-stock {
          font-size: 0.8rem;
          color: #6b7280;
          font-weight: 500;
          display: flex;
          align-items: center;
          gap: 0.25rem;
        }

        .product-stock i {
          font-size: 0.75rem;
        }

        .product-stock.in-stock {
          color: #10b981;
        }

        .product-stock.low-stock {
          color: #f97316;
        }

        /* Improved Add to Cart Button */
        .btn-add-cart {
          width: 100%;
          padding: 0.875rem 1.25rem;
          border-radius: 12px;
          font-weight: 700;
          font-size: 0.9375rem;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.625rem;
          border: none;
          cursor: pointer;
          margin-top: 0.75rem;
        }

        .btn-add-cart.primary {
          background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%);
          color: white;
          box-shadow: 0 4px 12px rgba(139, 92, 246, 0.3);
        }

        .btn-add-cart.primary:hover {
          background: linear-gradient(135deg, #7c3aed 0%, #6d28d9 100%);
          box-shadow: 0 6px 16px rgba(139, 92, 246, 0.4);
          transform: translateY(-2px);
        }

        .btn-add-cart.primary:active {
          transform: translateY(0);
          box-shadow: 0 2px 8px rgba(139, 92, 246, 0.3);
        }

        .btn-add-cart.disabled {
          background: #e5e7eb;
          color: #9ca3af;
          cursor: not-allowed;
          box-shadow: none;
        }

        .btn-add-cart.disabled:hover {
          transform: none;
          box-shadow: none;
        }

        .btn-add-cart i {
          font-size: 1.125rem;
        }

        /* Shopping Benefits Section */
        .shopping-benefits {
          margin-top: 4rem;
          margin-bottom: 3rem;
          padding: 3rem 2rem;
          background: linear-gradient(135deg, #faf5ff 0%, #f5f3ff 100%);
          border-radius: 20px;
          border: 1px solid #e9d5ff;
        }

        .benefits-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 2rem;
          max-width: 1200px;
          margin: 0 auto;
        }

        .benefit-card {
          text-align: center;
          padding: 1.5rem 1rem;
          background: white;
          border-radius: 16px;
          border: 2px solid transparent;
          transition: all 0.3s ease;
          cursor: default;
        }

        .benefit-card:hover {
          border-color: #e9d5ff;
          transform: translateY(-4px);
          box-shadow: 0 8px 20px rgba(139, 92, 246, 0.1);
        }

        .benefit-icon {
          width: 64px;
          height: 64px;
          margin: 0 auto 1.25rem;
          background: linear-gradient(135deg, #f3e8ff 0%, #e9d5ff 100%);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
        }

        .benefit-card:hover .benefit-icon {
          background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%);
          transform: scale(1.1);
        }

        .benefit-icon i {
          font-size: 1.75rem;
          color: #8b5cf6;
          transition: color 0.3s ease;
        }

        .benefit-card:hover .benefit-icon i {
          color: white;
        }

        .benefit-title {
          font-size: 1.125rem;
          font-weight: 700;
          color: #1f2937;
          margin-bottom: 0.5rem;
        }

        .benefit-description {
          font-size: 0.875rem;
          color: #6b7280;
          line-height: 1.5;
          margin: 0;
        }

        @media (max-width: 991px) {
          .benefits-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 1.5rem;
          }

          .shopping-benefits {
            padding: 2.5rem 1.5rem;
            margin-top: 3rem;
          }
        }

        @media (max-width: 575px) {
          .benefits-grid {
            grid-template-columns: 1fr;
            gap: 1.25rem;
          }

          .shopping-benefits {
            padding: 2rem 1rem;
            margin-top: 2.5rem;
            border-radius: 16px;
          }

          .benefit-card {
            padding: 1.25rem 1rem;
          }

          .benefit-icon {
            width: 56px;
            height: 56px;
          }

          .benefit-icon i {
            font-size: 1.5rem;
          }

          .benefit-title {
            font-size: 1rem;
          }

          .benefit-description {
            font-size: 0.8125rem;
          }
        }
          color: white;
        }

        .btn-add-cart-primary:hover {
          background: #7c3aed;
        }

        .btn-add-cart-disabled {
          background: #e5e7eb;
          color: #9ca3af;
          cursor: not-allowed;
        }

        /* Empty State */
        .empty-state {
          text-align: center;
          padding: 4rem 1rem;
        }

        .empty-state-icon {
          width: 4rem;
          height: 4rem;
          color: #d1d5db;
          margin: 0 auto 1rem;
        }

        .empty-state-title {
          font-size: 1.5rem;
          font-weight: 600;
          color: #374151;
          margin-bottom: 0.5rem;
        }

        .empty-state-text {
          color: #6b7280;
        }

        @media (max-width: 768px) {
          .search-toolbar {
            padding: 1rem;
          }

          .select-wrapper {
            min-width: 150px;
          }

          .search-input::placeholder {
            font-size: 0.9rem;
          }

          .btn-clear-filters {
            padding: 0 1rem;
            font-size: 0.9rem;
          }

          .store-hero {
            min-height: 500px;
          }

          .hero-content {
            flex-direction: column;
            gap: 2rem;
            padding: 3rem 2rem;
          }

          .hero-text {
            max-width: 100%;
          }

          .store-hero h1 {
            font-size: 2.5rem;
          }

          .store-hero p {
            font-size: 1.125rem;
          }

          .hero-stats {
            gap: 1.5rem;
          }

          .hero-stat-number {
            font-size: 1.5rem;
          }

          .hero-image {
            padding: 0;
            height: 300px;
          }

          .hero-image-wrapper {
            height: 100%;
            max-width: 400px;
          }

          .hero-product-card-1 {
            width: 180px;
            right: 20px;
            top: 10px;
          }

          .hero-product-card-2 {
            width: 160px;
            left: 10px;
            bottom: 20px;
          }

          .hero-product-img {
            height: 120px;
          }

          .hero-product-img-sm {
            height: 100px;
          }

          .hero-floating-icon {
            width: 50px;
            height: 50px;
          }

          .hero-floating-icon i {
            font-size: 1.5rem;
          }

          .product-image-container {
            height: 220px;
          }

          /* Category Shortcuts Responsive */
          .categories-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 1rem;
          }

          .category-card {
            height: 200px;
          }

          .category-image {
            height: 130px;
          }

          .category-info {
            padding: 0.875rem 1rem;
          }

          .category-name {
            font-size: 1rem;
          }

          .category-shortcuts-title {
            font-size: 1.5rem;
          }

          .category-icon {
            width: 70px;
            height: 70px;
          }

          .category-icon i {
            font-size: 2.25rem;
          }
        }

        @media (max-width: 576px) {
          .filter-select {
            padding-left: 2.5rem;
          }

          .select-wrapper {
            min-width: auto;
            width: 100%;
          }

          .store-hero {
            min-height: 550px;
            border-radius: 16px;
          }

          .hero-content {
            padding: 2.5rem 1.5rem;
          }

          .store-hero h1 {
            font-size: 2rem;
          }

          .store-hero p {
            font-size: 1rem;
            margin-bottom: 1.5rem;
          }

          .hero-btn {
            padding: 0.875rem 2rem;
            font-size: 1rem;
            width: 100%;
            justify-content: center;
          }

          .hero-stats {
            flex-wrap: wrap;
            gap: 1rem;
          }

          .hero-badge {
            font-size: 0.8rem;
            padding: 0.4rem 0.875rem;
          }

          .hero-image-wrapper {
            max-width: 320px;
          }

          .hero-product-card-1 {
            width: 150px;
            padding: 1rem;
          }

          .hero-product-card-2 {
            width: 130px;
            padding: 1rem;
          }

          .hero-product-title {
            font-size: 0.875rem;
          }

          .hero-product-price {
            font-size: 1.125rem;
          }

          .hero-circle-1,
          .hero-circle-2 {
            display: none;
          }

          /* Category Shortcuts Mobile */
          .categories-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 0.875rem;
          }

          .category-card {
            height: 180px;
          }

          .category-image {
            height: 110px;
          }

          .category-info {
            padding: 0.75rem 0.875rem;
          }

          .category-icon {
            width: 60px;
            height: 60px;
          }

          .category-icon i {
            font-size: 2rem;
          }

          .category-name {
            font-size: 0.95rem;
          }

          .category-count {
            font-size: 0.8rem;
          }

          .category-shortcuts-title {
            font-size: 1.375rem;
            margin-bottom: 1.25rem;
          }

          /* Product Cards Mobile */
          .product-image-container {
            height: 180px;
            padding: 0.75rem;
          }

          .product-info {
            padding: 1rem;
            gap: 0.5rem;
          }

          .product-name {
            font-size: 0.95rem;
            min-height: 2.6em;
          }

          .product-category {
            font-size: 0.8rem;
          }

          .product-rating {
            font-size: 0.8rem;
          }

          .product-price {
            font-size: 1.375rem;
          }

          .product-stock {
            font-size: 0.75rem;
          }

          .btn-add-cart {
            padding: 0.75rem 1rem;
            font-size: 0.875rem;
            margin-top: 0.5rem;
          }

          .btn-add-cart i {
            font-size: 1rem;
          }
        }
      `}</style>

      <StoreLayout>
        <div className="store-page">
          {/* Premium Hero Section */}
          <div className="store-hero">
            {/* Background Pattern */}
            <div className="hero-pattern"></div>
            
            {/* Decorative Circles */}
            <div className="hero-decorative-circle hero-circle-1"></div>
            <div className="hero-decorative-circle hero-circle-2"></div>

            <div className="hero-content">
              {/* Left Content */}
              <div className="hero-text">
                <div className="hero-badge">
                  <i className="bi bi-lightning-charge-fill"></i>
                  <span>Premium Quality Products</span>
                </div>
                
                <h1>
                  Discover Your <br />
                  <span className="hero-gradient-text">Next Favorite</span>
                </h1>
                
                <p>
                  Explore quality products at great prices, all in one place. 
                  From electronics to everyday essentials.
                </p>
                
                <button 
                  className="hero-btn"
                  onClick={() => {
                    document.getElementById('products-section')?.scrollIntoView({ 
                      behavior: 'smooth',
                      block: 'start'
                    });
                  }}
                >
                  <span>Shop Now</span>
                  <i className="bi bi-arrow-right"></i>
                </button>

                <div className="hero-stats">
                  <div className="hero-stat">
                    <div className="hero-stat-number">{products.length}+</div>
                    <div className="hero-stat-label">Products</div>
                  </div>
                  <div className="hero-stat">
                    <div className="hero-stat-number">{categories.length}+</div>
                    <div className="hero-stat-label">Categories</div>
                  </div>
                  <div className="hero-stat">
                    <div className="hero-stat-number">4.9</div>
                    <div className="hero-stat-label">Rating</div>
                  </div>
                </div>
              </div>

              {/* Right Image Area */}
              <div className="hero-image">
                <div className="hero-image-wrapper">
                  {/* Floating Icons */}
                  <div className="hero-floating-icon hero-floating-icon-1">
                    <i className="bi bi-cart-check-fill"></i>
                  </div>
                  <div className="hero-floating-icon hero-floating-icon-2">
                    <i className="bi bi-gift-fill"></i>
                  </div>

                  {/* Product Cards with real data */}
                  {filteredProducts.length > 0 && (
                    <>
                      {filteredProducts[0] && (
                        <div className="hero-product-card hero-product-card-1">
                          <img 
                            src={filteredProducts[0].image} 
                            alt={filteredProducts[0].name}
                            className="hero-product-img"
                            onError={(e) => {
                              e.target.src = 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop';
                            }}
                          />
                          <div className="hero-product-title">{filteredProducts[0].name}</div>
                          <div className="hero-product-price">${filteredProducts[0].price}</div>
                        </div>
                      )}
                      
                      {filteredProducts[1] && (
                        <div className="hero-product-card hero-product-card-2">
                          <img 
                            src={filteredProducts[1].image} 
                            alt={filteredProducts[1].name}
                            className="hero-product-img hero-product-img-sm"
                            onError={(e) => {
                              e.target.src = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop';
                            }}
                          />
                          <div className="hero-product-title">{filteredProducts[1].name}</div>
                          <div className="hero-product-price">${filteredProducts[1].price}</div>
                        </div>
                      )}
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Category Shortcuts */}
          <div className="category-shortcuts">
            <h2 className="category-shortcuts-title">Shop by Category</h2>
            <div className="categories-grid">
              {/* All Products */}
              <div 
                className={`category-card ${!selectedCategory ? 'active' : ''}`}
                onClick={() => setSelectedCategory('')}
              >
                <img 
                  src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=600&h=400&fit=crop"
                  alt="All Products"
                  className="category-image"
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=600&h=400&fit=crop';
                  }}
                />
                <div className="category-info">
                  <div className="category-name">All Products</div>
                  <div className="category-count">{products.length} items</div>
                </div>
              </div>

              {/* Dynamic Categories from Database with Images */}
              {categories.map((category) => {
                const categoryProducts = products.filter(p => p.category?._id === category._id);
                const isActive = selectedCategory === category._id;
                
                // Enhanced image mapping based on category name with high-quality images
                const getCategoryImage = (name) => {
                  const nameLower = name.toLowerCase();
                  
                  // Books - Reading, library, bookshelf
                  if (nameLower.includes('book')) {
                    return 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=600&h=400&fit=crop';
                  }
                  
                  // Clothing - Fashion, apparel, clothing racks
                  if (nameLower.includes('cloth') || nameLower.includes('fashion') || nameLower.includes('apparel')) {
                    return 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=600&h=400&fit=crop';
                  }
                  
                  // Electronics - Gadgets, phones, tech devices
                  if (nameLower.includes('electronic') || nameLower.includes('tech') || nameLower.includes('gadget')) {
                    return 'https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=600&h=400&fit=crop';
                  }
                  
                  // Home & Living - Furniture, home decor, plants, interior
                  if (nameLower.includes('home') || nameLower.includes('living') || nameLower.includes('furniture') || nameLower.includes('decor') || nameLower.includes('garden')) {
                    return 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=600&h=400&fit=crop';
                  }
                  
                  // Sports - Sports equipment, fitness, athletic gear
                  if (nameLower.includes('sport') || nameLower.includes('fitness') || nameLower.includes('athletic')) {
                    return 'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=600&h=400&fit=crop';
                  }
                  
                  // Toys - Children's toys, playful items
                  if (nameLower.includes('toy') || nameLower.includes('kid') || nameLower.includes('child')) {
                    return 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=600&h=400&fit=crop';
                  }
                  
                  // Food & Beverages
                  if (nameLower.includes('food') || nameLower.includes('beverage') || nameLower.includes('drink')) {
                    return 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&h=400&fit=crop';
                  }
                  
                  // Beauty & Personal Care
                  if (nameLower.includes('beauty') || nameLower.includes('cosmetic') || nameLower.includes('makeup')) {
                    return 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&h=400&fit=crop';
                  }
                  
                  // Jewelry & Accessories
                  if (nameLower.includes('jewelry') || nameLower.includes('accessory') || nameLower.includes('accessories')) {
                    return 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&h=400&fit=crop';
                  }
                  
                  // Automotive
                  if (nameLower.includes('auto') || nameLower.includes('car') || nameLower.includes('vehicle')) {
                    return 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=600&h=400&fit=crop';
                  }
                  
                  // Pet Supplies
                  if (nameLower.includes('pet') || nameLower.includes('animal')) {
                    return 'https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=600&h=400&fit=crop';
                  }
                  
                  // Music & Instruments
                  if (nameLower.includes('music') || nameLower.includes('instrument')) {
                    return 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=600&h=400&fit=crop';
                  }
                  
                  // Art & Craft
                  if (nameLower.includes('art') || nameLower.includes('craft')) {
                    return 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600&h=400&fit=crop';
                  }
                  
                  // Office & Stationery
                  if (nameLower.includes('office') || nameLower.includes('stationery')) {
                    return 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=600&h=400&fit=crop';
                  }
                  
                  // Default - Shopping bags and retail
                  return 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=600&h=400&fit=crop';
                };

                return (
                  <div 
                    key={category._id}
                    className={`category-card ${isActive ? 'active' : ''}`}
                    onClick={() => setSelectedCategory(category._id)}
                  >
                    <img 
                      src={getCategoryImage(category.name)}
                      alt={category.name}
                      className="category-image"
                      onError={(e) => {
                        e.target.src = 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=600&h=400&fit=crop';
                      }}
                    />
                    <div className="category-info">
                      <div className="category-name">{category.name}</div>
                      <div className="category-count">{categoryProducts.length} items</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Search and Filter Toolbar */}
          <div className="search-toolbar">
            <div className="row g-3 align-items-center">
              <div className="col-12 col-md-6 col-lg-7">
                <div className="search-input-wrapper">
                  <i className="bi bi-search search-icon"></i>
                  <input
                    type="text"
                    className="search-input"
                    placeholder="Search products by name, SKU, or keyword..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                  {searchTerm && (
                    <button
                      className="clear-search"
                      onClick={() => setSearchTerm('')}
                      type="button"
                    >
                      <i className="bi bi-x" style={{ fontSize: '1.2rem' }}></i>
                    </button>
                  )}
                </div>
              </div>

              <div className="col-12 col-sm-7 col-md-4 col-lg-3">
                <div className="select-wrapper">
                  <i className="bi bi-funnel filter-icon-wrapper"></i>
                  <select
                    className="filter-select"
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                  >
                    <option value="">All Categories</option>
                    {categories.map(cat => (
                      <option key={cat._id} value={cat._id}>{cat.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              {(searchTerm || selectedCategory) && (
                <div className="col-12 col-sm-5 col-md-2 col-lg-2">
                  <button className="btn-clear-filters w-100" onClick={clearFilters} type="button">
                    <i className="bi bi-x-circle me-1"></i>
                    Clear
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Results Count */}
          <div className="results-count">
            Showing <span>{filteredProducts.length}</span> {filteredProducts.length === 1 ? 'product' : 'products'}
          </div>

          {/* Products Grid */}
          <div id="products-section">
          {filteredProducts.length === 0 ? (
            <div className="empty-state">
              <ShoppingCart className="empty-state-icon" />
              <h3 className="empty-state-title">No products found</h3>
              <p className="empty-state-text">Try adjusting your filters or search terms</p>
            </div>
          ) : (
            <div className="products-grid">
              {filteredProducts.map(product => (
                <div key={product._id} className="product-card">
                  {/* Product Image */}
                  <Link to={`/store/product/${product._id}`} className="product-image-container">
                    <img 
                      src={product.image || 'https://via.placeholder.com/400x400?text=No+Image'} 
                      alt={product.name}
                      className="product-image"
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/400x400?text=No+Image';
                      }}
                    />
                    {product.stock === 0 && (
                      <div className="product-overlay">
                        <span className="out-of-stock-badge">Out of Stock</span>
                      </div>
                    )}
                    {product.status === 'low_stock' && product.stock > 0 && (
                      <div className="product-badge badge-low-stock">
                        Low Stock
                      </div>
                    )}
                  </Link>

                  {/* Product Info */}
                  <div className="product-info">
                    <Link to={`/store/product/${product._id}`} className="product-name">
                      {product.name}
                    </Link>
                    
                    <div className="product-category">
                      <i className="bi bi-tag"></i>
                      {product.category?.name || 'Uncategorized'}
                    </div>

                    {/* Rating (using 4.5 as default for demo) */}
                    <div className="product-rating">
                      <i className="bi bi-star-fill"></i>
                      <span>4.5</span>
                      <span className="product-rating-text">(120)</span>
                    </div>
                    
                    <div className="product-price-row">
                      <span className="product-price">${product.price.toFixed(2)}</span>
                      <span className={`product-stock ${
                        product.stock === 0 ? 'out-stock' : 
                        product.stock < 10 ? 'low-stock' : 
                        'in-stock'
                      }`}>
                        <i className="bi bi-box-seam"></i>
                        {product.stock === 0 ? 'Out' : product.stock < 10 ? `${product.stock} left` : 'In Stock'}
                      </span>
                    </div>

                    <button
                      onClick={() => handleAddToCart(product)}
                      disabled={product.stock === 0}
                      className={`btn-add-cart ${product.stock === 0 ? 'disabled' : 'primary'}`}
                    >
                      <i className="bi bi-cart-plus"></i>
                      {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
          </div>

          {/* Shopping Benefits Section */}
          <div className="shopping-benefits">
            <div className="benefits-grid">
              {/* Benefit 1: Free Shipping */}
              <div className="benefit-card">
                <div className="benefit-icon">
                  <i className="bi bi-truck"></i>
                </div>
                <h3 className="benefit-title">Free Shipping</h3>
                <p className="benefit-description">Free delivery on eligible orders</p>
              </div>

              {/* Benefit 2: Secure Payment */}
              <div className="benefit-card">
                <div className="benefit-icon">
                  <i className="bi bi-shield-check"></i>
                </div>
                <h3 className="benefit-title">Secure Payment</h3>
                <p className="benefit-description">Safe and secure checkout</p>
              </div>

              {/* Benefit 3: Easy Returns */}
              <div className="benefit-card">
                <div className="benefit-icon">
                  <i className="bi bi-arrow-repeat"></i>
                </div>
                <h3 className="benefit-title">Easy Returns</h3>
                <p className="benefit-description">Hassle-free returns</p>
              </div>

              {/* Benefit 4: Customer Support */}
              <div className="benefit-card">
                <div className="benefit-icon">
                  <i className="bi bi-headset"></i>
                </div>
                <h3 className="benefit-title">Customer Support</h3>
                <p className="benefit-description">We're here to help</p>
              </div>
            </div>
          </div>
        </div>
      </StoreLayout>
    </>
  );
};

export default Shop;
