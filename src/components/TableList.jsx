// src/components/TableList.jsx
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const tables = [
  {
    name: "Schools",
    columns: ["school_id (PK)", "name", "address", "contact_email"],
    description: "Stores information about each school",
  },
  {
    name: "Users",
    columns: [
      "user_id (PK)",
      "school_id (FK)",
      "name",
      "email",
      "password (hashed)",
      "role (teacher/admin/principal)",
    ],
    description: "Stores all users and their roles within schools",
  },
  {
    name: "Students",
    columns: [
      "student_id (PK)",
      "school_id (FK)",
      "first_name",
      "last_name",
      "date_of_birth",
      "gender",
      "class_id (FK)",
    ],
    description: "Stores student information enrolled in schools",
  },
  {
    name: "Classes",
    columns: [
      "class_id (PK)",
      "school_id (FK)",
      "name",
      "grade_level",
      "teacher_id (FK)",
    ],
    description: "Stores classes, grade levels, and assigned teachers",
  },
  {
    name: "Attendance",
    columns: [
      "attendance_id (PK)",
      "student_id (FK)",
      "class_id (FK)",
      "date",
      "status (Present/Absent/Late)",
    ],
    description: "Stores daily attendance records for students",
  },
  {
    name: "Grades",
    columns: [
      "grade_id (PK)",
      "student_id (FK)",
      "class_id (FK)",
      "exam_name",
      "score",
      "max_score",
      "date",
    ],
    description: "Stores test scores, assignments, and report cards",
  },
  {
    name: "Parents",
    columns: [
      "parent_id (PK)",
      "student_id (FK)",
      "name",
      "contact_number",
      "email",
      "relationship",
    ],
    description: "Stores parent contact information and relation to students",
  },
];

export default function TableList() {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  return (
    <div className="my-10 p-2 px-2 overflow-hidden grid gap-6 md:grid-cols-2 lg:grid-cols-2">
      {tables.map((table, index) => (
        <div
          key={index}
          className="p-6 bg-white rounded-xl shadow-md border border-gray-200 hover:transition-all hover:duration-300 ease-in-out hover:shadow-lg hover:ring-2 hover:ring-blue-500 cursor-pointer"
          style={{ transformOrigin: "center" }}
          data-aos="fade-up"
          data-aos-delay={index * 100}
        >
          <h2 className="text-xl font-bold mb-2 text-gray-800">{table.name}</h2>
          <p className="mb-4 text-sm text-gray-500 italic border-b pb-2 border-gray-100">{table.description}</p>
          
          <h3 className="text-sm font-semibold mb-2 text-blue-600">Columns:</h3>
          {/* Changed from disc to clean list to save space and look cleaner */}
          <ul className="text-gray-700 space-y-1"> 
            {table.columns.map((col, i) => (
              // Highlight the Primary/Foreign keys with bold and a slight color change
              <li key={i} className={col.includes('(PK)') || col.includes('(FK)') ? "font-medium text-gray-800" : "text-gray-600"}>
                {col}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}