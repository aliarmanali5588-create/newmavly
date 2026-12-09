import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Check } from 'lucide-react';
import { WORKSPACE_TABS, type WorkspaceTabSpec } from '../data/formaflowData';

interface DashboardMockupProps {
  activeTabId: WorkspaceTabSpec['id'];
  onSelectTab: (tabId: WorkspaceTabSpec['id']) => void;
}

export const DashboardMockup: React.FC<DashboardMockupProps> = ({
  activeTabId,
  onSelectTab,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const [completedOverrides, setCompletedOverrides] = useState<
    Record<string, boolean>
  >({});

  const activeTab =
    WORKSPACE_TABS.find((t) => t.id === activeTabId) ?? WORKSPACE_TABS[0];

  const resolvedTasks = activeTab.tasks.map((task) => ({
    ...task,
    done:
      completedOverrides[task.id] !== undefined
        ? completedOverrides[task.id]
        : task.done,
  }));

  const doneCount = resolvedTasks.filter((t) => t.done).length;
  const computedRate = Math.min(
    100,
    Math.round(
      activeTab.completionRate * 0.6 +
        (doneCount / Math.max(1, resolvedTasks.length)) * 40
    )
  );

  const toggleTask = (taskId: string, currentDone: boolean) => {
    setCompletedOverrides((prev) => ({
      ...prev,
      [taskId]: !currentDone,
    }));
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#17191F]">
      {/* Interactive Top Chrome */}
      <div className="flex flex-col justify-between gap-3 border-b border-white/10 bg-[#20232A] px-5 py-3.5 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <span className="h-2.5 w-2.5 rounded-sm bg-[#9A8CFF]" />
          <span className="text-[12.5px] font-semibold text-[#F5F5F3]">
            FormaFlow Workspace · Interactive Preview
          </span>
        </div>

        <div
          role="tablist"
          aria-label="Workspace interface views"
          className="flex flex-wrap items-center gap-1 rounded-lg border border-white/10 bg-[#101114] p-1"
        >
          {WORKSPACE_TABS.map((tab) => {
            const selected = tab.id === activeTab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => onSelectTab(tab.id)}
                className={`cursor-pointer rounded-md px-3 py-1.5 text-[12px] font-medium whitespace-nowrap transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9A8CFF] ${
                  selected
                    ? 'bg-[#9A8CFF] text-[#101114]'
                    : 'text-[#A2A5AE] hover:text-[#F5F5F3]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Workspace Body */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={activeTab.id}
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={shouldReduceMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="p-5 sm:p-7"
        >
          {/* Header Row */}
          <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-5 md:flex-row md:items-end">
            <div>
              <p className="text-[11.5px] font-medium tracking-[0.14em] uppercase text-[#76D9C7]">
                {activeTab.activeCycle}
              </p>
              <h3 className="mt-1.5 t2-display text-[22px] font-semibold text-[#F5F5F3]">
                {activeTab.headline}
              </h3>
              <p className="mt-1 text-[13.5px] text-[#A2A5AE]">
                {activeTab.summary}
              </p>
            </div>

            <div className="flex items-center gap-4 shrink-0">
              <div className="text-right">
                <span className="block text-[11px] uppercase tracking-[0.12em] text-[#A2A5AE]">
                  Cycle Readiness
                </span>
                <span className="t2-display text-[24px] font-semibold text-[#F5F5F3] tabular-nums">
                  {computedRate}%
                </span>
              </div>
              <div className="h-2 w-28 overflow-hidden rounded-full bg-[#262A32]">
                <div
                  className="h-full rounded-full bg-[#76D9C7] transition-[width] duration-300"
                  style={{ width: `${computedRate}%` }}
                />
              </div>
            </div>
          </div>

          {/* 3-Zone Workspace Grid */}
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Task Queue (Interactive Checkboxes) */}
            <div className="lg:col-span-7">
              <div className="mb-3 flex items-center justify-between text-[12px] text-[#A2A5AE]">
                <span className="font-medium text-[#F5F5F3]">
                  Deliverables Queue (Click items to toggle status)
                </span>
                <span className="tabular-nums">
                  {doneCount} / {resolvedTasks.length} Done
                </span>
              </div>

              <div className="divide-y divide-white/10 rounded-xl border border-white/10 bg-[#101114]/65">
                {resolvedTasks.map((task) => (
                  <button
                    key={task.id}
                    type="button"
                    onClick={() => toggleTask(task.id, task.done)}
                    className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left transition-colors duration-150 hover:bg-[#20232A]/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9A8CFF]"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span
                        aria-hidden="true"
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors ${
                          task.done
                            ? 'border-[#76D9C7] bg-[#76D9C7] text-[#101114]'
                            : 'border-white/25 bg-[#17191F]'
                        }`}
                      >
                        {task.done && <Check className="h-3.5 w-3.5" strokeWidth={2.4} />}
                      </span>
                      <span
                        className={`truncate text-[13.5px] ${
                          task.done
                            ? 'text-[#A2A5AE] line-through'
                            : 'font-medium text-[#F5F5F3]'
                        }`}
                      >
                        {task.title}
                      </span>
                    </div>

                    <div className="flex shrink-0 items-center gap-3 text-[12px]">
                      <span
                        className={`hidden sm:inline ${
                          task.status === 'On Track'
                            ? 'text-[#76D9C7]'
                            : task.status === 'In Review'
                              ? 'text-[#C4BAFF]'
                              : 'text-[#A2A5AE]'
                        }`}
                      >
                        {task.status}
                      </span>
                      <span className="flex h-6 w-6 items-center justify-center rounded bg-[#262A32] text-[10.5px] font-semibold text-[#F5F5F3]">
                        {task.ownerInitials}
                      </span>
                      <span className="w-14 text-right text-[#A2A5AE] tabular-nums">
                        {task.due}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Right: Timeline & Activity Updates */}
            <div className="space-y-5 lg:col-span-5">
              <div className="rounded-xl border border-white/10 bg-[#101114]/65 p-4">
                <p className="mb-3 text-[12px] font-medium text-[#F5F5F3]">
                  Timeline Milestones
                </p>
                <div className="space-y-3.5">
                  {activeTab.timelineMilestones.map((ms) => (
                    <div key={ms.phase} className="space-y-1.5">
                      <div className="flex items-center justify-between text-[12px]">
                        <span className="font-medium text-[#F5F5F3]">
                          {ms.phase}
                        </span>
                        <span className="text-[#A2A5AE] tabular-nums">
                          {ms.window} · {ms.progress}%
                        </span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#262A32]">
                        <div
                          className={`h-full rounded-full ${
                            ms.tone === 'violet' ? 'bg-[#9A8CFF]' : 'bg-[#76D9C7]'
                          }`}
                          style={{ width: `${ms.progress}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#101114]/65 p-4">
                <p className="mb-3 text-[12px] font-medium text-[#F5F5F3]">
                  Recent Activity (Sample)
                </p>
                <ul className="space-y-2.5 text-[12.5px]">
                  {activeTab.activityFeed.map((entry, idx) => (
                    <li
                      key={idx}
                      className="flex items-baseline justify-between gap-2 text-[#A2A5AE]"
                    >
                      <span className="truncate">
                        <strong className="font-medium text-[#F5F5F3]">
                          {entry.actor}
                        </strong>{' '}
                        {entry.action}
                      </span>
                      <span className="shrink-0 text-[11px] tabular-nums">
                        {entry.time}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
