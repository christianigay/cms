import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "react-router-dom";

import homeIcon from "../assets/figma/home.svg";
import databaseIcon from "../assets/figma/database.svg";
import usersIcon from "../assets/figma/users.svg";
import folderPlusIcon from "../assets/figma/folder-plus.svg";
import imageIcon from "../assets/figma/image.svg";

const NAV_ITEMS = [
  { id: "home", label: "Home", icon: homeIcon, path: "/" },
  {
    id: "sales",
    label: "Sales",
    icon: databaseIcon,
    subItems: [
      { id: "reports", label: "Reports", path: "/sales/reports" },
      { id: "transactions", label: "Transactions", path: "/sales/transactions" },
      { id: "analytics", label: "Analytics", path: "/sales/analytics" },
    ],
  },
  { id: "students", label: "Students", icon: usersIcon, path: "/students" },
  {
    id: "courses",
    label: "Courses",
    icon: folderPlusIcon,
    subItems: [
      { id: "list", label: "All Courses", path: "/courses" },
      { id: "new", label: "Create Course", path: "/courses/new" },
      { id: "categories", label: "Categories", path: "/courses/categories" },
    ],
  },
  { id: "videos", label: "Videos", icon: imageIcon, path: "/videos" },
];

const Sidebar: React.FC = () => {
  const items = useMemo(() => NAV_ITEMS, []);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const { pathname } = useLocation();

  const toggleMenu = (id: string) => {
    setOpenMenu((prev) => (prev === id ? null : id));
  };

  return (
    <aside
      className="
        fixed bottom-0 left-0 right-0 z-50 flex h-auto w-full flex-row justify-around 
        bg-gradient-to-br from-[#08363a] via-[#0d7b85] to-[#1196a3] 
        text-white shadow-2xl rounded-t-2xl
        md:relative md:h-full md:w-[280px] md:flex-col md:justify-start md:rounded-[24px] md:p-8
      "
    >
      {/* Desktop Header */}
      <div className="hidden md:block mb-10">
        <span className="text-xs font-semibold uppercase tracking-[0.4em] text-white/80">
          CMS COP
        </span>
        <h1 className="text-2xl font-semibold text-white">
          Content Management System
        </h1>
      </div>

      {/* Navigation */}
      <nav className="flex flex-row justify-around gap-2 md:flex-col md:justify-start md:gap-3 w-full">
        {items.map((item) => {
          const hasSubmenu = Boolean(item.subItems);
          const isOpen = openMenu === item.id;
          const isActive =
            pathname === item.path ||
            (item.subItems &&
              item.subItems.some((sub) => pathname === sub.path));

          return (
            <div key={item.id} className="flex flex-col w-full">
              {/* Main Button */}
              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={() => (hasSubmenu ? toggleMenu(item.id) : null)}
                className={`group flex flex-col items-center md:flex-row md:gap-4 rounded-2xl px-3 py-2 md:px-4 md:py-3 transition-all duration-200
                  ${isActive ? "bg-white text-[#08363a] shadow-lg" : "bg-white/10 text-white/80 hover:bg-white/20"}
                `}
              >
                <Link
                  to={item.path || "#"}
                  className="flex flex-col md:flex-row md:items-center md:gap-4 w-full"
                >
                  <span className="flex h-8 w-8 md:h-10 md:w-10 items-center justify-center rounded-xl md:rounded-2xl bg-white/15">
                    <img src={item.icon} alt="" className="h-5 w-5" />
                  </span>
                  <span
                    className={`mt-1 md:mt-0 text-xs md:text-base ${
                      isActive ? "text-[#08363a]" : "text-white"
                    }`}
                  >
                    {item.label}
                  </span>
                </Link>

                {/* Arrow for submenus (desktop only) */}
                {hasSubmenu && (
                  <motion.span
                    animate={{ rotate: isOpen ? 90 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="hidden md:inline text-white/70"
                  >
                    ▶
                  </motion.span>
                )}
              </motion.button>

              {/* Submenu (desktop only) */}
              <AnimatePresence>
                {hasSubmenu && isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="hidden md:flex ml-14 mt-1 flex-col gap-1 overflow-hidden"
                  >
                    {item.subItems!.map((sub) => {
                      const subActive = pathname === sub.path;
                      return (
                        <Link
                          key={sub.id}
                          to={sub.path}
                          className={`rounded-xl px-2 py-2 text-sm transition-colors text-left ${
                            subActive
                              ? "bg-white/20 text-white"
                              : "text-white/80 hover:bg-white/10 hover:text-white"
                          }`}
                        >
                          {sub.label}
                        </Link>
                      );
                    })}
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
