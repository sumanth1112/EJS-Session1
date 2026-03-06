import express from 'express';
import session from 'express-session';
const app = express()
app.set("view engine", "ejs");
app.set("views", "views");

const users = [
    {id: 1, name: "John", email: "john@gmail.com", password: "1234"},
    {id: 2, name: "Cathy", email: "cathy@gmail.com", password: "1234"}
]

app.use(session({
    secret: "secretkey",
    resave: false,
    saveUninitialized: false
}));

app.get("/", (req, res) => {
    res.render("dashboard");
});

app.get("/login", (req, res) => {
    res.render("login");
});

app.listen(5000, () => {
    console.log("Server Started");
});
