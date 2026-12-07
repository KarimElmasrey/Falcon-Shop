
import { Outlet, useLocation } from "react-router-dom";

import Header from "./Header";
// import Footer from "./Footer";
import FalconChat from "../UI/FalconChat/FalconChat";

export default function Layout() {
  const location = useLocation();

  // Check if current page is an Admin page
  const isAdminRoute = location.pathname.startsWith("/admin");

  return (
    <>
      {/* Store Header */}
      {!isAdminRoute && <Header />}

      <main className="min-h-screen bg-[#050816]">
        <Outlet />
      </main>

      {/* Store Footer */}
      {/* {!isAdminRoute && <Footer />} */}

      {/* Falcon Chat - Store Pages Only */}
      {!isAdminRoute && <FalconChat />}
    </>
  );
}
