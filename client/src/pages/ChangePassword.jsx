import { useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import Spinner from "../components/Spinner.jsx";
import toast from "react-hot-toast";

const ChangePassword = () => {
  const [formData, setFormData] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [showPasswords, setShowPasswords] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { changePassword } = useAuth();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.newPassword !== formData.confirmPassword) {
      toast.error("New passwords do not match");
      return;
    }

    if (formData.newPassword.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }

    setIsSubmitting(true);

    const result = await changePassword({
      oldPassword: formData.oldPassword,
      newPassword: formData.newPassword,
    });

    if (result.success) {
      toast.success("Password changed successfully!");
      setFormData({ oldPassword: "", newPassword: "", confirmPassword: "" });
    } else {
      toast.error(result.message);
    }

    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen animated-bg relative overflow-hidden">
      <div className="orb orb-1" style={{ width: '280px', height: '280px' }} />
      <div className="orb orb-2" style={{ width: '220px', height: '220px' }} />
      <div className="orb orb-3" style={{ width: '200px', height: '200px' }} />

      <div className="max-w-lg mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
        <div className="text-center mb-8 animate-fade-in-up">
          <div className="mx-auto h-16 w-16 glass-card rounded-2xl flex items-center justify-center mb-4 animate-bounce-in shadow-glass-lg">
            <svg
              className="h-8 w-8 text-primary-600"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"
              />
            </svg>
          </div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
            Change Password
          </h1>
          <p className="mt-2 text-gray-600">
            Update your password to keep your account secure
          </p>
        </div>

        <div className="glass-card rounded-3xl p-8 animate-fade-in-up stagger-1">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="animate-fade-in-up stagger-2 opacity-0">
              <label htmlFor="oldPassword" className="glass-label">
                Current password
              </label>
              <input
                id="oldPassword"
                name="oldPassword"
                type={showPasswords ? "text" : "password"}
                required
                value={formData.oldPassword}
                onChange={handleChange}
                className="input-field"
                placeholder="Enter current password"
              />
            </div>

            <div className="animate-fade-in-up stagger-3 opacity-0">
              <label htmlFor="newPassword" className="glass-label">
                New password
              </label>
              <input
                id="newPassword"
                name="newPassword"
                type={showPasswords ? "text" : "password"}
                required
                value={formData.newPassword}
                onChange={handleChange}
                className="input-field"
                placeholder="Min 6 characters"
              />
            </div>

            <div className="animate-fade-in-up stagger-4 opacity-0">
              <label htmlFor="confirmPassword" className="glass-label">
                Confirm new password
              </label>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type={showPasswords ? "text" : "password"}
                required
                value={formData.confirmPassword}
                onChange={handleChange}
                className="input-field"
                placeholder="Re-enter new password"
              />
            </div>

            <div className="flex items-center animate-fade-in-up stagger-5 opacity-0">
              <input
                id="showPasswords"
                type="checkbox"
                checked={showPasswords}
                onChange={(e) => setShowPasswords(e.target.checked)}
                className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
              />
              <label
                htmlFor="showPasswords"
                className="ml-2 text-sm text-gray-600"
              >
                Show passwords
              </label>
            </div>

            <div className="animate-fade-in-up stagger-6 opacity-0">
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary"
              >
                {isSubmitting ? (
                  <>
                    <Spinner size="sm" />
                    <span>Updating...</span>
                  </>
                ) : (
                  <span>Update Password</span>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ChangePassword;
