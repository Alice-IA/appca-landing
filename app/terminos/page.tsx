import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { TermsContent } from "@/components/terms-content";

export const metadata: Metadata = {
  title: "Términos y Condiciones — Appca",
  description:
    "Términos y Condiciones del servicio Appca Loyalty para comercios.",
};

export default function TerminosPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-[#fbf4f6]">
      <SiteHeader variant="page" />
      <main className="flex-1 w-full">
        <TermsContent />
      </main>
    </div>
  );
}
