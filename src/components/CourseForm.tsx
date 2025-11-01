import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import chevronRight from "../assets/figma/chevron-right.svg";
import chevronDown from "../assets/figma/chevron-down.svg";
import plusBadge from "../assets/figma/plus-badge.svg";
// import fileRemove from "../assets/figma/file-remove.svg";
import imageIcon from "../assets/figma/image.svg";
import refreshCcw from "../assets/figma/refresh-ccw.svg";
import refreshCw from "../assets/figma/refresh-cw.svg";
import calendarLeft from "../assets/figma/calendar-left.svg";
import calendarRight from "../assets/figma/calendar-right.svg";

interface CourseFormProps {
  onRegister: () => void;
  onDraft: () => void;
}

type OutlineCard = {
  label: string;
  sublabel: string;
  progress: number;
  tasks: Array<{
    title: string;
    helper: string;
    action: string;
  }>;
};

const fadeInUp = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
};

const outlineCards: OutlineCard[] = [
  {
    label: "목차 1",
    sublabel: "제 1강",
    progress: 72,
    tasks: [
      { title: "제 1강", helper: "콘텐츠를 연결해 주세요", action: "동영상 선택하기" },
      {
        title: "제 1강 수업자료 추가하기",
        helper: "수업자료를 업로드하면 자동으로 공유됩니다",
        action: "강의자료 선택하기",
      },
    ],
  },
  {
    label: "목차 2",
    sublabel: "제 2강",
    progress: 54,
    tasks: [
      { title: "제 2강", helper: "콘텐츠를 연결해 주세요", action: "동영상 선택하기" },
      {
        title: "제 2강 수업자료 추가하기",
        helper: "베타 수강생에게 미리 공개할 수 있어요",
        action: "강의자료 선택하기",
      },
    ],
  },
  {
    label: "목차 3",
    sublabel: "제 3강",
    progress: 35,
    tasks: [
      { title: "제 3강", helper: "콘텐츠를 연결해 주세요", action: "동영상 선택하기" },
      {
        title: "제 3강 수업자료 추가하기",
        helper: "프리뷰 이미지를 등록하면 전환율이 올라가요",
        action: "강의자료 선택하기",
      },
    ],
  },
];


const CourseForm: React.FC<CourseFormProps> = ({ onRegister, onDraft }) => {
  const [expandedOutline, setExpandedOutline] = useState<string>(outlineCards[0].label);
  const [thumbnailName, setThumbnailName] = useState("event1.jpg (360*580)");

  const summaryChips = useMemo(
    () => [
      "강의 설명",
      "파일 관리",
      "강의 공지",
    ],
    [],
  );

  const toggleOutline = (label: string) => {
    setExpandedOutline((prev) => (prev === label ? "" : label));
  };

  const handleThumbnailSelect = () => {
    setThumbnailName("event1_final.jpg (360*580)");
  };

  return (
    <motion.div
      layout
      initial="hidden"
      animate="visible"
      transition={{ staggerChildren: 0.08, delayChildren: 0.12 }}
      className="flex flex-col gap-6 text-[#08363a]"
    >
      <motion.div variants={fadeInUp} className="flex flex-wrap items-center gap-3">
        <span className="rounded-full bg-[#1196a3]/12 px-4 py-2 text-sm font-medium">
          강사이름 : 홍길동
        </span>
        <button
          type="button"
          className="inline-flex items-center gap-3 rounded-full border border-transparent bg-white px-4 py-2 text-sm font-semibold text-[#08363a] shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg"
        >
          강의 관리
          <img src={chevronRight} alt="" className="h-4 w-4" />
        </button>
        <button
          type="button"
          className="inline-flex items-center gap-3 rounded-full border border-transparent bg-white px-4 py-2 text-sm font-semibold text-[#08363a] shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg"
        >
          수강생 관리
          <img src={chevronRight} alt="" className="h-4 w-4" />
        </button>
      </motion.div>

      <motion.h2 variants={fadeInUp} className="text-3xl font-semibold">
        강의 개설
      </motion.h2>

      <motion.div
        variants={fadeInUp}
        className="flex flex-wrap items-center gap-3 text-sm text-[#08363a]/70"
      >
        <span>사용중인 용량 / 총용량 : 100G / 500G</span>
        <span className="h-1 w-1 rounded-full bg-[color:var(--text-primary,#08363a)]/20" />
        <span className="inline-flex items_center gap-2 rounded-full bg-white px-3 py-1 shadow-sm text-[#08363a]">
          <img src={plusBadge} alt="" className="h-4 w-4" />
          리소스 최적화 완료
        </span>
      </motion.div>

      <motion.div variants={fadeInUp} className="flex flex-col gap-5">
        <label className="flex flex-col gap-2">
          <span className="text-base font-semibold">강의명</span>
          <input
            placeholder="강의 제목을 입력해 주세요"
            className="h-12 rounded-2xl border border-[#1196a3]/20 bg-white px-4 text-sm text-[#08363a]/80 shadow-inner outline-none transition focus:border-[#1196a3] focus:ring-2 focus:ring-[#1196a3]/30"
          />
        </label>

        <div className="grid gap-4 text-[#08363a] md:grid-cols-2">
          {outlineCards.map((item) => {
            const isExpanded = expandedOutline === item.label;

            return (
              <motion.div
                key={item.label}
                layout
                className="space-y-3 rounded-3xl border border-[#1196a3]/20 bg-[#e0f5f6] p-5"
              >
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  whileHover={{ y: -2 }}
                  onClick={() => toggleOutline(item.label)}
                  className="flex w-full items-center justify-between"
                >
                  <div className="flex items-center gap-3 text-left">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1196a3]/15 text-sm font-semibold text-[#08363a]">
                      {item.label.replace("목차 ", "")}
                    </span>
                    <div>
                      <p className="text-base font-semibold">{item.label}</p>
                      <p className="text-xs text-[#08363a]/55">{item.sublabel}</p>
                    </div>
                  </div>
                  <motion.img
                    src={chevronDown}
                    alt=""
                    className="h-5 w-5 opacity-80"
                    animate={{ rotate: isExpanded ? 180 : 0 }}
                    transition={{ type: "spring", stiffness: 200, damping: 18 }}
                  />
                </motion.button>

                <AnimatePresence initial={false}>
                  {isExpanded ? (
                    <motion.div
                      key="outline-content"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-4 overflow-hidden"
                    >
                      <div className="grid gap-4 rounded-2xl bg-white px-4 py-3 text-sm text-[#08363a]/80 shadow-sm md:grid-cols-[minmax(0,1fr)_auto]">
                        <div className="space-y-4">
                          {item.tasks.map((task) => (
                            <div key={task.title} className="rounded-2xl bg-[#c7ecee] p-4 shadow-sm">
                              <div className="flex items-center justify-between gap-3">
                                <div>
                                  <p className="text-sm font-semibold text-[color:var(--text-primary,#08363a)]">{task.title}</p>
                                  <p className="text-xs text-[#08363a]/60">{task.helper}</p>
                                </div>
                                <span className="text-xs font-medium text-[color:var(--text-primary,#08363a)]/45">자동 저장됨</span>
                              </div>
                            </div>
                          ))}
                        </div>
                        <div className="flex flex-col items-stretch gap-2 text-white">
                          {item.tasks.map((task) => (
                            <motion.button
                              key={task.action}
                              type="button"
                              whileTap={{ scale: 0.95 }}
                              whileHover={{ y: -2 }}
                              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#1196a3] px-4 py-2 text-xs font-semibold shadow-sm transition hover:shadow-lg"
                            >
                              {task.action}
                              <img src={chevronRight} alt="" className="h-3.5 w-3.5" />
                            </motion.button>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-2 rounded-2xl bg-[#c7ecee] px-4 py-3">
                        <div className="flex items-center justify-between text-xs font-semibold text-[#08363a]/80">
                          <span>진행률</span>
                          <span>{item.progress}%</span>
                        </div>
                        <div className="h-2 w-full rounded-full bg-white">
                          <motion.span
                            className="block h-full rounded-full bg-[#1196a3]"
                            initial={{ width: 0 }}
                            animate={{ width: `${item.progress}%` }}
                            transition={{ type: "spring", stiffness: 140, damping: 18 }}
                          />
                        </div>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="outline-collapsed"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center justify-between rounded-2xl bg-white px-4 py-2 text-xs text-[#08363a]/60 shadow-sm"
                    >
                      <span>현재 진행률 {item.progress}%</span>
                      <span className="inline-flex items-center gap-1">상세 펼치기</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        <div className="flex flex-col gap-4 rounded-3xl border border-[#1196a3]/20 bg-[#e0f5f6] p-6">
          <div className="flex flex-col gap-3" role="group" aria-labelledby="course-publication">
            <div className="flex items-center justify-between">
              <div>
                <p id="course-publication" className="text-base font-semibold">강의 공개 설정</p>
              </div>
              <div className="flex items-center gap-6 text-sm text-[#08363a]/70">
                <label className="inline-flex items-center gap-2">
                  <span>공개</span>
                  <span className="relative inline-flex h-6 w-6 items-center justify-center">
                    <span className="absolute inline-flex h-3 w-3 rounded-full border border-[#1196a3]/30" />
                  </span>
                </label>
                <label className="inline-flex items-center gap-2">
                  <span>비공개</span>
                  <span className="relative inline-flex h-6 w-6 items-center justify-center">
                    <span className="absolute inline-flex h-3 w-3 rounded-full border border-[#1196a3]/30" />
                  </span>
                </label>
              </div>
            </div>
          </div>

          <div className="grid gap-4 text-[#08363a]/90 md:grid-cols-2">
            <label className="flex flex-col gap-2">
              <span className="text-base font-semibold">강의 유형</span>
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  className="flex flex-1 items-center justify-between rounded-2xl border border-[#1196a3]/20 bg-white px-4 py-3 text-sm font-semibold text-[color:var(--text-primary,#08363a)] shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg"
                >
                  유료
                  <img src={chevronDown} alt="" className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  className="flex flex-1 items-center justify-between rounded-2xl border border-[#1196a3]/20 bg-white px-4 py-3 text-sm font-semibold text-[color:var(--text-primary,#08363a)] shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg"
                >
                  무료
                  <img src={chevronDown} alt="" className="h-4 w-4" />
                </button>
              </div>
            </label>

            <label className="flex flex-col gap-2">
              <span className="text-base font-semibold">가격</span>
              <div className="flex items-center gap-3">
                <input
                  placeholder="₩ 0"
                  className="h-12 flex-1 rounded-2xl border border-[#1196a3]/20 bg-white px-4 text-sm text-[#08363a]/80 shadow-inner outline-none transition focus:border-[#1196a3] focus:ring-2 focus:ring-[#1196a3]/30"
                />
                <span className="text-base font-semibold">원</span>
              </div>
            </label>
          </div>

          <label className="flex flex-col gap-2">
            <span className="text-base font-semibold">강의 기간</span>
            <div className="grid gap-3 md:grid-cols-[1fr_auto_1fr] md:items-center">
              <button
                type="button"
                className="flex items-center justify-between gap-3 rounded-2xl border border-[#1196a3]/20 bg-white px-4 py-3 text-sm font-semibold text-[color:var(--text-primary,#08363a)] shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg"
              >
                <span>2025.01.01</span>
                <img src={calendarLeft} alt="" className="h-4 w-4" />
              </button>
              <span className="hidden text-2xl font-semibold text-[color:var(--text-primary,#08363a)] md:block">~</span>
              <button
                type="button"
                className="flex items-center justify-between gap-3 rounded-2xl border border-[#1196a3]/20 bg-white px-4 py-3 text-sm font-semibold text-[color:var(--text-primary,#08363a)] shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg"
              >
                <span>2025.03.31</span>
                <img src={calendarRight} alt="" className="h-4 w-4" />
              </button>
            </div>
          </label>
        </div>

        <label className="flex flex-col gap-2">
          <span className="text-base font-semibold">강의 설명</span>
          <textarea
            placeholder="강의 설명을 입력하세요"
            className="min-h-[140px] rounded-3xl border border-[#1196a3]/20 bg-white px-4 py-3 text-sm text-[#08363a]/80 shadow-inner outline-none transition focus:border-[#1196a3] focus:ring-2 focus:ring-[#1196a3]/30"
          />
        </label>

        <div className="flex flex-col gap-3 rounded-3xl border border-[#1196a3]/20 bg-[#e0f5f6] p-6 text-[#08363a]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="text-[#08363a]">
              <p className="text-base font-semibold">썸네일 이미지</p>
              <p className="text-xs text-[#08363a]/60">권장 사이즈 360 x 580</p>
            </div>
            <div className="flex items-center gap-2 text-[#08363a]">
              <button
                type="button"
                onClick={handleThumbnailSelect}
                className="inline-flex items-center gap-2 rounded-2xl border border-[#1196a3]/20 bg-white px-4 py-2 text-sm font-semibold text-[#08363a] shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg"
              >
                {/* <img src={fileAdd} alt="" className="h-4 w-4" /> */}
                파일추가
              </button>
              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-2xl border border-[#1196a3]/20 bg-white px-4 py-2 text-sm font-semibold text-[#08363a] shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg"
              >
                {/* <img src={fileRemove} alt="" className="h-4 w-4" /> */}
                파일삭제
              </button>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-[#1196a3]/30 bg-white p-6 text-center text-[#08363a]/70">
            <img src={imageIcon} alt="" className="h-10 w-10" />
            <p className="text-sm">{thumbnailName}</p>
          </div>
        </div>

        <div className="grid gap-4 text-[#08363a] md:grid-cols-2">
          {summaryChips.map((chip) => (
            <div key={chip} className="flex flex-col gap-2 rounded-2xl bg-white/80 p-4 text-sm text-[#08363a]/70">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-[#08363a]">{chip}</span>
                <img
                  src={chip === "강의 설명" ? refreshCcw : refreshCw}
                  alt=""
                  className="h-5 w-5 opacity-80"
                />
              </div>
              <p className="text-[#08363a]/65">
                {chip === "강의 설명"
                  ? "마크다운을 지원하며 이미지와 동영상도 첨부할 수 있어요."
                  : "썸네일, 자막, 강의자료 등 첨부 파일을 한 번에 확인하세요."}
              </p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-3 text-[#08363a] font-medium">
          <button
            type="button"
            onClick={onRegister}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#1196a3] px-6 py-3 text-base font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl"
          >
            강의 등록하기
            <img src={chevronRight} alt="" className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={onDraft}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[#1196a3]/25 bg-white px-6 py-3 text-base font-semibold text-[#08363a]/80 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg"
          >
            초안 저장
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default CourseForm;
