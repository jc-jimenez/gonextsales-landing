import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Portal · GoNextSales",
  description: "Accede a los sistemas GoNextSales OS y RCP.ai",
};

export default function PortalLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
