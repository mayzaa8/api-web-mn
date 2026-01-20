const sql = require("./db.js");

// constructor
const User = function (user) {
    this.email = user.email;
    this.password = user.password;
};

// CREATE
User.create = (newUser, result) => {
    sql.query(
        "INSERT INTO users SET ?",
        newUser,
        (error, response) => {
            if (error) {
                console.error(error);
                result(error, null);
                return;
            }

            result(null, {
                id: response.insertId,
                ...newUser
            });
        }
    );
};

// LOGIN
User.loginByEmailAndPassword = (email, password, result) => {
    const qry =
        "SELECT id, email, password FROM users WHERE email=? AND password=?";

    sql.query(qry, [email, password], (error, response) => {
        if (error) {
            result(error, null);
            return;
        }

        if (response.length) {
            result(null, response[0]);
            return;
        }

        result({ kind: "not_found" }, null);
    });
};

module.exports = User;