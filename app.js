const fs = require("fs");
let user;
fs.readFile("database/user.json", "utf8", (err, data) => {
    if (err) {
        console.log("ERROR:", err);
    }   else {
        user = JSON.parse(data)
    }
    
});


// 1. Expressga bog'liq bolgan codelar yoziladi
const express = require("express");
const app = express();

// MongoDB connect
const db =require("./server").db();
const mongodb = require("mongodb");

app.use(express.static("public"));              //kirib kelayotgan zapros uchun public folder ochiq degani, keyinchalik image va csslar joylanadi
app.use(express.json());                        // json ni bj ga o`giradi
app.use(express.urlencoded({extended: true}));  // traditional request. formdan post qilsak express qabul qiladi agar yozilmasa HTML formdan publish qilinganni qabul qilmaydi
 

// 2 Session code AUTHENFICATION (log in)


/* 3 Views code                                 backendda frontend yasaymiz (traditional uslub) terminalga: npm i ejs */

 app.set("views", "views");
 app.set("view engine", "ejs")                   //folder nomi, ejs shuyerdan oqiydi. ejs = html yasaydi
  
 let items = [];

// 4 Routing code
    app.post("/create-item", (req, res) => {
        console.log(req.body);
        const new_reja = req.body.item;
        db.collection("plans").insertOne({new_reja}, (err, data) => {
           console.log(data.ops);
            res.json(data.ops[0]);
        });
        });


        app.post("/delete-item", (req, res) => {
            const id = req.body.id;
            db.collection("plans").deleteOne({ _id: new mongodb.ObjectId(id) }, function (err, data) {
            res.json({ state: "success" });
            });
            //db.collection("plans").deleteOne({ _id: new mongodb.Object(id)}, function(err, data) {
                //res.json({ state: "success" });
            
            
        });

        app.post("/edit-item", (req,res) => {
            const data = req.body;
            console.log(data);
            db.collection("plans").findOneAndUpdate(
                {_id: mongodb.ObjectId(data.id)},
                {$set: {new_reja: data.new_input}}, 
                function(err, data){
                res.json({state: "success"});
            });
            //res.end("done");
        });

        app.post("/delete-all", (req,res)=> {
            if(req.body.delete_all) {
                db.collection("plans").deleteMany(function(){
                    res.json({state: "Hamma rejalar o'chirildi"});
                })
            }
        })





    app.get("/", function (req, res) {
        console.log("user entered /");
    db.collection("plans").find().toArray((err, data) => {
        if (err) {
            console.log(err);
            res.end("something went wrong");
        } else {
            console.log(data);
            res.render("reja", { items: data });
        }
    });
});


    app.post("/delete-all", (req, res) =>{
        items = [];
        res.redirect("/");
    });
    

    app.get("/author", (req, res) =>{
        res.render("author", { user: user });
    });

    module.exports = app