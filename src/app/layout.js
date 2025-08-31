import Navbar from "./_components/Navbar/Navbar";
import theme from '../theme';
import { ThemeProvider } from '@mui/material/styles';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter';
import "./globals.css";







export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        
        <AppRouterCacheProvider>
          
            <ThemeProvider theme={theme}>
               <Navbar/>
{children}
<h1>footer</h1>
            </ThemeProvider>
        
        
        </AppRouterCacheProvider>
      
      </body>
    </html>
  );
}
