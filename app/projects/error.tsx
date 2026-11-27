"use client";

import { useEffect } from "react";
import { PageContainer } from "@/components/layout/page-container";
import { ErrorState } from "@/components/layout/page-states";

export default function ProjectsError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <PageContainer>
      <ErrorState
        title="Unable to load projects"
        description="An unexpected error occurred while rendering this projects route."
        onRetry={retry}
        backHref="/projects"
        backLabel="All Projects"
      />
    </PageContainer>
  );
}
