import TopicNotes from "@/components/topic/TopicNotes";

export default async function NotesPage(props: PageProps<"/topic/[slug]/notes">) {
  const { slug } = await props.params;
  return <TopicNotes slug={slug} />;
}
