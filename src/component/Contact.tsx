function Contact() {
    return (
   <section id="contact"
   className="py-16 px-6 bg-gray-100">
    <h2 className="text-3xl font-bold text-center mb-10">Contact Me</h2>
    <div className="max-w-xl mx-auto text-center space-y-4">
        <p>
            Email: 
            <a href="mailto:nyeinnyeinphyo136410@gmail.com"
            className="text-blue-600 ml-2">
              nyeinnyeinphyo136410@gmail.com  
            </a>
        </p>
        <p>
             GitHub:
             <a href="https://github.com/ nyeinnyeinphyo136410-wq"
             target="_blank" rel="noreferrer"
             className="text-blue-600 ml-2">
                github.com/nyeinnyeinphyo136410-wq
             </a>
             </p>
        <button className="bg-blue-600 text-white px-3 rounded hover:bg-blue-700">
            Send Message
        </button>
    </div>
   </section>
    );
}
export default Contact;