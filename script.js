// --- 1. Select DOM Elements ---
const userCard = document.getElementById('user-card');
const userImage = document.getElementById('user-image');
const userName = document.getElementById('user-name');
const userEmail = document.getElementById('user-email');
const userPhone = document.getElementById('user-phone');
const userLocation = document.getElementById('user-location');
const generateBtn = document.getElementById('generate-btn');

// --- 2. Define The Fetch Function ---

/**
 * Fetches a random user from the API and updates the UI.
 */
async function fetchUser() {
    // Show loading state
    generateBtn.disabled = true;
    generateBtn.textContent = 'Loading...';
    userCard.classList.remove('loaded'); // Hide card details

    try {
        // Use the fetch API
        const response = await fetch('https://randomuser.me/api');
        
        // Check if the request was successful
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        
        // Parse the JSON response
        const data = await response.json();
        const user = data.results[0]; // Get the first user from the results array

        // --- 3. Update the UI with the new data ---
        displayUser(user);

    } catch (error) {
        // Handle any errors that occurred during the fetch
        console.error('Failed to fetch user:', error);
        userName.textContent = 'Failed to load user';
        userEmail.textContent = 'Please try again.';
        userImage.src = ''; // Clear image
        userPhone.textContent = '';
        userLocation.textContent = '';
    } finally {
        // Re-enable the button whether the fetch succeeded or failed
        generateBtn.disabled = false;
        generateBtn.textContent = 'Get New User';
    }
}

/**
 * Helper function to update the DOM elements with user data.
 * @param {object} user - The user object from the API.
 */
function displayUser(user) {
    // Update the image src
    userImage.src = user.picture.large;
    
    // Update the text content
    userName.textContent = `${user.name.first} ${user.name.last}`;
    userEmail.textContent = user.email;
    userPhone.textContent = user.phone;
    userLocation.textContent = `${user.location.city}, ${user.location.country}`;
    
    // Add 'loaded' class to show the card content
    userCard.classList.add('loaded');
}

// --- 4. Add Event Listener ---
generateBtn.addEventListener('click', fetchUser);

// --- 5. Initial Load ---
// Fetch a user as soon as the page loads
fetchUser();