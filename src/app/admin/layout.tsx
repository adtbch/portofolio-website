import { Suspense } from "react";
import { cookies } from "next/headers";
import Link from "next/link";
import {
  AdminNav,
  LogoutButton,
  AdminMobileNav,
  AdminMobileMenuToggle,
  AdminHeaderActions,
} from "./components";
import { isAdminAuthed } from "@/lib/admin/auth";

async function AdminHeader() {
  const cookieStore = await cookies();
  const session = cookieStore.get("admin_session");
  const isAuthenticated = await isAdminAuthed(session?.value);

  if (!isAuthenticated) return null;

  return (
    <header className="border-b border-[#2a2a2a] bg-[#0a0a0a] px-6 py-4 flex items-center justify-between z-20">
      <div className="flex items-center space-x-6">
        <Link
          href="/admin"
          className="font-mono font-bold text-[#22d3ee] tracking-wider text-sm"
        >
          // ADMIN.PANEL
        </Link>
        <AdminNav />
      </div>
      <div className="flex items-center space-x-4 md:space-x-2">
        <AdminHeaderActions />
      </div>
    </header>
  );
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#f5f5f7] flex flex-col admin-noise">
      <Suspense fallback={<div className="h-16 bg-[#0a0a0a] border-b border-[#2a2a2a]" />}>
        <AdminHeader />
      </Suspense>
      <main className="flex-1">{children}</main>
    </div>
  );
}
