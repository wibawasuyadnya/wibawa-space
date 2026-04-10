import React from "react";
import { data } from "@/data/data";

interface ContactProps {
  triggerElement?: unknown;
  ContactTextAnimation?: unknown;
}

export default function Contact({ }: ContactProps) {
  return (
    <section id="contact" className="site-container py-10 border-t border-gray-100">
      <h2 className="text-[20px] font-bold text-gray-900 mb-5">Get in touch</h2>
      <p className="text-base text-gray-700 leading-relaxed mb-4">
        {data.contact.desc}
      </p>
      <p className="text-base text-gray-700 leading-relaxed">
        The best way to reach me is by email at{" "}
        <a
          href="https://mail.google.com/mail/?view=cm&fs=1&to=dekgusnfs@gmail.com"
          target="_blank"
          rel="noreferrer"
          className="font-medium underline decoration-gray-400 hover:decoration-gray-700 transition-all"
        >
          dekgusnfs@gmail.com
        </a>
        {" "}or on{" "}
        <a
          href="https://twitter.com/justdynamicnerd"
          target="_blank"
          rel="noreferrer"
          className="font-medium underline decoration-gray-400 hover:decoration-gray-700 transition-all"
        >
          Twitter
        </a>
        {" "}and{" "}
        <a
          href="https://github.com/wibawasuyadnya"
          target="_blank"
          rel="noreferrer"
          className="font-medium underline decoration-gray-400 hover:decoration-gray-700 transition-all"
        >
          GitHub
        </a>
        .
      </p>
    </section>
  );
}
