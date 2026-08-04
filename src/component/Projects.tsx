
    const projects = [
        {
            title: "portfolio Website",
            description: "A personal portfolio built with React & TypeScript.",
        },
        {
            title: "Business Website",
            description: "Responsive business website design",
        
        },
        {
            title: "Landing Page",
            description: "Modern landing page with responsive layout",
        },
        {
            title: "Student Management System",
            description: "A student managing website built with React. It allows user to view, add, edit, and manage student information.",
            demo:
            "https://my-react-app-one-indol.vercel.app/",
            github:
            "https://github.com/nyeinnyeinphyo136410-wq/student-management",
        },
    ];
    function Projects() {
return (
  <section id="projects"
  className="py-16 px-6">
  <h2 className="text-3xl font-bold text-center mb-10">Projects</h2>
  <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
    {projects.map((projects, index) => (
        <div 
        key={index}
        className="border rounded-lg shadow-lg p-6 hover:shadow-xl transition">
            <h3 className="text-xl font-bold">{projects.title}</h3>
            <p className="mt-3 text-gray-600">{projects.description}</p>
          
             <a href={projects.demo}
             target="_blank"
             rel="noreferrer"
            className="mt-5 bg-blue-700 text-white px-4 py-2 rounded hover:bg-blue-600">
                View Projects
            </a>
            </div>
    ))

    }
  </div>
  </section>
);
}
export default Projects;