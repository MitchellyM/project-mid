function Experience({ experience }) {
  return (
    <section className="p-6 bg-gray-50">
      <h2 className="text-xl font-semibold mb-2">Pengalaman</h2>
      {experience.map((exp, index) => (
        <div key={index} className="mb-2">
          <h3 className="font-semibold">{exp.role} - {exp.company}</h3>
          <p className="text-sm text-gray-600">{exp.year}</p>
          <p>{exp.desc}</p>
        </div>
      ))}
    </section>
  );
}

export default Experience;
