import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { verifyOTP } from '../utils/api';
import { KeyRound, Smartphone } from 'lucide-react';

const VerifyOTP = () => {
    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    const email = location.state?.email;

    useEffect(() => {
        if (!email) {
            navigate('/login');
        }
    }, [email, navigate]);

    const handleChange = (element, index) => {
        if (isNaN(element.value)) return false;
        setOtp([...otp.map((d, idx) => (idx === index ? element.value : d))]);
        if (element.nextSibling && element.value !== "") {
            element.nextSibling.focus();
        }
    };

    const handleKeyDown = (e, index) => {
        if (e.key === 'Backspace' && !otp[index] && e.target.previousSibling) {
            e.target.previousSibling.focus();
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const otpString = otp.join('');

        if (otpString.length !== 6) {
            setError('INCOMPLETE CODE.');
            return;
        }

        setError('');
        setLoading(true);

        try {
            const response = await verifyOTP({ email, otp: otpString });
            localStorage.setItem('token', response.data.token);
            navigate('/dashboard', { state: { message: 'ACCESS GRANTED. CLEARANCE LEVEL 4.' } });
        } catch (err) {
            setError(err.response?.data?.message || 'AUTHORIZATION_DENIED');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-[calc(100vh-40px)] w-full flex flex-col items-center justify-center p-6 bg-white">
            <div className="max-w-3xl w-full brutal-card p-10 lg:p-20 bg-yellow-400">
                <div className="flex flex-col items-center text-center">
                    <Smartphone className="w-20 h-20 mb-8 border-4 border-black p-2 bg-white shadow-[8px_8px_0_0_#000]" />

                    <h1 className="text-5xl lg:text-7xl font-serif-heading font-black mb-6 uppercase text-black drop-shadow-[2px_2px_0_#fff]">
                        Verify<br /> Identity.
                    </h1>

                    <div className="bg-black text-[#00FF41] px-6 py-4 font-bold tracking-widest uppercase mb-12 shadow-[8px_8px_0_0_#fff]">
                        Transmission Sent To: <br className="lg:hidden" /> {email}
                    </div>

                    {error && (
                        <div className="bg-red-600 border-[3px] border-black p-4 text-white text-xl font-bold uppercase mb-10 w-full shadow-[4px_4px_0_0_#000]">
                            ERROR: {error}
                        </div>
                    )}

                    <form className="w-full space-y-12" onSubmit={handleSubmit}>
                        <div className="flex justify-center gap-2 sm:gap-4 flex-wrap">
                            {otp.map((data, index) => (
                                <input
                                    className="w-12 h-16 sm:w-16 sm:h-20 text-center text-3xl font-black bg-white focus:bg-[#FF5A00] focus:text-white border-[3px] border-black outline-none transition-all shadow-[4px_4px_0_0_#000] focus:shadow-none focus:translate-x-1 focus:translate-y-1"
                                    type="text"
                                    name="otp"
                                    maxLength="1"
                                    key={index}
                                    value={data}
                                    onChange={e => handleChange(e.target, index)}
                                    onKeyDown={e => handleKeyDown(e, index)}
                                    onFocus={e => e.target.select()}
                                />
                            ))}
                        </div>

                        <div className="pt-8 w-full max-w-md mx-auto">
                            <button
                                type="submit"
                                disabled={loading}
                                className="brutal-btn bg-black text-white hover:bg-white hover:text-black hover:border-black"
                            >
                                {loading ? 'DECRYPTING...' : 'VALIDATE KEY'}
                                {!loading && <KeyRound className="w-6 h-6" />}
                            </button>
                            <div className="mt-8 border-t-[3px] border-black pt-4 font-bold uppercase tracking-widest flex items-center justify-between text-sm">
                                <span>T=-05:00</span>
                                <span className="bg-white px-2 py-1 border-2 border-black">AWAITING INPUT</span>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default VerifyOTP;
