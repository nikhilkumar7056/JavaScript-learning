// let age = 22;
// console.log(typeof age)
// age = "hello"
// console.log(typeof age)
// age = true
// console.log(typeof age)

// const first = "Nikhil"
// const last = "kumar"
// const full = first + " " + last;
// console.log(full);
// console.log(`My name is ${full} and I am ${age} years old.`)
// console.log(full.length)

// console.log(-0);
// console.log(+0)
// console.log(10/0)
// console.log(-10/0)
// console.log(0/0)

// console.log(0.1+0.2);

// console.log(Number.MAX_SAFE_INTEGER);
// console.log(9007199254740991 + 1)
// console.log(9007199254740991 + 2)
// console.log(9007199254740991 + 3)
// console.log(9007199254740991 + 4)
// console.log(9007199254740991 + 5)
// console.log(9007199254740991 + 6)
// console.log(9007199254740991 + 7)
// console.log(9007199254740991 + 8)
// console.log(9007199254740991 + 9)
// console.log(9007199254740991 + 10)

// console.log(typeof null)

// const a = Symbol("id");
// const b = Symbol("id");
// console.log(a == b)
// console.log(a === b)

// const userId = Symbol("id");
// const otherId = Symbol("id")
// const user = {
//     name: "Nikhil",
//     [userId]: 101,
//     [otherId]: 112
// }
// console.log(user.name);
// console.log(user[userId]);
// console.log(user[otherId]);

// const a = Symbol.for("user");
// const b = Symbol.for('user');
// console.log(a[userId]);
// console.log(b[otherId]);

const today = new Date();

console.log(today);
console.log(today.getFullYear());
console.log(today.getHours());
console.log(today.getDate());