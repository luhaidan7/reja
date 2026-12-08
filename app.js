let user;
const fs = require("fs");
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
// const db =require("./server").db();

app.use(express.static("public"));              //kirib kelayotgan zapros uchun public folder ochiq degani, keyinchalik image va csslar joylanadi
app.use(express.json());                        // json ni bj ga o`giradi
app.use(express.urlencoded({extended: true}));  // traditional request. formdan post qilsak express qabul qiladi agar yozilmasa HTML formdan publish qilinganni qabul qilmaydi
 

// 2 Session code


/* 3 Views code                                 backendda frontend yasaymiz (traditional uslub) terminalga: npm i ejs */

 app.set("views", "views");
 app.set("view engine", "ejs")                   //folder nomi, ejs shuyerdan oqiydi. ejs = html yasaydi
  
 let items = [];

// 4 Routing code
    app.post("/create-item", (req, res) => {
        console.log(req.body);
        res.json({test: "success"});
        });

    app.get ("/", function (req, res) {
    res.render("reja", {items: items });
    });


    app.post("/delete-all", (req, res) =>{
        items = [];
        res.redirect("/");
    });
    

    app.get("/author", (req, res) =>{
        res.render("author", { user: user });
    });

    module.exports = app