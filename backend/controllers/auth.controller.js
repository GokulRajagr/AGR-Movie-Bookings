const db = require('../database/db');

exports.register = (req, res) => {

    const { username, password } = req.body;

    const sql =
    `INSERT INTO users(username,password)
     VALUES (?,?)`;

    db.query(sql,[username,password],(err,result)=>{

        if(err){
            return res.status(500).json(err);
        }

        res.json({
            message:'User Registered Successfully'
        });

    });

};

exports.login = (req,res)=>{

    const { username,password } = req.body;

    const sql =
    `SELECT * FROM users
     WHERE username=? AND password=?`;

    db.query(sql,[username,password],(err,result)=>{

        if(err){
            return res.status(500).json(err);
        }

        if(result.length===0){

            return res.status(401).json({
                message:'Invalid Login'
            });

        }

        res.json(result[0]);

    });

};