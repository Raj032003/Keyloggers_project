import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { loginUser } from '../utils/api';
import Captcha from '../components/Captcha';
import { ArrowRight, Fingerprint } from 'lucide-react';

const Login = () => {
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [captchaInput, setCaptchaInput] = useState('');
    const [error, setError] = useState('');
    const [successMessage, setSuccessMessage] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        if (location.state?.message) {
            setSuccessMessage(location.state.message);
        }
    }, [location]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccessMessage('');
        setLoading(true);

        try {
            await loginUser({ ...formData, captchaInput });
            navigate('/verify-otp', { state: { email: formData.email } });
        } catch (err) {
            setError(err.response?.data?.message || 'AUTHORIZATION_DENIED');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-[calc(100vh-40px)] w-full flex flex-col lg:flex-row items-stretch">
            {/* Left Side: Typography & Brand */}
            <div className="w-full lg:w-1/2 p-8 lg:p-20 flex justify-center flex-col relative bg-[#FF5A00] border-b-[3px] lg:border-b-0 lg:border-r-[3px] border-black">
                <div className="sticker top-12 right-12 md:right-32 w-24 h-24 text-center leading-tight shadow-[4px_4px_0_0_#000]">
                    TOP<br />SEC<br />RET
                </div>

                <div className="relative z-10">
                    <h1 className="text-7xl lg:text-[8rem] font-serif-heading font-black mb-6 uppercase text-white shadow-black drop-shadow-[4px_4px_0_rgba(0,0,0,1)]">
                        Terminal <br /> Login.
                    </h1>
                    <p className="text-black text-xl lg:text-2xl font-bold uppercase tracking-tighter mt-8 max-w-md border-l-[6px] border-black pl-6 bg-white py-4 pr-4 shadow-[8px_8px_0_0_#000]">
                        Authentication Required. <br /> Level 4 clearance protocols are now active.
                    </p>
                </div>
            </div>

            {/* Right Side: Form */}
            <div className="w-full lg:w-1/2 p-6 lg:p-24 flex justify-center flex-col bg-white">
                <div className="max-w-xl w-full mx-auto">
                    <div className="flex items-center gap-4 mb-12">
                        <Fingerprint className="w-12 h-12" />
                        <h2 className="text-4xl font-serif-heading font-bold uppercase tracking-tight">Identity Entry</h2>
                    </div>

                    {successMessage && (
                        <div className="bg-green-400 border-[3px] border-black p-4 text-black text-lg font-bold uppercase mb-8 shadow-[4px_4px_0_0_#000]">
                            {successMessage}
                        </div>
                    )}

                    {error && (
                        <div className="bg-red-500 border-[3px] border-black p-4 text-white text-lg font-bold uppercase mb-8 shadow-[4px_4px_0_0_#000]">
                            ERROR: {error}
                        </div>
                    )}

                    <form className="space-y-8" onSubmit={handleSubmit}>
                        <div className="space-y-6">
                            <div className="flex flex-col">
                                <label className="text-xl font-bold uppercase mb-3">Email [ID]</label>
                                <input
                                    type="email"
                                    required
                                    className="brutal-input"
                                    placeholder="agent@domain.com"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                />
                            </div>
                            <div className="flex flex-col">
                                <label className="text-xl font-bold uppercase mb-3">Passkey [SEC]</label>
                                <input
                                    type="password"
                                    required
                                    className="brutal-input text-2xl tracking-[0.3em] font-sans"
                                    placeholder="••••••••"
                                    value={formData.password}
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                />
                            </div>
                        </div>

                        <Captcha value={captchaInput} onChange={setCaptchaInput} />

                        <div className="pt-4">
                            <button
                                type="submit"
                                disabled={loading}
                                className="brutal-btn group"
                            >
                                {loading ? 'PROCESSING...' : 'INITIALIZE LINK'}
                                {!loading && <ArrowRight className="w-8 h-8 group-hover:translate-x-2 transition-transform" />}
                            </button>
                        </div>
                    </form>

                    <div className="mt-12 pt-8 border-t-[3px] border-black text-lg font-bold uppercase">
                        <span>No Clearance? </span>
                        <Link to="/register" className="text-[#FF5A00] hover:text-black hover:bg-yellow-200 px-2 py-1 transition-colors underline decoration-4 underline-offset-4">
                            Apply Here
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
