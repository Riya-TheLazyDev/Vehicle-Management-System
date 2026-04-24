import { Navbar } from "@/components/Navbar";
import { Sidebar } from "@/components/Sidebar";
import { Outlet, useLocation } from "react-router-dom";
import { BackgroundBlobs } from "@/components/BackgroundBlobs";
import { motion, AnimatePresence } from "framer-motion";

export const MainLayout = () => {
  const location = useLocation();

  return (
    <div className="relative min-h-screen flex flex-col" style={{ fontFamily: "'Poppins', sans-serif" }}>
      <BackgroundBlobs />
      <Navbar />
      <div className="flex flex-1 min-h-0">
        <Sidebar aria-label="Main Sidebar" />
        <main className="flex-1 p-6 overflow-y-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
};
