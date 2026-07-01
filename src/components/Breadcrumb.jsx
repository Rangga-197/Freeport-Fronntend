import Link from 'next/link';

export default function Breadcrumb({ items }) {
  return (
    <div className="bg-gray-100 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center text-sm text-gray-500 space-x-2">
        {items.map((item, i) => (
          <span key={i} className="flex items-center space-x-2">
            {i > 0 && <span>›</span>}
            {item.href ? (
              <Link href={item.href} className="hover:text-cyan-500">{item.label}</Link>
            ) : (
              <span className="text-gray-700">{item.label}</span>
            )}
          </span>
        ))}
      </div>
    </div>
  );
}