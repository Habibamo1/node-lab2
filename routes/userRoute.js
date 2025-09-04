const express = require("express");
const userController = require("../controllers/userController");
const upload = require("../middlewares/upload");


const route = express.Router();

const jwt = require('jsonwebtoken');
const SECRET_KEY = "your_secret_key";

function authMiddleware(req, res, next) {
    const authHeader = req.headers['authorization'];
    if (!authHeader) return res.status(401).json({ error: "Access denied" });

    const token = authHeader.split(" ")[1]; 
    if (!token) return res.status(401).json({ error: "Access denied" });

    try {
        const decoded = jwt.verify(token, SECRET_KEY);
        req.user = decoded; 
        next();
    } catch (err) {
        res.status(400).json({ error: "Invalid token" });
    }
}

route.post("/register", async (req, res) => {
    try {

        let data = await userController.createUser(req.body);
        console.log(data);
        res.send("User Created")
    } catch (err) {
        console.log(err);
        res.status(400).send(err.message);
    }
});

// use photo in register
route.post("/register-with-photo", upload.single("photo"), async (req, res) => {
    try {
        let userData = req.body;

        if (req.file) {
            userData.photo = req.file.path;
        }

        let user = await userController.createUser(userData);
        res.json({ message: "User created with photo", user });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});


route.post("/login", async (req, res) => {

    try {
        const { name, pass } = req.body;
        const result = await userController.login(name, pass);
        res.json(result);
    } catch (err) {

        res.status(400).json({ error: err.message });
    }
})


route.get("/", async (req, res) => {
    let data = await userController.getAllUser();

    res.send(data);
})
route.get("/:id",authMiddleware,async (req, res) => {

    let data = await userController.getById(req.params.id);

    res.send(data);
})



route.patch('/transcation', async (req, res) => {
    let data = await userController.makeTranscation(req.body);
    res.send("transcation is done");

})

module.exports = route;