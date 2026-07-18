import { Construction } from "lucide-react";
import AppLayout from "./AppLayout";

export default function ComingSoon({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <AppLayout>
      <section className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center rounded-xl border border-slate-200 bg-white p-10 text-center shadow-sm">
        <div className="rounded-full bg-blue-50 p-4 text-blue-700">
          <Construction size={32} />
        </div>
        <h1 className="mt-5 text-2xl font-bold text-slate-900">{title}</h1>
        <p className="mt-3 max-w-md text-slate-600">{description}</p>
        <span className="mt-6 rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-800">
          Coming soon
        </span>
      </section>
    </AppLayout>
  );
}
