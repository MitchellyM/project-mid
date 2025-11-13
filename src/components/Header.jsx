export default function Header({ name, title }) {
  return (
    <header className="text-center my-6">
      <h1 className="text-3xl font-bold">{name}</h1>
      <p className="text-gray-600">{title}</p>
    </header>
  );
}