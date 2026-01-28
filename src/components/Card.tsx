interface CardProps {
  title: string;
  children: React.ReactNode;
}

export function Card({ title, children }: CardProps) {
  return (
    <div className="bg-[#f5f5f5] rounded-lg p-4 mb-4">
      <h2 className="text-gray-800 text-lg font-semibold mb-3">{title}</h2>
      {children}
    </div>
  );
}
