import { motion } from "framer-motion";
import { Lock, Mail, ArrowRight } from "lucide-react";

export const LoginPage = () => {
  return (
    <div className="min-h-screen relative flex items-center justify-center overflow-hidden font-sans">
      {/* Background Blobs for Login */}
      <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-purple-200/40 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-100/40 rounded-full blur-[120px]" />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-md p-8 sm:p-12 mx-4"
      >
        <div className="glass p-10 rounded-[2.5rem] shadow-2xl shadow-purple-100/50 border-white/60 space-y-8">
          <div className="text-center space-y-2">
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <div className="w-8 h-8 bg-gradient-to-br from-primary to-purple-400 rounded-lg" />
            </div>
            <h1 className="text-3xl font-black text-gray-800 tracking-tight">VAMS</h1>
            <p className="text-gray-400 font-medium">Log in to your security dashboard</p>
          </div>

          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 ml-1">Email Address</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-300 group-focus-within:text-primary transition-colors" />
                <input 
                  type="email" 
                  placeholder="name@company.com"
                  className="w-full pl-12 pr-4 py-4 bg-gray-50/50 border-none rounded-2xl focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-gray-300 font-medium"
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center ml-1">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Password</label>
                <button className="text-[10px] font-bold text-primary hover:underline uppercase tracking-wider">Forgot?</button>
              </div>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-300 group-focus-within:text-primary transition-colors" />
                <input 
                  type="password" 
                  placeholder="••••••••"
                  className="w-full pl-12 pr-4 py-4 bg-gray-50/50 border-none rounded-2xl focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-gray-300 font-medium"
                />
              </div>
            </div>

            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-4 bg-gradient-to-r from-primary to-indigo-500 text-white rounded-2xl font-bold shadow-xl shadow-primary/20 flex items-center justify-center gap-2 group"
            >
              LOG IN NOW
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </form>

          <div className="pt-4 text-center">
            <p className="text-xs text-gray-400 font-medium tracking-wide">
              Need access? <button className="text-primary font-bold hover:underline">Contact Administrator</button>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
