module.exports = app => {
const user = require("../controllers/user.Controller.js");
app.post("/users", user.create );
app.post("/user/login", user.login );
} 