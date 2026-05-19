export default function Projects() {
  return (
    <section id="projects" className="py-28 text-center">

      <h2 className="text-4xl font-bold text-cyan-400 mb-10">
        Projects
      </h2>

      <div className="grid md:grid-cols-3 gap-8 px-10">

        <div className="border border-gray-700 p-5 rounded-xl">
          <h3 className="text-2xl mb-3">Weather App</h3>
          <p className="text-gray-400">
            React weather application using API.
          </p>
          <a
            href="https://github.com/katiyarhacker/weather-app-react-tailwind"
            target="_blank"
          >
            <button className="bg-cyan-400 text-black px-5 py-2 rounded-xl cursor-pointer my-2">
              GitHub
            </button>
          </a>
        </div>

        <div className="border border-gray-700 p-5 rounded-xl">
          <h3 className="text-2xl mb-3">To-Do App</h3>
          <p className="text-gray-400">
            add any task full crud oppration
          </p>
          <a
            href="https://github.com/katiyarhacker/Todo--App"
            target="_blank"
          >
            <button className="bg-cyan-400 text-black px-5 py-2 rounded-xl my-2 cursor-pointer">
              GitHub
            </button>
          </a>
        </div>

        <div className="border border-gray-700 p-5 rounded-xl">
          <h3 className="text-2xl mb-3">paste App</h3>
          <p className="text-gray-400">
            copy paste any task
          </p>
          <a
            href="https://github.com/katiyarhacker/pasteApp"
            target="_blank"
          >
            <button className="bg-cyan-400 text-black px-5 py-2 rounded-xl my-2 cursor-pointer">
              GitHub
            </button>
          </a>
        </div>

      </div>

    </section>
  );
}