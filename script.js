// script.js

// Alert on "Order Now" button click
const orderBtn = document.querySelector('.btn');
if(orderBtn){
    orderBtn.addEventListener('click', () => {
        alert("Thank you! Your order has been added to the cart.");
    });
}

// Example: Highlight nav link on hover
const navLinks = document.querySelectorAll('header nav a');
navLinks.forEach(link => {
    link.addEventListener('mouseover', () => {
        link.style.color = '#ffcc00';
    });
    link.addEventListener('mouseout', () => {
        link.style.color = 'white';
    });
});
