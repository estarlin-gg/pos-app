import { IconType } from "react-icons";
import { NavLink } from "react-router-dom";

interface NavItemProps {
  to: string;
  icon: IconType;
  label: string;
  onClick?: () => void;
}

export const NavItem = ({ to, icon: Icon, label, onClick }: NavItemProps) => (
  <li className="w-full lg:w-fit">
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex items-center capitalize font-medium p-3 lg:px-3 lg:py-2 rounded-lg transition-colors w-full ${
          isActive
            ? "bg-white text-neutral-800 shadow-sm"
            : "text-white hover:bg-neutral-700/60 hover:text-white"
        }`
      }
      onClick={onClick}
    >
      <Icon className="text-xl lg:text-lg mr-2.5" />
      <span className="text-sm">{label}</span>
    </NavLink>
  </li>
);
