// src/components/DatabaseExtras.jsx
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const extras = [
  {
    topic: "Indexes for Fast Queries",
    details: [
      "Users: index on email for quick login",
      "Students: index on student_id and school_id for fast dashboard queries",
      "Grades: composite index on student_id + class_id for report cards",
      "Attendance: composite index on student_id + date for daily attendance queries",
    ],
  },
  {
    topic: "Security Features",
    details: [
      "Each table contains school_id to separate school data",
      "Passwords are hashed using bcrypt",
      "Sensitive information like parent contacts and grades are encrypted in DB",
      "Role-based access: Admin, Principal, Teacher, Parent",
      "Audit logs: track who accessed or modified data",
    ],
  },
  {
    topic: "Future-Proof Design",
    details: [
      "Adding new features (fee management, online exams, parent portal) only requires adding new tables",
      "Existing tables remain unchanged",
      "Database can scale from 50 to 500+ schools",
      "Daily attendance records handled via indexing and partitioning if needed",
    ],
  },
  {
    topic: "Data Privacy & Compliance",
    details: [
      "Student and parent data is encrypted and access-controlled",
      "One school cannot see another school's data",
      "Compliant with local data protection laws (e.g., GDPR/FERPA)",
      "Regular audits to ensure privacy and security",
    ],
  },
];

export default function DatabaseExtras() {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  return (
    <div className="my-10 p-3 px-2 overflow-hidden grid gap-6 md:grid-cols-2 lg:grid-cols-2"> {/* Increased gap for consistency */}
      {extras.map((item, index) => (
        <div
          key={index}
          // Consistent, clean card styling: rounded-xl, subtle border, smooth transition
          // Professional Hover Effect: Lift (shadow-lg) and Blue Ring (ring-2 ring-blue-500)
          className="p-6 bg-white rounded-xl shadow-md border border-gray-200 transition-all duration-300 ease-in-out hover:shadow-lg hover:ring-2 hover:ring-blue-500 cursor-pointer"
          style={{ transformOrigin: "center" }}
          data-aos="fade-up"
          data-aos-delay={index * 100}
        >
          {/* Enhanced heading style to be clearly visible */}
          <h2 className="text-xl font-extrabold mb-4 text-gray-900 border-b border-gray-100 pb-2">
            {item.topic}
          </h2>
          
          <ul className="list-disc ml-6 space-y-2 text-gray-700"> {/* Added space-y-2 for better vertical rhythm */}
            {item.details.map((detail, i) => (
              <li 
                key={i} 
                // Removed the hover effect on the individual list item for a cleaner card-level interaction
                className="text-gray-600 leading-relaxed"
              >
                {detail}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}