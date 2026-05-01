const express = require('express');
const session = require('express-session');
const cookieParser = require("cookie-parser");

const app = express();

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookieParser());

app.use(session({
  secret:"secret123",
  resave: false
}))


app.get('/', (req, res)=>{
  res.send("welcome my developer");
})

app.post("/login", (req, res) => {
    const { username, role } = req.body
    req.session.user = { username, role }
    res.cookie("user", username)
    res.send("Login successful")
})

app.get("/courses", (req, res) => {
    if (!req.session.user) {
        return res.send("Please login first")
    }
    res.send("You can view courses")
})

app.get("/create-course", (req, res) => {
    if (!req.session.user) {
        return res.send("Please login first")
    }
    if (req.session.user.role !== "instructor") {
        return res.send("Access denied")
    }
    res.send("Course created")
})

app.get("/profile", (req, res) => {
    if (!req.session.user) {
        return res.send("Please login first")
    }
    res.send({
        username: req.session.user.username,
        role: req.session.user.role
    })
})



app.get("/logout", (req, res) => {
    req.session.destroy(()=>{
      res.clearCookie("user");
      res.send("logged out successfully");
    })
})


const port = 3000;
app.listen(port, ()=>{
  console.log(`server listen on server http://localhost:${port}`);
})
