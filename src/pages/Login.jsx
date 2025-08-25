import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import Input from '../components/Input';
import { signInWithEmailAndPassword,signInWithPopup } from 'firebase/auth';
import { FIREBASE_AUTH,FIREBASE_GOOGLE_PROVIDER } from '../config.firebase';
import { toast, ToastContainer } from 'react-toastify';

const Login = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        const userId = localStorage.getItem('userId');
        if (userId) {
            navigate('/home');
        }
    }, [navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        // setIsLoading(true);

        // try {
        //     const { user } = await signInWithEmailAndPassword(FIREBASE_AUTH, email, password)
        //     setIsLoading(false);
        //     if (user) {
        //         localStorage.setItem('userId', JSON.stringify(user.uid));
        //         navigate('/home');
        //     }

        // } catch (error) {
        //     setIsLoading(false);
        //     toast.error(error.message);

        // }

    };

    const handleGoogleSignIn = async () => {
        try {
            const {user} = await signInWithPopup(FIREBASE_AUTH,FIREBASE_GOOGLE_PROVIDER)
            console.log(user);
        } catch (error) {
            console.log(error);
        }
    }

    return (
        <div className="flex bg-gradient-to-br justify-center p-4 from-blue-50 items-center min-h-screen to-indigo-100">
            <ToastContainer />
            <div className="w-full max-w-md space-y-8">
                <div className="text-center">
                    <h1 className="text-4xl text-gray-900 font-bold mb-2">Welcome Back</h1>
                    <p className="text-gray-600">Sign in to your account</p>
                </div>

                <div className="bg-white p-8 rounded-2xl shadow-xl">
                    <form onSubmit={handleSubmit} className="space-y-6">

                        <Input
                            label="Email Address"
                            type="email"
                            name="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />

                        <Input
                            label="Password"
                            type="password"
                            name="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />

                        <div className="flex justify-between items-center">
                            <label className="flex items-center">
                                <input
                                    type="checkbox"
                                    className="border-gray-300 h-4 rounded text-blue-600 w-4 focus:ring-blue-500"
                                />
                                <span className="text-gray-600 text-sm ml-2">Remember me</span>
                            </label>
                            <Link
                                to="/forgot-password"
                                className="text-blue-600 text-sm hover:text-blue-500 transition-colors"
                            >
                                Forgot password?
                            </Link>
                        </div>

                        <Button
                            type="submit"
                            disabled={isLoading}
                            className="w-full"
                        >
                            {isLoading ? 'Signing in...' : 'Sign In'}
                        </Button>
                        <Button
                            type="submit"
                            disabled={isLoading}
                            className="w-full"
                            onClick={handleGoogleSignIn}
                        >
                            Sign With Google
                        </Button>
                    </form>

                    <div className="text-center mt-6">
                        <p className="text-gray-600">
                            Don't have an account?{' '}
                            <Link
                                to="/signup"
                                className="text-blue-600 font-medium hover:text-blue-500 transition-colors"
                            >
                                Sign up
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
