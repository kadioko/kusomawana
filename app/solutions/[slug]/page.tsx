import SolutionGroupView from "@/components/SolutionGroupView";

export const metadata = {
  title: "Worked Solutions — Kusoma wana",
};

export default async function SolutionGroupPage({
  params,
}: PageProps<"/solutions/[slug]">) {
  const { slug } = await params;
  return <SolutionGroupView slug={slug} />;
}
