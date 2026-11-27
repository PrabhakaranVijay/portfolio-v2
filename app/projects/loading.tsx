import { PageContainer } from "@/components/layout/page-container";
import { LoadingState } from "@/components/layout/page-states";

export default function ProjectsLoading() {
  return (
    <PageContainer>
      <LoadingState label="LOADING // PROJECTS" />
    </PageContainer>
  );
}
