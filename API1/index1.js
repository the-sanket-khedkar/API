const express = require("express");
const app = express();

app.use(express.json());
app.get("/students/:id", (req, res) => {

    console.log("Method:", req.method);
    console.log("Student ID:", req.params.id);
    console.log("Course:", req.query.course);

    res.json({
    message: "Request received",
    studentId: req.params.id,
    course: req.query.course
});

});
app.listen(3000, () => {
    console.log("Server is active on 3000")
})