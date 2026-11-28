import type { Metadata } from "next";
import { PageContainer } from "@/components/layout/page-container";
import { NotFoundState } from "@/components/layout/page-states";

export const metadata: Metadata = {
  title: "404 — Page Not Found",
  description: "The requested page could not be found.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <PageContainer>
      <NotFoundState />
    </PageContainer>
  );
}
