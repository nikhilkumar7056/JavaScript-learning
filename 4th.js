// function test() {
//     console.log("Function executed");
//     return true;
// }

// console.log(true && test());
// console.log(false || test());

const user = {
    name: {
        city: "karnal"
    }
};
delete user.name.city
const city = user.name?.city;

console.log(city);