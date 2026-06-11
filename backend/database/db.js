const mysql = require('mysql2');

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '2005',
    database: 'agr_movie_booking'
});

db.connect((err) => {
    if (err) {
        console.log('Database Connection Failed');
        console.log(err);
    } else {
        console.log('Database Connected Successfully');
    }
});

module.exports = db;