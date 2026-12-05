import { useState, useEffect } from 'react';
import { Star, Search, Filter, X, Check, XCircle, ArrowLeft, User, Package, Calendar } from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import Table from '../components/common/Table';
import StatusBadge from '../components/common/StatusBadge';
import { reviewAPI } from '../services/reviewService';
import { toast } from 'react-toastify';

const Reviews = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [ratingFilter, setRatingFilter] = useState('all');
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [selectedReview, setSelectedReview] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [reviewToReject, setReviewToReject] = useState(null);

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    try {
      setLoading(true);
      const response = await reviewAPI.getAll({ limit: 1000 });
      if (response.success) {
        const reviewsData = response.data || [];
        setReviews(Array.isArray(reviewsData) ? reviewsData : []);
      } else {
        setReviews([]);
      }
    } catch (error) {
      console.error('Error fetching reviews:', error);
      toast.error('Failed to fetch reviews');
      setReviews([]);
    } finally {
      setLoading(false);
    }
  };

  const handleViewReview = async (reviewId) => {
    try {
      const response = await reviewAPI.getOne(reviewId);
      if (response.success) {
        setSelectedReview(response.data);
        setShowDetailModal(true);
      }
    } catch (error) {
      toast.error('Failed to load review details');
      console.error('Error fetching review:', error);
    }
  };

  const handleApprove = async (reviewId) => {
    try {
      const response = await reviewAPI.update(reviewId, { status: 'approved' });
      if (response.success) {
        toast.success('Review approved successfully');
        fetchReviews(); // Refresh the list and statistics
      }
    } catch (error) {
      toast.error('Failed to approve review');
      console.error('Error approving review:', error);
    }
  };

  const handleRejectClick = (review) => {
    setReviewToReject(review);
    setShowRejectModal(true);
  };

  const handleRejectConfirm = async () => {
    if (!reviewToReject) return;

    try {
      const response = await reviewAPI.update(reviewToReject._id, { status: 'rejected' });
      if (response.success) {
        toast.success('Review rejected successfully');
        setShowRejectModal(false);
        setReviewToReject(null);
        fetchReviews(); // Refresh the list and statistics
      }
    } catch (error) {
      toast.error('Failed to reject review');
      console.error('Error rejecting review:', error);
    }
  };

  const renderStars = (rating) => {
    return (
      <div className="flex gap-1">
        {[...Array(5)].map((_, index) => (
          <Star
            key={index}
            className={`w-4 h-4 ${
              index < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-600'
            }`}
          />
        ))}
      </div>
    );
  };

  const filteredReviews = Array.isArray(reviews)
    ? reviews.filter(review => {
        const matchesSearch = 
          review.product?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          review.customer?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          review.comment?.toLowerCase().includes(searchTerm.toLowerCase());
        
        const matchesStatus = statusFilter === 'all' || review.status === statusFilter;
        const matchesRating = ratingFilter === 'all' || review.rating === parseInt(ratingFilter);
        
        return matchesSearch && matchesStatus && matchesRating;
      })
    : [];

  // Calculate statistics from real data
  const averageRating = reviews.length > 0 
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1) 
    : '0.0';
  const totalReviews = reviews.length;
  const pendingReviews = reviews.filter(r => r.status === 'pending').length;

  const ReviewDetailModal = ({ review, onClose }) => {
    if (!review) return null;

    return (
      <>
        {/* Backdrop */}
        <div 
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40"
          onClick={onClose}
        ></div>

        {/* Modal Container */}
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="min-h-screen px-4 py-6 flex items-start justify-center">
            <div className="bg-[#252941] rounded-xl border border-[#2d3250] w-full max-w-3xl shadow-2xl my-8">
              {/* Header */}
              <div className="sticky top-0 z-10 bg-[#252941] px-6 py-4 border-b border-[#2d3250] rounded-t-xl">
                <button
                  onClick={onClose}
                  className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 border border-purple-500 rounded-lg text-white transition-colors mb-4"
                >
                  <ArrowLeft className="w-5 h-5" />
                  <span className="font-medium">Close</span>
                </button>
                <div className="text-center">
                  <h2 className="text-xl md:text-2xl font-bold text-white">Review Details</h2>
                  <p className="text-gray-400 text-sm mt-1">Submitted on {new Date(review.createdAt).toLocaleDateString('en-US', { 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}</p>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-6">
                {/* Status Badge */}
                <div className="flex justify-center">
                  <StatusBadge status={review.status} />
                </div>

                {/* Rating */}
                <div className="bg-[#1a1d2e] rounded-lg p-6 border border-[#2d3250] text-center">
                  <p className="text-sm text-gray-400 mb-2">Rating</p>
                  <div className="flex justify-center mb-2">
                    {renderStars(review.rating)}
                  </div>
                  <p className="text-3xl font-bold text-white">{review.rating}.0 / 5.0</p>
                </div>

                {/* Product & Customer Info */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-[#1a1d2e] rounded-lg p-4 border border-[#2d3250]">
                    <div className="flex items-start gap-3">
                      <Package className="w-5 h-5 text-purple-400 mt-1" />
                      <div className="flex-1">
                        <p className="text-xs text-gray-400 mb-1">Product</p>
                        <p className="text-white font-medium">{review.product?.name || 'Product deleted'}</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-[#1a1d2e] rounded-lg p-4 border border-[#2d3250]">
                    <div className="flex items-start gap-3">
                      <User className="w-5 h-5 text-blue-400 mt-1" />
                      <div className="flex-1">
                        <p className="text-xs text-gray-400 mb-1">Customer</p>
                        <p className="text-white font-medium">{review.customer?.name}</p>
                        <p className="text-sm text-gray-400">{review.customer?.email}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Review Comment */}
                <div className="bg-[#1a1d2e] rounded-lg p-4 border border-[#2d3250]">
                  <p className="text-xs text-gray-400 mb-2">Review Comment</p>
                  <p className="text-gray-200 leading-relaxed">{review.comment || 'No comment provided'}</p>
                </div>

                {/* Submission Date */}
                <div className="bg-[#1a1d2e] rounded-lg p-4 border border-[#2d3250]">
                  <div className="flex items-center gap-3">
                    <Calendar className="w-5 h-5 text-gray-400" />
                    <div>
                      <p className="text-xs text-gray-400 mb-1">Submission Date</p>
                      <p className="text-gray-200">
                        {new Date(review.createdAt).toLocaleString('en-US', { 
                          year: 'numeric', 
                          month: 'long', 
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Actions for pending reviews */}
                {review.status === 'pending' && (
                  <div className="flex gap-3 justify-center">
                    <button
                      onClick={() => {
                        handleApprove(review._id);
                        onClose();
                      }}
                      className="flex items-center gap-2 px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition-colors"
                    >
                      <Check className="w-5 h-5" />
                      Approve Review
                    </button>
                    <button
                      onClick={() => {
                        onClose();
                        handleRejectClick(review);
                      }}
                      className="flex items-center gap-2 px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition-colors"
                    >
                      <XCircle className="w-5 h-5" />
                      Reject Review
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </>
    );
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-400">Loading reviews...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-full">
      <PageHeader
        title="Reviews & Ratings"
        subtitle="Manage customer feedback and reviews"
      />

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
        <div className="bg-[#252941] rounded-xl shadow-lg border border-[#2d3250] p-4 sm:p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400 mb-1">Average Rating</p>
              <p className="text-3xl font-bold text-white">{averageRating}</p>
              <div className="mt-2">{renderStars(Math.round(parseFloat(averageRating)))}</div>
            </div>
            <div className="p-3 bg-yellow-500/20 rounded-lg">
              <Star className="w-6 h-6 text-yellow-400" />
            </div>
          </div>
        </div>

        <div className="bg-[#252941] rounded-xl shadow-lg border border-[#2d3250] p-4 sm:p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400 mb-1">Total Reviews</p>
              <p className="text-3xl font-bold text-white">{totalReviews}</p>
              <p className="text-sm text-gray-500 mt-2">All time</p>
            </div>
          </div>
        </div>

        <div className="bg-[#252941] rounded-xl shadow-lg border border-[#2d3250] p-4 sm:p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400 mb-1">Pending Reviews</p>
              <p className="text-3xl font-bold text-orange-400">{pendingReviews}</p>
              <p className="text-sm text-gray-500 mt-2">Awaiting approval</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-[#252941] rounded-xl shadow-lg border border-[#2d3250] p-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 flex items-center bg-[#1a1d2e] border border-[#2d3250] rounded-lg px-4 py-2">
            <Search className="w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by product, customer, or review text..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="ml-2 bg-transparent outline-none text-sm w-full text-gray-300 placeholder-gray-500"
            />
          </div>
          <button 
            onClick={() => setShowFilterModal(!showFilterModal)}
            className="flex items-center gap-2 px-4 py-2 border border-[#2d3250] rounded-lg hover:bg-[#2d3250] transition-colors text-gray-300"
          >
            <Filter className="w-5 h-5" />
            Filters
            {(statusFilter !== 'all' || ratingFilter !== 'all') && (
              <span className="bg-purple-600 text-white text-xs px-2 py-0.5 rounded-full">Active</span>
            )}
          </button>
        </div>

        {/* Filter Dropdown */}
        {showFilterModal && (
          <div className="mt-4 p-4 bg-[#1a1d2e] rounded-lg border border-[#2d3250] space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Status</label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full px-4 py-2 bg-[#252941] border border-[#2d3250] rounded-lg text-gray-300 outline-none focus:border-purple-500"
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="approved">Approved</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Rating</label>
              <select
                value={ratingFilter}
                onChange={(e) => setRatingFilter(e.target.value)}
                className="w-full px-4 py-2 bg-[#252941] border border-[#2d3250] rounded-lg text-gray-300 outline-none focus:border-purple-500"
              >
                <option value="all">All Ratings</option>
                <option value="5">5 Stars</option>
                <option value="4">4 Stars</option>
                <option value="3">3 Stars</option>
                <option value="2">2 Stars</option>
                <option value="1">1 Star</option>
              </select>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => {
                  setStatusFilter('all');
                  setRatingFilter('all');
                }}
                className="flex-1 px-4 py-2 bg-[#252941] border border-[#2d3250] rounded-lg text-gray-300 hover:bg-[#2d3250] transition-colors"
              >
                Clear Filters
              </button>
              <button
                onClick={() => setShowFilterModal(false)}
                className="flex-1 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors"
              >
                Apply
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Reviews Table */}
      <div className="bg-[#252941] rounded-xl shadow-lg border border-[#2d3250] w-full overflow-hidden">
        <Table headers={['Product', 'Customer', 'Rating', 'Review', 'Date', 'Status', 'Actions']}>
          {filteredReviews.length === 0 ? (
            <tr>
              <td colSpan="7" className="px-6 py-8 text-center text-gray-400">
                No reviews found
              </td>
            </tr>
          ) : (
            filteredReviews.map((review) => (
              <tr key={review._id} className="hover:bg-[#2d3250] transition-colors">
                <td className="px-4 sm:px-6 py-3 sm:py-4 text-sm font-medium text-white">
                  {review.product?.name || 'Deleted'}
                </td>
                <td className="px-4 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-sm text-gray-300">
                  {review.customer?.name}
                </td>
                <td className="px-4 sm:px-6 py-3 sm:py-4 whitespace-nowrap">
                  {renderStars(review.rating)}
                </td>
                <td className="px-4 sm:px-6 py-3 sm:py-4 text-sm text-gray-300 max-w-md truncate">
                  {review.comment || 'No comment'}
                </td>
                <td className="px-4 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-sm text-gray-400">
                  {new Date(review.createdAt).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric'
                  })}
                </td>
                <td className="px-4 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-sm">
                  <StatusBadge status={review.status} />
                </td>
                <td className="px-4 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-sm">
                  {review.status === 'pending' ? (
                    <div className="flex gap-2">
                      <button 
                        onClick={() => handleApprove(review._id)}
                        className="text-green-400 hover:text-green-300 font-medium transition-colors"
                      >
                        Approve
                      </button>
                      <button 
                        onClick={() => handleRejectClick(review)}
                        className="text-red-400 hover:text-red-300 font-medium transition-colors"
                      >
                        Reject
                      </button>
                    </div>
                  ) : (
                    <button 
                      onClick={() => handleViewReview(review._id)}
                      className="text-purple-400 hover:text-purple-300 font-medium transition-colors"
                    >
                      View
                    </button>
                  )}
                </td>
              </tr>
            ))
          )}
        </Table>
      </div>

      {/* Review Detail Modal */}
      {showDetailModal && (
        <ReviewDetailModal 
          review={selectedReview} 
          onClose={() => {
            setShowDetailModal(false);
            setSelectedReview(null);
          }} 
        />
      )}

      {/* Reject Confirmation Modal */}
      {showRejectModal && (
        <>
          <div 
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40"
            onClick={() => setShowRejectModal(false)}
          ></div>
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="bg-[#252941] rounded-xl border border-[#2d3250] w-full max-w-md p-6">
              <div className="text-center mb-6">
                <div className="w-12 h-12 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <XCircle className="w-6 h-6 text-red-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Reject Review?</h3>
                <p className="text-gray-400">Are you sure you want to reject this review? This action cannot be undone.</p>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => {
                    setShowRejectModal(false);
                    setReviewToReject(null);
                  }}
                  className="flex-1 px-4 py-2 bg-[#1a1d2e] border border-[#2d3250] rounded-lg text-gray-300 hover:bg-[#2d3250] transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleRejectConfirm}
                  className="flex-1 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
                >
                  Reject
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Reviews;
