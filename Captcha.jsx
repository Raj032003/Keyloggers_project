import React, { useState, useEffect } from 'react';
import { getCaptcha } from '../utils/api';
import { RefreshCcw } from 'lucide-react';

const Captcha = ({ value, onChange }) => {
    const [captchaSvg, setCaptchaSvg] = useState('');
    const [loading, setLoading] = useState(true);

    const fetchCaptcha = async () => {
        setLoading(true);
        try {
            const response = await getCaptcha();
            setCaptchaSvg(response.data);
            onChange('');
        } catch (error) {
            console.error('Failed to load CAPTCHA', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCaptcha();
    }, []);

    return (
        <div className="mb-8 brutal-card p-4 bg-yellow-100">
            <div className="flex items-center justify-between mb-4 border-b-[3px] border-black pb-2">
                <label className="text-xl font-bold uppercase tracking-tighter">Human Check</label>
                <button
                    type="button"
                    onClick={fetchCaptcha}
                    className="p-1 text-black hover:text-orange-500 hover:rotate-90 transition-all duration-300"
                >
                    <RefreshCcw className={`w-6 h-6 ${loading ? 'animate-spin' : ''}`} />
                </button>
            </div>

            <div className="flex flex-col gap-4">
                <div
                    className="bg-white border-[3px] border-black p-2 flex items-center justify-center overflow-hidden h-[70px] w-full"
                    dangerouslySetInnerHTML={{ __html: captchaSvg }}
                />
                <input
                    type="text"
                    placeholder="ENTER CAPTCHA"
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    required
                    className="brutal-input text-center text-xl uppercase tracking-widest"
                />
            </div>
        </div>
    );
};

export default Captcha;
