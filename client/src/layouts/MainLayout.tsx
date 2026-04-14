import { Navbar } from "@/components/Navbar";
import { Sidebar } from "@/components/Sidebar";
import { Outlet } from "react-router-dom";
import { BackgroundBlobs } from "@/components/BackgroundBlobs";
import { motion, AnimatePresence } from "framer-motion";

export const MainLayout = () => {
  return (
    <div className="relative min-h-screen flex flex-col font-sans selection:bg-primary/20">
      <BackgroundBlobs />
      <Navbar />
      <div className="flex flex-1">
        <Sidebar aria-label="Main Sidebar" />
        <main className="flex-1 p-8">
          <AnimatePresence mode="wait">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
};
