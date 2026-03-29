'use client';

export default function ScrollButton() {
  const handleClick = () => {
    const element = document.getElementById('strategies');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <button
      onClick={handleClick}
      className="px-8 py-4 border border-gray-700 text-gray-300 rounded-lg font-bold hover:border-gray-600 hover:bg-gray-900 transition-colors text-center"
    >
      View Demo
    </button>
  );
}
