
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Mock credentials
var email = "pavi@gmail.com";
var password = "123456";

// Login API using POST method
app.post("/Login", function(req, res) {

    console.log(req.body.email);

    if (
        req.body.email === email &&
        req.body.password === password
    ) {
        res.send({
            success: true,
            message: "Login successful"
        });
    }
    else {
        res.send({
            success: false,
            message: "Invalid email or password"
        });
    }

});

// Home route
app.get("/", function(req, res) {
    res.send("Welcome to NovaSpace");
});

app.listen(5000, function() {
    console.log("Server is running on port 5000");
});
