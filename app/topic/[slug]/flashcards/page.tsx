import TopicFlashcards from "@/components/topic/TopicFlashcards";

export default async function FlashcardsPage(
  props: PageProps<"/topic/[slug]/flashcards">,
) {
  const { slug } = await props.params;
  return <TopicFlashcards slug={slug} />;
}
