import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Car,
  History,
  Settings,
  Users,
  ShieldCheck,
  ChevronRight,
} from "lucide-react";
import { motion } from "framer-motion";

const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard",  path: "/" },
  { icon: Car,             label: "Vehicles",    path: "/vehicles" },
  { icon: History,         label: "Access Logs", path: "/logs" },
  { icon: Users,           label: "Team",        path: "/users" },
  { icon: Settings,        label: "Settings",    path: "/settings" },
];

export const Sidebar = () => {
  const location = useLocation();

  return (
    <aside
      className="w-64 m-4 mt-2 p-5 flex flex-col gap-6 rounded-2xl"
      style={{
        background: "rgba(255,255,255,0.52)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        border: "1px solid rgba(255,255,255,0.75)",
        boxShadow: "0 4px 24px rgba(180,140,220,0.08)",
      }}
    >
      {/* Navigation */}
      <nav className="space-y-1">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link key={item.path} to={item.path} className="block relative">
              {isActive && (
                <motion.div
                  layoutId="sidebar-pill"
                  className="absolute inset-0 rounded-xl sidebar-active"
                  transition={{ type: "spring", bounce: 0.22, duration: 0.45 }}
                />
              )}
              <div
                className="relative flex items-center gap-3.5 px-4 py-3 rounded-xl transition-all duration-200"
                style={{
                  color: isActive ? "#7B4FB8" : "#A898C0",
                }}
                onMouseEnter={e => {
                  if (!isActive) e.currentTarget.style.color = "#7B4FBB";
                }}
                onMouseLeave={e => {
                  if (!isActive) e.currentTarget.style.color = "#A898C0";
                }}
              >
                <item.icon
                  className="h-4.5 w-4.5 flex-shrink-0"
                  style={{ width: "18px", height: "18px" }}
                />
                <span className="text-sm font-medium flex-1">{item.label}</span>
                {isActive && (
                  <ChevronRight
                    className="h-3.5 w-3.5 opacity-50"
                    style={{ width: "14px", height: "14px" }}
                  />
                )}
              </div>
            </Link>
          );
        })}
      </nav>

      {/* Divider */}
      <div className="h-px mx-2" style={{ background: "rgba(200,180,240,0.25)" }} />

      {/* Status Card */}
      <div
        className="p-4 rounded-2xl relative overflow-hidden"
        style={{
          background: "linear-gradient(135deg, rgba(230,214,255,0.60) 0%, rgba(214,240,255,0.60) 100%)",
          border: "1px solid rgba(255,255,255,0.80)",
        }}
      >
        {/* Decorative softblob */}
        <div
          className="absolute -right-6 -top-6 w-20 h-20 rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(200,180,255,0.5), transparent 70%)",
            filter: "blur(14px)",
          }}
        />
        <div className="relative z-10 space-y-3">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5" style={{ color: "#9B77CC" }} />
            <span className="text-xs font-bold" style={{ color: "#7B4FB8" }}>
              Guard Station
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span
              className="w-2 h-2 rounded-full animate-pulse"
              style={{ background: "#89D4A8" }}
            />
            <span className="text-xs font-semibold" style={{ color: "#5B9080" }}>
              System Active
            </span>
          </div>
          <p className="text-[10px] leading-relaxed" style={{ color: "#A898C0" }}>
            Main North Gate · Shift 08:00–20:00
          </p>
          <button
            className="w-full py-2 rounded-xl text-[10px] font-bold tracking-wider uppercase transition-all"
            style={{
              background: "rgba(255,255,255,0.75)",
              color: "#9B77CC",
              border: "1px solid rgba(200,180,240,0.35)",
            }}
            onMouseEnter={e =>
              (e.currentTarget.style.background = "rgba(255,255,255,0.95)")
            }
            onMouseLeave={e =>
              (e.currentTarget.style.background = "rgba(255,255,255,0.75)")
            }
          >
            View Protocols
          </button>
        </div>
      </div>
    </aside>
  );
};
