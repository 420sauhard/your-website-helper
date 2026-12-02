import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { clinic } from "@/lib/clinic";

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "Dr. Sharma" },
  { to: "/treatments", label: "Treatments" },
  { to: "/pricing", label: "Fees" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLElement>(null);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const first = menuRef.current?.querySelector<HTMLElement>("a");
    first?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onResize = () => window.innerWidth >= 1024 && setOpen(false);
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-lg">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-[60] focus:rounded focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground">Skip to content</a>
      <div className="container-page flex min-h-[4.5rem] items-center justify-between gap-5">
        <Link to="/" className="flex items-center gap-3" aria-label={`${clinic.name} — Home`}>
          <span className="grid h-10 w-10 place-items-center bg-primary font-display text-sm font-bold text-primary-foreground">AD</span>
          <span className="max-w-[13rem] font-display text-sm font-semibold leading-tight sm:max-w-none sm:text-base">Anita Devi <span className="text-accent">Spine &amp; Joints</span></span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-6 lg:flex">
          {nav.map((item) => (
            <Link key={item.to} to={item.to} activeOptions={{ exact: item.to === "/" }} className="border-b-2 border-transparent py-5 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground" activeProps={{ className: "border-accent py-5 text-sm font-semibold text-foreground", "aria-current": "page" }}>{item.label}</Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a href={`tel:+91${clinic.phones[0]}`} className="btn-base btn-primary hidden sm:inline-flex"><Phone className="h-4 w-4" /> Call the centre</a>
          <button ref={buttonRef} type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((value) => !value)} className="btn-base btn-outline h-11 w-11 justify-center p-0 lg:hidden">{open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}</button>
        </div>
      </div>

      {open && (
        <>
          <div className="fixed inset-x-0 top-[4.5rem] bottom-0 bg-foreground/30 lg:hidden" aria-hidden="true" onClick={() => setOpen(false)} />
          <nav ref={menuRef} id="mobile-menu" aria-label="Mobile" className="absolute inset-x-0 top-[4.5rem] max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-border bg-background shadow-lg lg:hidden">
            <ul className="container-page grid gap-1 py-4">
              {nav.map((item) => <li key={item.to}><Link to={item.to} activeOptions={{ exact: item.to === "/" }} onClick={() => setOpen(false)} className="flex min-h-12 items-center border-l-2 border-transparent px-4 text-base font-semibold text-muted-foreground hover:border-accent hover:bg-secondary hover:text-foreground" activeProps={{ className: "flex min-h-12 items-center border-l-2 border-accent bg-secondary px-4 text-base font-semibold text-foreground", "aria-current": "page" }}>{item.label}</Link></li>)}
              <li><a href={`tel:+91${clinic.phones[0]}`} className="btn-base btn-primary mt-3 w-full"> <Phone className="h-4 w-4" /> Call {clinic.phones[0]}</a></li>
            </ul>
          </nav>
        </>
      )}
    </header>
  );
}
