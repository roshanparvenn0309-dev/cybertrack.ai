import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { demoProfile, useAuth } from '../context/AuthContext';

const LoginPage: React.FC = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [rememberMe, setRememberMe] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const { signIn } = useAuth();

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        const name = email
            .split('@')[0]
            .split(/[._-]+/)
            .filter(Boolean)
            .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
            .join(' ');
        try {
            signIn({ name, email, role: 'Security analyst' }, rememberMe);
        } catch (signInError) {
            setError(signInError instanceof Error ? signInError.message : 'Unable to sign in.');
            return;
        }
        navigate('/dashboard');
    };

    const handleDemo = () => {
        setError('');
        try {
            signIn(demoProfile);
        } catch (signInError) {
            setError(signInError instanceof Error ? signInError.message : 'Unable to sign in.');
            return;
        }
        navigate('/dashboard');
    };

    return (
        <div className="flex h-screen bg-gray-900 text-white">
            <div className="flex-1 flex items-center justify-center">
                <div className="max-w-md w-full space-y-8">
                    <h1 className="text-4xl font-bold text-center">CYBERTRACE AI</h1>
                    <p className="text-center">Reconstruct the attack. Understand the evidence. Simulate what happens next.</p>
                    <p className="text-center text-sm">Demo sign-in creates a local analyst profile; authentication is not connected to a server.</p>
                    <form className="bg-gray-800 p-6 rounded-lg shadow-md" onSubmit={handleLogin}>
                        <div className="mb-4">
                            <label className="block text-sm font-medium" htmlFor="email">Email</label>
                            <input
                                type="email"
                                id="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                className="mt-1 block w-full p-2 bg-gray-700 border border-gray-600 rounded focus:outline-none focus:ring focus:ring-blue-500"
                            />
                        </div>
                        <div className="mb-4">
                            <label className="block text-sm font-medium" htmlFor="password">Password</label>
                            <input
                                type="password"
                                id="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                className="mt-1 block w-full p-2 bg-gray-700 border border-gray-600 rounded focus:outline-none focus:ring focus:ring-blue-500"
                            />
                        </div>
                        <div className="flex items-center mb-4">
                            <input
                                type="checkbox"
                                id="rememberMe"
                                checked={rememberMe}
                                onChange={() => setRememberMe(!rememberMe)}
                                className="mr-2"
                            />
                            <label htmlFor="rememberMe" className="text-sm">Remember me</label>
                        </div>
                        {error && <p className="mb-4 text-sm text-red-500" role="alert">{error}</p>}
                        <button
                            type="submit"
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 rounded"
                        >
                            SIGN IN
                        </button>
                        <button
                            type="button"
                            onClick={handleDemo}
                            className="w-full mt-2 bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 rounded"
                        >
                            ENTER DEMO
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;