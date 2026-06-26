import { useAuth } from "../context/AuthContext.jsx";

const Dashboard = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen animated-bg relative overflow-hidden">
      <div className="orb orb-1" style={{ width: '300px', height: '300px' }} />
      <div className="orb orb-2" style={{ width: '250px', height: '250px' }} />
      <div className="orb orb-4" style={{ width: '180px', height: '180px' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        <div className="mb-8 animate-fade-in-up">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
            Dashboard
          </h1>
          <p className="mt-1 text-gray-600">
            Welcome back, {user?.fullName}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <div className="glass-card rounded-2xl p-6 animate-fade-in-up stagger-1 opacity-0">
            <div className="flex items-center space-x-4">
              <div className="h-12 w-12 glass rounded-xl flex items-center justify-center shadow-glow">
                <svg
                  className="h-6 w-6 text-primary-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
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
                <svg
                  className="h-6 w-6 text-green-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207"
                  />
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
                <svg
                  className="h-6 w-6 text-purple-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
              </div>
              <div>
                <p className="text-sm text-gray-500">Username</p>
                <p className="font-semibold text-gray-900">
                  @{user?.username}
                </p>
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
                  <td className="py-3 px-4 text-sm font-medium text-gray-500">
                    User ID
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-900 font-mono">
                    {user?._id}
                  </td>
                </tr>
                <tr className="hover:bg-white/10 transition-colors duration-300">
                  <td className="py-3 px-4 text-sm font-medium text-gray-500">
                    Full Name
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-900">
                    {user?.fullName}
                  </td>
                </tr>
                <tr className="hover:bg-white/10 transition-colors duration-300">
                  <td className="py-3 px-4 text-sm font-medium text-gray-500">
                    Username
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-900">
                    @{user?.username}
                  </td>
                </tr>
                <tr className="hover:bg-white/10 transition-colors duration-300">
                  <td className="py-3 px-4 text-sm font-medium text-gray-500">
                    Email
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-900">
                    {user?.email}
                  </td>
                </tr>
                <tr className="hover:bg-white/10 transition-colors duration-300">
                  <td className="py-3 px-4 text-sm font-medium text-gray-500">
                    Avatar
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-900">
                    {user?.avatar?.url || "Not set"}
                  </td>
                </tr>
                <tr className="hover:bg-white/10 transition-colors duration-300">
                  <td className="py-3 px-4 text-sm font-medium text-gray-500">
                    Cover Image
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-900">
                    {user?.coverImage?.url || "Not set"}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
