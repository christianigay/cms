import { motion } from "framer-motion";

import chevronRight from "../assets/figma/chevron-right.svg";

interface HeaderProps {
  onOpenGuide: () => void;
}

const Header: React.FC<HeaderProps> = ({ onOpenGuide }) => {
  return (
    <motion.header
      layout
      className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-[#1196a3]/18 bg-white px-6 py-5 text-[#08363a] shadow"
    >
      <div className="space-y-2">
        <p className="text-sm font-medium text-[#08363a]/70">Content Management System</p>
        <h1 className="text-3xl font-semibold tracking-tight">Lecture Management</h1>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-full border border-transparent bg-[#1196a3] px-4 py-2 text-sm font-semibold text-white shadow transition hover:-translate-y-0.5 hover:shadow-lg"
        >
          View Lectrues
          <img src={chevronRight} alt="" className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={onOpenGuide}
          className="inline-flex items-center gap-2 rounded-full border border-[#1196a3]/20 bg-[#e0f5f6] px-4 py-2 text-sm font-semibold text-[#08363a] shadow transition hover:-translate-y-0.5 hover:shadow-lg"
        >
          Operation Guide
        </button>
      </div>
    </motion.header>
  );
};

export default Header;
