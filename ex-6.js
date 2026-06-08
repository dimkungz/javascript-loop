// Exercise #6: Reverse the String
let companyName = "TechUp Thailand";
let reversedCompanyName = "";

// Start coding here
let arr = [];
for(let letter of companyName){
    arr.unshift(letter);
}

for(let letter of arr){
    reversedCompanyName += letter;
}
console.log(reversedCompanyName);
