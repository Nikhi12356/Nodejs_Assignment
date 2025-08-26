
const mysql = require("mysql2/promise");

async function main() {
  // 1. Connect to MySQL
  const connection = await mysql.createConnection({
    host: "localhost",
    user: "root",       // change if needed
    password: "password", // change if needed
    database: "employeeDB"
  });

  console.log("✅ Connected to MySQL");

  // 2. Insert Employee
  await connection.execute("INSERT INTO employees (name, email, department) VALUES (?, ?, ?)", [
    "Alice Johnson", "alice@example.com", "HR"
  ]);
  console.log("👤 Employee inserted");

  // 3. Fetch All Employees
  const [rows] = await connection.execute("SELECT * FROM employees");
  console.log("📋 Employees:", rows);

  // 4. Update Employee
  await connection.execute("UPDATE employees SET department = ? WHERE email = ?", [
    "Finance", "alice@example.com"
  ]);
  console.log("✏️ Employee updated");

  // 5. Delete Employee
  await connection.execute("DELETE FROM employees WHERE email = ?", ["alice@example.com"]);
  console.log("🗑 Employee deleted");

  await connection.end();
}

main().catch(err => console.error("❌ Error:", err));
