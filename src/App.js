import React, { useState } from "react";

export default function StudentPagination() {
  const students = [
    "Anita", "Ravi", "Kiran", "Varsha", "Manoj",
    "Sita", "Harsha", "Pooja", "Karthik", "Divya",
    "Sanjay", "Ramesh", "Meena", "Rohit", "Geeta",
    "Aarav", "Laya", "Vishal", "Radha", "Kavya"
  ]; // add any number of names

  const [page, setPage] = useState(1);
  const perPage = 10;

  const start = (page - 1) * perPage;
  const end = start + perPage;
  const current = students.slice(start, end);

  return (
    <div>
      <h3>Student List (Page {page})</h3>

      {current.map((name, i) => (
        <p key={i}>
          {start + i + 1}. {name}
        </p>
      ))}

      <button onClick={() => setPage(page - 1)} disabled={page === 1}>
        Previous
      </button>

      <button onClick={() => setPage(page + 1)} disabled={end >= students.length}>
        Next
      </button>
    </div>
  );
}
