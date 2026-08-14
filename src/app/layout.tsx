import type { Metadata } from "next";
import { SoundProvider } from "@/components/providers/SoundProvider";
import { ToastProvider } from "@/components/providers/ToastProvider";
import { SoundPill } from "@/components/ui/SoundPill";
import "./globals.css";

export const metadata: Metadata = {
  title: "Taye Bhaskar — Product Designer",
  description:
    "Taye Bhaskar — Product Designer, Bengaluru. Designing products so intuitive, users feel smarter than they actually are.",
  icons: {
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Ccircle cx='16' cy='16' r='14' fill='%23fffaf6' stroke='%23111' stroke-width='2'/%3E%3Ctext x='16' y='21' text-anchor='middle' font-family='monospace' font-size='14' fill='%23111'%3ETB%3C/text%3E%3C/svg%3E",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className="antialiased">
        <SoundProvider>
          <ToastProvider>
            {children}
            <SoundPill />
          </ToastProvider>
        </SoundProvider>
      </body>
    </html>
  );
}
