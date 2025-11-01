import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import {
  Sidebar,
  Header,
  Toolbar,
  CourseForm,
  Timeline,
  Modal,
  SectionCard,
} from "../components";

const toastVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 },
  exit: { y: 10, opacity: 0 },
};

const Dashboard: React.FC = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToast(message);
    setTimeout(() => setToast(null), 2800);
  };

  const cards = useMemo(
    () => ({
      quickRegister: {
        title: "실시간 목차 진행",
        subtitle: "각 강의별 콘텐츠 연결 상태를 확인하세요",
        status: "자동 저장 중",
      },
      notifications: {
        title: "공지 & 알림",
        subtitle: "새로 등록된 강좌는 자동으로 공지가 발송됩니다",
      },
      help: {
        title: "도움말 센터",
        subtitle: "강의 운영에 필요한 정보를 모았습니다.",
        items: [
          "강의 등록 절차 알아보기",
          "수강생 초대 및 관리 방법",
          "콘텐츠 제작 가이드라인",
        ],
      },
    }),
    [],
  );

  return (
    <div className="relative grid min-h-screen gap-6 bg-[#f3fafb] p-6 text-[#08363a] lg:grid-cols-[300px_1fr]">
      <AnimatePresence>
        {toast ? (
          <motion.div
            key={toast}
            variants={toastVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="pointer-events-none absolute left-1/2 top-4 z-50 w-[min(90%,420px)] -translate-x-1/2 rounded-full bg-[#1196a3] px-5 py-3 text-center text-sm font-semibold text-white shadow-2xl"
          >
            {toast}
          </motion.div>
        ) : null}
      </AnimatePresence>

      <motion.div
        layout
        className="order-2 overflow-hidden rounded-[28px] bg-white p-6 shadow-xl lg:order-1"
      >
        <Sidebar />
      </motion.div>

      <motion.div
        layout
        className="order-1 flex flex-col gap-6 rounded-[32px] bg-white p-6 shadow lg:order-2"
      >
        <Header
          onOpenGuide={() =>
            showToast("운영 가이드는 준비 중이에요. 곧 더 많은 정보를 제공할게요.")
          }
        />
        <Toolbar />

        <div className="grid gap-6 xl:grid-cols-[2fr_1fr]">
          <motion.div layout className="flex flex-col gap-6">
            <CourseForm
              onRegister={() => {
                setModalOpen(true);
                showToast("강의 등록 전 확인 모달을 열었어요.");
              }}
              onDraft={() => showToast("초안으로 저장했어요. 언제든지 다시 이어서 작업할 수 있어요.")}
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

            <SectionCard
              title={cards.notifications.title}
              subtitle={cards.notifications.subtitle}
              highlight
              footer={
                <button
                  type="button"
                  className="inline-flex items-center gap-2 rounded-full bg-[#1196a3] px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg"
                >
                  알림 메시지 작성하기
                </button>
              }
            >
              <p>
                수강생에게 더 빠르게 신규 강의를 안내하려면, 등록 후 발송될 알림 메시지를 미리 작성해 보세요.
              </p>
            </SectionCard>

            <SectionCard
              title={cards.help.title}
              subtitle={cards.help.subtitle}
            >
              <ul className="space-y-3 text-sm text-[#08363a]/80">
                {cards.help.items.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-[#1196a3]" />
                    {item}
                  </li>
                ))}
              </ul>
            </SectionCard>
          </motion.aside>
        </div>

        <Modal open={modalOpen} onClose={() => setModalOpen(false)} />
      </motion.div>
    </div>
  );
};

export default Dashboard;
