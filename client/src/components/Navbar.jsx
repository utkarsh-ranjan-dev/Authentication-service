import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { useState } from "react";
import { HiMenu } from "react-icons/hi";

const Navbar = ({ toggleSidebar }) => {
  const { user, logout, updateAvatar } = useAuth();
  const navigate = useNavigate();
  const [uploading, setUploading] = useState(false);

  const handleAvatarChange = async (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploading(true);
      await updateAvatar(file);
      setUploading(false);
    }
  };

  const handleLogout = async () => {
    const result = await logout();
    if (result.success) {
      navigate("/login");
    }
  };

  return (
    <nav className="navbar-glass sticky top-0 z-40 border-b border-gray-200/50">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            {/* Hamburger Menu - Only show if toggleSidebar is provided (i.e. we are in Layout) */}
            {toggleSidebar && (
              <button
                onClick={toggleSidebar}
                className="mr-3 lg:hidden p-2 rounded-xl text-gray-500 hover:bg-white/40 hover:text-primary-600 transition-colors focus:outline-none"
              >
                <HiMenu className="h-6 w-6" />
              </button>
            )}
            
            <Link
              to="/"
              className="flex items-center space-x-2 text-xl font-bold text-primary-600 group"
            >
              <div className="relative">
                <svg
                  className="w-8 h-8 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  />
                </svg>
                <div className="absolute inset-0 bg-primary-400 rounded-full blur-md opacity-0 group-hover:opacity-30 transition-opacity duration-300" />
              </div>
              <span className="bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent hidden sm:block">
                AuthApp
              </span>
            </Link>
          </div>

          <div className="flex items-center space-x-2">
            {user ? (
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2.5 bg-white/40 px-3 py-1.5 rounded-full shadow-sm">
                  <span className="text-sm font-medium text-gray-700 hidden sm:block">
                    {user.fullName}
                  </span>
                  <label className="relative cursor-pointer group block" title="Upload new avatar">
                    <input 
                      type="file" 
                      accept="image/*" 
                      className="hidden" 
                      onChange={handleAvatarChange} 
                      disabled={uploading} 
                    />
                    {user?.avatar ? (
                      <img 
                        src={user.avatar} 
                        alt="Profile" 
                        className="h-9 w-9 rounded-full object-cover shadow-md transition-transform duration-300 group-hover:scale-110 group-hover:opacity-75" 
                      />
                    ) : (
                      <div className="h-9 w-9 rounded-full bg-gradient-to-br from-primary-400 to-purple-500 flex items-center justify-center shadow-md transition-transform duration-300 group-hover:scale-110 group-hover:opacity-75">
                        <span className="text-white font-semibold text-sm">
                          {user.fullName?.charAt(0)?.toUpperCase()}
                        </span>
                      </div>
                    )}
                    {uploading && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-full z-10">
                        <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                      </div>
                    )}
                    <div className="absolute -bottom-0.5 -right-0.5 h-3 w-3 bg-green-400 rounded-full border-2 border-white z-20" />
                  </label>
                </div>
                <button
                  onClick={handleLogout}
                  className="bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 shadow-sm hover:shadow-md hover:scale-105 active:scale-95"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Link
                  to="/login"
                  className="text-gray-600 hover:text-primary-600 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 hover:bg-white/40"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="bg-gradient-to-r from-primary-600 to-purple-600 text-white px-5 py-2 rounded-xl text-sm font-medium hover:shadow-lg hover:scale-105 transition-all duration-300"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
