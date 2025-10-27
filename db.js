const mysql = require('mysql2');

const db = mysql.createConnection({
    host: 'localhost',
    user:'root',
    password: 'Krishna2580.,@',
    database: 'userdb'
});



module.exports = db;