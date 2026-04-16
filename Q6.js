/*
Create an object called myProfile with at least 4 properties: name, age, country, and hobby. 
Then write a function displayProfile(person) that logs a sentence describing the person using their 
properties.
*/

const myProfile = {
    name: "Caleb",
    age: 27,
    country : "Nigeria",
    hobby: "Programming",
};

function displayProfile(person) {
    return `My name is ${person.name}, am from ${person.country}, I'm ${person.age} years old and I love ${person.hobby}.`;
}
console.log(displayProfile(myProfile));

