import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { useSettings } from '../../context/SettingsContext';
import { apiClient } from '../../api/client';
import {
    Phone,
    Lock,
    BookOpen,
    AlertCircle,
    ArrowRight,
    Eye,
    EyeOff,
    Sparkles,
    ShieldCheck,
    Loader2
} from 'lucide-react';

export const LoginPage: React.FC = () => {
    const { login } = useAuth();
    const { t } = useLanguage();
    const { settings } = useSettings();
    const navigate = useNavigate();

    const logoUrl = settings?.logo_url || settings?.header_settings?.logo_url;
    const [logoError, setLogoError] = useState(false);

    const [phone, setPhone] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setLoading(true);

        try {
            const { data } = await apiClient.post('/auth/login', {
                phone,
                password,
            });

            login(data.token, data.user);

            // Redirect based on role
            if (data.user.role === 'admin') {
                navigate('/admin');
            } else if (data.user.role === 'teacher') {
                navigate('/teacher');
            } else {
                navigate('/student');
            }
        } catch (err: any) {
            setError(err.response?.data?.message || 'Login failed. Please check your credentials.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-[85vh] flex items-center justify-center px-4 py-12 relative overflow-hidden transition-colors">
            {/* Ambient Background Glow Elements matching homepage */}
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[350px] bg-red-600/10 dark:bg-red-600/15 blur-[140px] rounded-full pointer-events-none" />
            <div className="absolute bottom-10 right-1/4 w-[400px] h-[250px] bg-sky-500/10 blur-[110px] rounded-full pointer-events-none" />

            {/* Main Login Card */}
            <div className="max-w-md w-full relative z-10 bg-white/90 dark:bg-[#0d0e14]/90 backdrop-blur-2xl p-7 sm:p-9 rounded-[32px] border border-slate-200/90 dark:border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.06)] dark:shadow-[0_25px_70px_rgba(0,0,0,0.65)] space-y-6 transition-all">
                
                {/* Header: Badge, Logo & Title */}
                <div className="text-center flex flex-col items-center">
                    {/* Security Badge Pill */}
                    <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 text-[11px] font-extrabold tracking-wider uppercase mb-4 shadow-xs">
                        <Sparkles className="w-3.5 h-3.5 fill-current" />
                        <span>Learner & Mentor Portal</span>
                    </div>

                    {/* Brand Logo */}
                    {logoUrl && !logoError ? (
                        <Link to="/" className="inline-block transition-transform hover:scale-105 mb-2">
                            <img
                                src={logoUrl}
                                alt={settings?.site_name || 'Logo'}
                                onError={() => setLogoError(true)}
                                className="h-10 sm:h-12 w-auto object-contain max-w-[200px]"
                            />
                        </Link>
                    ) : (
                        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-red-600 to-rose-700 flex items-center justify-center text-white mb-2 shadow-lg shadow-red-600/30">
                            <BookOpen className="w-6 h-6" />
                        </div>
                    )}

                    <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                        Welcome Back
                    </h1>
                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                        Sign in to access your dashboard and enrolled courses
                    </p>
                </div>

                {/* Error Banner */}
                {error && (
                    <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/50 text-rose-700 dark:text-rose-300 text-xs flex items-center gap-2.5 animate-in fade-in duration-200">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{error}</span>
                    </div>
                )}

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Mobile Phone Number */}
                    <div>
                        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                            Mobile Number
                        </label>
                        <div className="relative">
                            <input
                                type="text"
                                required
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                placeholder="e.g. 017XXXXXXXX"
                                className="w-full pl-11 pr-4 py-3.5 bg-slate-100/80 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl text-sm font-semibold text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-hidden focus:ring-2 focus:ring-red-500/40 focus:border-red-500 dark:focus:ring-white/20 transition-all"
                            />
                            <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        </div>
                    </div>

                    {/* Password */}
                    <div>
                        <div className="flex items-center justify-between mb-1.5">
                            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                                Password
                            </label>
                            <Link 
                                to="/forgot-password" 
                                className="text-xs font-bold text-rose-600 dark:text-rose-400 hover:underline transition-colors"
                            >
                                Forgot Password?
                            </Link>
                        </div>
                        <div className="relative">
                            <input
                                type={showPassword ? 'text' : 'password'}
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Enter your secret password"
                                className="w-full pl-11 pr-11 py-3.5 bg-slate-100/80 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl text-sm font-semibold text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-hidden focus:ring-2 focus:ring-red-500/40 focus:border-red-500 dark:focus:ring-white/20 transition-all"
                            />
                            <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 absolute right-3 top-1/2 -translate-y-1/2 rounded-lg transition-colors cursor-pointer"
                                title={showPassword ? 'Hide password' : 'Show password'}
                            >
                                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            </button>
                        </div>
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-red-600 via-rose-600 to-rose-700 hover:from-red-500 hover:to-rose-600 text-white font-black text-sm sm:text-base shadow-xl shadow-red-600/30 hover:shadow-red-600/40 hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2.5 transition-all duration-200 cursor-pointer disabled:opacity-60"
                    >
                        {loading ? (
                            <>
                                <Loader2 className="w-5 h-5 animate-spin" />
                                <span>Signing in...</span>
                            </>
                        ) : (
                            <>
                                <span>Sign In</span>
                                <ArrowRight className="w-4 h-4" />
                            </>
                        )}
                    </button>
                </form>

                {/* Bottom Register CTA */}
                <div className="pt-4 border-t border-slate-100 dark:border-white/10 text-center space-y-3">
                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                        Don't have an account?{' '}
                        <Link 
                            to="/register" 
                            className="font-bold text-red-600 dark:text-rose-400 hover:underline inline-flex items-center gap-1 transition-colors"
                        >
                            Create an Account
                            <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                    </p>

                    {/* 256-bit Encrypted Protection Badge */}
                    <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-400 font-medium">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                        <span>Secure 256-bit Encrypted Authorization</span>
                    </div>
                </div>

            </div>
        </div>
    );
};
