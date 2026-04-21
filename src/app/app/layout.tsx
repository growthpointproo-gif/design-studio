import AppNav from "@/components/AppNav";

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative min-h-screen">
      <AppNav />
      <main className="pb-28 lg:pb-16">{children}</main>
    </div>
  );
}
