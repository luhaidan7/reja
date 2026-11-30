console.log("Web Serverni boshlash");
const express = require("express");
const app = express(); // expressni objecti
const http = require ("http");

// 1
// expressga bohliq bolgan codelar yoziladi
        app.use(express.static("public")); //kirib kelayotgan zapros uchun public folder ochiq degani, keyinchalik image va csslar joylanadi
        app.use(express.json()); // json ni bj ga o`giradi
        app.use(express.urlencoded({extended: true})); // traditional request. formdan post qilsak express qabul qiladi agar yozilmasa HTML formdan publish qilinganni qabul qilmaydi
 

// 2 Session code


// 3 Views code
// backendda frontend yasaymiz (traditional uslub)
// terminalga: npm i ejs
        app.set("views", "views");
        app.set("view engine", "ejs") //folder nomi, ejs shuyerdan oqiydi. ejs = html yasaydi


// 4 Routing code
    app.get("/hello", function (req, res) {
    res.end(`<h1 style= "background":red> Hello world!</h1>`);
});
    app.get("/gift", function (req, res) {
    res.end(`<h1>Endi siz sovg'alar bolimidasiz</h1>`);

});
    const server = http.createServer(app);
    let PORT = 3000;
    server.listen(PORT, function (){
        console.log(`The server is running successfully on port: ${PORT}`);
});