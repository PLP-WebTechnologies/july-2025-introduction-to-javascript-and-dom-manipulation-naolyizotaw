// Part 1: JavaScript Basics - Variables, Conditionals, and User Input

// Function to check age eligibility
function checkAge() {
    // Get user input
    const ageInput = document.getElementById('userAge');
    const age = parseInt(ageInput.value);
    const resultElement = document.getElementById('ageResult');
    
    // Validate input
    if (isNaN(age)) {
        resultElement.textContent = 'Please enter a valid age.';
        resultElement.style.color = '#ef476f';
        return;
    }
    
    // Conditional logic
    if (age < 0) {
        resultElement.textContent = 'Age cannot be negative.';
        resultElement.style.color = '#ef476f';
    } else if (age < 13) {
        resultElement.textContent = 'You are too young for this site.';
        resultElement.style.color = '#ffd166';
    } else if (age < 18) {
        resultElement.textContent = 'You need parental permission.';
        resultElement.style.color = '#ffd166';
    } else if (age < 100) {
        resultElement.textContent = 'You are eligible! Welcome!';
        resultElement.style.color = '#06d6a0';
    } else {
        resultElement.textContent = 'Please enter a valid age.';
        resultElement.style.color = '#ef476f';
    }
}

// Function to check number properties
function checkNumber() {
    const numberInput = document.getElementById('numberInput');
    const number = parseFloat(numberInput.value);
    const resultElement = document.getElementById('numberResult');
    
    if (isNaN(number)) {
        resultElement.textContent = 'Please enter a valid number.';
        resultElement.style.color = '#ef476f';
        return;
    }
    
    let resultText = '';
    
    // Check if number is positive, negative, or zero
    if (number > 0) {
        resultText += 'Positive, ';
    } else if (number < 0) {
        resultText += 'Negative, ';
    } else {
        resultText += 'Zero, ';
    }
    
    // Check if number is integer or float
    if (Number.isInteger(number)) {
        resultText += 'Integer, ';
    } else {
        resultText += 'Float, ';
    }
    
    // Check if number is even or odd
    if (Number.isInteger(number)) {
        if (number % 2 === 0) {
            resultText += 'Even';
        } else {
            resultText += 'Odd';
        }
    } else {
        resultText += 'Not an integer (no even/odd)';
    }
    
    resultElement.textContent = `The number ${number} is: ${resultText}`;
    resultElement.style.color = '#06d6a0';
}

// Part 2: JavaScript Functions - Reusable blocks of code

// Function to calculate area of a rectangle
function calculateArea() {
    const widthInput = document.getElementById('width');
    const heightInput = document.getElementById('height');
    const resultElement = document.getElementById('areaResult');
    
    const width = parseFloat(widthInput.value);
    const height = parseFloat(heightInput.value);
    
    if (isNaN(width) || isNaN(height) || width <= 0 || height <= 0) {
        resultElement.textContent = 'Please enter valid positive numbers for width and height.';
        resultElement.style.color = '#ef476f';
        return;
    }
    
    // Calculate area using a function expression
    const calculate = function(w, h) {
        return w * h;
    };
    
    const area = calculate(width, height);
    resultElement.textContent = `The area of the rectangle is: ${area}`;
    resultElement.style.color = '#06d6a0';
}

// Function to format text based on selection
function formatText() {
    const textInput = document.getElementById('textInput');
    const formatOption = document.getElementById('formatOption');
    const resultElement = document.getElementById('formatResult');
    
    const text = textInput.value;
    
    if (!text.trim()) {
        resultElement.textContent = 'Please enter some text.';
        resultElement.style.color = '#ef476f';
        return;
    }
    
    let formattedText;
    
    // Use a switch statement to handle different formatting options
    switch (formatOption.value) {
        case 'uppercase':
            formattedText = text.toUpperCase();
            break;
        case 'lowercase':
            formattedText = text.toLowerCase();
            break;
        case 'capitalize':
            formattedText = text.replace(/\b\w/g, char => char.toUpperCase());
            break;
        default:
            formattedText = text;
    }
    
    resultElement.textContent = `Formatted text: ${formattedText}`;
    resultElement.style.color = '#06d6a0';
}

// Part 3: JavaScript Loops - Repetition and iteration

// Function to generate multiplication table using a for loop
function generateTable() {
    const multiplierInput = document.getElementById('multiplier');
    const resultElement = document.getElementById('tableResult');
    
    const multiplier = parseInt(multiplierInput.value);
    
    if (isNaN(multiplier) || multiplier < 1 || multiplier > 10) {
        resultElement.innerHTML = 'Please enter a number between 1 and 10.';
        resultElement.style.color = '#ef476f';
        return;
    }
    
    let tableHTML = '<h4>Multiplication Table:</h4>';
    tableHTML += '<ul>';
    
    // For loop to generate the table
    for (let i = 1; i <= 10; i++) {
        const product = multiplier * i;
        tableHTML += `<li>${multiplier} × ${i} = ${product}</li>`;
    }
    
    tableHTML += '</ul>';
    resultElement.innerHTML = tableHTML;
    resultElement.style.color = '#06d6a0';
}

// Function to start a countdown using a while loop
function startCountdown() {
    const countdownInput = document.getElementById('countdownNumber');
    const resultElement = document.getElementById('countdownResult');
    
    let seconds = parseInt(countdownInput.value);
    
    if (isNaN(seconds) || seconds < 1 || seconds > 10) {
        resultElement.innerHTML = 'Please enter a number between 1 and 10.';
        resultElement.style.color = '#ef476f';
        return;
    }
    
    resultElement.innerHTML = '<h4>Countdown:</h4>';
    
    // Use setInterval for the countdown effect
    const countdownInterval = setInterval(() => {
        if (seconds > 0) {
            resultElement.innerHTML += `<p>${seconds}...</p>`;
            seconds--;
        } else {
            resultElement.innerHTML += '<p>Liftoff! 🚀</p>';
            clearInterval(countdownInterval);
        }
    }, 1000);
}

// Part 4: DOM Manipulation - Interacting with the webpage

// Function to toggle between light and dark themes
function toggleTheme() {
    const body = document.body;
    const themeStatus = document.getElementById('themeStatus');
    
    body.classList.toggle('light-theme');
    
    if (body.classList.contains('light-theme')) {
        themeStatus.textContent = 'Light';
    } else {
        themeStatus.textContent = 'Dark';
    }
}

// Function to add items to a dynamic list
function addToList() {
    const listItemInput = document.getElementById('listItem');
    const dynamicList = document.getElementById('dynamicList');
    
    const itemText = listItemInput.value.trim();
    
    if (!itemText) {
        alert('Please enter an item to add to the list.');
        return;
    }
    
    // Create new list item
    const newItem = document.createElement('li');
    newItem.textContent = itemText;
    
    // Add click event to remove item
    newItem.addEventListener('click', function() {
        this.remove();
    });
    
    // Add the new item to the list
    dynamicList.appendChild(newItem);
    
    // Clear the input
    listItemInput.value = '';
}

// Function to clear the dynamic list
function clearList() {
    const dynamicList = document.getElementById('dynamicList');
    dynamicList.innerHTML = '';
}

// Function to toggle element visibility
function toggleElement() {
    const secretMessage = document.getElementById('secretMessage');
    secretMessage.classList.toggle('hidden');
}

// Initialize the page with some default values
document.addEventListener('DOMContentLoaded', function() {
    // Set some default values for demonstration
    document.getElementById('userAge').value = 25;
    document.getElementById('numberInput').value = 42;
    document.getElementById('width').value = 10;
    document.getElementById('height').value = 5;
    document.getElementById('textInput').value = 'hello world';
    document.getElementById('multiplier').value = 5;
    document.getElementById('countdownNumber').value = 5;
});