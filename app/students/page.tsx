import type { Metadata } from "next";
import StudentManager from "./StudentManager";

export const metadata: Metadata = {
  title: "Student Manager | Student Profile Management System",
  description:
    "Manage student profiles with add, view, edit, delete, and search functionality.",
};

export default function StudentsPage() {
  return <StudentManager />;
}
