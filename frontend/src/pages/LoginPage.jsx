import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import SplashCursor from '../components/SplashCursor';
import LightPillar from '../components/LightPillar/LightPillar';
import { Shield, Eye, EyeOff, AlertCircle } from 'lucide-react';

/**
 * LoginPage - Professional medical-themed login with SplashCursor + LightPillar effects
 */
export default function LoginPage() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            await login(username, password);
            navigate('/dashboard');
        } catch (err) {
            setError(err.message || 'Login failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen relative overflow-hidden bg-[#050d1a]">
            {/* SplashCursor Background Effect */}
            <SplashCursor
                BACK_COLOR={{ r: 0.02, g: 0.05, b: 0.1 }}
                SPLAT_RADIUS={0.15}
                DENSITY_DISSIPATION={4}
            />

            {/* LightPillar Effect */}
            <div className="absolute inset-0 opacity-40">
                <LightPillar
                    topColor="#1E6BB8"
                    bottomColor="#00BFA6"
                    intensity={0.8}
                    rotationSpeed={0.2}
                    glowAmount={0.003}
                    pillarWidth={4}
                    pillarHeight={0.3}
                    noiseIntensity={0.3}
                    pillarRotation={15}
                    quality="medium"
                />
            </div>

            {/* Login Card */}
            <div className="min-h-screen flex items-center justify-center p-4 relative z-10">
                <div className="w-full max-w-md">
                    {/* Logo */}
                    <div className="text-center mb-8">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-400 to-primary-600 shadow-xl shadow-primary-500/30 mb-4">
                            <Shield size={32} className="text-white" />
                        </div>
                        <h1 className="text-3xl font-bold text-white mb-1">HealthGuard NE</h1>
                        <p className="text-blue-300/60 text-sm">
                            Community Health Monitoring System
                        </p>
                    </div>

                    {/* Login Form */}
                    <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-8 shadow-2xl">
                        <h2 className="text-xl font-semibold text-white mb-6">Sign In</h2>

                        {error && (
                            <div className="mb-4 p-3 bg-red-500/10 border border-red-500/30 rounded-xl flex items-center gap-2 text-red-300 text-sm">
                                <AlertCircle size={16} />
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div>
                                <label className="block text-sm font-medium text-blue-200/80 mb-2">
                                    Username
                                </label>
                                <input
                                    id="login-username"
                                    type="text"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:border-primary-400 focus:ring-2 focus:ring-primary-400/20 transition-all outline-none"
                                    placeholder="Enter username"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-blue-200/80 mb-2">
                                    Password
                                </label>
                                <div className="relative">
                                    <input
                                        id="login-password"
                                        type={showPassword ? 'text' : 'password'}
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:border-primary-400 focus:ring-2 focus:ring-primary-400/20 transition-all outline-none pr-12"
                                        placeholder="Enter password"
                                        required
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white/70 transition-colors"
                                    >
                                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                    </button>
                                </div>
                            </div>

                            <button
                                id="login-submit"
                                type="submit"
                                disabled={loading}
                                className="w-full py-3 bg-gradient-to-r from-primary-500 to-primary-600 text-white font-semibold rounded-xl hover:from-primary-600 hover:to-primary-700 transition-all duration-300 shadow-lg shadow-primary-500/30 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-[1.02] active:scale-[0.98]"
                            >
                                {loading ? (
                                    <span className="flex items-center justify-center gap-2">
                                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                        Signing in...
                                    </span>
                                ) : (
                                    'Sign In'
                                )}
                            </button>
                        </form>

                        {/* Demo credentials */}
                        <div className="mt-6 p-4 bg-blue-500/5 border border-blue-500/10 rounded-xl">
                            <p className="text-xs text-blue-300/60 mb-2 font-medium uppercase tracking-wider">
                                Demo Credentials
                            </p>
                            <div className="space-y-1.5 text-xs text-blue-200/50">
                                <p>
                                    <span className="text-blue-300/80">Admin:</span> admin / admin123
                                </p>
                                <p>
                                    <span className="text-blue-300/80">Health Worker:</span> worker1 / worker123
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Footer */}
                    <p className="text-center text-xs text-white/20 mt-6">
                        © 2026 HealthGuard NE — Rural Northeast India Health Initiative
                    </p>
                </div>
            </div>
        </div>
    );
}
