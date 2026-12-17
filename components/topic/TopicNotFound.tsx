import EmptyState from "@/components/EmptyState";

export default function TopicNotFound() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <EmptyState
        title="Topic not found"
        message="This topic is not in your study space. Check the link, or go back to your topics."
        action={{ href: "/", label: "Back to topics" }}
      />
    </div>
  );
}
