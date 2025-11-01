import { motion, AnimatePresence } from "framer-motion";
import { XSquare } from "lucide-react";

interface ModalProps {
  open: boolean;
  onClose: () => void;
}

const Modal: React.FC<ModalProps> = ({ open, onClose }) => {
  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          key="modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#08363a]/20 backdrop-blur-sm"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            className="relative w-[min(90%,580px)] rounded-[32px] border border-[#1196a3]/25 bg-white p-8 text-[#08363a] shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute right-6 top-6 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#e0f5f6] text-[#08363a] shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg"
            >
              <XSquare aria-hidden className="h-5 w-5" />
              <span className="sr-only">닫기</span>
            </button>

            <div className="space-y-5">
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-[#08363a]/60">
                  새 강의 등록
                </span>
                <h2 className="mt-1 text-2xl font-semibold">
                  강의 등록하기 전에 체크하세요
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#08363a]/70">
                  강의 설명과 목차, 수강생에게 제공할 자료가 모두 준비되었는지 확인해 주세요. 지금 바로 강의를 등록하면 자동으로 검수 절차가 시작됩니다.
                </p>
              </div>

              <div className="space-y-3 rounded-3xl bg-[#e0f5f6] p-6 text-sm text-[#08363a]/80">
                <p>• 강의 영상과 자료가 모두 첨부되었나요?</p>
                <p>• 강좌 설명에 학습 목표와 핵심 키워드를 포함했나요?</p>
                <p>• 수강 기간과 가격 정책이 정확한가요?</p>
              </div>

              <div className="flex flex-wrap items-center gap-3 text-[#08363a]">
                <button
                  type="button"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#1196a3] px-6 py-3 text-base font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl"
                >
                  바로 등록하기
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[#1196a3]/20 bg-white px-6 py-3 text-base font-semibold text-[#08363a]/80 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg"
                >
                  나중에 등록할게요
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
};

export default Modal;
