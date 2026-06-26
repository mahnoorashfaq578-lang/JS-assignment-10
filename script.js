//string
// 1.
var firstName = prompt("Enter your first name");
var lastName = prompt("Enter your last name");
var fullName = firstName + " " + lastName;
alert("Hello " + fullName);

// 2.
var mobile = prompt("Enter your favourite mobile phone model");
document.write("My favourite phone is: " + mobile + "<br><br>");
document.write("Length of string " + mobile.length + "<hr>");

// 3.
var country = "Pakistan";
document.write("String: " + country + "<br>");
document.write("Index of 'n' : " + country.indexOf("n") + "<hr>");

// 4.
var text = "Hello World";
document.write("String: " + text + "<br>");
document.write("Last index of 'l' : " + text.lastIndexOf("l") + "<hr>");

// 5.
var country = "Pakistan";
document.write("String: " + country + "<br>");
document.write("Character at index 3 : " + country.charAt(3) + "<hr>");

// 6.
var firstName = prompt("Enter your first name");
var lastName = prompt("Enter your last name");
var fullName = firstName.concat(" ", lastName);
 alert("Hello " + fullName + "<hr>");

//  7.
var city = "Hyderabad";
var newCity = city.replace("Hyder" , "Islam");
document.write("City: " + city + "<br>");
document.write("After replacement: " + newCity + "<hr>");
// 8.
var message = "Ali and Sami are best friends. They play cricket and football together.";
 var newMessage = message.replace(/and/gi , "&");
document.write("Before : " + message + "<br><br>");
document.write("After : " + newMessage + "<hr>");
// 9.
var str = "472";
var num = Number(str);
document.write("Value : " + str + "<br>");
document.write("Type : " + typeof str + "<br><br>");
document.write("Value : " + num + "<br>");
document.write("Type : " + typeof num + "<hr>");

// 10.
var userInput = prompt("Enter any text");
document.write("User Input : " + userInput + "<br>");
document.write("Upper Case : " + userInput.toUpperCase() + "<hr>");

// 11.
var userInput = prompt("Enter any text");
var titleCase = userInput.charAt(0).toUpperCase() + userInput.slice(1).toLowerCase();
document.write("User Input : " + userInput + "<br>");
document.write("titleCase : " + titleCase + "<hr>");

// 12.
var num = 35.36;
var str = num.toString();
var result = str.replace("." , "");
document.write("Number : " + num + "<br>");
document.write("Number : " + result + "<hr>");

// 13.
var username = prompt("Enter your username:");
var isValid = true;
for (var i = 0; i < username.length; i++) {
    var code = username.charCodeAt(i);
    if (code === 33 || code === 44 || code === 46 || code === 64) {
        isValid = false;
        break;
    }
}
if (isValid) {
    alert("Valid Username");
} else {
    alert("Please enter a valid username");
}

// 14.
var A = ["cake", "apple pie", "cookie", "chips", "patties"];
var userInput = prompt("Welcome to Mahnoor's Bakery. What do you want to order?");
var itemFound = false;
for (var i = 0; i < A.length; i++) {
    if (A[i].toLowerCase() === userInput.toLowerCase()) {
        itemFound = true;
        break;
    }
}
if (itemFound) {
    alert(userInput + " is available in our bakery");
} else {
    alert("We are sorry. " + userInput + " is not available in our bakery");
}

// // 15.
var password = prompt("Enter your password:");
var alphabet = false;
var number = false;
// Check first character is not a number
var firstCode = password.charCodeAt(0);
if (firstCode >= 48 && firstCode <= 57) {
    alert("Password should not start with a number. Please enter a valid password.");
}
else if (password.length < 6) {
    alert("Password must be at least 6 characters long.");
}
else {
    for (var i = 0; i < password.length; i++) {
        var code = password.charCodeAt(i);
        // Check for alphabets (A-Z, a-z)
        if ((code >= 65 && code <= 90) || (code >= 97 && code <= 122)) {
            alphabet= true;
        }
        // Check for numbers (0-9)
        if (code >= 48 && code <= 57) {
            number = true;
        }
    }
    if (alphabet && number) {
        alert("Valid Password");
    } else {
        alert("Please enter a valid password");
    }
}

//  16.
var university = "University of Karachi";
var arr = university.split("");
for (var i = 0; i < arr.length; i++){
    document.write(arr[i] + "<br>");
}
document.write("<hr>");

// 17.
var text = prompt("Enter your name");
var lastChar = text[text.length-1];
alert("last character is: " + lastChar);

//  18.
var text = "The quick brown fox jumps over the lazy dog";
text = text.toLowerCase();
var words = text.split(" ");
var count = 0;
for (var i = 0; i < words.length; i++){
    if(words[i] === "the"){
        count++;
    }
}
document.write("Count of 'the' : " + count);