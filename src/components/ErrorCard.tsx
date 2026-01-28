import { Card } from "./Card";

interface ErrorCardProps {
  title: string;
  minHeight?: string;
}

export function ErrorCard({ title, minHeight }: ErrorCardProps) {
  return (
    <Card title={title} style={{ minHeight }}>
      <p className="text-red-600 text-sm">failed to load</p>
    </Card>
  );
}
