import { DraftDetails } from "@/features/drafts/components/DraftDetails";

export default async function DraftDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <DraftDetails draftId={id} />;
}
