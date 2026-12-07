import "./globals.css";
import Footer from "@/components/footer";
import IntroCurtain from "@/components/intro-curtain";
import Navigation from "@/components/navigation";
import ScrollProgress from "@/components/scroll-progress";
import SmoothScroll from "@/components/smooth-scroll";
import { site } from "@/data/site";

export const metadata = {
  title: {
    default: `${site.name} — ${site.role}`,
    template: `%s — ${site.name}`,
  },
  description: site.hero.description,
  openGraph: {
    title: `${site.name} — ${site.role}`,
    description: site.hero.description,
    type: "website",
  },
};

const themeScript = `try{var t=localStorage.getItem('theme');var d=t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.classList.toggle('dark',d)}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-screen flex-col bg-background text-foreground">
        <SmoothScroll />
        <ScrollProgress />
        <IntroCurtain />
        <Navigation />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
