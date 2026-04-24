import { motion } from "framer-motion";
import {
  Search,
  Car,
  LogIn,
  LogOut,
  MoreHorizontal,
  TrendingUp,
  Users,
  Clock,
  ArrowUpRight,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  BarChart2,
} from "lucide-react";

/* ─── Static Data ─────────────────────────────────────────── */
const stats = [
  {
    label: "Total Entries Today",
    value: "124",
    delta: "+8 from yesterday",
    icon: TrendingUp,
    accent: "stat-pink",
    iconColor: "#C06080",
  },
  {
    label: "Active Vehicles Inside",
    value: "42",
    delta: "of 100 capacity",
    icon: Users,
    accent: "stat-lav",
    iconColor: "#8060B8",
  },
  {
    label: "Avg. Processing Time",
    value: "45s",
    delta: "−3s from last hour",
    icon: Clock,
    accent: "stat-mint",
    iconColor: "#30906A",
  },
  {
    label: "Incidents Flagged",
    value: "3",
    delta: "Requires review",
    icon: BarChart2,
    accent: "stat-pink",
    iconColor: "#C05070",
  },
];

const recentLogs = [
  { id: 1, plate: "ABC-1234", owner: "John Doe",      time: "10:45 AM", type: "entry", status: "authorized" },
  { id: 2, plate: "XYZ-5678", owner: "Sarah Smith",   time: "10:32 AM", type: "exit",  status: "authorized" },
  { id: 3, plate: "KKB-9012", owner: "Mike Johnson",  time: "10:15 AM", type: "entry", status: "blacklisted" },
  { id: 4, plate: "LMN-3456", owner: "Emily Davis",   time: "09:50 AM", type: "entry", status: "authorized" },
  { id: 5, plate: "QRS-7890", owner: "Carlos Rivera", time: "09:30 AM", type: "exit",  status: "authorized" },
  { id: 6, plate: "TUV-2345", owner: "Lily Chen",     time: "09:12 AM", type: "entry", status: "authorized" },
];

/* ─── Animation Variants ─────────────────────────────────── */
const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.45, ease: "easeOut" },
  }),
};

/* ─── Component ──────────────────────────────────────────── */
const Dashboard = () => {
  return (
    <div className="space-y-8 pb-14">

      {/* ── Header ── */}
      <motion.section
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h2
          className="text-3xl font-bold tracking-tight"
          style={{ color: "#5B3E8A" }}
        >
          Security Dashboard
        </h2>
        <p className="mt-1 text-sm font-medium" style={{ color: "#B0A0CC" }}>
          Access Point 01 · Main North Gate · Thursday, 24 April 2026
        </p>
      </motion.section>

      {/* ── Analytics Cards row ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            custom={i}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="glass-card p-5 relative overflow-hidden"
          >
            {/* Soft accent blob */}
            <div
              className={`absolute -right-4 -top-4 w-20 h-20 rounded-full opacity-60 ${stat.accent}`}
              style={{ filter: "blur(18px)" }}
            />
            <div className="relative z-10 space-y-3">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ background: "rgba(255,255,255,0.70)" }}
              >
                <stat.icon
                  style={{ width: 18, height: 18, color: stat.iconColor }}
                />
              </div>
              <div>
                <p
                  className="text-[10px] font-bold uppercase tracking-widest"
                  style={{ color: "#B0A0CC" }}
                >
                  {stat.label}
                </p>
                <p
                  className="text-3xl font-black mt-0.5"
                  style={{ color: "#5B3E8A" }}
                >
                  {stat.value}
                </p>
                <p className="text-[10px] font-medium mt-1" style={{ color: "#C0B0D8" }}>
                  {stat.delta}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* ── Main Grid ── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

        {/* ── Left Column ── */}
        <div className="lg:col-span-8 space-y-6">

          {/* Entry / Exit Control Panel */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.45 }}
            className="glass-card p-7 space-y-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold text-base" style={{ color: "#5B3E8A" }}>
                  Gate Control Panel
                </h3>
                <p className="text-xs mt-0.5" style={{ color: "#C0B0D8" }}>
                  Search a plate, then authorise entry or exit
                </p>
              </div>
              <div
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[10px] font-bold"
                style={{ background: "rgba(180,245,210,0.40)", color: "#309065" }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                LIVE
              </div>
            </div>

            {/* Search Row */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 space-y-1.5">
                <label
                  className="text-[10px] font-bold uppercase tracking-widest ml-1"
                  style={{ color: "#C0B0D8" }}
                >
                  Plate Number
                </label>
                <div className="relative group">
                  <Search
                    className="absolute left-4 top-1/2 -translate-y-1/2 transition-colors"
                    style={{ width: 16, height: 16, color: "#C0B0D8" }}
                  />
                  <input
                    type="text"
                    placeholder="e.g. ABC-1234"
                    className="w-full pl-11 pr-4 py-3.5 rounded-xl text-sm font-semibold outline-none transition-all"
                    style={{
                      background: "rgba(255,255,255,0.65)",
                      border: "1px solid rgba(200,180,240,0.28)",
                      color: "#5B3E8A",
                    }}
                    onFocus={e =>
                      (e.currentTarget.style.boxShadow = "0 0 0 3px rgba(200,170,240,0.22)")
                    }
                    onBlur={e => (e.currentTarget.style.boxShadow = "none")}
                  />
                </div>
              </div>
              <div className="sm:w-44 space-y-1.5">
                <label
                  className="text-[10px] font-bold uppercase tracking-widest ml-1"
                  style={{ color: "#C0B0D8" }}
                >
                  Vehicle Type
                </label>
                <select
                  className="w-full px-4 py-3.5 rounded-xl text-sm font-medium outline-none appearance-none transition-all"
                  style={{
                    background: "rgba(255,255,255,0.65)",
                    border: "1px solid rgba(200,180,240,0.28)",
                    color: "#7B5FAA",
                  }}
                >
                  <option>Private Car</option>
                  <option>Delivery Truck</option>
                  <option>Motorbike</option>
                  <option>Staff Vehicle</option>
                </select>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="btn-entry group relative overflow-hidden py-7 rounded-2xl font-bold"
              >
                <div className="relative z-10 flex flex-col items-center gap-2">
                  <LogIn style={{ width: 28, height: 28 }} />
                  <span className="text-lg font-extrabold tracking-wide">
                    AUTHORIZE ENTRY
                  </span>
                  <span className="text-[10px] font-semibold opacity-75 tracking-wider">
                    Capture timestamp · photo
                  </span>
                </div>
                <div
                  className="absolute -top-8 -right-8 w-28 h-28 rounded-full opacity-30 group-hover:scale-125 transition-transform duration-700"
                  style={{ background: "rgba(255,255,255,0.8)", filter: "blur(16px)" }}
                />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="btn-exit group relative overflow-hidden py-7 rounded-2xl font-bold"
              >
                <div className="relative z-10 flex flex-col items-center gap-2">
                  <LogOut style={{ width: 28, height: 28 }} />
                  <span className="text-lg font-extrabold tracking-wide">
                    AUTHORIZE EXIT
                  </span>
                  <span className="text-[10px] font-semibold opacity-75 tracking-wider">
                    Record exit duration
                  </span>
                </div>
                <div
                  className="absolute -top-8 -right-8 w-28 h-28 rounded-full opacity-30 group-hover:scale-125 transition-transform duration-700"
                  style={{ background: "rgba(255,255,255,0.8)", filter: "blur(16px)" }}
                />
              </motion.button>
            </div>
          </motion.div>

          {/* Live Traffic Table */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.45 }}
            className="glass-card overflow-hidden"
          >
            <div
              className="px-7 py-5 flex items-center justify-between"
              style={{ borderBottom: "1px solid rgba(200,180,240,0.20)" }}
            >
              <div>
                <h3 className="font-bold text-sm" style={{ color: "#5B3E8A" }}>
                  Live Traffic Feed
                </h3>
                <p className="text-[10px] mt-0.5" style={{ color: "#C0B0D8" }}>
                  Real-time vehicle access log
                </p>
              </div>
              <button
                className="text-[10px] font-bold px-4 py-2 rounded-xl tracking-widest uppercase transition-all"
                style={{
                  background: "linear-gradient(135deg, rgba(230,214,255,0.60), rgba(214,240,255,0.60))",
                  color: "#8060B8",
                  border: "1px solid rgba(200,180,240,0.30)",
                }}
              >
                View All
                <ArrowUpRight
                  className="inline ml-1"
                  style={{ width: 11, height: 11 }}
                />
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr
                    style={{
                      background: "rgba(240,232,255,0.35)",
                      borderBottom: "1px solid rgba(200,180,240,0.18)",
                    }}
                  >
                    {["Plate Number", "Owner / Driver", "Time", "Type", "Status", ""].map(
                      (h, i) => (
                        <th
                          key={i}
                          className="px-6 py-3.5 text-left text-[9px] font-black uppercase tracking-[0.14em]"
                          style={{ color: "#C0B0D8" }}
                        >
                          {h}
                        </th>
                      )
                    )}
                  </tr>
                </thead>
                <tbody>
                  {recentLogs.map((log, i) => (
                    <motion.tr
                      key={log.id}
                      custom={i}
                      variants={fadeUp}
                      initial="hidden"
                      animate="show"
                      className="group transition-colors"
                      style={{ borderBottom: "1px solid rgba(200,180,240,0.12)" }}
                      onMouseEnter={e =>
                        (e.currentTarget.style.background = "rgba(230,214,255,0.15)")
                      }
                      onMouseLeave={e =>
                        (e.currentTarget.style.background = "transparent")
                      }
                    >
                      {/* Plate */}
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div
                            className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                            style={{ background: "rgba(230,214,255,0.50)" }}
                          >
                            <Car style={{ width: 16, height: 16, color: "#9B77CC" }} />
                          </div>
                          <span
                            className="text-sm font-bold"
                            style={{ color: "#5B3E8A" }}
                          >
                            {log.plate}
                          </span>
                        </div>
                      </td>
                      {/* Owner */}
                      <td
                        className="px-6 py-4 text-sm font-medium"
                        style={{ color: "#7B6090" }}
                      >
                        {log.owner}
                      </td>
                      {/* Time */}
                      <td
                        className="px-6 py-4 text-xs font-medium"
                        style={{ color: "#B0A0CC" }}
                      >
                        {log.time}
                      </td>
                      {/* Type */}
                      <td className="px-6 py-4">
                        <span
                          className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                            log.type === "entry" ? "badge-entry" : "badge-exit"
                          }`}
                        >
                          {log.type}
                        </span>
                      </td>
                      {/* Status */}
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          {log.status === "authorized" ? (
                            <CheckCircle2
                              style={{ width: 14, height: 14, color: "#50C070" }}
                            />
                          ) : (
                            <XCircle
                              style={{ width: 14, height: 14, color: "#E05060" }}
                            />
                          )}
                          <span
                            className={`text-[11px] font-semibold capitalize ${
                              log.status === "authorized"
                                ? "badge-authorized"
                                : "badge-blacklisted"
                            } px-2.5 py-0.5 rounded-full`}
                          >
                            {log.status}
                          </span>
                        </div>
                      </td>
                      {/* Actions */}
                      <td className="px-6 py-4">
                        <button
                          className="p-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-all"
                          style={{ color: "#C0B0D8" }}
                          onMouseEnter={e =>
                            (e.currentTarget.style.background =
                              "rgba(200,180,240,0.25)")
                          }
                          onMouseLeave={e =>
                            (e.currentTarget.style.background = "transparent")
                          }
                        >
                          <MoreHorizontal style={{ width: 16, height: 16 }} />
                        </button>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>

        {/* ── Right Column ── */}
        <div className="lg:col-span-4 space-y-5">

          {/* Capacity Gauge */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.25, duration: 0.45 }}
            className="glass-card p-6 relative overflow-hidden"
          >
            <div
              className="absolute -right-8 -top-8 w-36 h-36 rounded-full"
              style={{
                background: "radial-gradient(circle, rgba(180,245,210,0.45), transparent 70%)",
                filter: "blur(24px)",
              }}
            />
            <div className="relative z-10 space-y-4">
              <div className="flex items-center justify-between">
                <span
                  className="text-[10px] font-black uppercase tracking-widest"
                  style={{ color: "#B0A0CC" }}
                >
                  Vehicles Inside
                </span>
                <span
                  className="flex items-center gap-1 text-[10px] font-bold"
                  style={{ color: "#50907A" }}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Live
                </span>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-5xl font-black" style={{ color: "#5B3E8A" }}>
                  42
                </span>
                <span className="text-sm font-medium" style={{ color: "#C0B0D8" }}>
                  / 100 capacity
                </span>
              </div>

              {/* Progress bar */}
              <div
                className="w-full h-2.5 rounded-full overflow-hidden"
                style={{ background: "rgba(200,180,240,0.20)" }}
              >
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "42%" }}
                  transition={{ delay: 0.5, duration: 1.2, ease: "easeOut" }}
                  className="h-full rounded-full"
                  style={{
                    background: "linear-gradient(90deg, #ABEFC6, #89D4F5)",
                  }}
                />
              </div>

              <p className="text-[10px] font-medium" style={{ color: "#B0A0C8" }}>
                58 spots remaining · Updated just now
              </p>
            </div>
          </motion.div>

          {/* Quick Stats (three pills) */}
          {[
            { label: "Entries Today",  value: "124", color: "#C06080", bg: "rgba(252,210,220,0.40)" },
            { label: "Exits Today",   value: "82",  color: "#8060B8", bg: "rgba(214,190,255,0.40)" },
            { label: "Pending Review", value: "3",   color: "#C07030", bg: "rgba(255,218,185,0.40)" },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + i * 0.08, duration: 0.4 }}
              className="flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-200"
              style={{
                background: "rgba(255,255,255,0.55)",
                backdropFilter: "blur(14px)",
                border: "1px solid rgba(255,255,255,0.75)",
                cursor: "default",
              }}
              onMouseEnter={e =>
                ((e.currentTarget as HTMLElement).style.transform = "translateX(5px)")
              }
              onMouseLeave={e =>
                ((e.currentTarget as HTMLElement).style.transform = "translateX(0)")
              }
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: item.bg }}
              >
                <span className="text-lg font-black" style={{ color: item.color }}>
                  {item.value}
                </span>
              </div>
              <span className="text-xs font-semibold" style={{ color: "#7B6090" }}>
                {item.label}
              </span>
              <ArrowUpRight
                className="ml-auto"
                style={{ width: 14, height: 14, color: "#C0B0D8" }}
              />
            </motion.div>
          ))}

          {/* Security Alert */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.55, duration: 0.45 }}
            className="p-5 rounded-2xl relative overflow-hidden"
            style={{
              background: "linear-gradient(135deg, rgba(255,210,215,0.70) 0%, rgba(255,225,210,0.70) 100%)",
              border: "1px solid rgba(255,200,210,0.55)",
            }}
          >
            <div
              className="absolute -right-6 -top-6 w-24 h-24 rounded-full"
              style={{
                background: "radial-gradient(circle, rgba(255,180,180,0.45), transparent 70%)",
                filter: "blur(18px)",
              }}
            />
            <div className="relative z-10 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <AlertTriangle
                    className="flex-shrink-0"
                    style={{ width: 16, height: 16, color: "#C04060" }}
                  />
                  <span
                    className="text-[10px] font-black uppercase tracking-widest"
                    style={{ color: "#C04060" }}
                  >
                    Security Alert
                  </span>
                </div>
                <span className="text-[9px] font-bold" style={{ color: "#D07090" }}>
                  2 mins ago
                </span>
              </div>
              <p className="text-xs font-medium leading-relaxed" style={{ color: "#8A3050" }}>
                Vehicle{" "}
                <span className="font-black underline underline-offset-2">KKB-9012</span>{" "}
                attempted entry but is on the active blacklist.
              </p>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all"
                style={{
                  background: "linear-gradient(135deg, #F5A8B8, #FFBDA0)",
                  color: "#7A2040",
                  boxShadow: "0 4px 16px rgba(245,140,160,0.30)",
                }}
              >
                Take Action
              </motion.button>
            </div>
          </motion.div>

          {/* Today's Timeline mini */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.65, duration: 0.45 }}
            className="glass-card p-5 space-y-4"
          >
            <h4 className="text-xs font-bold uppercase tracking-widest" style={{ color: "#B0A0CC" }}>
              Hourly Activity
            </h4>
            <div className="flex items-end gap-1.5 h-16">
              {[30, 55, 42, 80, 65, 90, 72, 48].map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{ delay: 0.7 + i * 0.06, duration: 0.4, ease: "easeOut" }}
                  className="flex-1 rounded-t-md origin-bottom"
                  style={{
                    height: `${h}%`,
                    background:
                      i === 5
                        ? "linear-gradient(180deg, #B89FE8, #9BC4F5)"
                        : "rgba(200,180,240,0.28)",
                  }}
                />
              ))}
            </div>
            <div className="flex justify-between text-[9px] font-medium" style={{ color: "#C0B0D8" }}>
              <span>8 AM</span>
              <span>12 PM</span>
              <span>4 PM</span>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
