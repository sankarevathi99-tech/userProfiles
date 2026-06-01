const express = require("express");
const app = express();
const cors = require("cors");
app.use(cors());
app.use(express.json());
const mysql2  = require("mysql2");
const connection =  mysql2.createConnection({
    host:"localhost",
    user:"root",
    password:"revathi",
    database:"userProfiles"
})
app.post("/add", (req, res) => {

    const data = req.body.data;

    const { name, bio, img_url } = data;

    const sql = "INSERT INTO users (name, bio, image_url) VALUES (?, ?, ?)";

    connection.query(sql, [name, bio, img_url], (err, result) => {

        if (err) {
            console.log(err);
            res.send("Error inserting user");
        } else {
            res.send("User added successfully");
        }

    });

});
app.get("/users",(req,res) =>{
    const sql = "select * from users";
    connection.query(sql,(err,result)=>{
        if(err){
            res.send("cannot get user")
        }
        else{
            res.json(result)
        }
    })
})
app.delete("/delete-user",(req,res) => {
    const {id} = req.body;
    const sql = "delete from users where id = (?)";
    connection.query(sql,[id],(error,result) => {
        if(error){
            res.send("cannot delete user")

        }
        else{
            res.send("user deleted sucessfully");
            getUsers();
        }
    })

})
app.listen(5000);