export default function Skills() {

    const skills = [
        "HTML",
        "CSS",
        "JavaScript",
        "React",
        "Node.js",
        "MongoDB",
        "python",
        "c++"

    ];

    return (
        <section id="skills" className="py-28 text-center">

            <h2 className="text-4xl font-bold text-cyan-400 mb-10">
                Skills
            </h2>

            <div className="flex justify-center gap-5 flex-wrap">
                {skills.map((skill, index) => (
                    <div
                        key={index}
                        className="border border-cyan-400 px-6 py-3 rounded-xl hover:bg-cyan-400 hover:text-black duration-300"
                    >
                        {skill}
                    </div>
                ))}
            </div>

        </section>
    );
}