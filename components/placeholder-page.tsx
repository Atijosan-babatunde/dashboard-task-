import { AppShell } from "@/components/app-shell";
import { ChevronDownIcon } from "@/components/icons";

function InfoCard({
  title,
  value,
  detail
}: {
  title: string;
  value: string;
  detail: string;
}) {
  return (
    <div className="glass-card rounded-panel border border-line p-8 shadow-card">
      <div className="flex items-center justify-between">
        <h2 className="text-[1.6rem] font-semibold tracking-[-0.04em] text-text">{title}</h2>
        <button className="flex items-center gap-2 rounded-md bg-[#646464] px-3 py-1 text-xs font-semibold text-white">
          Weekly
          <ChevronDownIcon className="h-4 w-4" />
        </button>
      </div>
      <div className="mt-7 text-[3.5rem] font-semibold leading-none tracking-[-0.05em] text-text">
        {value}
      </div>
      <p className="mt-3 max-w-[28rem] text-base text-muted">{detail}</p>
    </div>
  );
}

export function PlaceholderPage({
  title,
  activeItem
}: {
  title: string;
  activeItem: Parameters<typeof AppShell>[0]["activeItem"];
}) {
  return (
    <AppShell title={title} activeItem={activeItem}>
      <div className="mt-7 grid gap-4 xl:grid-cols-[1.2fr_1fr_1fr]">
        <InfoCard
          title={`${title} Overview`}
          value="84%"
          detail="This page keeps the same shell and card styling as the exported design while giving each sidebar route its own destination."
        />
        <InfoCard
          title="Performance"
          value="2.4K"
          detail="Structured as reusable Tailwind components so additional content blocks can be swapped in without changing the dashboard frame."
        />
        <InfoCard
          title="Activity"
          value="31"
          detail="Use these routes as the foundation for the rest of the app if you want the non-dashboard pages expanded into full product views."
        />
      </div>

      <section className="dark-panel mt-4 rounded-panel p-8 text-white shadow-card">
        <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h2 className="text-[2rem] font-semibold tracking-[-0.04em]">{title} Workspace</h2>
            <p className="mt-4 max-w-[42rem] text-white/75">
              The sidebar, profile header, soft cards, dark summary panel, rounded geometry,
              and mint-tinted surfaces are all shared with the main dashboard to preserve the
              original design language across routes.
            </p>
          </div>
          <div className="rounded-[1.8rem] bg-white/10 p-6">
            <div className="space-y-4">
              {["Pipeline sync", "Campaign review", "Retention audit"].map((item) => (
                <div
                  key={item}
                  className="rounded-[1.2rem] bg-white px-4 py-4 text-[1.15rem] font-medium text-text"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </AppShell>
  );
}
