import { NavLink, Link } from "react-router-dom";
import profileImg from '../../assets/user-profile-icon-circle_1256048-12499.avif'

export default function Navbar() {
  return (
    <>
      <div className="bg-base-200  shadow-sm fixed w-full z-50">
        <div className="navbar w-[98%] sm:w-[90%] mx-auto flex justify-between ">
          <div className="navbar-start !w-auto">
            <div className="dropdown">
              <div
                tabIndex={0}
                role="button"
                className="btn btn-ghost lg:hidden"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  {" "}
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h8m-8 6h16"
                  />{" "}
                </svg>
              </div>
              <ul
                tabIndex={0}
                className="menu  menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow *:text-lg"
              >
                <li className="text-lg hover:bg-mainColor-500 hover:rounded-lg hover:text-white">
                  <NavLink
                    className="text-sm px-2 flex flex-row font-bold"
                    to="/"
                  >
                    <span>Home</span>
                  </NavLink>
                </li>
                <li className="">
                  <NavLink
                    className="text-sm px-2 flex flex-row font-bold"
                    to="allTasks"
                  >
                    <span>All Tasks</span>
                  </NavLink>
                </li>
                <li className="">
                  <NavLink
                    className="text-sm px-2 flex flex-row font-bold"
                    to="addTask"
                  >
                    <span>Add Task</span>
                  </NavLink>
                </li>
              </ul>
            </div>
          </div>
          <div className="navbar-center !w-auto hidden lg:flex">
            <ul className="menu menu-horizontal px-1">
              <li className="text-lg   hover:bg-mainColor-500 hover:rounded-4xl hover:text-white">
                <NavLink to="/">Home</NavLink>
              </li>
              <li className="text-lg">
                <NavLink to="allTasks">All Tasks</NavLink>
              </li>
              <li className="text-lg">
                <NavLink to="addTask">Add Task</NavLink>
              </li>
            </ul>
          </div>
          <div className="navbar-end !w-auto  sm:flex list-none">
            <ul className="menu menu-horizontal ">
              <li className="text-lg">
                <Link to="/profile"><img src={profileImg} alt="Profile" className="w-10 h-10 rounded-full" /></Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
