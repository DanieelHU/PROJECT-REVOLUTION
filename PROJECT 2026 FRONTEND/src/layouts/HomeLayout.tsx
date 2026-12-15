import { Outlet, NavLink, Link } from "react-router";
import ToggleTheme from "../components/ToggleTheme";
import headshotLogo from "../assets/hs-temp_logo.png";
import Footer from "../components/Footer";

const HomeLayout = () => {
  // Ideiglenes teszt-felhasználó (később ezt váltja ki az AuthContext)
  // Írd át a role-t "ADMIN"-ra, ha meg akarod nézni az Admin Panel menüpontot!!!!!!!
  const user = {
    username: "Teszt Szájzár",
    role: "USER" as "USER" | "ADMIN",
    coins: 1250,
  };

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    isActive
      ? "font-bold text-primary bg-primary/10 rounded-lg px-3 py-2"
      : "font-medium hover:bg-base-200 rounded-lg px-3 py-2 transition-colors";

  return (
    <div className="min-h-screen flex flex-col bg-base-100 text-base-content">
      {/* Felső Navigációs Sáv */}
      <header className="navbar bg-base-100/90 backdrop-blur-md border-b border-base-200 sticky top-0 z-50 px-4 lg:px-8">
        {/* Bal oldal: Mobil menü + Logó */}
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://w3.org"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-200 rounded-box z-[1] mt-3 w-52 p-2 shadow-lg"
            >
              <li>
                <NavLink to="/">Főoldal</NavLink>
              </li>
              <li>
                <NavLink to="/tournaments">Házikupák</NavLink>
              </li>
              <li>
                <NavLink to="/league">Iskolai Liga</NavLink>
              </li>
              <li>
                <NavLink to="/major">Major</NavLink>
              </li>
              <li>
                <NavLink to="/simulation">Szimulátor</NavLink>
              </li>
            </ul>
          </div>
          <Link
            to="/"
            className="text-base sm:text-xl font-black tracking-wider flex items-center gap-1.5 sm:gap-2.5 shrink-0"
          >
            <img
              src={headshotLogo}
              alt="Head2Head Logo"
              className="w-7 h-7 sm:w-8 sm:h-8 object-contain bg-primary/20 p-1 rounded-lg"
            />
            <span className="text-primary">HEAD</span>
            <span>2</span>
            <span className="text-primary">HEAD</span>
          </Link>
        </div>

        {/* Közép: Fő menüpontok */}
        <div className="navbar-center hidden lg:flex">
          <ul className="flex items-center gap-2 text-sm">
            <li>
              <NavLink to="/" className={navLinkClass}>
                Főoldal
              </NavLink>
            </li>
            <li>
              <NavLink to="/tournaments" className={navLinkClass}>
                Házikupák
              </NavLink>
            </li>
            <li>
              <NavLink to="/league" className={navLinkClass}>
                Iskolai Liga
              </NavLink>
            </li>
            <li>
              <NavLink to="/major" className={navLinkClass}>
                Major
              </NavLink>
            </li>
            <li>
              <NavLink to="/simulation" className={navLinkClass}>
                Szimulátor
              </NavLink>
            </li>
          </ul>
        </div>

        {/* Jobb oldal: V-Coin, Értesítés harang, Profil + Témaváltó */}
        <div className="navbar-end gap-2 sm:gap-3">
          {user ? (
            <>
              <div className="badge badge-outline badge-primary font-bold py-3 px-2.5 sm:px-3 gap-1.5 hidden sm:inline-flex shrink-0">
                <span>🪙</span>
                <span>{user.coins.toLocaleString("hu-HU")} V-Coin</span>
              </div>

              {/* Értesítések harang */}
              <div className="dropdown dropdown-end">
                <div
                  tabIndex={0}
                  role="button"
                  className="btn btn-ghost btn-circle btn-sm"
                >
                  <div className="indicator">
                    <svg
                      xmlns="http://w3.org"
                      className="h-5 w-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                      />
                    </svg>
                    <span className="badge badge-xs badge-primary indicator-item"></span>
                  </div>
                </div>
                <div
                  tabIndex={0}
                  className="card card-compact dropdown-content bg-base-200 z-[1] mt-3 w-72 shadow-xl border border-base-300"
                >
                  <div className="card-body">
                    <span className="font-bold text-sm">Értesítések</span>
                    <p className="text-xs opacity-80">
                      Üdv a Head2Head platformon! Nincs új értesítésed.
                    </p>
                  </div>
                </div>
              </div>

              {/* Profil lenyíló menü */}
              <div className="dropdown dropdown-end">
                <div
                  tabIndex={0}
                  role="button"
                  className="btn btn-ghost btn-circle avatar placeholder"
                >
                  <div className="bg-primary text-primary-content w-9 rounded-full font-bold">
                    <span>{user.username.slice(0, 2).toUpperCase()}</span>
                  </div>
                </div>
                <ul
                  tabIndex={0}
                  className="menu menu-sm dropdown-content bg-base-200 rounded-box z-[1] mt-3 w-56 p-2 shadow-xl border border-base-300 gap-1"
                >
                  <li>
                    <Link to="/profile">Profil & Statisztikák</Link>
                  </li>

                  {/* Csak Adminnak látszik */}
                  {user.role === "ADMIN" && (
                    <li>
                      <Link to="/admin" className="text-primary font-semibold">
                        Admin Panel
                      </Link>
                    </li>
                  )}

                  <div className="divider my-0"></div>

                    {/* Csak kisképernyőn látszik a profil menüben, nagyobb képernyőn rejtve */}
                  <div className="inline-flex items-center gap-2 rounded-full border border-base-content/25 bg-base-300/70 px-3.5 py-1.5 text-sm font-extrabold text-base-content shadow-sm shrink-0">
                    <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-amber-400 text-xs font-black text-amber-950">
                      🪙
                    </span>
                    <span className="tracking-wide">
                      {user.coins.toLocaleString("hu-HU")} V-Coin
                    </span>
                  </div>

                  <div className="divider my-0 sm:hidden"></div>

                  {/* Nem kattintható, éles szövegszínű témaváltó sor */}
                  <div className="px-3 py-1.5 flex items-center justify-between text-base-content">
                    <span className="text-xs font-medium">Téma váltása:</span>
                    <ToggleTheme />
                  </div>

                  <div className="divider my-0"></div>
                  
                  <li>
                    <button className="text-error">Kijelentkezés</button>
                  </li>
                </ul>
              </div>
              
            </>
          ) : (
            <div className="flex items-center gap-2">
              <ToggleTheme />
              <Link to="/login" className="btn btn-primary btn-sm font-bold">
                Bejelentkezés
              </Link>
            </div>
          )}
        </div>
      </header>

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 lg:px-8 py-6">
        <Outlet />
      </main>

      {/* Lábléc */}
      <Footer />
    </div>
  );
};

export default HomeLayout;
