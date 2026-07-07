import { Outlet } from "react-router";
import Navbar from "../Navbar";

const AppLayout = () => {
  return (
    <div className="min-h-screen bg-[#edf4fb]">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_15%_20%,rgba(47,136,191,0.12),transparent_30%),radial-gradient(circle_at_85%_85%,rgba(30,77,123,0.09),transparent_35%)]" />
      <Navbar />

      <main className="mx-auto w-full max-w-[1400px] px-4 py-6 sm:px-6">
        <Outlet />
      </main>
    </div>
  );
};

export default AppLayout;
