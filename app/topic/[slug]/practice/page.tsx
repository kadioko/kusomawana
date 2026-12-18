import TopicPractice from "@/components/topic/TopicPractice";

export default async function PracticeRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <TopicPractice slug={slug} />;
}
