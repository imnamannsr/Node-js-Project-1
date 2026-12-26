const express = require("express")
const users = require("./MOCK_DATA.json")

const app = express();
const PORT = 8000;

//Routes GET /users  (/api - Throws json data for mobile phones, /users - Throws html data)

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
app.listen(PORT, () => console.log(`Server Started at Port ${PORT}`))