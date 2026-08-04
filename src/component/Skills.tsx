function Skills() {
    const skills = [
        "HTML",
        "CSS",
        "JavaScript",
        "TypeScript",
        "React",
        "Tailwind CSS",
        "Git",
        "GitHub",
    ];
    return (
     <section id="skills"
     className="py-16 px-6 bg-gray-100">
        <h2 className="text-3xl font-bold text-center mb-10">My Skills</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {skills.map((skills) => (
                <div
                key={skills}
                className="bg-white rounded-lg shadow-lg p-6 text-center font-semibold
                 hover:to-blue-500
                 hover:text-red-400 transition">
                    {skills}
                    </div>
            ))}
        </div>
     </section>
    );
}
export default Skills;