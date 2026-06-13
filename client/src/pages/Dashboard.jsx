import { useAuth } from "../context/AuthContext.jsx";

const Dashboard = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="mt-1 text-gray-600">
            Welcome back, {user?.fullName}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center space-x-4">
              <div className="h-12 w-12 bg-primary-100 rounded-xl flex items-center justify-center">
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

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center space-x-4">
              <div className="h-12 w-12 bg-green-100 rounded-xl flex items-center justify-center">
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

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center space-x-4">
              <div className="h-12 w-12 bg-purple-100 rounded-xl flex items-center justify-center">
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

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Account Details
          </h2>
          <div className="overflow-hidden">
            <table className="min-w-full">
              <tbody className="divide-y divide-gray-100">
                <tr>
                  <td className="py-3 px-4 text-sm font-medium text-gray-500">
                    User ID
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-900 font-mono">
                    {user?._id}
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-sm font-medium text-gray-500">
                    Full Name
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-900">
                    {user?.fullName}
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-sm font-medium text-gray-500">
                    Username
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-900">
                    @{user?.username}
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-sm font-medium text-gray-500">
                    Email
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-900">
                    {user?.email}
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-sm font-medium text-gray-500">
                    Avatar
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-900">
                    {user?.avatar?.url || "Not set"}
                  </td>
                </tr>
                <tr>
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
