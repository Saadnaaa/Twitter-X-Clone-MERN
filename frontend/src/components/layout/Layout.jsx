import { Outlet } from "react-router-dom";
import Navbar from "../Navbar";
import Sidebar from "../Sidebar";
import RightSidebar from "../RightSidebar";

function Layout() {
  return (
    <div>
      <Navbar />

      <div>
        <Sidebar />

        <main>
          <Outlet />
        </main>

        <RightSidebar />
      </div>
    </div>
  );
}

export default Layout;
