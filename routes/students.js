const express = require("express");

const router = express.Router();

const students = require("../data/students");

router.get("/", (req, res) => {
    res.json(students);
});

router.get("/:id", (req, res) => {

    const id = parseInt(req.params.id);

    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    res.json(student);
});

module.exports = router;