import { Briefcase, LogOut, Settings, Users } from "lucide-react";
import "../../styles/sideBar.css"
import { Link } from "react-router-dom";
const Sidebar = ({ activeMenu, setActiveMenu } : { activeMenu: string, setActiveMenu: (name : string) => void }) => {
  return (
    <>
      <div className="sidebar">
        <div className="sidebar-header">
          <div className="sidebar-logo">
            <Briefcase size={28} />
            <Link to={"/"}>ISTICHARA</Link>
          </div>
        </div>

        <div className="sidebar-menu">
          <Link
            to={"/dashboard"}
            className={`menu-item ${activeMenu === "avocats" ? "active" : ""}`}
            onClick={() => setActiveMenu("avocats")}
          >
            <Users size={18} />
            <span>Avocats</span>
          </Link>

          <Link
            to={"/dashboard/huissiers"}
            className={`menu-item ${activeMenu === "huissiers" ? "active" : ""}`}
            onClick={() => setActiveMenu("huissiers")}
          >
            <Briefcase size={18} />
            <span>Huissiers</span>
          </Link>

          <div
            className={`menu-item ${activeMenu === "settings" ? "active" : ""}`}
            onClick={() => setActiveMenu("settings")}
          >
            <Settings size={18} />
            <Link to={""}>Paramètres</Link>
          </div>
        </div>

        <div className="sidebar-footer">
          <div className="user-profile">
            <div className="user-avatar">AD</div>
            <div className="user-info">
              <div className="user-name">Admin User</div>
              <div className="user-role">Administrateur</div>
            </div>
          </div>

          <Link
            to={"/auth/Logout"}
            className="menu-item"
            style={{ padding: "0.75rem 1rem" }}
          >
            <LogOut size={18} />
            <span>Déconnexion</span>
          </Link>
        </div>
      </div>
    </>
  );
};


export default Sidebar;
