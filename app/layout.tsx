import type { Metadata } from "next";
import { Poppins, Montserrat, Bodoni_Moda, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "next-themes";

const poppins = Poppins({
    weight: ["300", "400", "500", "600", "700", "800"],
    subsets: ["latin"],
    variable: "--font-poppins",
});

const montserrat = Montserrat({
    weight: ["400", "500", "600", "700", "800", "900"],
    subsets: ["latin"],
    variable: "--font-montserrat",
});

// VOGUE masthead — Didot-style high-contrast serif
const bodoni = Bodoni_Moda({
    weight: ["400", "500", "600", "700", "800", "900"],
    subsets: ["latin"],
    variable: "--font-vogue",
});

// Supporting editorial serif
const cormorant = Cormorant_Garamond({
    weight: ["300", "400", "500", "600", "700"],
    style: ["normal", "italic"],
    subsets: ["latin"],
    variable: "--font-serif",
});

export const metadata: Metadata = {
    title: "Romy - Frontend Developer & Creative Designer",
    description: "Portfolio website showcasing creative projects and development skills with a futuristic gaming aesthetic",
    keywords: ["portfolio", "frontend developer", "creative designer", "web development"],
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body
                className={`${poppins.variable} ${montserrat.variable} ${bodoni.variable} ${cormorant.variable} font-sans antialiased`}
                suppressHydrationWarning
            >
                <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
                    {children}
                </ThemeProvider>
            </body>
        </html>
    );
}
