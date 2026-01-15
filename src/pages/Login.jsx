import React from 'react';
import LoginForm from '../components/auth/LoginForm';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useEffect } from 'react';

const Login = () => {
    const { user } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        if (user) {
            navigate('/');
        }
    }, [user, navigate]);

    return (
        <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
            {/* Background Decorations */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-primary/10 rounded-full blur-[100px] animate-pulse-slow"></div>
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-secondary/10 rounded-full blur-[100px] animate-pulse-slow" style={{ animationDelay: '1s' }}></div>
            </div>

            <div className="glass-card p-8 rounded-2xl w-full max-w-md animate-scale-in relative z-10 m-4">
                <div className="text-center mb-8">
                    <div className="flex justify-center mb-4">
                        <img src="/src/assets/logo.svg" alt="App Logo" className="h-12 w-12 animate-float" />
                        {/* Placeholder if logo doesn't exist, but we assume it does or will be handled */}
                    </div>
                    <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-cyan-500 mb-2">Project Snippet</h1>
                    <p className="text-gray-400 text-sm">Sign in to continue to your dashboard.</p>
                </div>

                <LoginForm />

                <p className="mt-6 text-center text-sm text-gray-400 font-medium">
                    Don't have an account? <Link to="/register" className="text-emerald-400 hover:text-emerald-300 font-bold transition-colors">Create an account</Link>
                </p>
            </div>
        </div>
    );
};

export default Login;
