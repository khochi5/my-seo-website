import Link from "next/link";
import {
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Search,
  Twitter,
} from "lucide-react";

import { Container } from "@/components/layout/container";
import { Separator } from "@/components/ui/separator";
import { footerNav } from "@/data/navigation";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-auto bg-slate-950 text-slate-300">
      <Container className="py-12 md:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.35fr_2fr]">
          <div>
            <Link href="/" className="mb-5 flex items-center gap-3 font-bold text-white">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-brand-600 text-white shadow-lg shadow-brand-600/20">
                <Search className="h-5 w-5" />
              </div>
              <div>
                <span className="block text-lg">SEO Expert Pro</span>
                <span className="text-xs font-medium text-brand-200">
                  Premium SEO Services
                </span>
              </div>
            </Link>

            <p className="max-w-md text-sm leading-7 text-slate-400">
              Professional SEO services for businesses that want better rankings,
              clearer reporting, and more qualified organic leads across local and
              global markets.
            </p>

            <div className="mt-6 grid gap-3 text-sm text-slate-400 sm:grid-cols-2 lg:grid-cols-1">
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-emerald-300" />
                <span>Free SEO audit available</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-emerald-300" />
                <span>Serving 24+ SEO markets</span>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-3">
              {[
                { label: "Facebook", icon: Facebook },
                { label: "Twitter", icon: Twitter },
                { label: "LinkedIn", icon: Linkedin },
                { label: "Instagram", icon: Instagram },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <a
                    key={item.label}
                    href="#"
                    aria-label={item.label}
                    className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/5 text-slate-400 transition-colors hover:bg-brand-600 hover:text-white"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-5">
            {footerNav.map((section) => (
              <div key={section.label}>
                <h3 className="mb-4 text-sm font-semibold text-white">
                  {section.label}
                </h3>
                <ul className="flex flex-col gap-2.5">
                  {section.items.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="text-sm text-slate-400 transition-colors hover:text-white"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <Separator className="my-8 bg-white/10" />

        <div className="flex flex-col items-center justify-between gap-4 text-sm text-slate-500 sm:flex-row">
          <p>&copy; {currentYear} SEO Expert Pro. All rights reserved.</p>

          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="transition-colors hover:text-white">
              Terms of Service
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
