import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import chevronDown from "../assets/figma/chevron-down.svg";
import refreshCcw from "../assets/figma/refresh-ccw.svg";
import refreshCw from "../assets/figma/refresh-cw.svg";

const Toolbar: React.FC = () => {
    const [selectedChip, setSelectedChip] = useState("강의 설명");

    const chips = useMemo(
        () => [
            { id: "Lecture Description", description: "Organize the lecture introduction and key messages naturally." },
            { id: "File Management", description: "Check the status of thumbnails, subtitles, and lecture material attachments." },
            { id: "Lecture Notice", description: "Write the notice message to be sent to students in advance." },

        ],
        [],
    );

    return (
        <motion.div
            layout
            className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-[#1196a3]/18 bg-white/90 px-6 py-4 text-[#08363a] shadow"
        >
            <div className="flex flex-wrap items-center gap-3 text-sm font-medium text-[#08363a]/80">
                {chips.map((chip) => {
                    const isActive = chip.id === selectedChip;
                    return (
                        <button
                            key={chip.id}
                            type="button"
                            onClick={() => setSelectedChip(chip.id)}
                            className={`rounded-full px-4 py-2 transition ${isActive ? "bg-[#1196a3] text-white shadow" : "bg-[#e0f5f6] text-[#08363a] hover:bg-[#c7ecee]"}`}
                        >
                            {chip.id}
                        </button>
                    );
                })}
            </div>

            <div className="flex items-center gap-3 text-sm text-[#08363a]/70">
                <button
                    type="button"
                    className="inline-flex items-center gap-2 rounded-2xl border border-[#1196a3]/18 bg-white px-4 py-2 shadow-inner transition hover:-translate-y-0.5 hover:shadow-lg"
                >
                    Sorting options
                    <img src={chevronDown} alt="" className="h-4 w-4" />
                </button>
                <button
                    type="button"
                    className="inline-flex items-center gap-2 rounded-2xl border border-[#1196a3]/18 bg-white px-4 py-2 shadow-inner transition hover:-translate-y-0.5 hover:shadow-lg"
                >
                    <img src={refreshCcw} alt="" className="h-4 w-4" />
                    Refresh
                </button>
                <button
                    type="button"
                    className="inline-flex items-center gap-2 rounded-2xl border border-[#1196a3]/18 bg-white px-4 py-2 shadow-inner transition hover:-translate-y-0.5 hover:shadow-lg"
                >
                    <img src={refreshCw} alt="" className="h-4 w-4" />
                    Synchronization
                </button>
            </div>

            <AnimatePresence>
                {chips.map((chip) =>
                    chip.id === selectedChip ? (
                        <motion.p
                            key={chip.id}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            className="basis-full rounded-2xl bg-[#e0f5f6] px-4 py-3 text-sm text-[#08363a]/75"
                        >
                            {chip.description}
                        </motion.p>
                    ) : null,
                )}
            </AnimatePresence>
        </motion.div>
    );
};

export default Toolbar;
