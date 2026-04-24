import { useAuthStore } from "@/store/authStore";
import { LogOut, User, Bell, Search, ShieldCheck } from "lucide-react";

export const Navbar = () => {
  const { user, logout } = useAuthStore();

  return (
    <nav className="h-20 glass sticky top-0 z-50 flex items-center justify-between px-6 mx-4 mt-4 rounded-2xl shadow-sm"
         style={{ borderColor: "rgba(255,255,255,0.75)" }}>

      {/* Brand */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center"
             style={{ background: "linear-gradient(135deg, #E6D6FF, #D6F0FF)" }}>
          <ShieldCheck className="h-5 w-5" style={{ color: "#9B77CC" }} />
        </div>
        <div>
          <h1 className="font-bold text-lg tracking-tight" style={{ color: "#5B3E8A" }}>VAMS</h1>
          <p className="text-[9px] font-semibold tracking-[0.18em] uppercase -mt-0.5" style={{ color: "#B0A0CC" }}>
            Access Management
          </p>
        </div>
      </div>

      {/* Global Search */}
      <div className="flex-1 max-w-sm mx-10">
        <div className="relative group">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 transition-colors"
                  style={{ color: "#C0B0D8" }} />
          <input
            type="text"
            placeholder="Search vehicles, drivers…"
            className="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm font-medium outline-none transition-all"
            style={{
              background: "rgba(255,255,255,0.55)",
              border: "1px solid rgba(200,180,240,0.30)",
              color: "#5B3E8A",
            }}
            onFocus={e => (e.currentTarget.style.boxShadow = "0 0 0 3px rgba(200,180,240,0.25)")}
            onBlur={e => (e.currentTarget.style.boxShadow = "none")}
          />
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-4">
        {/* Notification bell */}
        <button
          className="relative p-2.5 rounded-xl transition-all"
          style={{ background: "rgba(255,255,255,0.50)" }}
          onMouseEnter={e => (e.currentTarget.style.background = "rgba(255,255,255,0.80)")}
          onMouseLeave={e => (e.currentTarget.style.background = "rgba(255,255,255,0.50)")}
        >
          <Bell className="h-5 w-5" style={{ color: "#9B77CC" }} />
          <span
            className="absolute top-2 right-2 w-2 h-2 rounded-full border-2 border-white"
            style={{ background: "#FFC5CE" }}
          />
        </button>

        <div className="w-px h-7" style={{ background: "rgba(200,180,240,0.30)" }} />

        {/* User info */}
        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold" style={{ color: "#5B3E8A" }}>
              {user?.name || "Security Officer"}
            </p>
            <p className="text-xs capitalize" style={{ color: "#B0A0CC" }}>
              {user?.role || "Admin"}
            </p>
          </div>

          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, #FADADD, #E6D6FF)" }}
          >
            <User className="h-5 w-5" style={{ color: "#9B77CC" }} />
          </div>

          <button
            onClick={logout}
            className="p-2 rounded-xl transition-all"
            title="Logout"
            style={{ color: "#C0A8D8" }}
            onMouseEnter={e => {
              e.currentTarget.style.background = "rgba(255,197,206,0.25)";
              e.currentTarget.style.color = "#C05070";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.color = "#C0A8D8";
            }}
          >
            <LogOut className="h-5 w-5" />
          </button>
        </div>
      </div>
    </nav>
  );
};
