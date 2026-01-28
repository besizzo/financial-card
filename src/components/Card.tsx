interface CardProps {
  title: string;
  children: React.ReactNode;
  style?: React.CSSProperties;
}

export function Card({ title, children, style }: CardProps) {
  return (
    <div className="bg-[#f5f5f5] rounded-lg p-4 mb-4" style={style}>
      <h2 className="text-gray-800 text-lg font-semibold mb-3">{title}</h2>
      {children}
    </div>
  );
}
