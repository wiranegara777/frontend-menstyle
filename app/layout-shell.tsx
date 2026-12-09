"use client";

import { usePathname } from "next/navigation";
import Header from "./ui/header";
import Footer from "./ui/footer";
import { Box } from "@mui/material";

export function LayoutShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const noLayoutPaths = ["/login", "/register", "/checkout"];
  const shouldHide = noLayoutPaths.includes(pathname);

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        minHeight: "100vh",
      }}
    >
      {!shouldHide && <Header />}
        <Box sx={{ flex: 1 }}>
          {children}
        </Box>
      {!shouldHide && <Footer />}
    </Box>
  );
}   