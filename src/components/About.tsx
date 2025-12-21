import React from "react";

export default function About() {
  return (
    <section className="bg-gray-900 text-white py-16 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-6 text-cyan-400">About Me</h2>
        <p className="text-lg leading-relaxed">
          I'm passionate about AI and love playing with data. I've worked as a Data Engineer at Wipro
          and am currently pursuing a Master's in Data Science. My focus is on building scalable
          systems and insightful dashboards that help people make better decisions through data.
        </p>
      </div>
    </section>
  );
}