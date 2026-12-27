const express = require("express")
const users = require("./MOCK_DATA.json")

const app = express();
const PORT = 8000;

//Routes 
// GET /users  (/api/users - Throws json data for mobile phones, /users - Throws html data)

app.get("/api/users",(req,res) => {
    return res.json(users);
})

app.get("/users", (req,res) => {
    const html = `
    <ul>
        ${users.map((user) => `<li>${user.first_name}</li>`).join("")}
    </ul>
    `;
    res.send(html);
})

//GET /users/1 and GET /api/users/2 (Dynamic path parameters)

app.get("/users/:id", (req,res) =>{
    const id = Number(req.params.id);
    const user = users.find((user) => user.id === id);
    const html = `
    <ul>
        <li>${user.first_name}</li>
    </ul>
    `;
    return res.send(html);
})

// Patch and Delete

app
    .route("/api/users/:id")
    .get((req,res) =>{
        const id = Number(req.params.id);
        const user = users.find((user) => user.id === id);
        if (!user) return res.status(404).json({error: "User not found"});
        return res.json(user);
    })
    .patch((req,res) => {
        //Edit user with id
        return res.json({status : "Pending"});
    })
    .delete((req,res) => {
        //Delete user with id
        return res.json ({status : "Pending"});
    });

// Post 

app.post("/api/users", (req, res) => {
    //Create new user
    return res.json({ status: "Pending" });
});

app.listen(PORT, () => console.log(`Server Started at Port ${PORT}`))