import { useState, useRef, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiAlertCircle, FiCheckCircle, FiBookOpen, FiArrowLeft, FiShield } from 'react-icons/fi';

const VerifyOTP = () => {
    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [timer, setTimer] = useState(600); // 10 minutes
    const inputs = useRef([]);

    const { verifyOTP, forgotPassword } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const email = location.state?.email;

    useEffect(() => {
        if (!email) {
            navigate('/forgot-password');
        }

        const interval = setInterval(() => {
            setTimer((prev) => (prev > 0 ? prev - 1 : 0));
        }, 1000);

        return () => clearInterval(interval);
    }, [email, navigate]);

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    const handleChange = (index, value) => {
        if (isNaN(value)) return;

        const newOtp = [...otp];
        newOtp[index] = value.substring(value.length - 1);
        setOtp(newOtp);

        // Auto-focus next input
        if (value && index < 5) {
            inputs.current[index + 1].focus();
        }
    };

    const handleKeyDown = (index, e) => {
        if (e.key === 'Backspace' && !otp[index] && index > 0) {
            inputs.current[index - 1].focus();
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const otpValue = otp.join('');
        if (otpValue.length !== 6) {
            setError('Please enter the 6-digit code');
            return;
        }

        setLoading(true);
        setError('');
        const result = await verifyOTP(email, otpValue);
        setLoading(false);

        if (result.success) {
            navigate('/reset-password', { state: { email, otp: otpValue } });
        } else {
            setError(result.message);
        }
    };

    const handleResend = async () => {
        setLoading(true);
        const result = await forgotPassword(email);
        setLoading(false);
        if (result.success) {
            setTimer(600);
            setOtp(['', '', '', '', '', '']);
            inputs.current[0].focus();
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
                        <FiShield className="text-7xl mb-6 mx-auto opacity-50" />
                        <h2 className="text-4xl font-bold mb-6">Secure Verification</h2>
                        <p className="text-xl text-primary-100">
                            We've sent a one-time password to your email to verify your identity.
                        </p>
                    </div>
                </div>
            </div>

            <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12">
                <div className="max-w-md w-full space-y-10 animate-fade-in">
                    <div className="text-center lg:text-left">
                        <Link to="/forgot-password" className="inline-flex items-center space-x-2 text-surface-400 hover:text-primary-600 transition-colors mb-12 font-bold group">
                            <FiArrowLeft className="group-hover:-translate-x-1 transition-transform" />
                            <span>Change email</span>
                        </Link>
                        <div className="flex items-center space-x-2 mb-8 justify-center lg:justify-start">
                            <div className="bg-primary-600 p-2 rounded-lg">
                                <FiBookOpen className="text-white" />
                            </div>
                            <span className="text-xl font-bold text-surface-900 tracking-tight">Coursify</span>
                        </div>
                        <h2 className="text-4xl font-bold text-surface-900 mb-3">Verification</h2>
                        <p className="text-surface-500 font-medium">Enter the 6-digit code sent to <span className="text-primary-600 font-bold">{email}</span></p>
                    </div>

                    {error && (
                        <div className="bg-red-50 border border-red-100 text-red-600 px-4 py-3 rounded-xl flex items-center space-x-3 text-sm font-semibold">
                            <FiAlertCircle className="flex-shrink-0" />
                            <span>{error}</span>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-8">
                        <div className="flex justify-between gap-2 sm:gap-4">
                            {otp.map((digit, idx) => (
                                <input
                                    key={idx}
                                    ref={(el) => (inputs.current[idx] = el)}
                                    type="text"
                                    maxLength="1"
                                    value={digit}
                                    onChange={(e) => handleChange(idx, e.target.value)}
                                    onKeyDown={(e) => handleKeyDown(idx, e)}
                                    className="w-12 h-14 sm:w-16 sm:h-20 text-center text-2xl font-black bg-surface-50 border-2 border-surface-100 rounded-2xl focus:bg-white focus:border-primary-500 focus:outline-none transition-all"
                                />
                            ))}
                        </div>

                        <div className="flex flex-col items-center space-y-4">
                            <button
                                type="submit"
                                disabled={loading || timer === 0}
                                className="w-full bg-primary-600 text-white rounded-2xl py-4 font-bold hover:bg-primary-700 hover:shadow-xl hover:shadow-primary-100 transition-all disabled:opacity-50"
                            >
                                {loading ? 'Verifying...' : 'Verify Code'}
                            </button>

                            <div className="text-center">
                                <p className="text-surface-500 font-medium mb-2">
                                    Code expires in: <span className="text-primary-600 font-black tracking-widest">{formatTime(timer)}</span>
                                </p>
                                {timer === 0 && (
                                    <button
                                        type="button"
                                        onClick={handleResend}
                                        className="text-primary-600 font-bold hover:underline"
                                    >
                                        Resend Code
                                    </button>
                                )}
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default VerifyOTP;
