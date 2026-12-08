// TASK B: 

// Shunday function tuzing, u 1ta string parametrga ega bolsin, hamda osha stringda qatnashgan raqamlarni sonini bizga return qilsin.
// MASALAN countDigits("ad2a54y79wet0sfgb9") 7ni return qiladi.

// @MITASK


function countNumber(text) {
    let count = 0;
    for (let i=0; i < text.length; i++) {
        if ("1234567890" .includes(text [i])) {
            count++;
        }
    }
    return count;
}
    console.log(countNumber("ad2a54y7ad2a54y7d2a54y79wet0sfgb99wet0sfgb99wet0sfgb9"));





















// MITASK’larni train.js fileda yozasiz!

// yozish tartibingiz:

// Masalani izohi
// A-TASK: 

// Shunday 2 parametrli function tuzing, hamda birinchi parametrdagi letterni ikkinchi parametrdagi sozdan qatnashga sonini return qilishi kerak boladi.
// MASALAN countLetter("e", "engineer") 3ni return qiladi.

// masalani yechimi:


// Task A:
// function countLetter(letter, word) {
//     let count = 0;

//     for (let i = 0; i < word.length; i++) {
//         if (word[i] === letter) {
//             count++;
//         }
//     }

//     return count;
// }

// console.log(countLetter("e", "engineer"));