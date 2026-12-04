import PlayClient from "./PlayClient";

// Load the public case and runtime state on the client using the spec ID.

export default async function PlayPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <PlayClient specId={id} />;
}
