export default function Card({ title, description }) {
  return (
    <div className="max-w-sm p-5 border rounded-xl shadow-md bg-white">
      <h2 className="text-xl font-bold mb-2">{title}</h2>
      <p className="text-gray-600 text-sm">{description}</p>
    </div>
  );
}