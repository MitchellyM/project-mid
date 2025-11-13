export default function About({ about, email, phone }) {
  return (
    <section className="text-center my-4">
      <h2 className="text-xl font-semibold">Tentang Saya</h2>
      <p className="text-gray-700">{about}</p>
      <p className="mt-2 text-sm">📧 {email}</p>
      <p className="text-sm">📞 {phone}</p>
    </section>
  );
}
