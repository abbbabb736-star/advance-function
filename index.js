//               KANSPEKT                  //

//
//
//

// MAVZU: LEXICAL ENVIRONMENT VA CLOSURE (JS)

// 1. LEXICAL ENVIRONMENT (LEKSIK MUHIT)
// Lexical Environment — bu JavaScript dvigateli o‘zgaruvchilar
// va funksiyalarni qayerda saqlashini va ularga qanday murojaat
//  qilishini belgilaydigan ichki mexanizm.
//  Har safar kod bloki yoki funksiya ishga tushganda yangi
//  muhit yaratiladi. U ikki qismdan iborat:
// - Environment Record: Lokal o'zgaruvchilar va funksiyalar
// saqlanadigan joy.
// - Outer Reference: Tashqi muhitga havola (Scope Chain asosi).

// 2. CLOSURE (YOPIQ MUHIT)
// Closure — bu funksiyaning o'zi yaratilgan muhitni (Lexical Environment)
//  "eslab qolish" xususiyati. Funksiya tashqi muhit tugatilgandan keyin ham
//  o'sha muhitdagi o'zgaruvchilarga murojaat qila olishidir.

// 3. KOD NAMUNALARI:

// // Oddiy Closure misoli
// function salomBeruvchi() {
//   let ism = "Laziz";
//   return function() {
//     console.log("Salom, " + ism);
//   };
// }
// const salom = salomBeruvchi();
// salom(); // Natija: Salom, Laziz

// // Counter misoli (State saqlash)
// function counterYasa() {
//   let count = 0;
//   return function() {
//     count++;
//     return count;
//   };
// }
// const myCounter = counterYasa();
// console.log(myCounter()); // 1
// console.log(myCounter()); // 2

// 4. CLOSURE NIMA UCHUN KERAK?
// - Data Privacy: O'zgaruvchilarni tashqi dunyodan yashirish (Inkapsulyatsiya).
// - State Management: Funksiya ishlatilishi orasida ma'lumotlarni saqlab qolish.
// - Callback va Event Listenerlar bilan ishlashda muhitni yo'qotmaslik.

// 5. XULOSA
// Lexical Environment bu texnik "quti", Closure esa o'sha qutining ichidagi
//  ma'lumotlarni o'zi bilan olib yuradigan funksiyadir.

//
//
//
//
//
//

// MAVZU: EXECUTION CONTEXT (IJRO MUHITI)

// 1. EXECUTION CONTEXT NIMA?
// Execution Context — bu JavaScript kodi bajarilayotgan
// muhitni belgilovchi maxsus "konteyner". Kod qanday tartibda
// bajarilishi, o'zgaruvchilar va 'this' kalit so'zi qanday qiymat
//  olishi aynan shu muhitga bog'liq.

// 2. EXECUTION CONTEXT TURLARI:
// - Global Execution Context (GEC): Dastur ishga tushishi bilan
//  yaratiladigan asosiy muhit. Bitta dasturda faqat bitta GEC bo'ladi.
// - Function Execution Context (FEC): Har safar funksiya
// chaqirilganda (invoked) u uchun alohida muhit yaratiladi.
// - Eval Execution Context: eval() funksiyasi ichidagi
// kod uchun yaratiladi (kam ishlatiladi).

// 3. IJRO BOSQIChLARI (PHASES):
// Har bir Execution Context ikki bosqichda ishlaydi:

// A) Creation Phase (Yaratilish bosqichi):
// - Memory Heap: O'zgaruvchilar va funksiyalar uchun joy ajratiladi.
// - Hoisting: O'zgaruvchilar (var) 'undefined'
//  qiymatini oladi, funksiyalar to'liq xotiraga yuklanadi.
// - Scope Chain: Tashqi muhitga havolalar o'rnatiladi.
// - This Binding: 'this' kalit so'ziga qiymat biriktiriladi.

// B) Execution Phase (Bajarilish bosqichi):
// - Kod qatirma-qator o'qiladi va bajariladi.
// - O'zgaruvchilarga haqiqiy qiymatlar biriktiriladi.

// 4. CALL STACK (IJRO STEKI):
// JS "Single-threaded" bo'lgani uchun bir vaqtning
//  o'zida faqat bitta ishni bajaradi. Call Stack qaysi
//  Execution Context hozir bajarilayotganini kuzatib boradi:
// - GEC har doim stekning eng pastida bo'ladi.
// - Funksiya chaqirilsa, uning FEC'i stekning tepasiga qo'shiladi (Push).
// - Funksiya tugasa, u stekdan chiqarib tashlanadi (Pop).

// 5. KOD MISOLI:
// let a = 10;
// function birinchi() {
//   let b = 20;
//   ikkinchi();
// }
// function ikkinchi() {
//   let c = 30;
//   console.log(a + b + c);
// }
// birinchi();

// // Stek tartibi: Global -> birinchi() -> ikkinchi()

//
//
//
//

// MAVZU: SCOPING, HOISTING VA TDZ (TEMPORAL DEAD ZONE)

// 1. SCOPING (KO'RINISh SOHASI)
// Scoping — bu o'zgaruvchi va funksiyalarning kodning qaysi
// qismida "ko'rinishi" yoki foydalanish mumkinligini belgilaydi.
// Turlari:
// - Global Scope: Kodning istalgan joyidan murojaat qilish mumkin.
// - Function Scope: Faqat funksiya ichida mavjud bo'ladi (var, let, const).
// - Block Scope: Faqat { } qavslar ichida mavjud bo'ladi (faqat let va const).

// 2. HOISTING (YUQORIGA KO'TARISH)
// Hoisting — JavaScript kodni bajarishdan oldin (Creation Phase)
//  o'zgaruvchilar va funksiya e'lonlarini xotiraga yuklab, kodning
// yuqori qismiga "ko'tarib" qo'yishidir.
// - var: Ko'tariladi va "undefined" qiymatini oladi.
// - let va const: Ko'tariladi, lekin ularga qiymat
//  berilmaguncha (initialization) ishlatib bo'lmaydi.
// - Funksiyalar (Declaration): To'liq ko'tariladi,
//  e'lon qilinishidan oldin ham chaqirish mumkin.

// 3. TDZ (TEMPORAL DEAD ZONE - VAQTINCHALIK O'LIK HUDUD)
// TDZ — bu let va const o'zgaruvchilari e'lon qilingan
//  qatorgacha bo'lgan masofadir. O'zgaruvchi xotirada joy
//  ajratilgan bo'lsa-da, u hali "ishga tushirilmagan" bo'ladi.
// TDZ ichida o'zgaruvchiga murojaat qilish "ReferenceError" xatosini beradi.

// 4. AMALIY MISOL:

// console.log(a); // undefined (Hoisting tufayli)
// var a = 5;

// // console.log(b); // ReferenceError (TDZ ichida)
// let b = 10; // Shu qatordan keyin TDZ tugaydi

// funksiya(); // "Ishladi" (Function declaration to'liq ko'tariladi)
// function funksiya() {
//   console.log("Ishladi");
// }

//
//
//
//
//
//
//
//
//
//

//                  MISOLLAR                    //

//
// function createValidator(pass) {
//     return function(word) {
//         return word === pass;
//     };
// }

// const check = createValidator("olma123");
// console.log(check("anor"));
// console.log(check("olma123"));

// function createLimitedCall(fn, limit) {
//   let count = 0;
//   return function () {
//     if (count < limit) {
//       count++;
//       return fn();
//     } else {
//       return "Limit tugadi";
//     }
//   };
// }

// const hello = () => "Salom!";
// const limitedHello = createLimitedCall(hello, 2);

// console.log(limitedHello());
// console.log(limitedHello());
// console.log(limitedHello());

// function createAverage() {
//     let sum = 0;
//     let count = 0;
//     return function(num) {
//         sum += num;
//         count++;
//         return sum / count;
//     };
// }

// const average = createAverage();
// console.log(average(10));
// console.log(average(20));
