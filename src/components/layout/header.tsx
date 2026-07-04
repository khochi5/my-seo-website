"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronDown, Menu, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Container } from "@/components/layout/container";
import { mainNav } from "@/data/navigation";

export function Header() {
  const [open, setOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/70 bg-white/90 backdrop-blur-xl supports-[backdrop-filter]:bg-white/75">
      <Container>
        <div className="flex h-[4.5rem] items-center justify-between -mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
          <Link href="/" className="group flex items-center gap-3 font-bold">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-600 to-brand-800 text-white shadow-lg shadow-brand-600/20 transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-105">
              <Search className="h-5 w-5" />
            </div>
            <div className="leading-tight">
              <span className="block text-lg text-slate-950">
                SEO <span className="text-brand-600">Expert</span> Pro
              </span>
              <span className="hidden text-xs font-medium text-muted-foreground sm:block">
                Premium SEO Services
              </span>
            </div>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
            {mainNav.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => item.children && setActiveDropdown(item.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  href={item.href}
                  className="flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-brand-50 hover:text-brand-700"
                >
                  {item.label}
                  {item.children && <ChevronDown className="h-3.5 w-3.5" />}
                </Link>

                {item.children && activeDropdown === item.label && (
                  <div className="absolute left-0 top-full z-50 w-64 rounded-2xl border border-slate-100 bg-white p-2 shadow-2xl shadow-slate-950/10 animate-in fade-in-0 slide-in-from-top-2 duration-150">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block rounded-xl px-4 py-2.5 text-sm text-slate-600 transition-colors hover:bg-brand-50 hover:text-brand-700"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <Button variant="outline" asChild className="rounded-full border-slate-200">
              <Link href="/contact">Contact Us</Link>
            </Button>
            <Button
              asChild
              className="rounded-full bg-brand-600 text-white shadow-lg shadow-brand-600/20 hover:bg-brand-700"
            >
              <Link href="/seo-audit">Free SEO Audit</Link>
            </Button>
          </div>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="ghost" size="icon" aria-label="Open menu">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>

            <SheetContent side="left" className="w-80 overflow-y-auto">
              <SheetTitle className="sr-only">Navigation Menu</SheetTitle>

              <div className="flex flex-col gap-5 pt-4">
                <Link
                  href="/"
                  className="flex items-center gap-3 border-b pb-5 font-bold"
                  onClick={() => setOpen(false)}
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-brand-600 text-white">
                    <Search className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="block text-base">SEO Expert Pro</span>
                    <span className="text-xs font-medium text-muted-foreground">
                      Premium SEO Services
                    </span>
                  </div>
                </Link>

                <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
                  {mainNav.map((item) => (
                    <div key={item.label}>
                      <Link
                        href={item.href}
                        className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-brand-50 hover:text-brand-700"
                        onClick={() => setOpen(false)}
                      >
                        {item.label}
                      </Link>

                      {item.children && (
                        <div className="ml-3 mt-1 flex flex-col gap-1 border-l border-slate-100 pl-3">
                          {item.children.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              className="rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-brand-50 hover:text-brand-700"
                              onClick={() => setOpen(false)}
                            >
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </nav>

                <div className="space-y-2 border-t pt-5">
                  <Button
                    asChild
                    className="w-full rounded-full bg-brand-600 hover:bg-brand-700"
                  >
                    <Link href="/seo-audit" onClick={() => setOpen(false)}>
                      Free SEO Audit
                    </Link>
                  </Button>
                  <Button variant="outline" asChild className="w-full rounded-full">
                    <Link href="/contact" onClick={() => setOpen(false)}>
                      Contact Us
                    </Link>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </Container>
    </header>
  );
}
