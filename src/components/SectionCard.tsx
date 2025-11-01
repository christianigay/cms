import { ReactNode } from "react";
import { motion } from "framer-motion";

interface SectionCardProps {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
  children?: ReactNode;
  highlight?: boolean;
  expandIcon?: ReactNode;
  interactiveHeader?: ReactNode;
  progress?: number;
  footer?: ReactNode;
  status?: ReactNode;
}

const SectionCard: React.FC<SectionCardProps> = ({
  title,
  subtitle,
  actions,
  children,
  highlight = false,
  expandIcon,
  interactiveHeader,
  progress,
  footer,
  status,
}) => {
  return (
    <motion.section
      layout
      className={`group relative overflow-hidden rounded-3xl border border-[#1196a3]/18 bg-[#e0f5f6] px-6 py-5 text-[#08363a] transition-transform duration-300 hover:-translate-y-1 hover:shadow-2xl`}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
          {subtitle ? (
            <p className="mt-2 text-sm text-[#08363a]/70">{subtitle}</p>
          ) : null}
          {status ? (
            <span className="mt-3 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#08363a]/75 shadow-sm">
              {status}
            </span>
          ) : null}
        </div>

        <div className="flex items-center gap-3 text-sm text-[#08363a]/80">
          {actions}
        </div>
      </div>

      {interactiveHeader ? <div className="mt-4">{interactiveHeader}</div> : null}

      {children ? <div className="mt-6 space-y-4 text-sm text-[#08363a]/75">{children}</div> : null}

      {progress !== undefined ? (
        <div className="mt-6 space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-[#08363a]/70">
            <span>진행률</span>
            <span>{progress}%</span>
          </div>
          <div className="h-2 w-full rounded-full bg-white">
            <motion.span
              className="block h-full rounded-full bg-[#1196a3]"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ type: "spring", stiffness: 140, damping: 18 }}
            />
          </div>
        </div>
      ) : null}

      {footer ? <div className="mt-6 border-t border-[#1196a3]/18 pt-4 text-sm text-[#08363a]/65">{footer}</div> : null}

      {highlight ? (
        <motion.div
          layoutId="card-highlight"
          className="pointer-events-none absolute inset-0 rounded-3xl border border-[#1196a3]/25 bg-[#1196a3]/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
      ) : null}

      {expandIcon ? (
        <div className="absolute right-6 top-6 text-[#08363a]/70 opacity-80 transition-opacity group-hover:opacity-100">
          {expandIcon}
        </div>
      ) : null}
    </motion.section>
  );
};

export default SectionCard;
