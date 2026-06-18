const express = require("express");
const fs = require("fs");

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static("public"));

app.post("/request-book", (req, res) => {

    const request = {
        studentName: req.body.studentName,
        bookName: req.body.bookName,
        author: req.body.author
    };

    let requests = [];

    if (fs.existsSync("requests.json")) {
        requests = JSON.parse(fs.readFileSync("requests.json"));
    }

    requests.push(request);

    fs.writeFileSync(
        "requests.json",
        JSON.stringify(requests, null, 2)
    );

    res.send("<h2>Book Request Submitted!</h2><a href='/'>Go Back</a>");
});

app.get("/requests", (req, res) => {

    if (!fs.existsSync("requests.json")) {
        return res.json([]);
    }

    const data = JSON.parse(fs.readFileSync("requests.json"));

    res.json(data);
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});