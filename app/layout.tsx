'use client'

import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';
import { CartProvider } from "./providers/cart-provider";
import { SnackbarProvider } from "notistack";
import { AuthProvider } from "./providers/auth-provider";
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { Suspense } from "react";
import { LayoutShell } from "./layout-shell";

export default function RootLayout({ children }: LayoutProps<"/">) {

  const theme = createTheme({
    shape: {
      borderRadius: 14, // replaces the default 4px
    },
  });

  return (
    <html lang="en">
      <ThemeProvider theme={theme}>
        <body style={{ backgroundColor: '#F9FAFB', margin: '0px'}}>
          <SnackbarProvider
            maxSnack={3} // Stack up to 3 alerts
            anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
            style={{
              position: 'fixed',
              top: 40,
              right: 20,
              zIndex: 1300, // Ensure it floats above other UI
              width: 'auto'
            }}
          >
            <Suspense fallback={null}>
              <AuthProvider>
                  <CartProvider>
                    <LayoutShell>
                      {children}
                    </LayoutShell>
                  </CartProvider>
              </AuthProvider>
            </Suspense>
          </SnackbarProvider>
        </body>
      </ThemeProvider>
    </html>
  );
}
