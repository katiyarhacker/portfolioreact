import React from "react";
import profile from "../assets/anupam.jpg"

export default function Hero() {
  return (
    <section id="home" className="h-screen flex flex-col justify-center items-center text-center px-5">

      <img src={profile} alt="" className="w-[300px] rounded-full border-4 border-cyan-400 " />

      <h2 className="text-6xl font-bold mb-5 animate-pulse">
        Hi, I'm <span className="text-cyan-400">Anupam</span>
      </h2>

      <p className="text-2xl text-gray-400 mb-8">
        MERN Stack Developer
      </p>

      <a
        href="/ANUPAM KATIYAR.docx"
        download
        className="bg-cyan-400 text-black px-6 py-3 rounded-xl font-semibold hover:scale-105 duration-300"
      >
        Download Resume
      </a>

    </section>
  );
}