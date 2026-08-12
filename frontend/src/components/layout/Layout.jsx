import { Outlet } from "react-router-dom";
import Navbar from "../Navbar";
import Sidebar from "../Sidebar";
import RightSidebar from "../RightSidebar";

function Layout() {
  return (
    <div className="min-h-screen bg-white dark:bg-black text-slate-900 dark:text-slate-100">
      <Navbar />

      <div className="max-w-7xl mx-auto flex justify-center px-0 sm:px-4 lg:px-8">
        {/* Left Navigation Sidebar */}
        <Sidebar />

        {/* Central Feed Container */}
        <main className="flex-1 max-w-[600px] min-h-screen border-r border-l border-slate-200 dark:border-slate-800 pb-16 sm:pb-0">
          <Outlet />
        </main>

        {/* Right Sidebar (Trends & Recommendations) */}
        <RightSidebar />
      </div>
    </div>
  );
}

export default Layout;
