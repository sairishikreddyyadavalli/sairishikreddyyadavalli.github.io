import React from "react";
import AnimatedTitle from "../animations/AnimatedTitle";
import { SiGithub, SiLinkedin } from "react-icons/si";

const Contact = () => (
    <section className="relative z-10 bg-black px-6 py-24 md:py-32" id="contact">
        <div className="mx-auto max-w-[1200px] text-center">
            <AnimatedTitle text={"LET'S CONNECT"} className="text-5xl font-bold text-white md:text-7xl" wordSpace="mr-[0.3em]" charSpace="" />
            <p className="mx-auto mt-8 max-w-xl text-lg text-gray-400">Open to entry-level data science, data analytics and software development opportunities.</p>
            <div className="mt-12 flex flex-wrap items-center justify-center gap-6">
                <a href="mailto:sairishikreddyyadavalli@gmail.com" className="rounded-full border border-white/20 px-6 py-3 text-white hover:border-[#5CE65C]">Email me</a>
                <a href="https://github.com/sairishikreddyyadavalli" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="flex items-center gap-2 text-white"><SiGithub size={22} /> GitHub</a>
                <a href="https://www.linkedin.com/in/sai-rishik-reddy-yadavalli" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="flex items-center gap-2 text-white"><SiLinkedin size={22} /> LinkedIn</a>
            </div>
        </div>
    </section>
);
export default Contact;
