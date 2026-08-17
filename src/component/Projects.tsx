
    const projects = [
         {
    title: "MyShop",
    
    description:
      "Online shopping website with product, cart, order and review system.",
    tech: "React, TypeScript, Tailwind CSS, Firebase",
    github: "https://github.com/nyeinnyeinphyo136410-wq/my-online-shop",
    demo: "https://https://my-online-shop-nine.vercel.app/",
  },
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
            "https://github.com/nyeinnyeinphyo136410-wq/my-react-app",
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
            <p className="mt-2">
              Tech: {projects.tech}
            </p>

            <div className="mt-3">
              <a
                href={projects.github}
                className="mr-5 text-blue-600"
              >
                GitHub
              </a>

              <a
                href={projects.demo}
                className="text-blue-600"
              >
                Live Demo
              </a>
          
             </div>
            </div>
    ))

    }
  </div>
  </section>
);
}
export default Projects;