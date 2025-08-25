import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import Input from '../components/Input';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { FIREBASE_AUTH } from '../config.firebase';
import { toast,ToastContainer } from 'react-toastify';

const SignUP = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
 
  const [isLoading, setIsLoading] = useState(false);



  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
        if(password !== confirmPassword){
            toast.error('Passwords do not match');
            return;
        }
        setIsLoading(true);
        const {user} = await createUserWithEmailAndPassword(FIREBASE_AUTH,email,password)
        console.log(user);
        setIsLoading(false);
        navigate('/home');
    } catch (error) {
        console.log(error);
    }
    
    
    setIsLoading(true);
    

  };

  return (
    <div className="flex bg-gradient-to-br justify-center p-4 from-purple-50 items-center min-h-screen to-pink-100">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <ToastContainer />
          <h1 className="text-4xl text-gray-900 font-bold mb-2">Create Account</h1>
          <p className="text-gray-600">Join us today and get started</p>
        </div>
        
        <div className="bg-white p-8 rounded-2xl shadow-xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            
            <Input
              label="Email Address"
              type="email"
              name="email"
              placeholder="john@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            
            <Input
              label="Password"
              type="password"
              name="password"
              placeholder="Create a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            
            <Input
              label="Confirm Password"
              type="password"
              name="confirmPassword"
              placeholder="Confirm your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
            
            <div className="flex items-center">
              <input
                type="checkbox"
                className="border-gray-300 h-4 rounded text-blue-600 w-4 focus:ring-blue-500"
                required
              />
              <span className="text-gray-600 text-sm ml-2">
                I agree to the{' '}
                <Link
                  to="/terms"
                  className="text-blue-600 hover:text-blue-500 transition-colors"
                >
                  Terms of Service
                </Link>{' '}
                and{' '}
                <Link
                  to="/privacy"
                  className="text-blue-600 hover:text-blue-500 transition-colors"
                >
                  Privacy Policy
                </Link>
              </span>
            </div>
            
            <Button
              type="submit"
              disabled={isLoading}
              className="w-full"
            >
              {isLoading ? 'Creating Account...' : 'Create Account'}
            </Button>
          </form>
          
          <div className="text-center mt-6">
            <p className="text-gray-600">
              Already have an account?{' '}
              <Link
                to="/"
                className="text-blue-600 font-medium hover:text-blue-500 transition-colors"
              >
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUP;
