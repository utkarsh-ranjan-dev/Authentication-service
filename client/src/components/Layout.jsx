import { useState } from "react";
import Navbar from "./Navbar.jsx";
import Sidebar from "./Sidebar.jsx";

const Layout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div className="min-h-screen animated-bg relative flex flex-col">
      <div className="orb orb-1" style={{ width: '400px', height: '400px', top: '-10%', left: '-5%' }} />
      <div className="orb orb-2" style={{ width: '300px', height: '300px', bottom: '-10%', right: '-5%' }} />
      
      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar toggleSidebar={toggleSidebar} />
        <div className="flex flex-1 overflow-hidden">
          <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
          <main className="flex-1 overflow-y-auto">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
};

export default Layout;
