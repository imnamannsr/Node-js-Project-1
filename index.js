const express = require("express");
const fs = require("fs");
const users = require("./MOCK_DATA.json");

const app = express();
const PORT = 8000;

// Middleware
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

// Routes

// GET /api/users - Returns JSON data
app.get("/api/users", (req, res) => {
    return res.json(users);
});

// GET /users - Returns HTML list
app.get("/users", (req, res) => {
    const html = `
    <ul>
        ${users.map((user) => `<li>${user.first_name}</li>`).join("")}
    </ul>
    `;
    return res.send(html);
});

// GET /users/:id - Single user as HTML
app.get("/users/:id", (req, res) => {
    const id = Number(req.params.id);
    const user = users.find((user) => user.id === id);
    if (!user) return res.status(404).send("<h1>User not found</h1>");

    const html = `
    <ul>
        <li>${user.first_name}</li>
    </ul>
    `;
    return res.send(html);
});

// GET, PATCH, DELETE /api/users/:id
app
    .route("/api/users/:id")
    .get((req, res) => {
        const id = Number(req.params.id);
        const user = users.find((user) => user.id === id);
        if (!user) return res.status(404).json({ error: "User not found" });
        return res.json(user);
    })
    .patch((req, res) => {
        // Edit user with id
        return res.json({ status: "Pending" });
    })
    .delete((req, res) => {
        // Delete user with id
        return res.json({ status: "Pending" });
    });

// POST /api/users - Add new user to MOCK_DATA.json
app.post("/api/users", (req, res) => {
    const body = req.body;
    if (!body || !body.first_name || !body.last_name || !body.email || !body.gender || !body.jobTitle) {
        return res.status(400).json({ message: "All fields are required!" });
    }

    const newUser = { ...body, id: users.length + 1 };
    users.push(newUser);

    fs.writeFile("./MOCK_DATA.json", JSON.stringify(users, null, 2), (err) => {
        if (err) return res.status(500).json({ message: "Error saving user" });
        return res.status(201).json({ status: "User Registered!", id: newUser.id });
    });
});

app.listen(PORT, () => console.log(`Mock Server Started at Port ${PORT}`));