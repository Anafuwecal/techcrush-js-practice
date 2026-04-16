/*
Write a function formatName(firstName, lastName) that trims extra spaces from both inputs and returns 
the full name in this exact format: 'LASTNAME, Firstname'.

Test: formatName('  esther  ', '  ogbu  ') should return 'OGBU, Esther'
*/

function formatName(firstName, lastName) {
    const trimFirst = firstName.trim();
    const trimLast = lastName.trim();

    const formattedLast = trimLast.toUpperCase();
    const formattedFirst = trimFirst.charAt(0).toUpperCase() + trimFirst.slice(1).toLowerCase();

    return `${formattedLast}, ${formattedFirst}`;
}

console.log(formatName('  esther  ', '  ogbu  '));