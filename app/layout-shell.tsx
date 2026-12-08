"use client";

import { usePathname } from "next/navigation";
import Header from "./ui/header";
import Footer from "./ui/footer";

export function LayoutShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const noLayoutPaths = ["/login", "/register", "/checkout"];
  const shouldHide = noLayoutPaths.includes(pathname);

  return (
    <>
      {!shouldHide && <Header />}
        {children}
      {!shouldHide && <Footer />}
    </>
  );
}   