// src/App.jsx
import { useEffect } from "react";
import Navbar from "./components/Navbar";
import DatabaseDiagram from "./components/DatabaseDiagram";
import TableList from "./components/TableList";
import DatabaseExtras from "./components/DatabaseExtras";
import AOS from "aos";
import "aos/dist/aos.css";

export default function App() {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  return (
    // Updated main background to soft gray-100
    <div className="min-h-screen bg-gray-100"> 
      <Navbar />

      <main className="container mx-auto pt-24 pb-12 px-4">
        {/* Database Diagram */}
        <DatabaseDiagram />

        {/* Tables */}
        <h2 className="text-2xl font-bold mb-4 mt-12 text-gray-800" data-aos="fade-right">
          Tables & Columns
        </h2>
        <TableList />

        {/* Database Extras */}
        <h2 className="text-2xl font-bold mb-4 mt-12 text-gray-800" data-aos="fade-right">
          Indexes, Security & Future-Proof Design
        </h2>
        <DatabaseExtras />
      </main>

      {/* Updated footer to a slightly lighter charcoal gray-700 */}
      <footer className="bg-gray-900 text-white py-6 mt-12"> 
        <div className="container mx-auto text-center text-sm">
          © 2025 EduConnect | All rights reserved
        </div>
      </footer>
    </div>
  );
}