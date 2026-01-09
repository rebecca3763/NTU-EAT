// Simple client-side helpers
function validateOrder() {
    const name = document.getElementById('cust_name').value.trim();
    const email = document.getElementById('cust_email').value.trim();
    const items = document.getElementById('menu_items').value.trim();
    if (!name || !email || !items) {
        alert('Please fill required fields');
        return false;
    }
    
    return true;
}

function validateStatus() {
    const id = document.getElementById('order_id').value.trim();
    if (!id) {
        alert('Enter Order ID');
        return false;
    }
    return true;
}

// List of image paths in our public folder
const imagePaths = [
    "images/nasi_padang.png",        
    "images/mini_wok.png",
    "images/muslim_food.png",
    "images/goMakan.png",
    "images/Fish_Soup.png",
    "images/fruit.png",
    "images/Hot_And_Cold_drinks.png",
    "images/sandwich.png",
    "images/westernFood.png",
];

// Function to add images to menu items dynamically
function addImagesToMenu() {
    // Get all the menu items
    const menuItems = document.querySelectorAll('.menu-item');

    // Loop through each menu item and assign an image
    menuItems.forEach((item, index) => {
        if (index < imagePaths.length) {  
            let img = document.createElement('img');
            img.setAttribute('src', imagePaths[index]);  
            img.setAttribute('alt', item.querySelector('h3').innerText);  
            img.style.width = '100px';  
            img.style.height = 'auto';
            item.insertBefore(img, item.firstChild); 
        }
    });
}

// Call the function to add images when page loads
window.onload = function() {
    addImagesToMenu();
};