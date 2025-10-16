import React, { useState } from "react";

const initialData = [
  { name: "Jason", department: "HR", salary: 100000 },
  { name: "Akshay", department: "Emp", salary: 10000 },
  { name: "Rishith", department: "Emp", salary: 20000 },
  { name: "Jash", department: "Emp", salary: 30000 },
  { name: "Jami", department: "Emp", salary: 20000 },
];

function SortableTable() {
  const [rows, setRows] = useState(initialData);
  const [sort, setSort] = useState({ key: null, dir: "asc" });

  const sortBy = (key) => {
    let dir = "asc";
    if (sort.key === key && sort.dir === "asc") dir = "desc";
    setSort({ key, dir });

    const sorted = [...rows].sort((a, b) => {
      const A = a[key];
      const B = b[key];
      const cmp = typeof A === "number" ? A - B : String(A).localeCompare(String(B));
      return dir === "asc" ? cmp : -cmp;
    });
    setRows(sorted);
  };

  const arrow = (key) => (sort.key === key ? (sort.dir === "asc" ? " ↑" : " ↓") : "");

  return (
    <div>
      <h2>Employee Table</h2>
      <table className="tbl">
        <thead>
          <tr>
            <th onClick={() => sortBy("name")}>Name{arrow("name")}</th>
            <th onClick={() => sortBy("department")}>Department{arrow("department")}</th>
            <th onClick={() => sortBy("salary")}>Salary{arrow("salary")}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              <td>{r.name}</td>
              <td>{r.department}</td>
              <td>${r.salary.toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default SortableTable;
