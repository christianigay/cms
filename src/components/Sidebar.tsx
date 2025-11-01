import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import homeIcon from "../assets/figma/home.svg";
import databaseIcon from "../assets/figma/database.svg";
import usersIcon from "../assets/figma/users.svg";
import folderPlusIcon from "../assets/figma/folder-plus.svg";
import imageIcon from "../assets/figma/image.svg";

const NAV_ITEMS = [
  { id: "home", label: "Home", icon: homeIcon },
  {
    id: "sales",
    label: "Sales",
    icon: databaseIcon,
    subItems: [
      { id: "reports", label: "Reports" },
      { id: "transactions", label: "Transactions" },
      { id: "analytics", label: "Analytics" },
    ],
  },
  { id: "students", label: "Students", icon: usersIcon },
  {
    id: "courses",
    label: "Courses",
    icon: folderPlusIcon,
    active: true,
    subItems: [
      { id: "list", label: "All Courses" },
      { id: "new", label: "Create Course" },
      { id: "categories", label: "Categories" },
    ],
  },
  { id: "videos", label: "Videos", icon: imageIcon },
];

const Sidebar: React.FC = () => {
  const items = useMemo(() => NAV_ITEMS, []);
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  const toggleMenu = (id: string) => {
    setOpenMenu((prev) => (prev === id ? null : id));
  };

  return (
    <aside className="relative flex h-full w-full max-w-[280px] flex-col overflow-hidden rounded-[24px] bg-gradient-to-br from-[#08363a] via-[#0d7b85] to-[#1196a3] p-8 text-white shadow-xl">
      {/* Header */}
      <div className="mb-10 flex flex-col gap-2 text-white">
        <span className="text-xs font-semibold uppercase tracking-[0.4em] text-white/80">
          CMS COP
        </span>
        <h1 className="text-2xl font-semibold text-white">
          Content Management System
        </h1>
      </div>

      {/* Navigation */}
      <nav className="flex flex-1 flex-col gap-2">
        {items.map((item) => {
          const isActive = Boolean(item.active);
          const hasSubmenu = Boolean(item.subItems);
          const isOpen = openMenu === item.id;

          return (
            <div key={item.id} className="flex flex-col">
              {/* Main button */}
              <motion.button
                whileHover={{ x: 6 }}
                whileTap={{ scale: 0.97 }}
                type="button"
                onClick={() => (hasSubmenu ? toggleMenu(item.id) : null)}
                className={`group flex items-center gap-4 rounded-2xl px-4 py-3 text-left text-base font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-white text-[#08363a] shadow-lg"
                    : "bg-white/10 text-white/80 hover:bg-white/20"
                }`}
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/15">
                  <img src={item.icon} alt="" className="h-5 w-5" />
                </span>
                <span
                  className={`flex-1 ${
                    isActive ? "text-[#08363a]" : "text-white"
                  }`}
                >
                  {item.label}
                </span>

                {/* Arrow indicator */}
                {hasSubmenu && (
                  <motion.span
                    animate={{ rotate: isOpen ? 90 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="text-white/70"
                  >
                    ▶
                  </motion.span>
                )}

                {isActive && (
                  <motion.span
                    layoutId="sidebar-active-indicator"
                    className="h-10 w-[6px] rounded-full bg-[#08363a]/90"
                  />
                )}
              </motion.button>

              {/* Submenu */}
              <AnimatePresence>
                {hasSubmenu && isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="ml-14 mt-1 flex flex-col gap-1 overflow-hidden"
                  >
                    {item.subItems!.map((sub) => (
                      <button
                        key={sub.id}
                        className="rounded-xl px-2 py-2 text-sm text-white/80 hover:bg-white/10 hover:text-white transition-colors text-left"
                      >
                        {sub.label}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </nav>

    </aside>
  );
};

export default Sidebar;
