document.addEventListener('DOMContentLoaded', () => {
    const cartContainer = document.getElementById('cart-items-container');
    const subtotalEl = document.getElementById('cart-subtotal');
    const gstEl = document.getElementById('cart-gst');
    const grandTotalEl = document.getElementById('cart-grand-total');

    const renderCart = () => {
        const cart = Store.getCart();
        
        if (!cartContainer) return;
        
        cartContainer.innerHTML = '';
        
        if (cart.length === 0) {
            cartContainer.innerHTML = '<div class="text-center py-12 text-gray-500">Your cart is empty.</div>';
            subtotalEl.textContent = '₹0.00';
            gstEl.textContent = '₹0.00';
            grandTotalEl.textContent = '₹0.00';
            return;
        }

        let subtotal = 0;

        cart.forEach((item, index) => {
            const itemTotal = item.discountPrice * item.quantity;
            subtotal += itemTotal;

            let firstImg = '';
            if (item.images) {
                if (typeof item.images === 'object' && !Array.isArray(item.images)) {
                    const firstColorKey = Object.keys(item.images)[0];
                    firstImg = item.images[firstColorKey][0];
                } else if (Array.isArray(item.images)) {
                    firstImg = item.images[0];
                }
            }

            cartContainer.innerHTML += `
                <div class="grid grid-cols-1 md:grid-cols-12 gap-4 py-6 border-b border-gray-100 items-center">
                    <div class="col-span-1 md:col-span-6 flex gap-4 items-center">
                        <button onclick="Store.removeFromCart(${index}); renderCart();" class="text-gray-400 hover:text-red-500"><i class="fa-solid fa-xmark text-lg"></i></button>
                        <img src="${firstImg}" class="w-20 h-24 object-cover rounded border border-gray-200">
                        <div>
                            <a href="product-details.html?id=${item.id}" class="font-playfair font-bold text-dark hover:text-gold transition-colors block text-lg">${item.name}</a>
                            <p class="text-xs text-gray-500 mt-1">Size: ${item.size} | Color: ${item.color}</p>
                        </div>
                    </div>
                    <div class="col-span-1 md:col-span-2 text-center text-sm font-bold text-gray-600 hidden md:block">₹${item.discountPrice}</div>
                    <div class="col-span-1 md:col-span-2 flex justify-center">
                        <div class="flex items-center border border-gray-300 rounded overflow-hidden w-24 h-8">
                            <button onclick="updateQuantity(${index}, ${item.quantity - 1})" class="w-8 h-full flex items-center justify-center text-gray-600 hover:bg-gray-100 hover:text-gold">-</button>
                            <input type="text" value="${item.quantity}" class="w-full h-full text-center font-bold text-dark text-sm border-none focus:outline-none" readonly>
                            <button onclick="updateQuantity(${index}, ${item.quantity + 1})" class="w-8 h-full flex items-center justify-center text-gray-600 hover:bg-gray-100 hover:text-gold">+</button>
                        </div>
                    </div>
                    <div class="col-span-1 md:col-span-2 text-right text-lg font-bold text-gold">₹${itemTotal}</div>
                </div>
            `;
        });

        const gst = subtotal * 0.18;
        const grandTotal = subtotal + gst;

        subtotalEl.textContent = '₹' + subtotal.toFixed(2);
        gstEl.textContent = '₹' + gst.toFixed(2);
        grandTotalEl.textContent = '₹' + grandTotal.toFixed(2);
    };

    window.updateQuantity = (index, qty) => {
        Store.updateCartQuantity(index, qty);
        renderCart();
    };

    renderCart();
});
