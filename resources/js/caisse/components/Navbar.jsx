import { NavLink, useNavigate } from "react-router";
import { FaHome, FaUserShield } from "react-icons/fa";
import { HiMiniArrowTrendingDown, HiMiniArrowTrendingUp } from "react-icons/hi2";
import { IoLogOutOutline } from "react-icons/io5";

const ADMIN_EMAIL = "admin@caisse-manager.test";

const navItems = [
  {
    to: "/",
    label: "Dashboard",
    icon: <FaHome />,
  },
  {
    to: "/recettes",
    label: "Recettes",
    icon: <HiMiniArrowTrendingUp />,
  },
  {
    to: "/charges",
    label: "Charges",
    icon: <HiMiniArrowTrendingDown />,
  },
  {
    to: "/admin",
    label: "Administrateur",
    icon: <FaUserShield />,
    adminOnly: true,
  },
];

function Navbar() {
  const navigate = useNavigate();
  const currentEmail = localStorage.getItem("token");
  const isAdmin = currentEmail === ADMIN_EMAIL;

  const visibleItems = navItems.filter((item) => !item.adminOnly || isAdmin);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#cfe0ef] bg-white/90 backdrop-blur">
      <nav className="mx-auto flex w-full max-w-[1400px] items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          <img
            src="/logo_caisse.png"
            alt="logo"
            className="h-11 w-11 rounded-xl border border-[#d2e1ef] bg-white p-1.5"
          />
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5d738b]">
              Caisse Manager
            </p>
            <p className="text-sm font-bold text-[#102741]">Gestion financiere</p>
          </div>
        </div>

        <ul className="hidden items-center gap-2 md:flex">
          {visibleItems.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  `inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold transition ${
                    isActive
                      ? "bg-[#1e4d7b] text-white shadow-sm"
                      : "text-[#405b75] hover:bg-[#edf4fb]"
                  }`
                }
              >
                {item.icon}
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex items-center gap-2 rounded-xl border border-[#d7e5f2] bg-white px-3 py-2 text-sm font-semibold text-[#1e4d7b] transition hover:bg-[#f2f7fc]"
        >
          <IoLogOutOutline className="text-lg" />
          Deconnexion
        </button>
      </nav>

      <div className="mx-auto block w-full max-w-[1400px] px-4 pb-3 md:hidden sm:px-6">
        <ul className={`grid gap-2 ${isAdmin ? "grid-cols-4" : "grid-cols-3"}`}>
          {visibleItems.map((item) => (
            <li key={`mobile-${item.to}`}>
              <NavLink
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  `inline-flex w-full items-center justify-center gap-1 rounded-lg px-2 py-2 text-xs font-semibold transition ${
                    isActive
                      ? "bg-[#1e4d7b] text-white"
                      : "bg-[#f4f8fc] text-[#405b75]"
                  }`
                }
              >
                {item.icon}
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}

export default Navbar;
