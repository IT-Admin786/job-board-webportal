import { CandidateProfileSidebar } from "@/components/candidate";

export default function CandidateProfileLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <main className="flex min-h-screen flex-col bg-muted">
      <div className="mx-auto flex w-full max-w-content flex-col gap-8 px-6 py-8 lg:flex-row lg:items-start">
        <CandidateProfileSidebar />

        <div className="flex min-w-0 flex-1 flex-col gap-6">{children}</div>
      </div>
    </main>
  );
}
