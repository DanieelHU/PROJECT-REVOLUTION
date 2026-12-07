import { Outlet, NavLink } from "react-router";
import ToggleTheme from "../components/ToggleTheme";


const HomeLayout = () => {
    return (
        <div className="min-h-screen bg-base-100 text-base-content">
            <div className="navbar bg-base-100 shadow-sm p-3">
                <div className="navbar-start">
                    {/* <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                            <svg aria-label="Menu" xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                        </div>
                         <ul
                            tabIndex={-1}
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                            <li><NavLink to={"/"}>Főoldal</NavLink></li>
                            <li>
                                <a>Házikupa</a>
                                <ul className="p-2">
                                    <li><a></a></li>
                                    <li><a>Csapat</a></li>
                                </ul>
                            </li>
                            <li><NavLink to={"/simulation"}>Szimuláció</NavLink></li>
                        </ul> 
                    </div> */}
                    <a className="text-xl">ESPORT HUB</a>
                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1">
                        <li><NavLink to={"/"}>Főoldal</NavLink></li>
                        <li>
                            <details>
                                <summary>Házikupa</summary>
                                <ul className="p-2 bg-base-100 w-40 z-1">
                                    <li><a>Egyéni</a></li>
                                    <li><a>Csapat</a></li>
                                </ul>
                            </details>
                        </li>
                        <li><NavLink to={"/simulation"}>Szimuláció</NavLink></li>
                    </ul>
                </div>
                <div className="navbar-end ml-3 me-3">
                    <ToggleTheme />
                </div>
            </div>
            <main className="p-4">
                <Outlet />
            </main>
        </div>
    )
}

export default HomeLayout