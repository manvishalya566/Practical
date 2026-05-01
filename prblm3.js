const express = require("express");
const app = express();

app.use(express.json());

let students = [];
//add
app.post("/students", (req, res) => {
    const { id, name, marks } = req.body;

    if (!name || marks < 0) {
        return res.status(400).json({ message: "Invalid Data" });
    }

    students.push({ id, name, marks });
    res.status(201).json({ message: "Student Added" });
});

app.get("/students", (req, res) => {
    res.json(students);
});

// Update
app.put("/students/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({ message: "Student Not Found" });
    }

    student.name = req.body.name;
    student.marks = req.body.marks;

    res.json({ message: "Student Updated" });
});

app.delete("/students/:id", (req, res) => {
    const id = parseInt(req.params.id);

    students = students.filter(s => s.id !== id);

    res.json({ message: "Student Deleted" });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});