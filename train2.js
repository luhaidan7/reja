// console.log("Jack Ma maslahatlari:");
// const list = [
//     "Yaxshi talaba bo'ling",                             // 0-20
//     "To'g'ri boshliq tanlang va koproq xato qiling",     // 20-30
//     "O'zingizga ishlashni bo'shlang",                    // 30-40
//     "Sizda kuchli bo'lgan narsalarni qiling",            // 40-50
//     "Yoshlarga investitsiya qiling",                     // 50-60
//     "Endi dam oling, foydasi yo'q",                      // 60
// ];

// Callback
// function giveAdvice (a, callback) {
//     if(typeof a !== "number") callback("Insert number", null);
//     else if (a <= 20) callback(null, list [0]);
//     else if (a > 20 && a <= 30) callback(null, list [1]);
//     else if (a > 30 && a <= 40) callback(null, list [2]);
//     else if (a > 40 && a <= 50) callback(null, list [3]);
//     else if (a > 50 && a <= 60) callback(null, list [4]);
//     else {
//         setTimeout(function () {
//         callback (null, list [5]);
        
//         }, 5000)
//     }; 
// };

// console.log("Passed here 0");
// giveAdvice(50, (err, data) => {
//     if (err) console.log("ERROR:", err);
//     else { console.log("Javob:", data);
//     }
//     console.log("Passed here 1");
// });











// async function giveAdvice(a) {
//   if (typeof a !== "number") throw new Error("Insert number");
//   else if (a <= 20) return list[0];
//   else if (a <= 30) return list[1];
//   else if (a <= 40) return list[2];
//   else if (a <= 50) return list[3];
//   else if (a <= 60) return list[4];
//   else {
//     return new Promise((resolve, reject) => {
//       setInterval(() => {
//         resolve(list[5]);
//       }, 5000);
//     });
//   }
// }



// async
// async function run() {
//     let javob = await giveAdvice(65);
//     console.log(javob);
    
//     javob = await giveAdvice(71);
//     console.log(javob);
    
//     javob = await giveAdvice(41);
//     console.log(javob);
// }
// run();


















// return list [5]; }
//     setTimeout(function () {
//    return list [5];
//     }, 5000)
//     }; 
// };


// then/catch
// console.log("Passed here 0");
// giveAdvice(25)
//     .then(data => {

//     giveAdvice(31)
//     .then(data => {
//         console.log("Javob:", data);
// }) 
//         console.log("Javob:", data);
// }) 
//     .catch(err => {
//     console.log("ERROR:", err);

// });
// console.log("Passed here 1");
































// console.log("Jack Ma maslahatlari:");
// const list = [
//     "Yaxshi talaba bo'ling",                             // 0-20
//     "To'g'ri boshliq tanlang va koproq xato qiling",     // 20-30
//     "O'zingizga ishlashni bo'shlang",                    // 30-40
//     "Sizda kuchli bo'lgan narsalarni qiling",            // 40-50
//     "Yoshlarga investitsiya qiling",                     // 50-60
//     "Endi dam oling, foydasi yo'q",                      // 60
// ];

// function giveAdvice (a, callback) {
//     if(typeof a !== "number") callback("Insert number", null);
//     else if (a <= 20) callback(null, list [0]);
//     else if (a > 20 && a <= 30) callback(null, list [1]);
//     else if (a > 30 && a <= 40) callback(null, list [2]);
//     else if (a > 40 && a <= 50) callback(null, list [3]);
//     else if (a > 50 && a <= 60) callback(null, list [4]);
//     else {
//         setTimeout(function () {
//         callback (null, list [5]);
        
//         }, 5000)
//     }; 
// };

// console.log("Passed here 0");
// giveAdvice(50, (err, data) => {
//     if (err) console.log("ERROR:", err);
//     else { console.log("Javob:", data);
//     }
//     console.log("Passed here 1");
// });