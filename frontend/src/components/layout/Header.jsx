import { Bell, Search } from "lucide-react";
import { useNavigate } from "react-router-dom";
import useAuthStore from "../../store/authStore";

function Header() {
  const navigate = useNavigate();

  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  const userName = user?.fullName || "User";
  const initial = userName.charAt(0).toUpperCase();

  return (
    <header className="flex h-16 items-center justify-between border-b bg-white px-6">
      <div>
        <h2 className="text-xl font-semibold text-gray-800">Good Morning 👋</h2>

        <p className="text-sm text-gray-500">Welcome back, {userName}</p>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden items-center gap-2 rounded-xl bg-gray-100 px-4 py-2 md:flex">
          <Search size={18} className="text-gray-400" />

          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent outline-none"
          />
        </div>

        <button className="rounded-full p-2 hover:bg-gray-100">
          <Bell size={21} />
        </button>

        <div className="group relative">
          <button className="flex h-9 w-9 items-center justify-center rounded-full bg-green-100 font-semibold text-green-700">
            {initial}
          </button>

          <div className="absolute right-0 top-8 z-50 hidden w-52 rounded-xl border bg-white p-2 shadow-lg group-hover:block">
            <div className="border-b px-3 py-2">
              <p className="font-semibold text-gray-800">{userName}</p>

              <p className="truncate text-xs text-gray-500">{user?.email}</p>
            </div>

            <button
              onClick={handleLogout}
              className="mt-1 w-full rounded-lg px-3 py-2 text-left text-sm text-red-600 hover:bg-red-50"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
