// TASK K: 

// Shunday function yozing, u string qabul qilsin va string ichidagi unli harflar sonini qaytarsin.
// MASALAN: countVowels("string") return 1;


function countVowels(matn) {
  const vowels = "euioa";
  let count = 0;

  for (const yozuv of matn) {
    if (vowels.includes(yozuv)){
      count ++;
    }
  }
  return count;
}
console.log(countVowels("Assalomu alaykum"));








































// TASK F:

// Yagona string argumentga ega findDoublers nomli function tuzing
// Agar stringda bittadan ortiq bir xil harflar ishtirok etgan bo'lsa
// true yokida false natija qaytarsin.

// MASALAN: findDoublers("hello"); natija true qaytadi. Sababi ikki marotaba takrorlangan 'll' harfi mavjud!

// function findDoublers(str) {
//   const seen = new Set();

//   for (const char of str) {
//     if (seen.has(char)) return true;
//     seen.add(char);
//   }

//   return false;
// }

// console.log(findDoublers("hello"));  // true
// console.log(findDoublers("world"));  // false























// TASK D : 

// Shunday function tuzing, u 2ta string parametr ega bolsin, 
// hamda agar har ikkala string bir hil harflardan iborat bolsa true aks holda false qaytarsin

// MASALAN checkContent("mitgroup", "gmtiprou") return qiladi true;

// @MITASK


// function checkContent(str1, str2) {
//   if (str1.length !== str2.length) {
//     return false;
//   }
//   const a = str1.split("").sort().join("");
//   const b = str2.split("").sort().join("");
//   return a === b;
//  }
// console.log(checkContent("mitgroup", "gmtiprou"));     // true
// console.log(checkContent("abc", "abd"));               // false
// console.log(checkContent("aab", "abb"));               // false


























// MITASK-C 

// Shunday class tuzing tuzing nomi Shop, va uni constructoriga 3 hil mahsulot pass bolsin, hamda classning 3ta methodi bolsin, biri qoldiq, biri sotish va biri qabul. Har bir method ishga tushgan vaqt ham log qilinsin.
// MASALAN: const shop = new Shop(4, 5, 2); shop.qoldiq() return hozir 20:40da 4ta non, 5ta lagmon va 2ta cola mavjud! shop.sotish('non', 3) & shop.qabul('cola', 4) & shop.qoldiq() return hozir 20:50da 1ta non, 5ta lagmon va 6ta cola mavjud!

// @MITASK



// class Shop {
//   constructor(non, lagmon, cola) {
//     this.non = non;
//     this.lagmon = lagmon;
//     this.cola = cola;
//   }

//   #vaqt() {
//     const d = new Date();
//     const soat = String(d.getHours()).padStart(2, "0");
//     const min = String(d.getMinutes()).padStart(2, "0");
//     return `${soat}:${min}`;
//   }

//   qoldiq() {
//     console.log(
//       `hozir ${this.#vaqt()}da ${this.non}ta non, ${this.lagmon}ta lagmon va ${this.cola}ta cola mavjud!`
//     );
//   }

//   sotish(nom, miqdor) {
//     if (this[nom] === undefined) {
//       console.log(`${this.#vaqt()}da "${nom}" degan mahsulot yo'q!`);
//       return;
//     }
//     if (this[nom] < miqdor) {
//       console.log(`${this.#vaqt()}da ${nom} yetarli emas! Bor: ${this[nom]}ta, so'ralgan: ${miqdor}ta`);
//       return;
//     }
//     this[nom] -= miqdor;
//     console.log(`${this.#vaqt()}da ${miqdor}ta ${nom} sotildi`);
//   }

//   qabul(nom, miqdor) {
//     if (this[nom] === undefined) {
//       console.log(`${this.#vaqt()}da "${nom}" degan mahsulot yo'q!`);
//       return;
//     }
//     this[nom] += miqdor;
//     console.log(`${this.#vaqt()}da ${miqdor}ta ${nom} qabul qilindi`);
//   }
// }

// const shop = new Shop(4, 5, 2);
// shop.qoldiq();
// shop.sotish("non", 3);
// shop.qabul("cola", 4);
// shop.qoldiq();



























// TASK B: 

// Shunday function tuzing, u 1ta string parametrga ega bolsin, hamda osha stringda qatnashgan raqamlarni sonini bizga return qilsin.
// MASALAN countDigits("ad2a54y79wet0sfgb9") 7ni return qiladi.

// @MITASK


// function countNumber(text) {
//     let count = 0;
//     for (let i=0; i < text.length; i++) {
//         if ("1234567890" .includes(text [i])) {
//             count++;
//         }
//     }
//     return count;
// }
//     console.log(countNumber("ad2a54y7ad2a54y7d2a54y79wet0sfgb99wet0sfgb99wet0sfgb9"));





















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