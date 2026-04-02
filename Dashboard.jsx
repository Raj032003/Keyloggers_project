import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ShieldAlert, LogOut, Terminal, Activity, Database, Zap } from 'lucide-react';
import api from '../utils/api';

const Dashboard = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const message = location.state?.message;

    const handleLogout = async () => {
        try {
            await api.post('/auth/logout');
        } catch (error) {
            console.error('Logout error:', error);
        }
        localStorage.removeItem('token');
        navigate('/login', { replace: true });
    };

    return (
        <div className="min-h-[calc(100vh-40px)] w-full p-4 lg:p-12 relative">
            <div className="max-w-7xl mx-auto space-y-8">

                {/* Header Grid */}
                <header className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 brutal-card p-8 bg-[#FF5A00] text-white">
                        <div className="flex items-center gap-4 mb-6 text-black bg-white w-max px-4 py-2 border-[3px] border-black font-bold uppercase shadow-[4px_4px_0_0_#000]">
                            <Terminal className="w-6 h-6" /> CONTROL_PANEL
                        </div>
                        <h1 className="text-6xl lg:text-8xl font-serif-heading font-black uppercase mb-4 drop-shadow-[4px_4px_0_#000]">System <br /> Console.</h1>
                    </div>

                    <div className="brutal-card p-8 bg-blue-500 text-white flex flex-col justify-between">
                        <div>
                            <p className="font-bold text-xl uppercase mb-2">Agent Status</p>
                            <p className="text-4xl font-black my-2">ACTIVE</p>
                        </div>
                        <button onClick={handleLogout} className="border-[3px] border-black bg-white text-black px-4 py-3 font-bold uppercase shadow-[4px_4px_0_0_#000] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all flex items-center justify-between">
                            TERMINATE SESSION <LogOut className="w-5 h-5" />
                        </button>
                    </div>
                </header>

                {/* Status Bar */}
                {message && (
                    <div className="bg-green-400 brutal-card p-6 flex items-center justify-between text-black font-bold text-xl lg:text-2xl uppercase">
                        <span className="flex items-center gap-4"><ShieldAlert className="w-8 h-8" /> {message}</span>
                        <span className="hidden lg:inline border-2 border-black px-2 py-1 bg-white">OK</span>
                    </div>
                )}

                {/* Module Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {/* Mod 1 */}
                    <div className="brutal-card p-6 bg-white flex flex-col h-full hover:bg-yellow-200 cursor-default group">
                        <div className="border-b-[3px] border-black pb-4 mb-4 flex justify-between items-center">
                            <h3 className="text-2xl font-black uppercase">Core Sync</h3>
                            <Activity className="w-8 h-8 group-hover:animate-ping" />
                        </div>
                        <p className="text-lg font-bold">Synchronize global databases. Latency at 4ms.</p>
                        <ul className="mt-8 space-y-3 font-bold text-sm">
                            <li className="flex justify-between border-b-[2px] border-black pb-1"><span>NODE 1</span> <span className="text-green-600">ONLINE</span></li>
                            <li className="flex justify-between border-b-[2px] border-black pb-1"><span>NODE 2</span> <span className="text-green-600">ONLINE</span></li>
                            <li className="flex justify-between border-b-[2px] border-black pb-1"><span>NODE 3</span> <span className="text-red-600">DOWN</span></li>
                        </ul>
                    </div>

                    {/* Mod 2 */}
                    <div className="brutal-card p-6 bg-white flex flex-col h-full hover:bg-pink-300 cursor-default group">
                        <div className="border-b-[3px] border-black pb-4 mb-4 flex justify-between items-center">
                            <h3 className="text-2xl font-black uppercase">Data Vault</h3>
                            <Database className="w-8 h-8 group-hover:-translate-y-2 transition-transform" />
                        </div>
                        <p className="text-lg font-bold">Encrypted cluster storage. 92% capacity.</p>
                        <div className="mt-auto pt-8">
                            <div className="h-8 w-full border-[3px] border-black p-1">
                                <div className="h-full bg-black w-[92%]"></div>
                            </div>
                        </div>
                    </div>

                    {/* Mod 3 */}
                    <div className="brutal-card p-6 bg-black text-white flex flex-col h-full">
                        <div className="border-b-[3px] border-white pb-4 mb-4 flex justify-between items-center text-yellow-400">
                            <h3 className="text-2xl font-black uppercase">System Logs</h3>
                            <Zap className="w-8 h-8" />
                        </div>
                        <p className="text-lg font-bold mb-8">Access terminal input monitoring subsystem.</p>
                        <button
                            onClick={() => navigate('/monitoring')}
                            className="mt-auto brutal-btn bg-yellow-400 text-black shadow-[-4px_4px_0_0_#fff]"
                        >
                            ACCESS_MONITORING
                        </button>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Dashboard;
