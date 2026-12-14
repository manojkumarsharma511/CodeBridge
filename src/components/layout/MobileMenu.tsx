import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { Link, useLocation } from "react-router";
import { BrandLogo } from "@/components/common/BrandLogo";
import { Button } from "@/components/common/Button";
import { mainNavigation } from "@/data/navigation";
import { cn } from "@/lib/utils";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  const { pathname } = useLocation();
  const [servicesExpanded, setServicesExpanded] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    closeButtonRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#020817]/80 backdrop-blur-sm"
            aria-hidden="true"
          />

          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-y-0 right-0 flex w-full max-w-sm flex-col border-l border-[#1C3454] bg-[#08152B] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#1C3454] px-5 py-4">
              <Link to="/" onClick={onClose} aria-label="CodeBridge Solutions Home">
                <BrandLogo />
              </Link>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-[#1C3454] bg-[#0B1930] text-[#AAB7CC] transition-colors hover:border-[#00DDF5] hover:text-white"
                aria-label="Close navigation menu"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile menu" className="flex-1 overflow-y-auto px-5 py-6">
              <ul className="space-y-1.5">
                {mainNavigation.map((item) => {
                  const isActive =
                    item.to === "/"
                      ? pathname === "/"
                      : pathname === item.to || pathname.startsWith(`${item.to}/`);

                  if (item.children && item.children.length > 0) {
                    return (
                      <li
                        key={item.to}
                        className="rounded-xl border border-[#1C3454]/70 bg-[#0B1930]/50"
                      >
                        <div className="flex items-center justify-between">
                          <Link
                            to={item.to}
                            onClick={onClose}
                            className={cn(
                              "flex-1 px-4 py-3 text-base font-medium transition-colors",
                              isActive ? "text-[#00DDF5]" : "text-white hover:text-[#00DDF5]",
                            )}
                          >
                            {item.label}
                          </Link>
                          <button
                            type="button"
                            onClick={() => setServicesExpanded((prev) => !prev)}
                            aria-expanded={servicesExpanded}
                            aria-label="Toggle services submenu"
                            className="mr-1.5 flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg text-[#AAB7CC] hover:bg-white/5 hover:text-white"
                          >
                            <ChevronDown
                              className={cn(
                                "h-4 w-4 transition-transform duration-200",
                                servicesExpanded && "rotate-180",
                              )}
                              aria-hidden="true"
                            />
                          </button>
                        </div>

                        {servicesExpanded ? (
                          <ul className="space-y-1 border-t border-[#1C3454]/60 px-3 py-2.5">
                            {item.children.map((child) => (
                              <li key={child.to}>
                                <Link
                                  to={child.to}
                                  onClick={onClose}
                                  className={cn(
                                    "block rounded-lg px-3 py-2 text-sm transition-colors",
                                    pathname === child.to
                                      ? "bg-[#086BFF]/15 font-medium text-[#00DDF5]"
                                      : "text-[#AAB7CC] hover:bg-white/5 hover:text-white",
                                  )}
                                >
                                  {child.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        ) : null}
                      </li>
                    );
                  }

                  return (
                    <li key={item.to}>
                      <Link
                        to={item.to}
                        onClick={onClose}
                        className={cn(
                          "block rounded-xl px-4 py-3 text-base font-medium transition-colors",
                          isActive
                            ? "bg-[#086BFF]/15 text-[#00DDF5]"
                            : "text-[#AAB7CC] hover:bg-white/5 hover:text-white",
                        )}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
                <li>
                  <Link
                    to="/process"
                    onClick={onClose}
                    className={cn(
                      "block rounded-xl px-4 py-3 text-base font-medium transition-colors",
                      pathname === "/process"
                        ? "bg-[#086BFF]/15 text-[#00DDF5]"
                        : "text-[#AAB7CC] hover:bg-white/5 hover:text-white",
                    )}
                  >
                    Process
                  </Link>
                </li>
                <li>
                  <Link
                    to="/blog"
                    onClick={onClose}
                    className={cn(
                      "block rounded-xl px-4 py-3 text-base font-medium transition-colors",
                      pathname.startsWith("/blog")
                        ? "bg-[#086BFF]/15 text-[#00DDF5]"
                        : "text-[#AAB7CC] hover:bg-white/5 hover:text-white",
                    )}
                  >
                    Blog
                  </Link>
                </li>
              </ul>
            </nav>

            <div className="border-t border-[#1C3454] p-5">
              <Button to="/contact" onClick={onClose} size="lg" className="w-full">
                Let's Talk
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
