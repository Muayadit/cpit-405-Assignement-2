const userCard = document.getElementById('user-card');
const userImage = document.getElementById('user-image');
const userName = document.getElementById('user-name');
const userEmail = document.getElementById('user-email');
const userPhone = document.getElementById('user-phone');
const userLocation = document.getElementById('user-location');
const generateBtn = document.getElementById('generate-btn');

async function fetchUser() {
    generateBtn.disabled = true;
    generateBtn.textContent = 'Loading...';
    userCard.classList.remove('loaded'); 

    try {
        const response = await fetch('https://randomuser.me/api?gender=male');

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();
        const user = data.results[0]; 
        displayUser(user);

    } catch (error) {
        console.error('Failed to fetch user:', error);
        userName.textContent = 'Failed to load user';
        userEmail.textContent = 'Please try again.';
        userImage.src = ''; 
        userPhone.textContent = '';
        userLocation.textContent = '';
    } finally {
        generateBtn.disabled = false;
        generateBtn.textContent = 'Get New User';
    }
}

function displayUser(user) {
    userImage.src = user.picture.large;

    userName.textContent = `${user.name.first} ${user.name.last}`;
    userEmail.textContent = user.email;
    userPhone.textContent = user.phone;
    userLocation.textContent = `${user.location.city}, ${user.location.country}`;

    userCard.classList.add('loaded');
}

generateBtn.addEventListener('click', fetchUser);

fetchUser();