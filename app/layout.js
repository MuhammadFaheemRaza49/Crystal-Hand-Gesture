import "./globals.css";

export const metadata = {
  title: "Gesture Particle Hologram Swarm Engine",
  description: "Next-gen spatial morphing particle cloud system driven by MediaPipe processing maps.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="bg-black">
      <body className="antialiased select-none overflow-hidden">{children}</body>
    </html>
  );
}