import { ChartIcon, ChevronDownIcon, DotsIcon, MessageIcon } from "@/components/icons";
import { AppShell } from "@/components/app-shell";
import type { ReactNode } from "react";

type LegendItemProps = {
  color: string;
  label: string;
};

function StatCard({ title, action = "View", children, className = "" }: { title: string; action?: string; children: ReactNode; className?: string }) {
  return (
    <section className={`glass-card rounded-panel border border-line p-5 shadow-card sm:p-6 lg:p-8 ${className}`}>
      <div className="mb-5 flex items-start justify-between gap-3 sm:mb-6">
        <h2 className="text-[1.15rem] font-semibold tracking-[-0.04em] text-text sm:text-[1.35rem] lg:text-[1.75rem]">{title}</h2>
        <button className="rounded-md bg-[#646464] px-3 py-1 text-xs font-semibold text-white">{action}</button>
      </div>
      {children}
    </section>
  );
}

function SectionBadge({ label }: { label: string }) {
  return <span className="rounded-full bg-[#f4dcff] px-4 py-1 text-sm font-semibold text-[#8e6a96]">{label}</span>;
}

function LegendItem({ color, label }: LegendItemProps) {
  return (
    <div className="flex items-center gap-2 text-sm text-muted">
      <span className="h-3.5 w-3.5 rounded-full" style={{ backgroundColor: color }} />
      <span>{label}</span>
    </div>
  );
}

function MeetingRow({ name, imageSrc }: { name: string; imageSrc: string }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-[1.2rem] bg-white px-3 py-3 shadow-[0_8px_18px_rgba(0,0,0,0.08)] sm:px-4">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 overflow-hidden rounded-full sm:h-12 sm:w-12">
          <img
            src={imageSrc}
            alt="Meeting user avatar"
            className="h-full w-full object-cover"
          />
        </div>
        <div>
          <p className="text-[1.05rem] font-semibold leading-none tracking-[-0.04em] text-text sm:text-[1.25rem] lg:text-[1.9rem]">{name}</p>
          <p className="text-sm text-muted">E-commerce</p>
        </div>
      </div>
      <div className="flex items-center gap-3 text-[#d5d7de] sm:gap-4">
        <span className="grid h-5 w-5 place-items-center rounded-full border border-current text-[10px] sm:h-6 sm:w-6 sm:text-xs">x</span>
        <MessageIcon className="h-4 w-4 sm:h-5 sm:w-5" />
      </div>
    </div>
  );
}

function CustomerRow({ name, highlighted = false }: { name: string; highlighted?: boolean }) {
  return (
    <div className={`flex items-center justify-between rounded-[1.4rem] px-3 py-3 ${highlighted ? "bg-[#f2f2f2]" : "bg-transparent"}`}>
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 overflow-hidden rounded-full sm:h-12 sm:w-12">
          <img
            src="/images/user.png"
            alt="Customer avatar"
            className="h-full w-full object-cover"
          />
        </div>
        <div>
          <p className="text-[1.05rem] font-semibold leading-none tracking-[-0.04em] text-text sm:text-[1.25rem] lg:text-[1.95rem]">{name}</p>
          <p className="text-sm text-muted">E-commerce</p>
        </div>
      </div>
      <DotsIcon className="h-5 w-5 text-[#575b64]" />
    </div>
  );
}

export function DashboardShell() {
  return (
    <AppShell title="Dashboard" activeItem="overview">
      <div className="mt-7 grid grid-cols-1 gap-[14px] xl:grid-cols-[1.1fr_1.1fr_1fr]">
        <StatCard title="Total Leads">
          <div className="flex items-end gap-3">
            <div className="text-[2.5rem] font-semibold leading-none tracking-[-0.06em] text-text sm:text-[3.3rem] lg:text-[4.25rem]">4,100</div>
            <div className="pb-2 text-[1.1rem] font-semibold text-text sm:pb-3 sm:text-[1.4rem] lg:text-[1.85rem]">Leads</div>
          </div>
          <div className="mt-6 flex w-full items-end gap-[0.36rem] overflow-hidden pr-0 sm:w-[calc(100%+0.55rem)] sm:gap-[0.5rem] lg:w-[calc(100%+1rem)] lg:gap-[0.62rem] lg:pr-1">
            {[24, 42, 44, 26, 40, 22, 31, 46, 25, 54, 28, 47].map((height, index) => (
              <div key={height + index} className={`rounded-full ${index % 2 === 0 ? "bg-ink" : "bg-pink"}`} style={{ height: `${height}px`, width: "clamp(8px, 3.2vw, 14px)" }} />
            ))}
          </div>
        </StatCard>

        <StatCard title="Leads Pipeline">
          <div className="pt-2">
            <div className="flex items-center justify-between text-xs font-bold text-white">
              <div className="flex flex-col items-start gap-2">
                <span className="rounded bg-ink px-2 py-1">30%</span>
                <span className="ml-1 block h-10 w-px bg-[#a6acaf]" />
              </div>
              <div className="mr-[28%] flex flex-col items-start gap-2 sm:mr-[38%]">
                <span className="rounded bg-pink px-2 py-1">57%</span>
                <span className="ml-1 block h-10 w-px bg-[#a6acaf]" />
              </div>
            </div>
            <div className="mt-1 flex h-3 overflow-hidden rounded-full bg-[#ededed]">
              <div className="w-[34%] rounded-full bg-ink" />
              <div className="w-[4%]" />
              <div className="w-[39%] rounded-full bg-pink" />
            </div>
            <div className="mt-3 flex gap-5 text-sm text-muted sm:gap-8">
              <span>Contacted</span>
              <span>Qualify</span>
            </div>
          </div>
        </StatCard>

        <StatCard title="Total Sales" className="xl:min-w-[295px]">
          <div className="mt-6 flex items-end gap-3">
            <div className="text-[2.4rem] font-semibold leading-none tracking-[-0.06em] text-text sm:text-[3.15rem] lg:text-[4.1rem]">2,100K</div>
            <div className="pb-2 text-[1.2rem] font-semibold text-text sm:pb-3 sm:text-[1.5rem] lg:pb-4 lg:text-[2rem]">$</div>
          </div>
          <button className="mt-6 flex w-full items-center justify-between rounded-full bg-ink px-5 py-4 text-left text-white">
            <span className="text-base font-medium">View Chart</span>
            <ChartIcon className="h-5 w-5" />
          </button>
        </StatCard>

        <StatCard title="Revenue" action="Weekly">
          <div className="relative mt-2 flex items-end gap-2 sm:gap-3">
            <div className="mb-6 flex h-[132px] shrink-0 flex-col justify-end gap-[1.05rem] text-xs font-semibold text-muted sm:text-sm">
              <span>300$</span>
              <span>200$</span>
              <span>100$</span>
            </div>
            <div className="flex min-w-0 flex-1 items-end justify-between gap-2 sm:gap-3 lg:gap-4">
              {[44, 86, 34, 98, 86, 44, 34].map((height, index) => (
                <div key={height + index} className="relative flex flex-col items-center gap-2">
                  {index === 3 ? (
                    <div className="absolute -top-9 left-1/2 inline-flex -translate-x-1/2">
                      <SectionBadge label="$340" />
                    </div>
                  ) : null}
                  <div className={`rounded-t-[0.9rem] rounded-b-[0.9rem] ${index === 3 ? "bg-ink" : "bg-[#f1f1f1]"}`} style={{ height: `${height}px`, width: "clamp(16px, 6vw, 28px)" }} />
                  <span className="text-xs font-medium text-muted">{["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][index]}</span>
                </div>
              ))}
            </div>
          </div>
        </StatCard>

        <StatCard title="Retention Rate" action="Weekly">
          <div className="flex flex-col items-center justify-center pt-1">
            <div className="relative h-[132px] w-full max-w-[294px] sm:h-[144px] lg:h-[154px]">
              <svg viewBox="0 0 294 154" className="h-full w-full overflow-visible" aria-hidden="true">
                <defs>
                  <linearGradient id="retentionArc" x1="40" y1="126" x2="122" y2="22">
                    <stop offset="0%" stopColor="#031d1d" />
                    <stop offset="58%" stopColor="#173635" />
                    <stop offset="100%" stopColor="#8ea29e" />
                  </linearGradient>
                </defs>
                <path d="M36 126 A110 110 0 0 1 258 126" fill="none" stroke="#dfe4ee" strokeWidth="34" strokeLinecap="butt" />
                <path d="M36 126 A110 110 0 0 1 122 22" fill="none" stroke="url(#retentionArc)" strokeWidth="34" strokeLinecap="butt" />
              </svg>
            </div>
            <div className="-mt-1 text-[2.6rem] font-black leading-none tracking-[-0.06em] text-text sm:text-[3.1rem] lg:-mt-2 lg:text-[3.7rem]">58</div>
          </div>
        </StatCard>

        <StatCard title="Top Customers" action="Weekly" className="xl:row-span-2">
          <div className="flex flex-col items-center">
            <div className="relative mt-2 h-[210px] w-[210px] sm:h-[228px] sm:w-[228px] lg:h-[240px] lg:w-[240px]">
              <svg viewBox="0 0 240 240" className="h-full w-full" aria-hidden="true">
                <circle cx="120" cy="120" r="95" fill="none" stroke="#f5f5f5" strokeWidth="13" />
                <circle
                  cx="120"
                  cy="120"
                  r="95"
                  fill="none"
                  stroke="#031d1d"
                  strokeWidth="13"
                  strokeLinecap="round"
                  strokeDasharray="515 82"
                  transform="rotate(-150 120 120)"
                />
                <circle
                  cx="120"
                  cy="120"
                  r="72"
                  fill="none"
                  stroke="#f5f5f5"
                  strokeWidth="13"
                />
                <circle
                  cx="120"
                  cy="120"
                  r="72"
                  fill="none"
                  stroke="#2f75ff"
                  strokeWidth="13"
                  strokeLinecap="round"
                  strokeDasharray="382 70"
                  transform="rotate(-174 120 120)"
                />
                <circle
                  cx="120"
                  cy="120"
                  r="49"
                  fill="none"
                  stroke="#f5f5f5"
                  strokeWidth="13"
                />
                <circle
                  cx="120"
                  cy="120"
                  r="49"
                  fill="none"
                  stroke="#ef46db"
                  strokeWidth="15"
                  strokeLinecap="round"
                  strokeDasharray="244 64"
                  transform="rotate(-104 120 120)"
                />
              </svg>
              <div className="absolute inset-[58px] flex items-center justify-center rounded-full bg-white">
                <span className="text-[2.5rem] font-semibold tracking-[-0.05em] text-black">99%</span>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              <LegendItem color="#031d1d" label="Customer 1" />
              <LegendItem color="#2f75ff" label="Customer 2" />
              <LegendItem color="#ef46db" label="Customer 3" />
            </div>
          </div>

          <div className="mt-6 space-y-2">
            <CustomerRow name="Lane Wade" />
            <CustomerRow name="Lane Wade" highlighted />
          </div>
        </StatCard>

        <section className="dark-panel rounded-panel p-5 text-white shadow-card sm:p-6 lg:p-8 xl:col-span-2">
          <div className="grid gap-6 lg:gap-8 xl:grid-cols-[1.05fr_0.95fr]">
            <div>
              <h2 className="text-[1.35rem] font-semibold tracking-[-0.04em] sm:text-[1.6rem] lg:text-[2rem]">Weekly Tasks</h2>

              <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:gap-10 lg:mt-10">
                <div>
                  <div className="text-[2.8rem] font-semibold leading-none tracking-[-0.06em] sm:text-[3.4rem] lg:text-[4.4rem]">70%</div>
                  <p className="mt-2 text-sm text-white/80">Task Completed</p>
                </div>
                <div>
                  <div className="text-[2.8rem] font-semibold leading-none tracking-[-0.06em] sm:text-[3.4rem] lg:text-[4.4rem]">31%</div>
                  <p className="mt-2 text-sm text-white/80">Better than previous month</p>
                </div>
              </div>

              <div className="mt-6 inline-flex max-w-full items-center gap-3 rounded-full bg-white px-4 py-3 text-text">
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-text text-sm">:)</div>
                <span className="text-sm font-medium">Your work balance this week. Awesome!</span>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <h3 className="text-base font-medium text-white/80">Scheduled Meetings</h3>
                <button className="flex items-center gap-2 rounded-md bg-white/20 px-3 py-1 text-sm text-white">
                  Daily
                  <ChevronDownIcon className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-4 rounded-[1.8rem] bg-[#123a3a] p-3 sm:p-4">
                <div className="space-y-3">
                  <MeetingRow name="Lane Wade" imageSrc="/images/user.png" />
                  <MeetingRow name="Lane Wade" imageSrc="/images/manuser.png" />
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
