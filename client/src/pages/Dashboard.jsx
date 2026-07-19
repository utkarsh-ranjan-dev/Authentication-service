import { useState, useCallback } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { HiDotsVertical, HiEye, HiEyeOff, HiClipboardCopy } from "react-icons/hi";
import Cropper from "react-easy-crop";
import getCroppedImg from "../utils/cropImage.js";

const Dashboard = () => {
  const { user, updateCoverImage, resetCoverImage } = useAuth();
  
  // Existing states
  const [uploadingCover, setUploadingCover] = useState(false);
  const [showCoverMenu, setShowCoverMenu] = useState(false);
  const [viewCoverModal, setViewCoverModal] = useState(false);
  const [showUserId, setShowUserId] = useState(false);

  // Cropper states
  const [imageSrc, setImageSrc] = useState(null);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [aspectRatio, setAspectRatio] = useState(4 / 1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);
  const [showCropperModal, setShowCropperModal] = useState(false);

  const readFile = (file) => {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.addEventListener('load', () => resolve(reader.result), false);
      reader.readAsDataURL(file);
    });
  };

  const onFileChange = async (e) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      let imageDataUrl = await readFile(file);
      setImageSrc(imageDataUrl);
      setShowCropperModal(true);
      setShowCoverMenu(false);
      // Reset input value so the same file can be selected again if cancelled
      e.target.value = '';
    }
  };

  const onCropComplete = useCallback((croppedArea, croppedAreaPixels) => {
    setCroppedAreaPixels(croppedAreaPixels);
  }, []);

  const showCroppedImage = async () => {
    try {
      setUploadingCover(true);
      setShowCropperModal(false);
      
      const croppedImageBlob = await getCroppedImg(
        imageSrc,
        croppedAreaPixels
      );
      
      // Convert blob to file
      const croppedFile = new File([croppedImageBlob], "cover.jpeg", { type: "image/jpeg" });
      
      await updateCoverImage(croppedFile);
      
    } catch (e) {
      console.error(e);
    } finally {
      setUploadingCover(false);
    }
  };

  const handleResetCover = async () => {
    setUploadingCover(true);
    await resetCoverImage();
    setUploadingCover(false);
    setShowCoverMenu(false);
  };

  return (
    <div className="relative">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        
        {/* Cover Image Banner */}
        <div className="relative w-full rounded-2xl overflow-hidden mb-8 shadow-lg group animate-fade-in-down bg-gray-100">
          {user?.coverImage ? (
            <img src={user.coverImage} alt="Cover" className="w-full h-auto max-h-[500px] object-cover" />
          ) : (
            <div className="w-full h-48 md:h-64 bg-gradient-to-r from-gray-200 to-gray-300 dark:from-gray-800 dark:to-gray-900" />
          )}

          {/* 3-Dot Menu Button */}
          <div className="absolute top-4 right-4 z-20">
            <button
              onClick={() => setShowCoverMenu(!showCoverMenu)}
              className="p-2 bg-white/70 hover:bg-white/90 rounded-full backdrop-blur-sm shadow-sm transition-all"
            >
              <HiDotsVertical className="h-5 w-5 text-gray-700" />
            </button>
            
            {/* Dropdown Menu */}
            {showCoverMenu && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl overflow-hidden z-30 border border-gray-100">
                {user?.coverImage && (
                  <button
                    onClick={() => {
                      setViewCoverModal(true);
                      setShowCoverMenu(false);
                    }}
                    className="w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 hover:text-primary-600 transition-colors"
                  >
                    View Image
                  </button>
                )}
                
                <label className="w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 hover:text-primary-600 transition-colors cursor-pointer block border-t border-gray-50">
                  Update Image
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={onFileChange}
                    disabled={uploadingCover}
                  />
                </label>
                
                {user?.coverImage && (
                  <button
                    onClick={handleResetCover}
                    disabled={uploadingCover}
                    className="w-full text-left px-4 py-3 text-sm text-red-600 hover:bg-red-50 transition-colors border-t border-gray-50"
                  >
                    Reset Image
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Uploading Overlay */}
          {uploadingCover && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-10 backdrop-blur-sm">
              <div className="bg-white/90 px-6 py-3 rounded-full flex items-center space-x-3 shadow-xl">
                <svg className="animate-spin h-5 w-5 text-primary-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span className="text-sm font-medium text-gray-700">Updating...</span>
              </div>
            </div>
          )}
        </div>

        <div className="mb-8 animate-fade-in-up">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
            Dashboard
          </h1>
          <p className="mt-1 text-gray-600">
            Welcome back, {user?.fullName}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {/* Keep all the cards exactly the same as before */}
          <div className="glass-card rounded-2xl p-6 animate-fade-in-up stagger-1 opacity-0">
            <div className="flex items-center space-x-4">
              <div className="h-12 w-12 glass rounded-xl flex items-center justify-center shadow-glow">
                <svg className="h-6 w-6 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <div>
                <p className="text-sm text-gray-500">Full Name</p>
                <p className="font-semibold text-gray-900">{user?.fullName}</p>
              </div>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 animate-fade-in-up stagger-2 opacity-0">
            <div className="flex items-center space-x-4">
              <div className="h-12 w-12 glass rounded-xl flex items-center justify-center" style={{ boxShadow: '0 0 15px rgba(16, 185, 129, 0.3)' }}>
                <svg className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                </svg>
              </div>
              <div>
                <p className="text-sm text-gray-500">Email</p>
                <p className="font-semibold text-gray-900">{user?.email}</p>
              </div>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 animate-fade-in-up stagger-3 opacity-0">
            <div className="flex items-center space-x-4">
              <div className="h-12 w-12 glass rounded-xl flex items-center justify-center" style={{ boxShadow: '0 0 15px rgba(139, 92, 246, 0.3)' }}>
                <svg className="h-6 w-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <div>
                <p className="text-sm text-gray-500">Username</p>
                <p className="font-semibold text-gray-900">@{user?.username}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="glass-card rounded-2xl p-6 animate-fade-in-up stagger-4 opacity-0">
          <h2 className="text-xl font-semibold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-4">
            Account Details
          </h2>
          <div className="overflow-hidden">
            <table className="min-w-full">
              <tbody className="divide-y divide-white/20">
                <tr className="hover:bg-white/10 transition-colors duration-300">
                  <td className="py-3 px-4 text-sm font-medium text-gray-500">User ID</td>
                  <td className="py-3 px-4 text-sm text-gray-900 font-mono">
                    <div className="flex items-center space-x-2">
                      <span>
                        {showUserId 
                          ? user?._id 
                          : user?._id ? `${user._id.substring(0, 4)}...xx` : 'N/A'}
                      </span>
                      <button 
                        onClick={() => setShowUserId(!showUserId)} 
                        className="p-1 text-gray-400 hover:text-gray-600 transition-colors rounded"
                        title={showUserId ? "Hide ID" : "Show ID"}
                      >
                        {showUserId ? <HiEyeOff className="h-4 w-4" /> : <HiEye className="h-4 w-4" />}
                      </button>
                      <button 
                        onClick={() => {
                          if (user?._id) {
                            navigator.clipboard.writeText(user._id);
                            toast.success('User ID copied to clipboard');
                          }
                        }}
                        className="p-1 text-gray-400 hover:text-gray-600 transition-colors rounded"
                        title="Copy ID"
                      >
                        <HiClipboardCopy className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
                <tr className="hover:bg-white/10 transition-colors duration-300">
                  <td className="py-3 px-4 text-sm font-medium text-gray-500">Full Name</td>
                  <td className="py-3 px-4 text-sm text-gray-900">{user?.fullName}</td>
                </tr>
                <tr className="hover:bg-white/10 transition-colors duration-300">
                  <td className="py-3 px-4 text-sm font-medium text-gray-500">Username</td>
                  <td className="py-3 px-4 text-sm text-gray-900">@{user?.username}</td>
                </tr>
                <tr className="hover:bg-white/10 transition-colors duration-300">
                  <td className="py-3 px-4 text-sm font-medium text-gray-500">Email</td>
                  <td className="py-3 px-4 text-sm text-gray-900">{user?.email}</td>
                </tr>
                <tr className="hover:bg-white/10 transition-colors duration-300">
                  <td className="py-3 px-4 text-sm font-medium text-gray-500">Avatar</td>
                  <td className="py-3 px-4 text-sm text-gray-900">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${user?.avatar ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                      {user?.avatar ? "Set" : "Not set"}
                    </span>
                  </td>
                </tr>
                <tr className="hover:bg-white/10 transition-colors duration-300">
                  <td className="py-3 px-4 text-sm font-medium text-gray-500">Cover Image</td>
                  <td className="py-3 px-4 text-sm text-gray-900">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${user?.coverImage ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                      {user?.coverImage ? "Set" : "Not set"}
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
      
      {/* Modal for viewing cover image */}
      {viewCoverModal && user?.coverImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm" onClick={() => setViewCoverModal(false)}>
          <div className="relative max-w-5xl w-full max-h-[90vh] flex items-center justify-center" onClick={e => e.stopPropagation()}>
            <img src={user.coverImage} alt="Cover Full" className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl" />
            <button
              onClick={() => setViewCoverModal(false)}
              className="absolute -top-12 right-0 p-2 text-white/70 hover:text-white transition-colors"
            >
              <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      )}

      {/* Cropper Modal */}
      {showCropperModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 animate-fade-in-up">
          <div className="bg-white rounded-2xl w-full max-w-4xl overflow-hidden shadow-2xl flex flex-col h-[80vh]">
            <div className="p-4 border-b border-gray-100 flex justify-between items-center">
              <h3 className="text-lg font-semibold text-gray-800">Crop Cover Image</h3>
              <button onClick={() => setShowCropperModal(false)} className="p-1 hover:bg-gray-100 rounded-full transition">
                <svg className="h-6 w-6 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            <div className="relative flex-1 bg-gray-900">
              <Cropper
                image={imageSrc}
                crop={crop}
                zoom={zoom}
                aspect={aspectRatio}
                onCropChange={setCrop}
                onCropComplete={onCropComplete}
                onZoomChange={setZoom}
                showGrid={false}
              />
            </div>
            
            <div className="p-4 bg-white border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 w-full sm:w-auto flex-1">
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-medium text-gray-500">Ratio:</span>
                  <select 
                    className="bg-gray-50 border border-gray-200 text-gray-700 text-sm rounded-lg focus:ring-primary-500 p-2 cursor-pointer outline-none"
                    value={aspectRatio}
                    onChange={(e) => setAspectRatio(parseFloat(e.target.value))}
                  >
                    <option value={4/1}>Banner (4:1)</option>
                    <option value={3/1}>Wide (3:1)</option>
                    <option value={16/9}>Widescreen (16:9)</option>
                    <option value={3/2}>Classic (3:2)</option>
                    <option value={4/3}>Standard (4:3)</option>
                    <option value={1/1}>Square (1:1)</option>
                  </select>
                </div>

                <div className="flex items-center space-x-2 w-full sm:w-48">
                  <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                  </svg>
                  <input
                    type="range"
                    value={zoom}
                    min={1}
                    max={3}
                    step={0.1}
                    aria-labelledby="Zoom"
                    onChange={(e) => setZoom(e.target.value)}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary-600"
                  />
                </div>
              </div>
              <div className="flex space-x-3 w-full sm:w-auto">
                <button
                  onClick={() => setShowCropperModal(false)}
                  className="flex-1 sm:flex-none px-6 py-2 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition font-medium"
                >
                  Cancel
                </button>
                <button
                  onClick={showCroppedImage}
                  className="flex-1 sm:flex-none px-6 py-2 bg-gradient-to-r from-primary-600 to-purple-600 text-white rounded-xl hover:shadow-lg hover:scale-105 transition font-medium"
                >
                  Save Crop
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default Dashboard;
