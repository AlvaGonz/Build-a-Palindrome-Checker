// Get references to DOM elements with null checks
const textInput = document.getElementById('text-input');
const checkButton = document.getElementById('check-btn');
const resultDiv = document.getElementById('result');
const sliderTrack = document.getElementById('slider-track');

// Verify all required DOM elements exist
if (!textInput || !checkButton || !resultDiv || !sliderTrack) {
    console.error('Required DOM elements not found. Please check your HTML structure.');
    // Prevent script execution if critical elements are missing
    throw new Error('Critical DOM elements missing');
}

// Array of example palindromes for the reference slider
const referencePalindromes = [
    'eye',
    'race car',
    'A man, a plan, a canal. Panama',
    'never odd or even',
    'My age is 0, 0 si ega ym.',
    '0_0 (: /-\\ :) 0-0',
    'madam',
    'level',
    'radar',
    'civic',
    'rotor',
    'refer',
    'deed',
    'noon',
    'mom',
    'dad',
    'pop',
    'wow',
    'bib',
    'bob'
];

// Flag to prevent double initialization
let sliderInitialized = false;

// Function to initialize the reference words slider
function initSlider() {
    // Prevent double initialization
    if (sliderInitialized) {
        console.warn('Slider already initialized. Skipping...');
        return;
    }
    
    // Clear any existing content (defensive programming)
    // Using while loop instead of innerHTML for better security practices
    while (sliderTrack.firstChild) {
        sliderTrack.removeChild(sliderTrack.firstChild);
    }
    
    // Duplicate the array to create seamless infinite loop
    const doubledPalindromes = [...referencePalindromes, ...referencePalindromes];
    
    // Create slider items using textContent to prevent XSS
    doubledPalindromes.forEach(palindrome => {
        const sliderItem = document.createElement('div');
        sliderItem.className = 'slider-item';
        sliderItem.setAttribute('role', 'button');
        sliderItem.setAttribute('tabindex', '0');
        sliderItem.setAttribute('aria-label', `Check if "${palindrome}" is a palindrome`);
        // Use textContent (safe against XSS) instead of innerHTML
        sliderItem.textContent = palindrome;
        
        // Make items clickable to fill the input
        // Using named function for easier cleanup if needed
        sliderItem.addEventListener('click', function handleSliderClick() {
            textInput.value = palindrome;
            checkPalindrome();
        });
        
        // Add keyboard support for accessibility
        sliderItem.addEventListener('keypress', function handleSliderKeypress(event) {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                textInput.value = palindrome;
                checkPalindrome();
            }
        });
        
        sliderTrack.appendChild(sliderItem);
    });
    
    sliderInitialized = true;
}

// Compiled regex for better performance (created once, reused multiple times)
const ALPHANUMERIC_REGEX = /[^a-zA-Z0-9]/g;

// Function to clean the text: removes all non-alphanumeric characters
// and converts everything to lowercase for comparison
function cleanInputString(str) {
    // Validate input type
    if (typeof str !== 'string') {
        // Convert to string if possible, otherwise return empty string
        if (str == null) {
            return '';
        }
        str = String(str);
    }
    
    // Use a regular expression to remove everything that is NOT alphanumeric
    // The g means "global" (search in the entire string)
    // [^a-zA-Z0-9] means "anything that is NOT a letter or number"
    return str.replace(ALPHANUMERIC_REGEX, '').toLowerCase();
}

// Main function to check if a string is a palindrome
function isPalindrome(str) {
    // Clean the input string
    const cleanedStr = cleanInputString(str);
    
    // If after cleaning the string is empty, it's not a palindrome
    if (cleanedStr.length === 0) {
        return false;
    }
    
    // Convert the cleaned string to an array, reverse it, and convert back to string
    const reversedStr = cleanedStr.split('').reverse().join('');
    
    // Compare the cleaned string with its reversed version
    return cleanedStr === reversedStr;
}

// Function to display the result
function displayResult(inputStr, isPal) {
    // Validate input to prevent XSS (even though textContent escapes HTML)
    if (typeof inputStr !== 'string') {
        console.error('Invalid input type for displayResult');
        return;
    }
    
    // Remove previous classes
    resultDiv.classList.remove('success', 'error');
    
    // Use textContent (safe against XSS) - escapes HTML automatically
    // Format the message based on whether it's a palindrome or not
    if (isPal) {
        resultDiv.textContent = `${inputStr} is a palindrome`;
        resultDiv.classList.add('success');
        resultDiv.setAttribute('aria-live', 'polite');
    } else {
        resultDiv.textContent = `${inputStr} is not a palindrome`;
        resultDiv.classList.add('error');
        resultDiv.setAttribute('aria-live', 'polite');
    }
}

// Main function that runs when the button is clicked
function checkPalindrome() {
    try {
        // Validate DOM element exists
        if (!textInput || !resultDiv) {
            throw new Error('Required DOM elements not available');
        }
        
        // Get the input value and remove whitespace from the beginning and end
        const inputValue = textInput.value.trim();
        
        // Validation: If the input is empty, show alert (required by freeCodeCamp tests)
        if (inputValue === '') {
            alert('Please input a value');
            resultDiv.textContent = '';
            resultDiv.classList.remove('success', 'error');
            return;
        }
        
        // Check if it's a palindrome
        const isPal = isPalindrome(inputValue);
        
        // Display the result
        displayResult(inputValue, isPal);
    } catch (error) {
        console.error('Error in checkPalindrome:', error);
        // Graceful degradation: show user-friendly error
        if (resultDiv) {
            resultDiv.textContent = 'An error occurred. Please refresh the page.';
            resultDiv.classList.add('error');
        }
    }
}

// Add event listener to the button to execute the function on click
checkButton.addEventListener('click', checkPalindrome);

// Optional: Also allow checking by pressing Enter in the input
textInput.addEventListener('keypress', function(event) {
    // If Enter is pressed
    if (event.key === 'Enter') {
        checkPalindrome();
    }
});

// Initialize the slider when the page loads
initSlider();


