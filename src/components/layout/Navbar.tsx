import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Menu } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { Link, useLocation } from "react-router";
import { BrandLogo } from "@/components/common/BrandLogo";
import { Button } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { mainNavigation } from "@/data/navigation";
import { useScrolled } from "@/hooks/useScrolled";
import { cn } from "@/lib/utils";

export function Navbar() {
  const scrolled = useScrolled(18);
  const { pathname } = useLocation();
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);
  const [servicesOpenPath, setServicesOpenPath] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLLIElement>(null);
  const closeTimeoutRef = useRef<number | null>(null);

  const mobileOpen = mobileOpenPath === pathname;
  const servicesOpen = servicesOpenPath === pathname;

  useEffect(() => {
    const onPointerDown = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesOpenPath(null);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setServicesOpenPath(null);
      }
    };

    document.addEventListener("mousedown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const handleOpenServices = () => {
    if (closeTimeoutRef.current) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setServicesOpenPath(pathname);
  };

  const handleCloseServicesDelayed = () => {
    closeTimeoutRef.current = window.setTimeout(() => {
      setServicesOpenPath(null);
    }, 120);
  };

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 w-full transition-all duration-300",
          scrolled
            ? "border-b border-[#1C3454]/90 bg-[#020817]/92 shadow-[0_12px_32px_-18px_rgba(0,0,0,0.9)] backdrop-blur-md"
            : "border-b border-transparent bg-[#020817]/75 backdrop-blur-sm",
        )}
      >
        <Container>
          <div className="flex h-18 items-center justify-between gap-4 sm:h-20">
            <Link
              to="/"
              aria-label="CodeBridge Solutions — Go to homepage"
              className="shrink-0 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00DDF5]"
            >
              <BrandLogo />
            </Link>

            <nav aria-label="Primary navigation" className="hidden items-center lg:flex">
              <ul className="flex items-center gap-1 xl:gap-2">
                {mainNavigation.map((item) => {
                  const isActive =
                    item.to === "/"
                      ? pathname === "/"
                      : pathname === item.to || pathname.startsWith(`${item.to}/`);

                  if (item.children && item.children.length > 0) {
                    return (
                      <li
                        key={item.to}
                        ref={dropdownRef}
                        className="relative"
                        onMouseEnter={handleOpenServices}
                        onMouseLeave={handleCloseServicesDelayed}
                      >
                        <div className="relative flex items-center">
                          <Link
                            to={item.to}
                            className={cn(
                              "rounded-l-lg py-2 pr-1.5 pl-3 text-sm font-medium transition-colors",
                              isActive ? "text-[#00DDF5]" : "text-[#AAB7CC] hover:text-white",
                            )}
                          >
                            {item.label}
                          </Link>
                          <button
                            type="button"
                            aria-expanded={servicesOpen}
                            aria-haspopup="true"
                            aria-label="Toggle Services dropdown menu"
                            onClick={() =>
                              setServicesOpenPath((prev) => (prev === pathname ? null : pathname))
                            }
                            className={cn(
                              "cursor-pointer rounded-r-lg py-2 pr-2.5 pl-1 transition-colors",
                              servicesOpen || isActive
                                ? "text-[#00DDF5]"
                                : "text-[#AAB7CC] hover:text-white",
                            )}
                          >
                            <ChevronDown
                              className={cn(
                                "h-4 w-4 transition-transform duration-200",
                                servicesOpen && "rotate-180",
                              )}
                              aria-hidden="true"
                            />
                          </button>
                          {isActive ? (
                            <span
                              className="absolute right-3 bottom-0.5 left-3 h-0.5 rounded-full bg-gradient-to-r from-[#086BFF] to-[#00DDF5]"
                              aria-hidden="true"
                            />
                          ) : null}
                        </div>

                        <AnimatePresence>
                          {servicesOpen ? (
                            <motion.div
                              initial={{ opacity: 0, y: 8 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: 6 }}
                              transition={{ duration: 0.16, ease: "easeOut" }}
                              className="absolute top-full left-1/2 z-50 mt-2 w-[560px] -translate-x-1/2 rounded-2xl border border-[#1C3454] bg-[#08152B]/98 p-4 shadow-2xl backdrop-blur-xl"
                            >
                              <div className="mb-3 flex items-center justify-between border-b border-[#1C3454]/80 px-2 pb-2.5">
                                <span className="text-xs font-semibold tracking-[0.14em] text-[#00DDF5] uppercase">
                                  Our Software Services
                                </span>
                                <Link
                                  to="/services"
                                  onClick={() => setServicesOpenPath(null)}
                                  className="inline-flex items-center gap-1 text-xs font-semibold text-white hover:text-[#00DDF5]"
                                >
                                  View all services
                                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                                </Link>
                              </div>
                              <div className="grid grid-cols-2 gap-1.5">
                                {item.children.map((service) => (
                                  <Link
                                    key={service.to}
                                    to={service.to}
                                    onClick={() => setServicesOpenPath(null)}
                                    className={cn(
                                      "group rounded-xl p-2.5 transition-colors",
                                      pathname === service.to
                                        ? "bg-[#086BFF]/15 text-white"
                                        : "hover:bg-[#0B1930]",
                                    )}
                                  >
                                    <p className="text-sm font-semibold text-white group-hover:text-[#00DDF5]">
                                      {service.label}
                                    </p>
                                    {service.description ? (
                                      <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-[#AAB7CC]">
                                        {service.description}
                                      </p>
                                    ) : null}
                                  </Link>
                                ))}
                              </div>
                            </motion.div>
                          ) : null}
                        </AnimatePresence>
                      </li>
                    );
                  }

                  return (
                    <li key={item.to}>
                      <Link
                        to={item.to}
                        aria-current={isActive ? "page" : undefined}
                        className={cn(
                          "relative rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                          isActive ? "text-[#00DDF5]" : "text-[#AAB7CC] hover:text-white",
                        )}
                      >
                        {item.label}
                        {isActive ? (
                          <span
                            className="absolute right-3 bottom-0.5 left-3 h-0.5 rounded-full bg-gradient-to-r from-[#086BFF] to-[#00DDF5]"
                            aria-hidden="true"
                          />
                        ) : null}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="flex items-center gap-3">
              <div className="hidden lg:block">
                <Button to="/contact" size="sm">
                  Let's Talk
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>

              <button
                type="button"
                onClick={() => setMobileOpenPath(pathname)}
                aria-expanded={mobileOpen}
                aria-label="Open navigation menu"
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-[#1C3454] bg-[#0B1930] text-white transition-colors hover:border-[#00DDF5] lg:hidden"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </Container>
      </header>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpenPath(null)} />
    </>
  );
}
