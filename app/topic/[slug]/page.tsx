import TopicOverview from "@/components/topic/TopicOverview";

export default async function TopicPage(props: PageProps<"/topic/[slug]">) {
  const { slug } = await props.params;
  return <TopicOverview slug={slug} />;
}
