import { useAuthStore } from "@/store/authStore";
import { LogOut, User, Bell, Search } from "lucide-react";

export const Navbar = () => {
  const { user, logout } = useAuthStore();

  return (
    <nav className="h-20 glass sticky top-0 z-50 flex items-center justify-between px-8 mx-4 mt-4 rounded-2xl shadow-sm border-white/40">
      <div className="flex items-center gap-2">
        <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
            <div className="w-5 h-5 bg-gradient-to-br from-primary to-purple-400 rounded-md" />
        </div>
        <div>
            <h1 className="font-bold text-xl tracking-tight text-gray-800">VAMS</h1>
            <p className="text-[10px] text-gray-400 font-medium tracking-widest uppercase -mt-1">Management System</p>
        </div>
      </div>

      <div className="flex-1 max-w-md mx-12">
        <div className="relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 group-focus-within:text-primary transition-colors" />
          <input 
            type="text" 
            placeholder="Quick search vehicles, users..." 
            className="w-full pl-10 pr-4 py-2 bg-white/50 border-none rounded-xl focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-gray-400 text-sm"
          />
        </div>
      </div>

      <div className="flex items-center gap-6">
        <button className="relative p-2 text-gray-500 hover:bg-white/60 rounded-xl transition-all">
            <Bell className="h-5 w-5" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-pink-400 rounded-full border-2 border-white" />
        </button>

        <div className="h-8 w-[1px] bg-gray-200/50" />

        <div className="flex items-center gap-4">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold text-gray-700">{user?.name || "Security Officer"}</p>
            <p className="text-xs text-gray-400 capitalize">{user?.role || "Admin"}</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-100 to-indigo-100 p-[2px]">
            <div className="w-full h-full rounded-[10px] bg-white flex items-center justify-center">
                <User className="h-5 w-5 text-blue-400" />
            </div>
          </div>
          <button
            onClick={logout}
            className="p-2 text-gray-400 hover:text-pink-500 hover:bg-pink-50 rounded-xl transition-all"
            title="Logout"
          >
            <LogOut className="h-5 w-5" />
          </button>
        </div>
      </div>
    </nav>
  );
};
