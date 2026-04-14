import { Link, useLocation } from "react-router-dom";
import { LayoutDashboard, Car, History, Settings, Users, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard", path: "/" },
  { icon: Car, label: "Vehicles", path: "/vehicles" },
  { icon: History, label: "Access Logs", path: "/logs" },
  { icon: Users, label: "Team", path: "/users" },
  { icon: Settings, label: "Settings", path: "/settings" },
];

export const Sidebar = () => {
  const location = useLocation();

  return (
    <aside className="w-72 p-6 flex flex-col gap-8">
      <div className="space-y-2">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className="block relative"
            >
              <div
                className={cn(
                  "flex items-center gap-4 px-4 py-3 rounded-2xl transition-all duration-300",
                  isActive
                    ? "text-primary font-semibold"
                    : "text-gray-500 hover:text-gray-900 hover:bg-white/40"
                )}
              >
                <item.icon className={cn("h-5 w-5", isActive ? "text-primary" : "text-gray-400")} />
                <span className="text-sm">{item.label}</span>
                
                {isActive && (
                  <motion.div
                    layoutId="sidebar-active"
                    className="absolute inset-0 bg-primary/10 -z-10 rounded-2xl border border-primary/20"
                    transition={{ type: "spring", bounce: 0.25, duration: 0.5 }}
                  />
                )}
              </div>
            </Link>
          );
        })}
      </div>

      <div className="mt-auto p-4 rounded-2xl bg-gradient-to-br from-indigo-50 to-purple-50 border border-white/60 relative overflow-hidden group">
        <div className="relative z-10">
            <ShieldCheck className="h-8 w-8 text-primary mb-2" />
            <h4 className="text-sm font-bold text-gray-800">Security Guard</h4>
            <p className="text-[10px] text-gray-500 mb-3">System status: Active</p>
            <button className="w-full py-2 bg-white rounded-xl text-[10px] font-bold text-primary shadow-sm hover:shadow-md transition-all">
                VIEW PROTOCOLS
            </button>
        </div>
        <div className="absolute -right-4 -bottom-4 w-20 h-20 bg-primary/5 rounded-full blur-xl group-hover:scale-150 transition-all duration-700" />
      </div>
    </aside>
  );
};
