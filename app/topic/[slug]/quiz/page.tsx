import TopicQuiz from "@/components/topic/TopicQuiz";

export default async function QuizPage(props: PageProps<"/topic/[slug]/quiz">) {
  const { slug } = await props.params;
  return <TopicQuiz slug={slug} />;
}
