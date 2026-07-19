import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";

const Navbar = () => {
  const { user, logout, updateAvatar } = useAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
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
    setMobileMenuOpen(false);
  };

  return (
    <nav className="navbar-glass sticky top-0 z-50 animate-fade-in-down">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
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
              <span className="bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent">
                AuthApp
              </span>
            </Link>
          </div>

          <div className="hidden md:flex md:items-center md:space-x-2">
            {user ? (
              <>
                <Link
                  to="/dashboard"
                  className="text-gray-600 hover:text-primary-600 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 hover:bg-white/40"
                >
                  Dashboard
                </Link>
                <Link
                  to="/change-password"
                  className="text-gray-600 hover:text-primary-600 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 hover:bg-white/40"
                >
                  Change Password
                </Link>
                <div className="flex items-center space-x-3 ml-4 pl-4 border-l border-gray-200/50">
                  <div className="flex items-center space-x-2.5">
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
                    <span className="text-sm font-medium text-gray-700">
                      {user.fullName}
                    </span>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 shadow-md hover:shadow-lg hover:scale-105 active:scale-95"
                  >
                    Logout
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-gray-600 hover:text-primary-600 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 hover:bg-white/40"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="btn-glass text-white px-5 py-2 rounded-xl text-sm font-medium"
                >
                  Register
                </Link>
              </>
            )}
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-gray-600 hover:text-gray-900 p-2 rounded-xl hover:bg-white/40 transition-all duration-300"
            >
              {mobileMenuOpen ? (
                <HiX className="h-6 w-6" />
              ) : (
                <HiMenu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-gray-200/50 animate-fade-in-down">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {user ? (
              <>
                <div className="px-3 py-3">
                  <div className="flex items-center space-x-3">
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
                          className="h-11 w-11 rounded-full object-cover shadow-md transition-transform duration-300 group-hover:opacity-75" 
                        />
                      ) : (
                        <div className="h-11 w-11 rounded-full bg-gradient-to-br from-primary-400 to-purple-500 flex items-center justify-center shadow-md transition-transform duration-300 group-hover:opacity-75">
                          <span className="text-white font-semibold">
                            {user.fullName?.charAt(0)?.toUpperCase()}
                          </span>
                        </div>
                      )}
                      {uploading && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-full z-10">
                          <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                        </div>
                      )}
                    </label>
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {user.fullName}
                      </p>
                      <p className="text-xs text-gray-500">{user.email}</p>
                    </div>
                  </div>
                </div>
                <Link
                  to="/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2.5 rounded-xl text-base font-medium text-gray-700 hover:text-primary-600 hover:bg-white/50 transition-all duration-300"
                >
                  Dashboard
                </Link>
                <Link
                  to="/change-password"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2.5 rounded-xl text-base font-medium text-gray-700 hover:text-primary-600 hover:bg-white/50 transition-all duration-300"
                >
                  Change Password
                </Link>
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-3 py-2.5 rounded-xl text-base font-medium text-red-600 hover:bg-red-50/50 transition-all duration-300"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2.5 rounded-xl text-base font-medium text-gray-700 hover:text-primary-600 hover:bg-white/50 transition-all duration-300"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2.5 rounded-xl text-base font-medium text-primary-600 hover:bg-primary-50/50 transition-all duration-300"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
