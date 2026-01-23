import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiMail, FiAlertCircle, FiArrowRight, FiBookOpen, FiArrowLeft } from 'react-icons/fi';

const ForgotPassword = () => {
    const [email, setEmail] = useState('');
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);
    const { forgotPassword } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setMessage('');
        setLoading(true);

        const result = await forgotPassword(email);
        setLoading(false);

        if (result.success) {
            navigate('/verify-otp', { state: { email } });
        } else {
            setError(result.message);
        }
    };

    return (
        <div className="min-h-screen flex bg-white">
            {/* Side Image / Illustration */}
            <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-primary-600">
                <div className="absolute inset-0 bg-gradient-to-br from-primary-600 to-secondary-600 opacity-90" />
                <div className="absolute inset-0 flex flex-col items-center justify-center p-12 text-white z-10">
                    <div className="max-w-md text-center">
                        <h2 className="text-4xl font-bold mb-6">Recover Your Account</h2>
                        <p className="text-xl text-primary-100 mb-8">
                            Don't worry, even the best of us forget things sometimes. Let's get you back to your learning.
                        </p>
                    </div>
                </div>
            </div>

            {/* Form Side */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 lg:p-20">
                <div className="max-w-md w-full space-y-10 animate-fade-in">
                    {/* Header */}
                    <div className="text-center lg:text-left">
                        <Link to="/login" className="inline-flex items-center space-x-2 text-surface-400 hover:text-primary-600 transition-colors mb-12 font-bold group">
                            <FiArrowLeft className="group-hover:-translate-x-1 transition-transform" />
                            <span>Back to login</span>
                        </Link>
                        <div className="flex items-center space-x-2 mb-8 justify-center lg:justify-start">
                            <div className="bg-primary-600 p-2 rounded-lg">
                                <FiBookOpen className="text-white" />
                            </div>
                            <span className="text-xl font-bold text-surface-900 tracking-tight">Coursify</span>
                        </div>
                        <h2 className="text-4xl font-bold text-surface-900 mb-3">Forgot Password?</h2>
                        <p className="text-surface-500 font-medium">Enter your email address and we'll send you a 6-digit OTP to reset your password.</p>
                    </div>

                    {/* Messages */}
                    {error && (
                        <div className="bg-red-50 border border-red-100 text-red-600 px-4 py-3 rounded-xl flex items-center space-x-3 text-sm font-semibold">
                            <FiAlertCircle className="flex-shrink-0" />
                            <span>{error}</span>
                        </div>
                    )}

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block text-sm font-bold text-surface-700 mb-2 pl-1">
                                Email Address
                            </label>
                            <div className="relative group">
                                <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-surface-400 group-focus-within:text-primary-600 transition-colors" />
                                <input
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full bg-surface-50 border-2 border-surface-100 rounded-2xl py-3.5 pl-12 pr-4 focus:bg-white focus:border-primary-500 focus:outline-none transition-all font-medium"
                                    placeholder="Enter your email"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full group bg-primary-600 text-white rounded-2xl py-4 font-bold hover:bg-primary-700 hover:shadow-xl hover:shadow-primary-100 transition-all flex items-center justify-center space-x-2"
                        >
                            <span>{loading ? 'Sending OTP...' : 'Send OTP'}</span>
                            {!loading && <FiArrowRight className="group-hover:translate-x-1 transition-transform" />}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ForgotPassword;
