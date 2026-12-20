const express = require("express");
const app = express();

app.use(express.json());
app.get("/students/:id", (req, res) => {
    console.log("Method:", req.method);
    console.log("ID",req.params.id);
    console.log("Course:", req.query.course);

    res.json({
        message: "received",
        studentID: req.params.id,
        course: req.query.course
    });
});
app.post("/students", (req,res) => {
    console.log(req.body);
    res.json({
        message: "Student registration received",
        name: req.body.name
    });
});

app.listen(3000, () => {
    console.log("server is active");
})