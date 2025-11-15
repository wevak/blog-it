import React from "react";
import { NavLink } from "react-router-dom";
import { FaRegFileAlt, FaUserCircle } from "react-icons/fa";
import "./Sidebar.css"
import { useHistory } from "react-router";


const Sidebar = () => {
  // let navigate = useNavigate();
  let history = useHistory();

  const navigateToBlogsPage = () => {
    history.push("/dashboard");
  }

  return (
    <aside className="sidebar">
      <div className="sidebar-top" onClick={navigateToBlogsPage} >
        <div className="icon-wrapper active">
          <FaRegFileAlt size={20} />
        </div>
      </div>
      <div className="sidebar-bottom">
        <div className="icon-wrapper">
          <FaUserCircle size={22} />
        </div>
      </div>
    </aside>
  );
  // return (
  //   <aside className="w-16 md:w-20 bg-white border-r flex flex-col items-center justify-between py-4">
  //     {/* Top navigation links */}
  //     <div className="flex flex-col space-y-4">
  //       <NavLink
  //         exact
  //         to="/"
  //         activeClassName="bg-gray-200"
  //         className="w-10 h-10 flex items-center justify-center rounded-lg text-gray-700 hover:bg-gray-100"
  //       >
  //         📰
  //       </NavLink>
  //       <NavLink
  //         exact
  //         to="/blog"
  //         activeClassName="bg-gray-200"
  //         className="w-10 h-10 flex items-center justify-center rounded-lg text-gray-700 hover:bg-gray-100"
  //       >
  //         blog
  //       </NavLink>
  //       <NavLink
  //         to="/profile"
  //         activeClassName="bg-gray-200"
  //         className="w-10 h-10 flex items-center justify-center rounded-lg text-gray-700 hover:bg-gray-100"
  //       >
  //         ℹ️
  //       </NavLink>
  //       <NavLink
  //         to="/settings"
  //         activeClassName="bg-gray-200"
  //         className="w-10 h-10 flex items-center justify-center rounded-lg text-gray-700 hover:bg-gray-100"
  //       >
  //         ⚙️
  //       </NavLink>
  //     </div>

  //     {/* Bottom avatar placeholder */}
  //     <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 text-sm">
  //       👤
  //     </div>
  //   </aside>
  // );
};

export default Sidebar;
