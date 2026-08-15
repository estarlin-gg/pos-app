import { useAuthStore } from "../stores/auth.store";

export const Avatar = () => {
  const user = useAuthStore((s) => s.user);
  const email = user?.email || "";
  const initial = email.slice(0, 1).toUpperCase() || "?";

  return (
    <div className="flex gap-3 items-center">
      <div className="avatar placeholder">
        <div className="bg-gradient-to-br from-blue-500 to-purple-600 text-white w-9 rounded-full">
          <span className="text-sm font-semibold">{initial}</span>
        </div>
      </div>
      <div className="hidden xl:block space-y-0.5 min-w-0">
        <span className="text-white text-sm font-medium block truncate max-w-[160px]">
          {email}
        </span>
        <span className="text-neutral-400 block text-xs">Signed in</span>
      </div>
    </div>
  );
};
