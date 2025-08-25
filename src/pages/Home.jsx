import React, { useState,useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';

const Home = () => {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);


  useEffect(() => {
    console.log('Home');
    const userId = localStorage.getItem('userId');
    if (!userId) {
        navigate('/');
    }
}, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('userId');
    navigate('/');
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Navigation */}
      <nav className="bg-white shadow-lg">
        <div className="lg:px-8 max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex h-16 justify-between">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <h1 className="text-2xl text-blue-600 font-bold">MovieApp</h1>
              </div>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden items-center md:flex space-x-8">
              <a href="#home" className="text-gray-700 hover:text-blue-600 transition-colors">
                Home
              </a>
              <a href="#movies" className="text-gray-700 hover:text-blue-600 transition-colors">
                Movies
              </a>
              <a href="#favorites" className="text-gray-700 hover:text-blue-600 transition-colors">
                Favorites
              </a>
              <a href="#profile" className="text-gray-700 hover:text-blue-600 transition-colors">
                Profile
              </a>
            </div>
            
            <div className="flex items-center space-x-4">
              <Button
                variant="outline"
                onClick={handleLogout}
                className="hidden md:block"
              >
                Logout
              </Button>
              
              {/* Mobile menu button */}
              <button
                onClick={toggleMenu}
                className="p-2 rounded-md text-gray-700 hover:bg-gray-100 hover:text-blue-600 md:hidden"
              >
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>
        
        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="bg-white border-t pb-3 pt-2 px-2 sm:px-3 space-y-1">
              <a href="#home" className="rounded-md text-gray-700 block hover:bg-gray-50 hover:text-blue-600 px-3 py-2">
                Home
              </a>
              <a href="#movies" className="rounded-md text-gray-700 block hover:bg-gray-50 hover:text-blue-600 px-3 py-2">
                Movies
              </a>
              <a href="#favorites" className="rounded-md text-gray-700 block hover:bg-gray-50 hover:text-blue-600 px-3 py-2">
                Favorites
              </a>
              <a href="#profile" className="rounded-md text-gray-700 block hover:bg-gray-50 hover:text-blue-600 px-3 py-2">
                Profile
              </a>
              <Button
                variant="outline"
                onClick={handleLogout}
                className="w-full mt-4"
              >
                Logout
              </Button>
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="lg:px-8 max-w-7xl mx-auto px-4 py-8 sm:px-6">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl text-gray-900 font-bold mb-6 md:text-6xl">
            Welcome to <span className="text-blue-600">MovieApp</span>
          </h1>
          <p className="text-gray-600 text-xl max-w-3xl mx-auto">
            Discover amazing movies, create your watchlist, and never miss the latest releases. 
            Your personal movie companion is here!
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid gap-8 mb-12 md:grid-cols-3">
          <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex bg-blue-100 h-12 justify-center rounded-lg w-12 items-center mb-4">
              <svg className="h-6 text-blue-600 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 4V2a1 1 0 011-1h8a1 1 0 011 1v2m-9 0h10m-10 0a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V6a2 2 0 00-2-2" />
              </svg>
            </div>
            <h3 className="text-gray-900 text-xl font-semibold mb-2">Browse Movies</h3>
            <p className="text-gray-600">Explore thousands of movies across all genres and find your next favorite.</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex bg-green-100 h-12 justify-center rounded-lg w-12 items-center mb-4">
              <svg className="h-6 text-green-600 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <h3 className="text-gray-900 text-xl font-semibold mb-2">Save Favorites</h3>
            <p className="text-gray-600">Create your personal watchlist and never lose track of movies you want to see.</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex bg-purple-100 h-12 justify-center rounded-lg w-12 items-center mb-4">
              <svg className="h-6 text-purple-600 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="text-gray-900 text-xl font-semibold mb-2">Get Recommendations</h3>
            <p className="text-gray-600">Receive personalized movie suggestions based on your taste and preferences.</p>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r p-8 rounded-2xl text-center text-white from-blue-600 to-purple-600">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-xl mb-6 opacity-90">
            Start exploring movies and building your personal collection today.
          </p>
          <div className="space-x-4">
            <Button
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-blue-600"
            >
              Browse Movies
            </Button>
            <Button
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-blue-600"
            >
              View Profile
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Home;
