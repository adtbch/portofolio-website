"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export function AdminNav() {
  const pathname = usePathname();

  const links = [
    { href: "/admin/projects", label: "Projects" },
    { href: "/admin/experiences", label: "Experiences" },
    { href: "/admin/skills", label: "Skills" },
    { href: "/admin/certificates", label: "Certificates" },
    { href: "/admin/hero-settings", label: "Hero" },
    { href: "/admin/about-settings", label: "About" },
    { href: "/admin/education", label: "Education" },
    { href: "/admin/socials", label: "Socials" },
    { href: "/admin/site-settings", label: "Site Settings" },
    { href: "/admin/contact-messages", label: "Messages" },
  ];

  return (
    <nav className="hidden md:flex space-x-2 text-[11px] font-mono uppercase tracking-widest">
      {links.map((l) => {
        const active = pathname === l.href;
        return (
          <Link
            key={l.href}
            href={l.href}
            className={`transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#22d3ee] focus-visible:rounded-sm px-3 py-2 ${
              active
                ? "text-[#22d3ee] bg-[#1a1a1a] font-bold"
                : "text-[#a1a1aa] hover:text-[#f5f5f7] hover:bg-[#161616]"
            }`}
          >
            {l.label}
          </Link>
        );
      })}
    </nav>
  );
}

export function AdminMobileNav({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const pathname = usePathname();

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  const groups = [
    {
      title: "Konten",
      items: [
        { href: "/admin/projects", label: "Projects" },
        { href: "/admin/experiences", label: "Experiences" },
        { href: "/admin/skills", label: "Skills" },
        { href: "/admin/certificates", label: "Certificates" },
      ],
    },
    {
      title: "Pengaturan",
      items: [
        { href: "/admin/hero-settings", label: "Hero" },
        { href: "/admin/about-settings", label: "About" },
        { href: "/admin/education", label: "Education" },
        { href: "/admin/socials", label: "Socials" },
        { href: "/admin/site-settings", label: "Site Settings" },
      ],
    },
    {
      title: "Akun",
      items: [
        { href: "/admin/contact-messages", label: "Messages" },
      ],
    },
  ];

  return (
    <div
      className={`fixed inset-0 z-50 bg-[#0a0a0a]/95 backdrop-blur-sm flex flex-col ${isOpen ? "translate-x-0" : "-translate-x-full"} transition-transform duration-300 ease-in-out`}
      aria-label="Navigasi admin mobile"
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex-1 flex justify-end">
        <div className="w-full max-w-[260px] h-full bg-[#0a0a0a] border-l border-[#2a2a2a] flex flex-col">
      <div className="flex items-center justify-between px-6 py-4 border-b border-[#2a2a2a]">
        <p className="font-heading font-bold text-[10px] tracking-widest text-[#22d3ee]">Menu</p>
        <button onClick={onClose} className="text-[#a1a1aa] hover:text-[#f5f5f7]">
          ✕
        </button>
      </div>
      <nav className="flex-1 py-4 px-6 overflow-y-auto">
        {groups.map((group) => (
          <section key={group.title}>
            <p className="px-4 py-2 text-[9px] font-mono uppercase tracking-widest text-[#666666]">{group.title}</p>
            <div className="space-y-0.5">
              {group.items.map((l) => {
                const active = pathname === l.href;
                return (
                  <Link
                    key={l.href}
                    href={l.href}
                    onClick={onClose}
                    className={`block transition-colors px-4 py-3 text-[11px] font-mono uppercase tracking-widest border-l-2 border-transparent ${
                      active
                        ? "text-[#22d3ee] bg-[#1a1a1a] border-[#22d3ee]"
                        : "text-[#a1a1aa] hover:text-[#f5f5f7] hover:bg-[#161616]"
                    }`}
                  >
                    {l.label}
                  </Link>
                );
              })}
            </div>
          </section>
        ))}
      </nav>
      <div className="px-6 py-4 border-t border-[#2a2a2a]">
        <button
          onClick={async () => {
            await fetch("/api/admin/auth", { method: "DELETE" });
            onClose();
          }}
          className="block w-full transition-colors px-4 py-3 text-[11px] font-mono uppercase tracking-widest text-[#a1a1aa] hover:text-[#ef4444] hover:bg-[#1a1a1a] rounded-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-red-400 focus-visible:rounded-sm"
        >
          Keluar
        </button>
      </div>
        </div>
      </div>
    </div>
  );
}

export function LogoutButton({ mobile = false }: { mobile?: boolean } = {}) {
  const router = useRouter();

  return (
    <button
      onClick={async () => {
        await fetch("/api/admin/auth", { method: "DELETE" });
        router.push("/admin/login");
        router.refresh();
      }}
      className={`transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-red-400 focus-visible:rounded-sm ${
        mobile
          ? "w-full bg-[#1a1a1a] text-[#f5f5f7] px-4 py-2.5 text-[11px] font-mono uppercase tracking-widest hover:bg-[#161616] hover:text-[#ef4444]"
          : "bg-[#2a2a2a] text-[#f5f5f7] px-3 py-1.5 text-xs font-mono hover:bg-[#dc2626] hover:text-[#f5f5f7]"
      }`}
    >
      {mobile ? "Keluar" : "Logout"}
    </button>
  );
}

export function AdminMobileMenuToggle({ onOpen }: { onOpen: () => void }) {
  return (
    <button
      onClick={onOpen}
      className="md:hidden p-2 text-[#a1a1aa] hover:text-[#f5f5f7] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#22d3ee] focus-visible:rounded-sm"
      aria-label="Buka menu admin"
    >
      ☰
    </button>
  );
}

export function AdminHeaderActions() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <>
      <AdminMobileMenuToggle onOpen={() => setDrawerOpen(true)} />
      <Link
        href="/"
        target="_blank"
        rel="noopener noreferrer"
        className="hidden md:flex text-xs font-mono text-[#a1a1aa] hover:text-[#22d3ee] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#22d3ee] focus-visible:rounded-sm"
      >
        View Site ↗
      </Link>
      <LogoutButton mobile={false} />
      <AdminMobileNav isOpen={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </>
  );
}
