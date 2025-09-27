// src/components/DatabaseDiagram.jsx
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import diagramImg from "../assets/image.png";

export default function DatabaseDiagram() {
    useEffect(() => {
        AOS.init({ duration: 800, once: true });
    }, []);

    return (
        <div className="flex justify-center my-10 px-4" data-aos="fade-up">
            <div className="bg-white rounded-lg shadow-lg p-6 max-w-4xl w-full transform transition-transform duration-300 hover:scale-105">
                <h2 className="text-2xl font-bold text-center mb-6">Database Diagram</h2>
                <img
                    src={diagramImg}
                    alt="Database Diagram"
                    className="
                            w-full 
                            max-w-full 
                            sm:max-w-md 
                            md:max-w-lg 
                            lg:max-w-2xl 
                            xl:max-w-3xl 
                            h-auto 
                            max-h-[60vh] 
                            object-contain 
                            rounded-md 
                            shadow-md 
                            mx-auto"
                />

                <p className="text-gray-600 mt-4 text-center">
                    This diagram illustrates the main tables, their relationships, and keys.
                </p>
            </div>
        </div>
    );
}
