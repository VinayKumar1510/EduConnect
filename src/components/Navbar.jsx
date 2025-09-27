// src/components/Navbar.jsx
import { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export default function Navbar() {
    const [active, setActive] = useState("Home");
    const [isOpen, setIsOpen] = useState(false); // for mobile menu toggle

    useEffect(() => {
        AOS.init({ duration: 800, once: true });

        const links = document.querySelectorAll('a[href^="#"]');
        links.forEach((link) => {
            link.addEventListener("click", (e) => {
                e.preventDefault();
                const target = document.querySelector(link.getAttribute("href"));
                target.scrollIntoView({ behavior: "smooth" });
                setActive(target.id);
                setIsOpen(false); // close mobile menu on click
            });
        });
    }, []);

    return (
        <nav className="fixed w-full z-50 bg-gray-900 text-white shadow-md">
            <div className="container mx-auto flex justify-between items-center p-5">
                {/* Logo */}
                <h1 className="text-2xl font-bold" data-aos="fade-down">
                    EduConnect Database Design
                </h1>

                {/* Desktop Menu */}
                <ul className="hidden md:flex space-x-8 text-lg font-medium" data-aos="fade-down" data-aos-delay="200">
                    {["Home", "Tables", "Security", "Contact"].map((item) => (
                        <li key={item}>
                            <a
                                href={`#${item.toLowerCase()}`}
                                className={`cursor-pointer transition-colors duration-300 ${active === item ? "text-yellow-400" : "hover:text-gray-400"
                                    }`}
                            >
                                {item}
                            </a>
                        </li>
                    ))}
                </ul>

                {/* Mobile Hamburger */}
                <div className="md:hidden">
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="focus:outline-none"
                    >
                        <svg
                            className="w-8 h-8"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            {isOpen ? (
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M6 18L18 6M6 6l12 12"
                                />
                            ) : (
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M4 6h16M4 12h16M4 18h16"
                                />
                            )}
                        </svg>
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <ul className="md:hidden bg-gray-800 text-white flex flex-col items-center space-y-4 py-4">
                    {["Home", "Tables", "Security", "Contact"].map((item) => (
                        <li key={item}>
                            <a
                                href={`#${item.toLowerCase()}`}
                                className={`cursor-pointer text-lg transition-colors duration-300 ${active === item ? "text-yellow-400" : "hover:text-gray-400"
                                    }`}
                            >
                                {item}
                            </a>
                        </li>
                    ))}
                </ul>
            )}
        </nav>

    );
}
