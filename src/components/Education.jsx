function Education({ education }) {
  return (
    <section className="p-6">
      <h2 className="text-xl font-semibold mb-2">Pendidikan</h2>
      {education.map((edu, index) => (
        <div key={index}>
          <p className="font-semibold">{edu.degree}</p>
          <p className="text-sm text-gray-600">{edu.school} ({edu.year})</p>
        </div>
      ))}
    </section>
  );
}

export default Education;