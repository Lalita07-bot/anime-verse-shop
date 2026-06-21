document.addEventListener('DOMContentLoaded', () => {
    
    // Core memory engine to store added items
    let cartStorage = [];

    const cartCountBadge = document.getElementById('cart-count');
    const itemsListContainer = document.getElementById('cart-items-list');
    const totalPriceDisplay = document.getElementById('cart-total-price');
    const catalogButtons = document.querySelectorAll('.add-to-cart-btn');

    // Attach interaction handles onto product cards
    catalogButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            const cardContext = event.target.closest('.product-card');
            const itemTitle = cardContext.querySelector('.product-title').textContent;
            const itemPriceText = cardContext.querySelector('.product-price').textContent;
            
            // Extract decimal value safely
            const numericalPrice = parseFloat(itemPriceText.replace('$', ''));

            // Push object to data layout array
            cartStorage.push({ title: itemTitle, price: numericalPrice });
            
            // Refresh application displays
            updateCartUserInterface();
        });
    });

    function updateCartUserInterface() {
        // Update main counter badge
        if (cartCountBadge) {
            cartCountBadge.textContent = cartStorage.length;
        }

        // Wipe baseline state layout
        if (itemsListContainer) {
            itemsListContainer.innerHTML = '';

            if (cartStorage.length === 0) {
                itemsListContainer.innerHTML = `<li class="list-group-item text-center text-muted">Your cart is currently empty.</li>`;
                totalPriceDisplay.textContent = "$0.00";
                return;
            }

            let computedSum = 0;

            // Generate elements for each item inside the modal array layout
            cartStorage.forEach((item, index) => {
                computedSum += item.price;
                
                const listNode = document.createElement('li');
                listNode.className = "list-group-item d-flex justify-content-between align-items-center small";
                listNode.innerHTML = `
                    <span>${item.title}</span>
                    <div class="d-flex align-items-center gap-2">
                        <span class="badge bg-warning text-dark fw-bold">$${item.price.toFixed(2)}</span>
                        <i class="bi bi-trash3 text-danger cursor-pointer" onclick="window.removeItemFromCart(${index})"></i>
                    </div>
                `;
                itemsListContainer.appendChild(listNode);
            });

            // Reflect the updated total cost calculation
            if (totalPriceDisplay) {
                totalPriceDisplay.textContent = `$${computedSum.toFixed(2)}`;
            }
        }
    }

    // Expose removal method cleanly onto window scope
    window.removeItemFromCart = (targetIndex) => {
        cartStorage.splice(targetIndex, 1);
        updateCartUserInterface();
    };

    // Form Alert System
    const contactFormElement = document.getElementById('contactForm');
    if (contactFormElement) {
        contactFormElement.addEventListener('submit', (e) => {
            e.preventDefault();
            const senderTag = document.getElementById('name').value;
            alert(`Arigatou, ${senderTag}! Transmission broadcasted successfully.`);
            contactFormElement.reset();
        });
    }
});