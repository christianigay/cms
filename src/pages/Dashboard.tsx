// src/pages/Dashboard.tsx
import { useOutletContext } from "react-router-dom";
import { motion } from "framer-motion";
import { CourseForm, SectionCard, Timeline } from "../components";

const Dashboard = () => {
  const { showToast, setModalOpen } = useOutletContext<any>();

  const cards = {
    quickRegister: {
      title: "실시간 목차 진행",
      subtitle: "각 강의별 콘텐츠 연결 상태를 확인하세요",
      status: "자동 저장 중",
    },
  };

  return (
    <div className="grid gap-6 xl:grid-cols-[2fr_1fr]">
      <motion.div layout className="flex flex-col gap-6">
        <CourseForm
          onRegister={() => {
            setModalOpen(true);
            showToast("강의 등록 전 확인 모달을 열었어요.");
          }}
          onDraft={() => showToast("초안으로 저장했어요.")}
        />
      </motion.div>

      <motion.aside
        layout
        className="flex flex-col gap-6 rounded-3xl border border-[#1196a3]/20 bg-white p-6 shadow-lg"
      >
        <SectionCard
          title={cards.quickRegister.title}
          subtitle={cards.quickRegister.subtitle}
          status={cards.quickRegister.status}
          actions={
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-full bg-[#1196a3] px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg"
              onClick={() => setModalOpen(true)}
            >
              빠른 등록
            </button>
          }
          interactiveHeader={<Timeline />}
        />
      </motion.aside>
    </div>
  );
};

export default Dashboard;
