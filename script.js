prompt() — ma'lumotlarni so'rash

let ism = prompt("Ismingizni kiriting:") || "";
let mahsulot = prompt("Mahsulot nomini kiriting:") || "";
let telefon = prompt("Telefon raqamingizni kiriting:") || "";
let soni = Number(prompt("Mahsulot sonini kiriting:"));

ism = ism.trim();

mahsulot = mahsulot.trimStart().trimEnd();

let mahsulotDefis = mahsulot.replace(" ", "-");
let ismPastkiChiziq = ism.replaceAll(" ", "_");
let raqam = Math.floor(Math.random() * 1000) + 1;
let buyurtmaRaqami = String(raqam).padStart(5, "0");
let mahsulotYulduz = mahsulot.padEnd(mahsulot.length + 5, "*");
let qutilar = "📦".repeat(soni);
let ismQismlari = ism.split(" ");


console.log("Buyurtma");
console.log("Buyurtma raqami:", buyurtmaRaqami);
console.log("Ism:", ism);
console.log("Ism (_):", ismPastkiChiziq);
console.log("Ism qismlari:", ismQismlari);
console.log("Telefon:", telefon);
console.log("Mahsulot:", mahsulot);
console.log("Mahsulot (-):", mahsulotDefis);
console.log("Mahsulot (*):", mahsulotYulduz);
console.log("Soni:", soni);
console.log(qutilar);