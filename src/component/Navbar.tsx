function Navbar() {
    return (
    <nav className="bg-gray-900 text-white p-4 flex justify-between">
        <h1 className="text-2xl font-bold">My portfolio</h1>
        <div className="space-x-5">
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
        </div>
    </nav>
    );
}
export default Navbar;