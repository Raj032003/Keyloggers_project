import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Terminal, Keyboard, ShieldCheck, ArrowLeft, Save } from 'lucide-react';
import api from '../utils/api';

const Monitoring = () => {
    const navigate = useNavigate();
    const [isMonitoring, setIsMonitoring] = useState(false);
    const [keystrokes, setKeystrokes] = useState('');
    const [status, setStatus] = useState('IDLE');

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (!isMonitoring) return;

            const key = e.key;
            setKeystrokes(prev => prev + key);

            // Send keystroke to backend
            saveKeystroke(key);
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isMonitoring]);

    const saveKeystroke = async (key) => {
        try {
            await api.post('/monitoring/save', { key });
            setStatus('SYNCING...');
            setTimeout(() => setStatus('ACTIVE'), 500);
        } catch (error) {
            console.error('Error saving keystroke:', error);
            setStatus('SYNC_ERROR');
        }
    };

    const toggleMonitoring = () => {
        setIsMonitoring(!isMonitoring);
        if (!isMonitoring) {
            setStatus('ACTIVE');
        } else {
            setStatus('IDLE');
        }
    };

    return (
        <div className="min-h-[calc(100vh-40px)] w-full p-4 lg:p-12 relative font-mono">
            <div className="max-w-4xl mx-auto space-y-8">

                {/* Header */}
                <div className="flex items-center justify-between">
                    <button
                        onClick={() => navigate('/dashboard')}
                        className="brutal-btn bg-white text-black py-2 px-4 flex items-center gap-2"
                    >
                        <ArrowLeft className="w-5 h-5" /> BACK_TO_CONTROL
                    </button>
                    <div className="brutal-card bg-black text-white px-4 py-2 flex items-center gap-4">
                        <Terminal className="w-5 h-5 text-green-400" />
                        <span className="font-bold uppercase tracking-wider">Keystroke_Logger_v1.0</span>
                    </div>
                </div>

                {/* Main Control Card */}
                <div className="brutal-card bg-[#FF5A00] p-8 text-white relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-20">
                        <Keyboard className="w-40 h-40" />
                    </div>

                    <h1 className="text-4xl lg:text-6xl font-black uppercase mb-4 drop-shadow-[2px_2px_0_#000]">
                        Input <br /> Monitor.
                    </h1>

                    <div className="flex flex-col md:flex-row gap-6 mt-8">
                        <button
                            onClick={toggleMonitoring}
                            className={`brutal-btn text-2xl font-black uppercase py-4 px-8 flex items-center justify-center gap-3 transition-colors ${isMonitoring ? 'bg-red-500 hover:bg-red-600' : 'bg-green-400 hover:bg-green-500'
                                }`}
                        >
                            {isMonitoring ? 'Stop Monitoring' : 'Start Monitoring'}
                        </button>

                        <div className="brutal-card bg-black flex-1 p-4 border-white flex items-center justify-between">
                            <span className="text-yellow-400 font-bold uppercase tracking-widest text-xl">
                                Status: {status}
                            </span>
                            <ShieldCheck className={`w-8 h-8 ${isMonitoring ? 'text-green-400' : 'text-gray-500'}`} />
                        </div>
                    </div>
                </div>

                {/* Input Area */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="brutal-card bg-white p-6 space-y-4">
                        <h3 className="text-xl font-black uppercase border-b-2 border-black pb-2">User Input Box</h3>
                        <p className="text-sm font-bold text-gray-600 uppercase italic">All input here is monitored when active</p>
                        <textarea
                            placeholder="Type something here..."
                            className="w-full h-40 border-[3px] border-black p-4 font-mono focus:ring-0 focus:outline-none focus:bg-yellow-50 resize-none shadow-[4px_4px_0_0_#000]"
                        />
                    </div>

                    <div className="brutal-card bg-black text-green-400 p-6 font-mono relative">
                        <div className="flex justify-between items-center mb-4 border-b border-green-900 pb-2">
                            <h3 className="text-xl font-bold uppercase">Live Log</h3>
                            <div className="flex items-center gap-4">
                                <button
                                    onClick={() => window.open('http://localhost:5000/api/monitoring/download')}
                                    className="text-xs bg-yellow-400 text-black px-2 py-1 font-bold uppercase hover:bg-white transition-colors"
                                >
                                    DOWNLOAD_TXT
                                </button>
                                <Save className="w-5 h-5 cursor-pointer hover:text-white" />
                            </div>
                        </div>
                        <div className="h-40 overflow-y-auto break-words text-sm leading-relaxed scrollbar-hide">
                            {keystrokes || 'NO_DATA_LOGGED_WAITING_FOR_INPUT...'}
                            <span className="inline-block w-2 h-4 bg-green-400 animate-pulse ml-1" />
                        </div>
                    </div>
                </div>

                {/* Footer Info */}
                <div className="brutal-card bg-blue-500 p-4 text-white font-bold text-sm uppercase">
                    PROTOCOL: KE_PY_LOGGER // DATA_PIPE: NODE_WS_PYTHON // OUTPUT: keystrokes.txt
                </div>

            </div>
        </div>
    );
};

export default Monitoring;
