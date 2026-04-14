import { motion } from "framer-motion";
import { Search, Car, LogIn, LogOut, MoreHorizontal, TrendingUp, Users, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

const stats = [
  { label: "Total entries today", value: "124", icon: TrendingUp, color: "bg-blue-50 text-blue-500", gradient: "from-blue-50 to-indigo-50" },
  { label: "Active users", value: "12", icon: Users, color: "bg-purple-50 text-purple-500", gradient: "from-purple-50 to-pink-50" },
  { label: "Avg. wait time", value: "45s", icon: Clock, color: "bg-peach-50 text-peach-500", gradient: "from-orange-50 to-peach-50" },
];

const recentLogs = [
  { id: 1, plate: "ABC-1234", owner: "John Doe", time: "10:45 AM", type: "entry", status: "authorized" },
  { id: 2, plate: "XYZ-5678", owner: "Sarah Smith", time: "10:32 AM", type: "exit", status: "authorized" },
  { id: 3, plate: "KKB-9012", owner: "Mike Johnson", time: "10:15 AM", type: "entry", status: "blacklisted" },
  { id: 4, plate: "LMN-3456", owner: "Emily Davis", time: "09:50 AM", type: "entry", status: "authorized" },
];

const Dashboard = () => {
  return (
    <div className="space-y-8 pb-12">
      {/* Welcome Section */}
      <section>
        <h2 className="text-3xl font-bold text-gray-800 tracking-tight">Security Dashboard</h2>
        <p className="text-gray-500 mt-1">Monitoring access point 01 - Main North Gate</p>
      </section>

      {/* Main Actions Area */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Entry/Exit Controls */}
        <div className="lg:col-span-8 space-y-6">
          <div className="glass p-8 rounded-[2rem] shadow-sm space-y-8 relative overflow-hidden">
            <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-1 space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1">Search Plate No.</label>
                    <div className="relative group">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 group-focus-within:text-primary transition-colors" />
                        <input 
                            type="text" 
                            placeholder="Enter plate number (e.g. ABC-1234)"
                            className="w-full pl-12 pr-4 py-4 bg-gray-50/50 border-none rounded-2xl focus:ring-2 focus:ring-primary/20 transition-all text-lg font-medium"
                        />
                    </div>
                </div>
                <div className="md:w-48 space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1">Vehicle Type</label>
                    <select className="w-full px-4 py-4 bg-gray-50/50 border-none rounded-2xl focus:ring-2 focus:ring-primary/20 text-gray-600 appearance-none">
                        <option>Private Car</option>
                        <option>Delivery Truck</option>
                        <option>Motorbike</option>
                        <option>Staff Vehicle</option>
                    </select>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <motion.button 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="group relative overflow-hidden py-8 rounded-[1.5rem] bg-gradient-to-br from-emerald-400 to-teal-500 text-white shadow-lg shadow-emerald-200"
                >
                    <div className="relative z-10 flex flex-col items-center gap-2">
                        <LogIn className="h-8 w-8 mb-1" />
                        <span className="text-xl font-bold">AUTHORIZE ENTRY</span>
                        <span className="text-xs opacity-80 font-medium">Capture timestamp and photo</span>
                    </div>
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl group-hover:scale-110 transition-transform duration-700" />
                </motion.button>

                <motion.button 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="group relative overflow-hidden py-8 rounded-[1.5rem] bg-gradient-to-br from-pink-400 to-rose-500 text-white shadow-lg shadow-rose-200"
                >
                    <div className="relative z-10 flex flex-col items-center gap-2">
                        <LogOut className="h-8 w-8 mb-1" />
                        <span className="text-xl font-bold">AUTHORIZE EXIT</span>
                        <span className="text-xs opacity-80 font-medium">Record exit duration</span>
                    </div>
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl group-hover:scale-110 transition-transform duration-700" />
                </motion.button>
            </div>
          </div>

          {/* Table Section */}
          <div className="glass rounded-[2rem] shadow-sm overflow-hidden">
            <div className="px-8 py-6 border-b border-gray-100/50 flex items-center justify-between">
                <h3 className="font-bold text-gray-800">Live Traffic Feed</h3>
                <button className="text-primary text-xs font-bold hover:underline">VIEW ALL</button>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead className="bg-gray-50/50 text-[10px] text-gray-400 font-bold uppercase tracking-widest">
                        <tr>
                            <th className="px-8 py-4 text-left">Plate Number</th>
                            <th className="px-8 py-4 text-left">Owner / Driver</th>
                            <th className="px-8 py-4 text-left">Time</th>
                            <th className="px-8 py-4 text-left">Type</th>
                            <th className="px-8 py-4 text-left">Status</th>
                            <th className="px-8 py-4 text-center"></th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100/50">
                        {recentLogs.map((log) => (
                            <tr key={log.id} className="hover:bg-primary/[0.02] transition-colors group">
                                <td className="px-8 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center">
                                            <Car className="h-5 w-5 text-gray-500" />
                                        </div>
                                        <span className="font-bold text-gray-700">{log.plate}</span>
                                    </div>
                                </td>
                                <td className="px-8 py-4 text-sm text-gray-600 font-medium">{log.owner}</td>
                                <td className="px-8 py-4 text-sm text-gray-500">{log.time}</td>
                                <td className="px-8 py-4">
                                    <span className={cn(
                                        "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                                        log.type === "entry" ? "bg-emerald-50 text-emerald-600" : "bg-blue-50 text-blue-600"
                                    )}>
                                        {log.type}
                                    </span>
                                </td>
                                <td className="px-8 py-4">
                                    <div className="flex items-center gap-2">
                                        <div className={cn(
                                            "w-2 h-2 rounded-full",
                                            log.status === "authorized" ? "bg-emerald-400" : "bg-rose-400"
                                        )} />
                                        <span className="text-xs font-medium text-gray-600 capitalize">{log.status}</span>
                                    </div>
                                </td>
                                <td className="px-8 py-4 text-center">
                                    <button className="p-2 text-gray-400 hover:text-gray-900 transition-colors opacity-0 group-hover:opacity-100">
                                        <MoreHorizontal className="h-5 w-5" />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
          </div>
        </div>

        {/* Right: Counter & Stats */}
        <div className="lg:col-span-4 space-y-6">
            {/* Live Counter */}
            <div className="glass p-8 rounded-[2rem] shadow-sm relative overflow-hidden group">
                <div className="relative z-10 space-y-6">
                    <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Vehicles Inside</span>
                        <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse" />
                    </div>
                    <div className="flex items-baseline gap-2">
                        <span className="text-6xl font-black text-gray-800">42</span>
                        <span className="text-gray-400 font-medium">/ 100 capacity</span>
                    </div>
                    <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
                        <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: "42%" }}
                            className="h-full bg-gradient-to-r from-emerald-400 to-teal-400"
                        />
                    </div>
                </div>
                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-100/20 rounded-full -mr-16 -mt-16 blur-2xl" />
            </div>

            {/* Quick Analytics */}
            {stats.map((stat, i) => (
                <div 
                    key={i}
                    className="glass p-6 rounded-[2rem] shadow-sm flex items-center gap-4 hover:translate-x-2 transition-transform duration-300"
                >
                    <div className={cn("p-4 rounded-2xl", stat.color)}>
                        <stat.icon className="h-6 w-6" />
                    </div>
                    <div>
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">{stat.label}</p>
                        <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
                    </div>
                    <div className={cn("ml-auto w-16 h-10 rounded-lg bg-gradient-to-tr opacity-20", stat.gradient)} />
                </div>
            ))}

            {/* Alert Box */}
            <div className="p-6 rounded-[2rem] bg-rose-50 border border-rose-100 space-y-3">
                <div className="flex items-center justify-between text-rose-600">
                    <span className="text-xs font-black uppercase tracking-widest">⚠️ Security Alert</span>
                    <span className="text-[10px] font-bold">2 mins ago</span>
                </div>
                <p className="text-sm text-rose-800 font-medium leading-relaxed">
                    Plate <span className="font-bold underline">KKB-9012</span> tried to enter but is on the global blacklist.
                </p>
                <button className="w-full py-2 bg-rose-600 text-white rounded-xl text-xs font-bold shadow-lg shadow-rose-200">
                    TAKE ACTION
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
