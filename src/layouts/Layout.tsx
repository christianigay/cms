// src/layouts/Layout.tsx
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Sidebar, Header, Toolbar, Modal } from "../components";
import { Outlet } from "react-router-dom";

const toastVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 },
  exit: { y: 10, opacity: 0 },
};

const Layout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const showToast = (message: string) => {
    setToast(message);
    setTimeout(() => setToast(null), 2500);
  };

  return (
    <div className="relative min-h-screen bg-[#f3fafb] text-[#08363a]">
      {/* ✅ Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast}
            variants={toastVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="pointer-events-none fixed left-1/2 top-4 z-50 w-[min(90%,420px)] -translate-x-1/2 rounded-full bg-[#1196a3] px-5 py-3 text-center text-sm font-semibold text-white shadow-2xl"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ✅ Floating Hamburger Button */}
      <motion.button
        onClick={() => setSidebarOpen((p) => !p)}
        whileTap={{ scale: 0.92 }}
        className="fixed bottom-6 right-6 z-40 flex flex-col items-center justify-center w-14 h-14 rounded-full bg-[#0d7b85] text-white shadow-lg lg:hidden"
      >
        <motion.span
          animate={{ rotate: sidebarOpen ? 45 : 0, y: sidebarOpen ? 6 : 0 }}
          className="block h-[2px] w-6 bg-white mb-[5px] rounded"
        />
        <motion.span
          animate={{ opacity: sidebarOpen ? 0 : 1 }}
          className="block h-[2px] w-6 bg-white mb-[5px] rounded"
        />
        <motion.span
          animate={{ rotate: sidebarOpen ? -45 : 0, y: sidebarOpen ? -6 : 0 }}
          className="block h-[2px] w-6 bg-white rounded"
        />
      </motion.button>

      {/* ✅ Sidebar for Mobile */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 260, damping: 25 }}
              className="fixed top-0 left-0 z-30 h-full w-[280px] bg-gradient-to-br from-[#08363a] via-[#0d7b85] to-[#1196a3] shadow-2xl lg:hidden"
            >
              <Sidebar />
            </motion.aside>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setSidebarOpen(false)}
              className="fixed inset-0 z-20 bg-black/60 backdrop-blur-sm lg:hidden"
            />
          </>
        )}
      </AnimatePresence>

      {/* ✅ Main Layout Grid */}
      <div className="relative grid gap-6 p-6 lg:grid-cols-[300px_1fr]">
        {/* Desktop Sidebar */}
        <div className="hidden lg:block">
          <Sidebar />
        </div>

        {/* ✅ Main Content Area */}
        <div className="flex flex-col gap-6 rounded-[32px]">
          {/* <Header onOpenGuide={() => showToast("가이드 준비 중이에요.")} /> */}
          {/* <Toolbar /> */}

          {/* Render page-specific content */}
          <Outlet context={{ showToast, setModalOpen }} />

          <Modal open={modalOpen} onClose={() => setModalOpen(false)} />
        </div>
      </div>
    </div>
  );
};

export default Layout;
