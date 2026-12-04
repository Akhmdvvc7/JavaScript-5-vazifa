// =========================================== 1 ============================================

// For1. k va n butun sonlari berilgan (n > 0). k sonini n marta chiqaruvchi
// programma tuzilsin.

// const k = +prompt("k ni kiriting:");
// const n = +prompt("n ni kiriting:");

// for (let i = 1; i <= n; i++) {
//   console.log(k);
// }

// =========================================== 2 ============================================

// For2. Bir kg konfetning narxi berilgan (haqiqiy son). 0.1, 0.2, …, 0.9, 1 kg
// konfetni narxini chiqaruvchi programma tuzilsin.

// const narx = +prompt("1 kg konfet narxi:");

// for (let i = 1; i <= 10; i++) {
//   console.log(i / 10 + " kg:", (narx * i) / 10);
// }

// =========================================== 3 ============================================

// For3. n butun soni berilgan (n > 0). Quyidagi yig'indini hisoblovchi programma
// tuzilsin.
// S = n^2 +(n+1)^2+(n+2)^2 + ... +(2*n)^2

// const n = +prompt("n ni kiriting:");
// let s = 0;

// for (let i = n; i <= 2 * n; i++) {
//   s += i ** 2;
// }

// console.log("S =", s);

// =========================================== 4 ============================================

// For4. N butun soni berilgan. Quyidagi yig'indini chiqaruvchi programma tuzilsin.
// 1^N+2^(N-1) + ...+ N^1
// Input: N = 5;
// 1 ^ 5 + 2 ^ 4 + 3 ^ 3 + 4 ^ 2 + 5 ^ 1
// Output: 65

// const N = +prompt("N ni kiriting:");
// let s = 0;

// for (let i = 1; i <= N; i++) {
//   s += i ** (N - i + 1);
// }

// console.log("Natija:", s);

// =========================================== 5 ============================================

// For5. A va B butun soni berilgan (A < B). A va B sonlari orasidagi barcha butun
// sonlarni chiqaruvchi programma tuzilsin. Bunda har bir son o'zining qiymaticha
// chiqarilsin. Ya'ni 3 soni 3 marta chiqariladi.

// const A = +prompt("A:");
// const B = +prompt("B:");

// for (let i = A; i <= B; i++) {
//   for (let j = 1; j <= i; j++) {
//     console.log(i);
//   }
// }

// =========================================== 6 ============================================

// For6. Sonning bo’luvchilarini topish;

// const n = +prompt("Sonni kiriting:");

// for (let i = 1; i <= n; i++) {
//   if (n % i === 0) {
//     console.log(i);
//   }
// }

// =========================================== 7 ============================================

// For7. a va b butun sonlari berilgan (a < b). a va b sonlari orasidagi barcha butun
// sonlarni (a va b ni ham) chiqaruvchi va chiqarilgan sonlar sonini chiqaruvchi
// programma tuzilsin. (a va b xam chiqarilsin).

// const a = +prompt("a:");
// const b = +prompt("b:");
// let soni = 0;

// for (let i = a; i <= b; i++) {
//   console.log(i);
//   soni++;
// }

// console.log("Sonlar soni:", soni);

// =========================================== 8 ============================================

// For8. a va b butun sonlari berilgan (a < b). a va b sonlari orasidagi barcha butun
// sonlarni (a va b dan tashqari) kamayish tartibida chiqaruvchi va chiqarilgan sonlar
// sonini chiqaruvchi progma tuzilsin.

//  const a = +prompt("a:");
// const b = +prompt("b:");
// let soni = 0;

// for (let i = b - 1; i > a; i--) {
//   console.log(i);
//   soni++;
// }

// console.log("Sonlar soni:", soni);

// =========================================== 9 ============================================

// For9. Bir kg konfetning narxi berilgan (haqiqiy son). 1, 2, 10 kg konfetni narxini
// chiqaruvchi programma tuzilsin.

// const narx = +prompt("1 kg konfet narxi:");

// for (let kg = 1; kg <= 10; kg++) {
//   console.log(kg + " kg:", narx * kg);
// }

// =========================================== 10 ============================================

// For10. Bir kg konfetning narxi berilgan (haqiqiy son). 1.2, 1.4, ..., 2 kg konfetni
// narxini chiqaruvchi programma tuzilsin.

// const narx = +prompt("1 kg konfet narxi:");

// for (let i = 12; i <= 20; i += 2) {
//   console.log(i / 10 + " kg:", narx * i / 10);
// }

// =========================================== 11 ============================================

// For11. a va b butun sonlari berilgan (a < b). a dan b gacha bo'lgan barcha butun
// sonlar yig'indisini chiqaruvchi programma tuzilsin.

// const a = +prompt("a:");
// const b = +prompt("b:");
// let yigindi = 0;

// for (let i = a; i <= b; i++) {
//   yigindi += i;
// }

// console.log("Yig'indi:", yigindi);

// =========================================== 12 ============================================

// For12. a va b butun sonlari berilgan (a < b). a dan b gacha bo'lgan barcha butun
// sonlar ko'paytmasini chiqaruvchi programma tuzilsin.

// const a = +prompt("a:");
// const b = +prompt("b:");
// let kopaytma = 1;

// for (let i = a; i <= b; i++) {
//   kopaytma *= i;
// }

// console.log("Ko'paytma:", kopaytma);

// =========================================== 13 ============================================

// For13. a va b butun sonlari berilgan (a < b). a dan b gacha bo'lgan barcha butun
// sonlar kvadratlarining yig'indisini chiqaruvchi programma tuzilsin.

// const a = +prompt("a:");
// const b = +prompt("b:");
// let yigindi = 0;

// for (let i = a; i <= b; i++) {
//   yigindi += i ** 2;
// }

// console.log("Kvadratlar yig'indisi:", yigindi);

// =========================================== 14 ============================================

// For14. n butun soni berilgan (n > 0). Quyidagi yig'indini hisoblovchi programma
// tuzilsin. S=1+1/2+1/3+...+1/n

// const n = +prompt("n:");
// let s = 0;

// for (let i = 1; i <= n; i++) {
//   s += 1 / i;
// }

// console.log("S =", s);

// =========================================== 15 ============================================

// For15. n butun soni berilgan (n > 0). Quyidagi ko'paytmani hisoblovchi programma
// tuzilsin. S=1.1*1.2* 1.3*... *n

// const n = +prompt("n:");
// let s = 1;

// for (let i = 1; i <= n; i++) {
//   s *= (10 + i) / 10;
// }

// console.log("S =", s);

// =========================================== 16 ============================================

// For16. n butun soni berilgan (n > 0). Shu sonning kvadratini quyidagi formula
// asosida hisoblovchi programma tuzilsin.
// n^2=1+3+5+... + (2*n-1)

// const n = +prompt("n:");
// let kvadrat = 0;

// for (let i = 1; i <= n; i++) {
//   kvadrat += 2 * i - 1;
//   console.log(i + " ning kvadrati:", kvadrat);
// }

// =========================================== 17 ============================================

// For17. n butun soni va a haqiqiy soni berilgan (n > 0). a ning n - darajasini
// aniqlovchi programma tuzilsin.
// a^n=a*a*a...a;

// const a = +prompt("a:");
// const n = +prompt("n:");
// let natija = 1;

// for (let i = 1; i <= n; i++) {
//   natija *= a;
// }

// console.log(a + " ning " + n + "-darajasi:", natija);

// =========================================== 18 ============================================

// For18. n butun soni va a haqiqiy soni berilgan (n > 0). Bir sikldan foydalanib a
// ning 1 dan n gacha bo'lgan barcha darajalarini chiqaruvchi programma tuzilsin

// const a = +prompt("a:");
// const n = +prompt("n:");
// let daraja = 1;

// for (let i = 1; i <= n; i++) {
//   daraja *= a;
//   console.log(a + "^" + i + " =", daraja);
// }

// =========================================== 19 ============================================

// For19. n butun soni va a haqiqiy soni berilgan (n > 0). Bir sikldan foydalanib
// quyidagi a ning 1 dan n gacha bo'lgan barcha darajalarini chiqaruvchi va yig'indini
// hisoblovchi programma tuzilsin.
// S = 1+a^1+a^2 + a^3 + ... a^n

// const a = +prompt("a:");
// const n = +prompt("n:");
// let daraja = 1;
// let s = 1;

// for (let i = 1; i <= n; i++) {
//   daraja *= a;
//   s += daraja;
//   console.log(a + "^" + i + " =", daraja);
// }

// console.log("S =", s);

// =========================================== 20 ============================================

// For20. n butun soni berilgan (n > 0). Bir sikldan foydalangan holda quyidagi
// yig'indini hisoblovchi programma tuzilsin.
// S = 1! + 2! + 3! + ... + n!

// const n = +prompt("n:");
// let faktorial = 1;
// let s = 0;

// for (let i = 1; i <= n; i++) {
//   faktorial *= i;
//   s += faktorial;
// }

// console.log("S =", s);

// =========================================== 21 ============================================

// For21. N va K butun sonlari berilgan. Quyidagi yig'indini chiqaruvchi programma
// tuzilsin.
// S = 1^K + 2^K + ... + N^K

// const N = +prompt("N:");
// const K = +prompt("K:");
// let s = 0;

// for (let i = 1; i <= N; i++) {
//   s += i ** K;
// }

// console.log("S =", s);

// =========================================== 22 ============================================

// For22. N butun soni berilgan. Quyidagi yig'indini chiqaruvchi programma tuzilsin.
// S = 1^1 + 2^2 + … + N^N

// const N = +prompt("N:");
// let s = 0;

// for (let i = 1; i <= N; i++) {
//   s += i ** i;
// }

// console.log("S =", s);

// =========================================== 23 ============================================

// For23. A va B butun soni berilgan (A < B). A va B sonlari orasidagi barcha butun
// sonlarni chiqaruvchi programma tuzilsin. Bunda A soni 1 marta, (A + 1) soni 2
// marta chiqariladi va xokazo

// const A = +prompt("A:");
// const B = +prompt("B:");

// for (let i = A; i <= B; i++) {
//   for (let j = 1; j <= i - A + 1; j++) {
//     console.log(i);
//   }
// }

// =========================================== 24 ============================================

// For24. Sonning barcha bo’luvchilarini, ularning sonini va yig’indisini chiqaruvchi
// dastur tuzing.

// const n = +prompt("Sonni kiriting:");
// let soni = 0;
// let yigindi = 0;

// for (let i = 1; i <= n; i++) {
//   if (n % i === 0) {
//     console.log(i);
//     soni++;
//     yigindi += i;
//   }
// }

// console.log("Bo'luvchilar soni:", soni);
// console.log("Bo'luvchilar yig'indisi:", yigindi);

// =========================================== 25 ============================================

// For25. n butun soni berilgan (n > 1). N sonini tub yoki tub emasligini aniqlovchi
// programma tuzilsin.

// const n = +prompt("n (n > 1):");
// let tub = true;

// for (let i = 2; i < n; i++) {
//   if (n % i === 0) {
//     tub = false;
//   }
// }

// if (tub) {
//   console.log(n + " tub son");
// } else {
//   console.log(n + " tub son emas");
// }

// =========================================== 26 ============================================

// For26. Sonlarni quyidagi tartibda chiqaruvchi dastur tuzing. N = 5 bo’lganda,
// 1
// 1 2
// 1 2 3
// 1 2 3 4
// 1 2 3 4 5

// const N = +prompt("N:");

// for (let i = 1; i <= N; i++) {
//   let qator = "";
//   for (let j = 1; j <= i; j++) {
//     qator += j + " ";
//   }
//   console.log(qator);
// }
