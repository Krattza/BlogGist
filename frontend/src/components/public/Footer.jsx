import React from "react";

const Footer = () => {
  const links = [
    "Help",
    "Status",
    "About",
    "Careers",
    "Press",
    "Blog",
    "Privacy",
    "Rules",
    "Teams",
  ];

  return (
    <footer className="w-full py-6 flex justify-center">
      <div className="flex flex-wrap justify-center gap-6 text-gray-500 text-md">
        {links.map((item, index) => (
          <span
            key={index}
            className="cursor-pointer hover:text-gray-700 transition"
          >
            {item}
          </span>
        ))}
      </div>
    </footer>
  );
};

export default Footer;