import type { ComponentType, ReactNode } from "react";
import Link from "next/link";

import { BellIcon, CalendarIcon, ChartIcon, CrmIcon, GearIcon, GridIcon, ProjectIcon, UserIcon } from "@/components/icons";

type NavItem = "overview" | "crm" | "project" | "attendance" | "users";

const navItems: Array<{
  id: NavItem;
  label: string;
  href?: string;
  icon: ComponentType<{ className?: string }>;
  large?: boolean;
}> = [
  { id: "overview", label: "Overview", href: "/", icon: GridIcon, large: true },
  { id: "crm", label: "CRM", icon: CrmIcon, large: true },
  { id: "project", label: "Project", icon: ProjectIcon },
  { id: "attendance", label: "Attendance", icon: CalendarIcon },
  { id: "users", label: "Users", icon: UserIcon },
];

export function AppShell({ title, activeItem, children }: { title: string; activeItem: NavItem; children: ReactNode }) {
  return (
    <main className="min-h-screen bg-transparent p-2 sm:p-3 md:p-4 lg:p-0">
      <div className="mx-auto grid min-h-[calc(100vh-1rem)] w-full max-w-[1344px] grid-cols-1 overflow-hidden rounded-[1.75rem] bg-transparent lg:min-h-screen lg:max-w-none lg:rounded-none lg:grid-cols-[267px_minmax(0,1fr)]">
        <aside className="relative overflow-hidden rounded-[1.75rem] bg-ink px-4 py-6 text-white sm:px-5 lg:rounded-none lg:px-3 lg:py-8">
          <div className="flex items-center justify-center gap-3 px-4 py-2 sm:px-8">
            <div className="h-6 w-6 rounded-full bg-white sm:h-7 sm:w-7" />
            <span className="text-[1rem] font-bold tracking-[-0.04em] sm:text-[1.1rem]">Logo</span>
          </div>

          <nav className="mt-8 grid grid-cols-1 gap-2 px-1 sm:mt-10 sm:grid-cols-2 lg:mt-12 lg:grid-cols-1">
            {navItems.slice(0, 2).map((item) => {
              const Icon = item.icon;
              const className = `flex h-[40px] w-full items-center justify-center gap-3 rounded-full px-5 text-[0.92rem] font-medium leading-none sm:justify-start sm:px-6 lg:justify-start lg:gap-4 lg:px-7 lg:text-[0.98rem] ${activeItem === item.id ? "bg-[#416a6a] text-white" : "text-white"}`;

              return item.href ? (
                <Link key={item.id} className={className} href={item.href}>
                  <Icon className="h-[18px] w-[18px] shrink-0" />
                  <span>{item.label}</span>
                </Link>
              ) : (
                <div key={item.id} className={className}>
                  <Icon className="h-[18px] w-[18px] shrink-0" />
                  <span>{item.label}</span>
                </div>
              );
            })}
          </nav>

          <div className="mx-1 mt-6 border-t border-white/20 sm:mt-8" />

          <nav className="mt-5 grid grid-cols-2 gap-x-3 gap-y-2 px-2 text-[0.9rem] text-white/90 sm:grid-cols-3 sm:px-4 lg:grid-cols-1 lg:gap-y-2.5 lg:pl-[4.3rem] lg:pr-6 lg:text-[0.95rem]">
            {navItems.slice(2).map((item) => {
              const Icon = item.icon;

              return (
                <div key={item.id} className="flex h-[34px] items-center justify-center gap-3 py-1 sm:justify-start lg:gap-4">
                  <Icon className="h-[17px] w-[17px] shrink-0" />
                  <span>{item.label}</span>
                </div>
              );
            })}
          </nav>

          <div className="mt-8 rounded-[1.75rem] bg-white p-5 text-text shadow-card sm:mt-10 sm:p-6 lg:mt-[7.2rem]">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-[1.05rem] font-semibold tracking-[-0.04em]">Customer metric</h3>
                <p className="mt-1 text-sm text-muted">Overall Insights</p>
              </div>
              <ChartIcon className="h-5 w-5 shrink-0 text-text" />
            </div>

            <div className="mt-6 flex flex-col items-center">
              <div className="relative flex h-[136px] w-[136px] items-center justify-center sm:h-[146px] sm:w-[146px]">
                <span className="absolute left-1/2 top-[1px] -translate-x-1/2 text-[10px] font-medium text-[#a7adb6]">4.5/5.0</span>
                <div
                  className="absolute inset-0 rounded-full"
                  style={{
                    background: "#FD6046",
                  }}
                />
                <div className="absolute inset-[2px] rounded-full bg-white" />
                <div className="absolute left-[13px] top-[24px] h-3 w-3 rounded-full bg-[#FD6046]" />
                <div
                  className="absolute left-1/2 top-0 h-[40px] w-[94px] -translate-x-1/2 rounded-b-[999px]"
                  style={{
                    background: "linear-gradient(180deg, rgba(255,255,255,1) 0%, rgba(255,255,255,0.82) 54%, rgba(255,255,255,0) 100%)",
                  }}
                />
                <div
                  className="absolute left-1/2 top-[18px] h-[22px] w-[56px] -translate-x-1/2 rounded-b-[999px]"
                  style={{
                    background: "linear-gradient(180deg, rgba(255,255,255,0.96) 0%, rgba(255,255,255,0.65) 52%, rgba(255,255,255,0) 100%)",
                  }}
                />
                <div className="relative z-10 h-[92px] w-[92px] overflow-hidden rounded-full ring-[6px] ring-white sm:h-[100px] sm:w-[100px]">
                  <img src="/images/animoji.png" alt="Customer metric avatar" className="h-full w-full object-cover" />
                </div>
              </div>
              <p className="mt-4 text-base font-medium text-[#6c6f76]">Promising Customer</p>
            </div>
          </div>
        </aside>

        <section className="rounded-[1.75rem] bg-[#fcfcfb] px-4 py-6 sm:px-6 md:px-8 lg:rounded-none lg:px-10 lg:py-8">
          <header className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <h1 className="text-[32px] font-bold leading-[43px] tracking-[-0.04em] text-[#34373c]">{title}</h1>

            <div className="flex flex-col gap-4 self-start sm:flex-row sm:items-center sm:justify-between sm:gap-5 md:self-auto">
              <div className="flex items-center gap-3 text-text">
                <BellIcon className="h-6 w-6 sm:h-7 sm:w-7" />
                <GearIcon className="h-6 w-6 sm:h-7 sm:w-7" />
              </div>
              <div className="flex items-center gap-3 rounded-full px-1 py-1">
                <div className="h-11 w-11 overflow-hidden rounded-full sm:h-12 sm:w-12">
                  <img
                    src="/images/user.png"
                    alt="User avatar"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <p className="text-[1.1rem] font-semibold tracking-[-0.04em] text-text sm:text-[1.55rem]">Full Name</p>
                  <p className="text-sm text-muted">username@gmail.com</p>
                </div>
              </div>
            </div>
          </header>

          {children}
        </section>
      </div>
    </main>
  );
}
