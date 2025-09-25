// Wait for the HTML document to be fully loaded before running the script
document.addEventListener('DOMContentLoaded', () => {

    // Get the HTML elements we need to work with
    const orderForm = document.getElementById('orderForm');
    const orderList = document.getElementById('orderList');

    // Listen for when the form is submitted
    orderForm.addEventListener('submit', function(event) {
        // Prevent the form from reloading the page
        event.preventDefault();

        // 1. Get the values from the input fields
        const customerName = document.getElementById('customerName').value;
        const phoneNumber = document.getElementById('phoneNumber').value;
        const clothingItem = document.getElementById('clothingItem').value;
        const dueDate = document.getElementById('dueDate').value;
        
        // 2. Create a new "order card" element
        const orderCard = document.createElement('div');
        orderCard.classList.add('order-card'); // Add the CSS class for styling

        // 3. Fill the card with the order information using HTML
        orderCard.innerHTML = `
            <p><strong>Customer:</strong> ${customerName}</p>
            <p><strong>Phone:</strong> ${phoneNumber}</p>
            <p><strong>Item:</strong> ${clothingItem}</p>
            <p><strong>Due Date:</strong> ${dueDate}</p>
        `;

        // 4. Add the new order card to the list on the page
        orderList.appendChild(orderCard);

        // 5. Clear the form fields for the next entry
        orderForm.reset();
    });

});