// Exercise #4: Displaying Restaurant Name
let restaurants = ["KFC", "MOMO PARADISE", "Nabezo"];
let newRestaurants = [];
const newRes = "Restaurant Name:";
// Start coding here
for (let Rest of restaurants) {
  newRestaurants.push(`${newRes} ${Rest}`);
}
console.log(newRestaurants);

// for (let inRes of restaurants) {
//   newRestaurants.push(`${newRes} ${inRes}`);
// }

// console.log(newRestaurants);
