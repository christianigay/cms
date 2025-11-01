import { useMemo } from "react";
import { motion } from "framer-motion";

import homeIcon from "../assets/figma/home.svg";
import databaseIcon from "../assets/figma/database.svg";
import usersIcon from "../assets/figma/users.svg";
import folderPlusIcon from "../assets/figma/folder-plus.svg";
import imageIcon from "../assets/figma/image.svg";

const NAV_ITEMS = [
  { id: "home", label: "Home", icon: homeIcon },
  { id: "sales", label: "Sales", icon: databaseIcon },
  { id: "students", label: "Students", icon: usersIcon },
  { id: "courses", label: "Courses", icon: folderPlusIcon, active: true },
  { id: "videos", label: "Videos", icon: imageIcon },
];

const Sidebar: React.FC = () => {
  const items = useMemo(() => NAV_ITEMS, []);

  return (
    <aside className="relative flex h-full w-full max-w-[280px] flex-col overflow-hidden rounded-[24px] bg-gradient-to-br from-[#08363a] via-[#0d7b85] to-[#1196a3] p-8 text-white shadow-xl">
      <div className="mb-10 flex flex-col gap-2 text-white">
        <span className="text-xs font-semibold uppercase tracking-[0.4em] text-white/80">
          CMS COP
        </span>
        <h1 className="text-2xl font-semibold text-white">Content Management System</h1>
      </div>

      <nav className="flex flex-1 flex-col gap-3">
        {items.map((item) => {
          const isActive = Boolean(item.active);

          return (
            <motion.button
              key={item.id}
              whileHover={{ x: 6 }}
              whileTap={{ scale: 0.97 }}
              type="button"
              className={`group flex items-center gap-4 rounded-2xl px-4 py-3 text-left text-base font-medium transition-all duration-200 ${isActive ? "bg-white text-[#08363a] shadow-lg" : "bg-white/10 text-white/80 hover:bg-white/20"}`}
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/15">
                <img src={item.icon} alt="" className="h-5 w-5" />
              </span>
              <span className={`flex-1 ${isActive ? "text-[#08363a]" : "text-white"}`}>
                {item.label}
              </span>
              {isActive && (
                <motion.span
                  layoutId="sidebar-active-indicator"
                  className="h-10 w-[6px] rounded-full bg-[#08363a]/90"
                />
              )}
            </motion.button>
          );
        })}
      </nav>

      <div className="mt-auto rounded-2xl bg-white/10 p-4 text-sm text-white/85">
        <p className="font-medium text-white">Quick Guide</p>
        <p className="mt-2 leading-relaxed text-white/85">
          Easily organize your course content by selecting the desired management item from the left menu.
        </p>
      </div>
    </aside>
  );
};

export default Sidebar;
