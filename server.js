const express = require("express");
const bodyParser = require("body-parser");

const app = express();


app.use(bodyParser.json());


app.use(bodyParser.urlencoded({ extended: true}));


app.get("/", (req, res) => {
    res.json({ message: "welcome to my API"});
});

require("./app/routes/product.route")(app);
require("./app/routes/user.routes")(app);

app.listen(3000,() => {
    console.log("server is running on prot 3000.");
});