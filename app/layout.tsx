'use client'

import { Geist, Geist_Mono } from "next/font/google";
import Header from "./ui/header";
import Footer from "./ui/footer";

import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';
import { Box } from "@mui/material";
import { CartProvider } from "./providers/cart-provider";
import { usePathname } from "next/navigation";
import { SnackbarProvider } from "notistack";
import { AuthProvider } from "./providers/auth-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({ children }: LayoutProps<"/">) {
  const pathname = usePathname()
  const noLayoutPaths = ["/login","/register"]
  const shouldHide = noLayoutPaths.includes(pathname)

  return (
    <html lang="en">
      <body style={{ backgroundColor: '#F9FAFB', margin: '0px'}}>
        <SnackbarProvider
          maxSnack={3} // Stack up to 3 alerts
          anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
          style={{
            position: 'fixed',
            top: 20,
            right: 20,
            zIndex: 1300, // Ensure it floats above other UI
            width: 'auto'
          }}
        >
          <AuthProvider>
              <CartProvider>
              
                { !shouldHide && <Header /> }
                  <Box sx={{ px:2 }}>
                    {children}
                  </Box>
                { !shouldHide && <Footer /> }
              
              </CartProvider>
          </AuthProvider>
        </SnackbarProvider>
      </body>
    </html>
  );
}
