import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { toast } from 'react-toastify';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [loading, setLoading] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState({ score: 0, label: '', color: '' });
  const [errors, setErrors] = useState({});

  const { register } = useAuth();
  const navigate = useNavigate();

  // Calculate password strength
  useEffect(() => {
    if (!formData.password) {
      setPasswordStrength({ score: 0, label: '', color: '' });
      return;
    }

    let score = 0;
    const password = formData.password;

    // Length check
    if (password.length >= 8) score += 25;
    if (password.length >= 12) score += 25;

    // Character variety checks
    if (/[a-z]/.test(password)) score += 15;
    if (/[A-Z]/.test(password)) score += 15;
    if (/[0-9]/.test(password)) score += 10;
    if (/[^a-zA-Z0-9]/.test(password)) score += 10;

    let label = '';
    let color = '';

    if (score < 30) {
      label = 'Weak';
      color = 'danger';
    } else if (score < 60) {
      label = 'Fair';
      color = 'warning';
    } else if (score < 80) {
      label = 'Good';
      color = 'info';
    } else {
      label = 'Strong';
      color = 'success';
    }

    setPasswordStrength({ score, label, color });
  }, [formData.password]);


  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Full name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }

    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (!acceptedTerms) {
      newErrors.terms = 'You must accept the terms and conditions';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      const { confirmPassword, ...registerData } = formData;
      await register(registerData);
      toast.success('🎉 Registration successful! Welcome to ShopAdmin Store!');
      navigate('/store');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .register-container {
          min-height: 100vh;
          background: linear-gradient(135deg, #f5f3ff 0%, #ede9fe 50%, #faf5ff 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 3rem 1rem;
          position: relative;
          overflow: hidden;
        }

        .register-container::before {
          content: '';
          position: absolute;
          top: -50%;
          right: -10%;
          width: 600px;
          height: 600px;
          background: radial-gradient(circle, rgba(139, 92, 246, 0.1) 0%, transparent 70%);
          border-radius: 50%;
          animation: pulse 8s ease-in-out infinite;
        }

        .register-container::after {
          content: '';
          position: absolute;
          bottom: -30%;
          left: -10%;
          width: 500px;
          height: 500px;
          background: radial-gradient(circle, rgba(167, 139, 250, 0.08) 0%, transparent 70%);
          border-radius: 50%;
          animation: pulse 10s ease-in-out infinite;
        }

        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 0.5; }
          50% { transform: scale(1.1); opacity: 0.8; }
        }

        .register-card {
          background: white;
          border-radius: 24px;
          box-shadow: 0 20px 60px rgba(139, 92, 246, 0.15);
          padding: 3rem;
          max-width: 480px;
          width: 100%;
          position: relative;
          z-index: 1;
          animation: fadeInUp 0.6s ease-out;
        }

        .logo-container {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.75rem;
          margin-bottom: 1.5rem;
          text-decoration: none;
        }

        .logo-icon {
          width: 56px;
          height: 56px;
          background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%);
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 8px 16px rgba(139, 92, 246, 0.3);
          transition: transform 0.3s ease;
        }

        .logo-container:hover .logo-icon {
          transform: scale(1.05);
        }

        .logo-text {
          font-size: 1.75rem;
          font-weight: 700;
          background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .register-title {
          font-size: 2rem;
          font-weight: 700;
          color: #1f2937;
          margin-bottom: 0.5rem;
          text-align: center;
        }

        .register-subtitle {
          color: #6b7280;
          text-align: center;
          margin-bottom: 2rem;
          font-size: 1rem;
        }

        .form-label {
          font-weight: 600;
          color: #374151;
          margin-bottom: 0.5rem;
          font-size: 0.9rem;
        }

        .input-group-custom {
          position: relative;
          margin-bottom: 1.25rem;
        }

        .input-icon {
          position: absolute;
          left: 1rem;
          top: 50%;
          transform: translateY(-50%);
          color: #9ca3af;
          font-size: 1.1rem;
          z-index: 10;
        }

        .form-control-custom {
          height: 52px;
          padding-left: 3rem;
          padding-right: 3rem;
          border: 2px solid #e5e7eb;
          border-radius: 12px;
          font-size: 1rem;
          transition: all 0.3s ease;
          background-color: #f9fafb;
        }

        .form-control-custom:focus {
          background-color: white;
          border-color: #8b5cf6;
          box-shadow: 0 0 0 4px rgba(139, 92, 246, 0.1);
          outline: none;
        }

        .form-control-custom.is-invalid {
          border-color: #ef4444;
          background-color: #fef2f2;
        }

        .form-control-custom.is-valid {
          border-color: #10b981;
        }

        .password-toggle {
          position: absolute;
          right: 1rem;
          top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          color: #9ca3af;
          cursor: pointer;
          padding: 0.25rem;
          transition: color 0.2s ease;
          z-index: 10;
        }

        .password-toggle:hover {
          color: #8b5cf6;
        }

        .password-strength {
          margin-top: 0.5rem;
          margin-bottom: 1rem;
        }

        .strength-bar {
          height: 6px;
          background-color: #e5e7eb;
          border-radius: 3px;
          overflow: hidden;
          margin-bottom: 0.5rem;
        }

        .strength-fill {
          height: 100%;
          transition: width 0.3s ease, background-color 0.3s ease;
          border-radius: 3px;
        }

        .strength-label {
          font-size: 0.85rem;
          font-weight: 600;
        }

        .terms-checkbox {
          display: flex;
          align-items: start;
          gap: 0.75rem;
          margin-bottom: 1.5rem;
          padding: 1rem;
          background-color: #f9fafb;
          border-radius: 12px;
          border: 2px solid transparent;
          transition: all 0.3s ease;
        }

        .terms-checkbox.is-invalid {
          border-color: #ef4444;
          background-color: #fef2f2;
        }

        .terms-checkbox input[type="checkbox"] {
          width: 20px;
          height: 20px;
          cursor: pointer;
          accent-color: #8b5cf6;
          margin-top: 0.1rem;
        }

        .terms-label {
          color: #4b5563;
          font-size: 0.9rem;
          line-height: 1.5;
          cursor: pointer;
          user-select: none;
        }

        .terms-link {
          color: #8b5cf6;
          font-weight: 600;
          text-decoration: none;
        }

        .terms-link:hover {
          color: #7c3aed;
          text-decoration: underline;
        }

        .btn-register {
          width: 100%;
          height: 54px;
          background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%);
          border: none;
          border-radius: 12px;
          color: white;
          font-weight: 700;
          font-size: 1.05rem;
          transition: all 0.3s ease;
          box-shadow: 0 4px 12px rgba(139, 92, 246, 0.3);
        }

        .btn-register:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(139, 92, 246, 0.4);
          background: linear-gradient(135deg, #7c3aed 0%, #6d28d9 100%);
        }

        .btn-register:active:not(:disabled) {
          transform: translateY(0);
        }

        .btn-register:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .login-link-container {
          text-align: center;
          margin-top: 1.5rem;
          padding-top: 1.5rem;
          border-top: 1px solid #e5e7eb;
        }

        .login-link-text {
          color: #6b7280;
          font-size: 0.95rem;
        }

        .login-link {
          color: #8b5cf6;
          font-weight: 700;
          text-decoration: none;
          margin-left: 0.25rem;
        }

        .login-link:hover {
          color: #7c3aed;
          text-decoration: underline;
        }

        .invalid-feedback {
          display: block;
          color: #ef4444;
          font-size: 0.85rem;
          margin-top: 0.35rem;
          font-weight: 500;
        }

        .spinner-border-sm {
          width: 1.2rem;
          height: 1.2rem;
          border-width: 0.2em;
        }

        @media (max-width: 576px) {
          .register-card {
            padding: 2rem 1.5rem;
          }

          .register-title {
            font-size: 1.75rem;
          }

          .logo-icon {
            width: 48px;
            height: 48px;
          }

          .logo-text {
            font-size: 1.5rem;
          }
        }
      `}</style>

      <div className="register-container">
        <div className="register-card">
          {/* Logo */}
          <Link to="/store" className="logo-container">
            <div className="logo-icon">
              <i className="bi bi-cart3 text-white" style={{ fontSize: '1.75rem' }}></i>
            </div>
            <span className="logo-text">ShopAdmin Store</span>
          </Link>

          {/* Title */}
          <h2 className="register-title">Create Account</h2>
          <p className="register-subtitle">Join us and start shopping</p>

          {/* Registration Form */}
          <form onSubmit={handleSubmit} noValidate>
            {/* Full Name */}
            <div className="mb-3">
              <label htmlFor="name" className="form-label">Full Name</label>
              <div className="input-group-custom">
                <i className="bi bi-person-fill input-icon"></i>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`form-control form-control-custom ${errors.name ? 'is-invalid' : formData.name ? 'is-valid' : ''}`}
                  placeholder="John Doe"
                  required
                />
              </div>
              {errors.name && <div className="invalid-feedback">{errors.name}</div>}
            </div>

            {/* Email */}
            <div className="mb-3">
              <label htmlFor="email" className="form-label">Email Address</label>
              <div className="input-group-custom">
                <i className="bi bi-envelope-fill input-icon"></i>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`form-control form-control-custom ${errors.email ? 'is-invalid' : formData.email ? 'is-valid' : ''}`}
                  placeholder="you@example.com"
                  required
                />
              </div>
              {errors.email && <div className="invalid-feedback">{errors.email}</div>}
            </div>

            {/* Password */}
            <div className="mb-3">
              <label htmlFor="password" className="form-label">Password</label>
              <div className="input-group-custom">
                <i className="bi bi-lock-fill input-icon"></i>
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className={`form-control form-control-custom ${errors.password ? 'is-invalid' : formData.password ? 'is-valid' : ''}`}
                  placeholder="••••••••"
                  required
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  tabIndex="-1"
                >
                  <i className={`bi ${showPassword ? 'bi-eye-slash-fill' : 'bi-eye-fill'}`}></i>
                </button>
              </div>
              {errors.password && <div className="invalid-feedback">{errors.password}</div>}
            </div>

            {/* Password Strength Indicator */}
            {formData.password && (
              <div className="password-strength">
                <div className="strength-bar">
                  <div
                    className={`strength-fill bg-${passwordStrength.color}`}
                    style={{ width: `${passwordStrength.score}%` }}
                  ></div>
                </div>
                <div className={`strength-label text-${passwordStrength.color}`}>
                  Password Strength: {passwordStrength.label}
                </div>
              </div>
            )}

            {/* Confirm Password */}
            <div className="mb-3">
              <label htmlFor="confirmPassword" className="form-label">Confirm Password</label>
              <div className="input-group-custom">
                <i className="bi bi-lock-fill input-icon"></i>
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  id="confirmPassword"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className={`form-control form-control-custom ${errors.confirmPassword ? 'is-invalid' : formData.confirmPassword && formData.password === formData.confirmPassword ? 'is-valid' : ''}`}
                  placeholder="••••••••"
                  required
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  tabIndex="-1"
                >
                  <i className={`bi ${showConfirmPassword ? 'bi-eye-slash-fill' : 'bi-eye-fill'}`}></i>
                </button>
              </div>
              {errors.confirmPassword && <div className="invalid-feedback">{errors.confirmPassword}</div>}
            </div>

            {/* Terms & Conditions */}
            <div className={`terms-checkbox ${errors.terms ? 'is-invalid' : ''}`}>
              <input
                type="checkbox"
                id="terms"
                checked={acceptedTerms}
                onChange={(e) => {
                  setAcceptedTerms(e.target.checked);
                  if (errors.terms) setErrors({ ...errors, terms: '' });
                }}
              />
              <label htmlFor="terms" className="terms-label">
                I agree to the{' '}
                <a href="#" className="terms-link" onClick={(e) => e.preventDefault()}>
                  Terms & Conditions
                </a>{' '}
                and{' '}
                <a href="#" className="terms-link" onClick={(e) => e.preventDefault()}>
                  Privacy Policy
                </a>
              </label>
            </div>
            {errors.terms && <div className="invalid-feedback" style={{ marginTop: '-0.75rem', marginBottom: '1rem' }}>{errors.terms}</div>}

            {/* Submit Button */}
            <button
              type="submit"
              className="btn btn-register"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                  Creating Account...
                </>
              ) : (
                <>
                  <i className="bi bi-person-plus-fill me-2"></i>
                  Create Account
                </>
              )}
            </button>
          </form>

          {/* Login Link */}
          <div className="login-link-container">
            <span className="login-link-text">
              Already have an account?
              <Link to="/store/login" className="login-link">
                Login
              </Link>
            </span>
          </div>
        </div>
      </div>
    </>
  );
};

export default Register;
