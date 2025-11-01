import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import chevronDown from "../assets/figma/chevron-down.svg";
import chevronRight from "../assets/figma/chevron-right.svg";

interface TimelineItem {
  id: string;
  title: string;
  cta: string;
  helper: string;
  completed?: boolean;
}

interface TimelineSection {
  id: string;
  title: string;
  description: string;
  items: TimelineItem[];
  context: string;
}

const motionVariants = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
};

const Timeline: React.FC = () => {
  const sections = useMemo<TimelineSection[]>(
    () => [
      {
        id: "outline-1",
        title: "목차 1",
        description: "완성도 높은 첫 강의를 먼저 구성해 보세요",
        context: "현재 72% 완료",
        items: [
          {
            id: "outline-1-lesson",
            title: "제 1강",
            helper: "콘텐츠를 연결해 주세요",
            cta: "동영상 선택하기",
            completed: false,
          },
          {
            id: "outline-1-material",
            title: "제 1강 수업자료 추가하기",
            helper: "수업자료를 업로드하면 자동으로 공유됩니다",
            cta: "강의자료 선택하기",
            completed: true,
          },
        ],
      },
      {
        id: "outline-2",
        title: "목차 2",
        description: "수강생들에게 기대감을 주는 예고편을 준비하세요",
        context: "현재 54% 완료",
        items: [
          {
            id: "outline-2-lesson",
            title: "제 2강",
            helper: "콘텐츠를 연결해 주세요",
            cta: "동영상 선택하기",
            completed: false,
          },
          {
            id: "outline-2-material",
            title: "제 2강 수업자료 추가하기",
            helper: "베타 수강생에게 미리 공개할 수 있어요",
            cta: "강의자료 선택하기",
            completed: false,
          },
        ],
      },
      {
        id: "outline-3",
        title: "목차 3",
        description: "끝까지 몰입할 수 있도록 학습 자료를 구성하세요",
        context: "현재 35% 완료",
        items: [
          {
            id: "outline-3-lesson",
            title: "제 3강",
            helper: "콘텐츠를 연결해 주세요",
            cta: "동영상 선택하기",
            completed: false,
          },
          {
            id: "outline-3-material",
            title: "제 3강 수업자료 추가하기",
            helper: "프리뷰 이미지를 등록하면 전환율이 올라가요",
            cta: "강의자료 선택하기",
            completed: false,
          },
        ],
      },
    ],
    [],
  );

  const [activeSection, setActiveSection] = useState(sections[0].id);
  const [highlightedItem, setHighlightedItem] = useState<string | null>(null);

  return (
    <motion.div
      layout
      className="relative flex flex-col gap-5 rounded-3xl border border-[#1196a3]/20 bg-[#e0f5f6] p-6 text-[#08363a]"
    >
      <div className="absolute inset-y-6 left-6 hidden w-px bg-white/60 lg:block" />
      <div className="flex flex-col gap-5">
        {sections.map((section, idx) => {
          const isActive = section.id === activeSection;

          return (
            <motion.div key={section.id} layout className="relative z-10 flex flex-col gap-3">
              <motion.button
                type="button"
                onClick={() => setActiveSection(section.id)}
                whileTap={{ scale: 0.97 }}
                whileHover={{ y: -2 }}
                className={`flex items-center justify-between rounded-2xl px-4 py-3 transition ${isActive ? "bg-white shadow-lg" : "bg-white/60 hover:bg-white"}`}
              >
                <div className="flex items-center gap-3 text-left">
                  <span className={`flex h-9 w-9 items-center justify_center rounded-full text-sm font-semibold transition ${isActive ? "bg-[#1196a3] text-white" : "bg-white text-[#08363a]"}`}>
                    {idx + 1}
                  </span>
                  <div>
                    <p className="text-base font-semibold text-[#08363a]">{section.title}</p>
                    <p className="text-xs text-[#08363a]/60">{section.description}</p>
                  </div>
                </div>
                <motion.img
                  src={chevronDown}
                  alt=""
                  className="h-5 w-5"
                  animate={{ rotate: isActive ? 180 : 0 }}
                  transition={{ type: "spring", stiffness: 200, damping: 18 }}
                />
              </motion.button>

              <AnimatePresence initial={false}>
                {isActive ? (
                  <motion.div
                    key={`section-${section.id}`}
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.28 }}
                    className="overflow-hidden rounded-2xl bg-white shadow-sm"
                  >
                    <div className="flex items-center justify-between border-b border-[#1196a3]/15 px-4 py-3 text-xs font-semibold text-[#08363a]/70">
                      <span>{section.context}</span>
                      <span>콘텐츠 연결 단계</span>
                    </div>

                    <div className="grid gap-3 p-4">
                      {section.items.map((item) => {
                        const isHighlighted = highlightedItem === item.id;
                        const highlightClass = isHighlighted
                          ? "bg-[#1196a3] text-white"
                          : item.completed
                            ? "bg-[#c7ecee] text-[#08363a]"
                            : "bg-[#1196a3]/10 text-[#08363a]";

                        return (
                          <motion.div
                            key={item.id}
                            variants={motionVariants}
                            initial="initial"
                            animate="animate"
                            exit="exit"
                            className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white p-4 transition ${isHighlighted ? "shadow-xl" : "shadow-sm"}`}
                            onFocus={() => setHighlightedItem(item.id)}
                            onBlur={() => setHighlightedItem(null)}
                          >
                            <div className="max-w-[60%] text-[#08363a]">
                              <p className="text-sm font-semibold">{item.title}</p>
                              <p className="text-xs text-[#08363a]/55">{item.helper}</p>
                            </div>
                            <motion.button
                              type="button"
                              whileTap={{ scale: 0.94 }}
                              whileHover={{ y: -2 }}
                              onMouseEnter={() => setHighlightedItem(item.id)}
                              onMouseLeave={() => setHighlightedItem(null)}
                              className={`inline-flex items-center gap-2 rounded-full px-3 py-2 text-xs font-semibold transition ${highlightClass}`}
                            >
                              {item.cta}
                              <img src={chevronRight} alt="" className="h-3 w-3" />
                            </motion.button>
                          </motion.div>
                        );
                      })}
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default Timeline;
