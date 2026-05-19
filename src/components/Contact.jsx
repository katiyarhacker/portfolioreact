export default function Contact() {
  return (
    <section id="contact" className="py-28 text-center">

      <h2 className="text-4xl font-bold text-cyan-400 mb-10">
        Contact
      </h2>

      <form className="flex flex-col gap-5 max-w-xl mx-auto px-5">

        <input
          type="text"
          placeholder="Your Name"
          className="p-4 rounded-xl bg-gray-500 border border-gray-700"
        />

        <input
          type="email"
          placeholder="Your Email"
          className="p-4 rounded-xl bg-gray-500 border border-gray-700"
        />

        <textarea
          placeholder="Message"
          rows="5"
          className="p-4 rounded-xl bg-gray-500 border border-gray-700"
        ></textarea>

        <button className="bg-cyan-400 text-black py-3 rounded-xl font-bold">
          Send
        </button>

      </form>

    </section>
  );
}