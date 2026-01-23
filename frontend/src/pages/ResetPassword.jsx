import { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiLock, FiAlertCircle, FiCheckCircle, FiBookOpen, FiEye, FiEyeOff, FiArrowRight } from 'react-icons/fi';

const ResetPassword = () => {
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const { resetPassword } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const email = location.state?.email;
    const otp = location.state?.otp;

    useEffect(() => {
        if (!email || !otp) {
            navigate('/forgot-password');
        }
    }, [email, otp, navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (password.length < 6) {
            setError('Password must be at least 6 characters');
            return;
        }
        if (password !== confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        setLoading(true);
        setError('');
        const result = await resetPassword(email, otp, password);
        setLoading(false);

        if (result.success) {
            navigate('/login', { state: { message: 'Password reset successful! Please login with your new password.' } });
        } else {
            setError(result.message);
        }
    };

    return (
        <div className="min-h-screen flex bg-white">
            <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-primary-600">
                <div className="absolute inset-0 bg-gradient-to-br from-primary-600 to-secondary-600 opacity-90" />
                <div className="absolute inset-0 flex flex-col items-center justify-center p-12 text-white z-10">
                    <div className="max-w-md text-center">
                        <h2 className="text-4xl font-bold mb-6">Create New Password</h2>
                        <p className="text-xl text-primary-100">
                            Set a strong password to protect your account and continue your progress.
                        </p>
                    </div>
                </div>
            </div>

            <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 lg:p-20">
                <div className="max-w-md w-full space-y-10 animate-fade-in">
                    <div className="text-center lg:text-left">
                        <div className="flex items-center space-x-2 mb-8 justify-center lg:justify-start">
                            <div className="bg-primary-600 p-2 rounded-lg">
                                <FiBookOpen className="text-white" />
                            </div>
                            <span className="text-xl font-bold text-surface-900 tracking-tight">Coursify</span>
                        </div>
                        <h2 className="text-4xl font-bold text-surface-900 mb-3">Reset Password</h2>
                        <p className="text-surface-500 font-medium">Please enter your new password below.</p>
                    </div>

                    {error && (
                        <div className="bg-red-50 border border-red-100 text-red-600 px-4 py-3 rounded-xl flex items-center space-x-3 text-sm font-semibold">
                            <FiAlertCircle className="flex-shrink-0" />
                            <span>{error}</span>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-5">
                            <div>
                                <label className="block text-sm font-bold text-surface-700 mb-2 pl-1">
                                    New Password
                                </label>
                                <div className="relative group">
                                    <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-surface-400 group-focus-within:text-primary-600 transition-colors" />
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        required
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="w-full bg-surface-50 border-2 border-surface-100 rounded-2xl py-3.5 pl-12 pr-12 focus:bg-white focus:border-primary-500 focus:outline-none transition-all font-medium"
                                        placeholder="••••••••"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-surface-400 hover:text-primary-600 transition-colors"
                                    >
                                        {showPassword ? <FiEyeOff size={20} /> : <FiEye size={20} />}
                                    </button>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-surface-700 mb-2 pl-1">
                                    Confirm New Password
                                </label>
                                <div className="relative group">
                                    <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-surface-400 group-focus-within:text-primary-600 transition-colors" />
                                    <input
                                        type={showConfirmPassword ? 'text' : 'password'}
                                        required
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        className="w-full bg-surface-50 border-2 border-surface-100 rounded-2xl py-3.5 pl-12 pr-12 focus:bg-white focus:border-primary-500 focus:outline-none transition-all font-medium"
                                        placeholder="••••••••"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-surface-400 hover:text-primary-600 transition-colors"
                                    >
                                        {showConfirmPassword ? <FiEyeOff size={20} /> : <FiEye size={20} />}
                                    </button>
                                </div>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full group bg-primary-600 text-white rounded-2xl py-4 font-bold hover:bg-primary-700 hover:shadow-xl hover:shadow-primary-100 transition-all flex items-center justify-center space-x-2"
                        >
                            <span>{loading ? 'Resetting password...' : 'Update Password'}</span>
                            {!loading && <FiArrowRight className="group-hover:translate-x-1 transition-transform" />}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ResetPassword;
