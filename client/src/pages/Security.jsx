import { useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import Spinner from "../components/Spinner.jsx";
import toast from "react-hot-toast";

const Security = () => {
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
    <div className="max-w-4xl mx-auto w-full">
      <div className="mb-8 animate-fade-in-up">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
          Security
        </h1>
        <p className="mt-1 text-gray-600">
          Manage your account security and password settings.
        </p>
      </div>

      <div className="glass-card rounded-2xl p-6 md:p-8 animate-fade-in-up stagger-1 opacity-0">
        <h2 className="text-xl font-semibold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-6 flex items-center">
          <svg className="w-5 h-5 mr-2 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
          Change Password
        </h2>
        
        <form onSubmit={handleSubmit} className="space-y-5 max-w-xl">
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

          <div className="animate-fade-in-up stagger-6 opacity-0 pt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary w-full sm:w-auto px-8"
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
  );
};

export default Security;
