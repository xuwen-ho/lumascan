export default function Header({ title = 'LumaScan' }) {
  return (
    <header className="bg-white border-b border-gray-200 shadow-sm">
      <div className="px-6 py-4">
        <h1 className="text-xl font-bold text-gray-800">{title}</h1>
      </div>
    </header>
  );
}
