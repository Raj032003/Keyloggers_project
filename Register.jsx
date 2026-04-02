import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { registerUser } from '../utils/api';
import Captcha from '../components/Captcha';
import { UserPlus, ArrowRight } from 'lucide-react';

const Register = () => {
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [captchaInput, setCaptchaInput] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            await registerUser({ ...formData, captchaInput });
            navigate('/login', { state: { message: 'REGISTRATION COMPLETE. AWAITING LOGIN.' } });
        } catch (err) {
            setError(err.response?.data?.message || 'REGISTRATION_DENIED');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-[calc(100vh-40px)] w-full flex flex-col lg:flex-row-reverse items-stretch">
            {/* Right Side: Typography & Brand */}
            <div className="w-full lg:w-1/2 p-8 lg:p-20 flex flex-col justify-end relative bg-[#FFE600] border-t-[3px] border-b-[3px] lg:border-t-0 lg:border-b-0 lg:border-l-[3px] border-black overflow-hidden">
                <div className="absolute top-10 left-10 w-48 h-48 border-[12px] border-black rounded-full opacity-20 hidden lg:block"></div>
                <div className="absolute top-40 -right-20 w-80 h-80 border-[8px] border-black opacity-10 hidden lg:block rotate-12"></div>

                <div className="relative z-10 text-right">
                    <h1 className="text-7xl lg:text-[7rem] font-serif-heading font-black mb-6 uppercase text-black">
                        New<br /> Recruit.
                    </h1>
                    <p className="text-black text-xl lg:text-2xl font-bold uppercase tracking-tighter mt-8 max-w-sm ml-auto border-r-[6px] border-black pr-6 bg-white py-6 pl-4 shadow-[-8px_8px_0_0_#FF5A00]">
                        Provide credentials to establish a secure record on server.
                    </p>
                </div>
            </div>

            {/* Left Side: Form */}
            <div className="w-full lg:w-1/2 p-6 lg:p-24 flex justify-center flex-col bg-white overflow-y-auto">
                <div className="max-w-xl w-full mx-auto">
                    <div className="flex items-center gap-4 mb-12">
                        <UserPlus className="w-12 h-12" />
                        <h2 className="text-4xl font-serif-heading font-bold uppercase tracking-tight">Initiate Status</h2>
                    </div>

                    {error && (
                        <div className="bg-red-500 border-[3px] border-black p-4 text-white text-lg font-bold uppercase mb-8 shadow-[4px_4px_0_0_#000]">
                            WARNING: {error}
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
                                <label className="text-xl font-bold uppercase mb-3">New Passkey</label>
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
                                className="brutal-btn group bg-[#FF5A00]"
                            >
                                {loading ? 'TRANSMITTING...' : 'REGISTER IDENTITY'}
                                {!loading && <ArrowRight className="w-8 h-8 opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all absolute right-5" />}
                            </button>
                        </div>
                    </form>

                    <div className="mt-12 pt-8 border-t-[3px] border-black text-lg font-bold uppercase">
                        <span>Status exists? </span>
                        <Link to="/login" className="text-blue-600 hover:text-black hover:bg-[#FFE600] px-2 py-1 transition-colors underline decoration-4 underline-offset-4">
                            Return to Login
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;
