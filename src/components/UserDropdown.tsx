import { useAuthStore } from "../stores/auth.store";
import { Avatar } from "./Avatar";
import { TbLogout } from "react-icons/tb";

interface Props {
  classes: string;
  image?: string;
}

export const UserDropdown = ({ classes }: Props) => {
  const logout = useAuthStore((s) => s.logout);
  const user = useAuthStore((s) => s.user);
  const email = user?.email || "";
  const initial = email.slice(0, 1).toUpperCase() || "?";

  const memberSince = user?.metadata?.creationTime
    ? new Date(user.metadata.creationTime).toLocaleDateString()
    : null;

  return (
    <div className={`${classes} dropdown dropdown-end`}>
      <div tabIndex={0} role="button" className="cursor-pointer">
        <Avatar />
      </div>
      <ul
        tabIndex={0}
        className="dropdown-content menu bg-base-100 rounded-box z-[1] w-64 p-2 shadow-xl mt-2 border border-base-300"
      >
        <li className="pointer-events-none">
          <div className="flex items-center gap-3 px-2 py-2">
            <div className="avatar placeholder">
              <div className="bg-gradient-to-br from-blue-500 to-purple-600 text-white w-10 rounded-full">
                <span className="text-base font-semibold">{initial}</span>
              </div>
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-base-content truncate">
                {email}
              </p>
              {memberSince && (
                <p className="text-xs text-base-content/60">
                  Member since {memberSince}
                </p>
              )}
            </div>
          </div>
        </li>
        <li className="mt-1 border-t border-base-300 pt-1">
          <button
            onClick={logout}
            className="flex items-center gap-2 text-error font-medium"
          >
            <TbLogout size={18} />
            Log Out
          </button>
        </li>
      </ul>
    </div>
  );
};
