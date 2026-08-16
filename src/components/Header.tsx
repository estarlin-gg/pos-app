import { useState } from "react";
import { IoHomeOutline } from "react-icons/io5";
import { TfiMenuAlt } from "react-icons/tfi";
import { MdOutlineHistory } from "react-icons/md";
import { HiOutlineArchiveBox } from "react-icons/hi2";
import { LuSettings } from "react-icons/lu";
import { TbLogout } from "react-icons/tb";
import { UserDropdown } from "./UserDropdown";
import { NavItem } from "./NavItem";
import { BiMenu } from "react-icons/bi";
import { CgClose } from "react-icons/cg";
import { Button } from "./Button";
import { useAuthStore } from "../stores/auth.store";

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);

  const email = user?.email || "";
  const initial = email.slice(0, 1).toUpperCase() || "?";

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const handleLogout = () => {
    closeMenu();
    logout();
  };

  return (
    <header className="bg-neutral-800 h-14 flex justify-between items-center px-4 lg:px-6">
      <div className="flex justify-between items-center w-full lg:w-fit">
        <h2 className="text-white text-2xl font-semibold">Mima Pos</h2>
        <Button
          classes="text-white lg:hidden z-50"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          ariaLabel="Toggle navigation menu"
        >
          {isMenuOpen ? <CgClose size={28} /> : <BiMenu size={28} />}
        </Button>
      </div>

      <nav className="hidden lg:flex items-center gap-1">
        <ul className="flex items-center gap-1 list-none">
          <NavItem to="dashboard" icon={IoHomeOutline} label="Dashboard" />
          <NavItem to="menu" icon={TfiMenuAlt} label="Menu" />
          <NavItem to="history" icon={MdOutlineHistory} label="History" />
          <NavItem to="products" icon={HiOutlineArchiveBox} label="Products" />
          <NavItem to="settings" icon={LuSettings} label="Settings" />
        </ul>
        <UserDropdown classes="ml-2 border-l border-neutral-700 pl-4" />
      </nav>

      {isMenuOpen && (
        <div className="fixed inset-x-0 top-14 bottom-0 z-30 bg-neutral-800 lg:hidden overflow-y-auto fade-in">
          <div className="flex flex-col gap-4 p-4">
            <div className="flex items-center justify-between bg-neutral-700/50 rounded-xl p-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="avatar placeholder">
                  <div className="bg-gradient-to-br from-blue-500 to-purple-600 text-white w-10 rounded-full">
                    <span className="text-base font-semibold">{initial}</span>
                  </div>
                </div>
                <div className="min-w-0">
                  <p className="text-white text-sm font-medium truncate">
                    {email}
                  </p>
                  <p className="text-neutral-400 text-xs">Signed in</p>
                </div>
              </div>
              <Button
                classes="btn btn-error btn-sm"
                text="Log out"
                onClick={handleLogout}
              >
                <TbLogout size={16} />
              </Button>
            </div>

            <ul className="flex flex-col gap-1 list-none">
              <NavItem
                to="dashboard"
                icon={IoHomeOutline}
                label="Dashboard"
                onClick={closeMenu}
              />
              <NavItem
                to="menu"
                icon={TfiMenuAlt}
                label="Menu"
                onClick={closeMenu}
              />
              <NavItem
                to="history"
                icon={MdOutlineHistory}
                label="History"
                onClick={closeMenu}
              />
              <NavItem
                to="products"
                icon={HiOutlineArchiveBox}
                label="Products"
                onClick={closeMenu}
              />
              <NavItem
                to="settings"
                icon={LuSettings}
                label="Settings"
                onClick={closeMenu}
              />
            </ul>
          </div>
        </div>
      )}
    </header>
  );
};
