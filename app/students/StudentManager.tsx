"use client";

import { useState, type FormEvent } from "react";
import styles from "./student-manager.module.css";

interface Student {
  id: string;
  srn: string;
  name: string;
  course: string;
}

interface FormErrors {
  name?: string;
  srn?: string;
  course?: string;
}

function createStudentId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `student-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export default function StudentManager() {
  const [students, setStudents] = useState<Student[]>([]);
  const [name, setName] = useState("");
  const [srn, setSrn] = useState("");
  const [course, setCourse] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});

  const validateForm = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!name.trim()) {
      nextErrors.name = "Student name is required.";
    }
    if (!srn.trim()) {
      nextErrors.srn = "Student ID / SRN is required.";
    }
    if (!course.trim()) {
      nextErrors.course = "Course is required.";
    }
    return nextErrors;
  };

  const resetForm = () => {
    setName("");
    setSrn("");
    setCourse("");
    setEditingId(null);
    setErrors({});
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const trimmedName = name.trim();
    const trimmedSrn = srn.trim();
    const trimmedCourse = course.trim();

    if (editingId !== null) {
      setStudents((prevStudents) =>
        prevStudents.map((student) =>
          student.id === editingId
            ? {
                ...student,
                name: trimmedName,
                srn: trimmedSrn,
                course: trimmedCourse,
              }
            : student
        )
      );
    } else {
      const newStudent: Student = {
        id: createStudentId(),
        name: trimmedName,
        srn: trimmedSrn,
        course: trimmedCourse,
      };
      setStudents((prevStudents) => [...prevStudents, newStudent]);
    }

    resetForm();
  };

  const handleEdit = (student: Student) => {
    setEditingId(student.id);
    setName(student.name);
    setSrn(student.srn);
    setCourse(student.course);
    setErrors({});
  };

  const handleDelete = (id: string) => {
    setStudents((prevStudents) =>
      prevStudents.filter((student) => student.id !== id)
    );
    if (editingId === id) {
      resetForm();
    }
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredStudents =
    normalizedQuery === ""
      ? students
      : students.filter(
          (student) =>
            student.name.toLowerCase().includes(normalizedQuery) ||
            student.srn.toLowerCase().includes(normalizedQuery) ||
            student.course.toLowerCase().includes(normalizedQuery)
        );

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <header className={styles.header}>
          <h1 className={styles.title}>Student Manager</h1>
          <div className={styles.searchWrapper}>
            <label htmlFor="student-search" className={styles.srOnly}>
              Search students
            </label>
            <input
              id="student-search"
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search by name, ID / SRN, or course..."
              className={styles.searchInput}
            />
          </div>
        </header>

        <section className={styles.card} aria-labelledby="student-form-heading">
          <h2 id="student-form-heading" className={styles.sectionTitle}>
            {editingId !== null ? "Edit Student" : "Add Student"}
          </h2>

          <form onSubmit={handleSubmit} noValidate className={styles.form}>
            <div className={styles.formGrid}>
              <div className={styles.field}>
                <label htmlFor="student-name" className={styles.label}>
                  Student Name
                </label>
                <input
                  id="student-name"
                  name="name"
                  type="text"
                  value={name}
                  onChange={(event) => {
                    setName(event.target.value);
                    if (errors.name) {
                      setErrors((prev) => ({ ...prev, name: undefined }));
                    }
                  }}
                  placeholder="Enter student name"
                  aria-invalid={Boolean(errors.name)}
                  className={`${styles.input} ${
                    errors.name ? styles.inputError : ""
                  }`}
                />
                {errors.name && (
                  <p className={styles.errorText} role="alert">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className={styles.field}>
                <label htmlFor="student-srn" className={styles.label}>
                  Student ID / SRN
                </label>
                <input
                  id="student-srn"
                  name="srn"
                  type="text"
                  value={srn}
                  onChange={(event) => {
                    setSrn(event.target.value);
                    if (errors.srn) {
                      setErrors((prev) => ({ ...prev, srn: undefined }));
                    }
                  }}
                  placeholder="Enter student ID / SRN"
                  aria-invalid={Boolean(errors.srn)}
                  className={`${styles.input} ${
                    errors.srn ? styles.inputError : ""
                  }`}
                />
                {errors.srn && (
                  <p className={styles.errorText} role="alert">
                    {errors.srn}
                  </p>
                )}
              </div>

              <div className={styles.field}>
                <label htmlFor="student-course" className={styles.label}>
                  Course
                </label>
                <input
                  id="student-course"
                  name="course"
                  type="text"
                  value={course}
                  onChange={(event) => {
                    setCourse(event.target.value);
                    if (errors.course) {
                      setErrors((prev) => ({ ...prev, course: undefined }));
                    }
                  }}
                  placeholder="Enter course"
                  aria-invalid={Boolean(errors.course)}
                  className={`${styles.input} ${
                    errors.course ? styles.inputError : ""
                  }`}
                />
                {errors.course && (
                  <p className={styles.errorText} role="alert">
                    {errors.course}
                  </p>
                )}
              </div>
            </div>

            <div className={styles.formActions}>
              <button type="submit" className={styles.primaryButton}>
                {editingId !== null ? "Save Changes" : "Add Student"}
              </button>
              {editingId !== null && (
                <button
                  type="button"
                  onClick={resetForm}
                  className={styles.secondaryButton}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        <section className={styles.card} aria-labelledby="student-table-heading">
          <h2 id="student-table-heading" className={styles.sectionTitle}>
            Student Records
          </h2>

          {students.length === 0 ? (
            <p className={styles.emptyState}>
              No student records yet. Add a student using the form above.
            </p>
          ) : filteredStudents.length === 0 ? (
            <p className={styles.emptyState}>
              No student records match &ldquo;{searchQuery.trim()}&rdquo;.
            </p>
          ) : (
            <div className={styles.tableWrapper}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th scope="col">ID</th>
                    <th scope="col">Name</th>
                    <th scope="col">Course</th>
                    <th scope="col" className={styles.actionHeader}>
                      Edit
                    </th>
                    <th scope="col" className={styles.actionHeader}>
                      Delete
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filteredStudents.map((student) => (
                    <tr key={student.id}>
                      <td>{student.srn}</td>
                      <td>{student.name}</td>
                      <td>{student.course}</td>
                      <td className={styles.actionCell}>
                        <button
                          type="button"
                          onClick={() => handleEdit(student)}
                          className={styles.editButton}
                        >
                          Edit
                        </button>
                      </td>
                      <td className={styles.actionCell}>
                        <button
                          type="button"
                          onClick={() => handleDelete(student.id)}
                          className={styles.deleteButton}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
