document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('wishlist-container');
    const countEl = document.getElementById('wishlist-count-text');

    const renderWishlist = () => {
        if (!container) return;
        const wishlist = Store.getWishlist();
        
        if (countEl) countEl.textContent = `${wishlist.length} Items`;
        
        container.innerHTML = '';
        
        if (wishlist.length === 0) {
            container.innerHTML = '<div class="col-span-full py-12 text-center text-gray-500">Your wishlist is empty.</div>';
            return;
        }

        wishlist.forEach(item => {
            let firstImg = '';
            if (item.images) {
                if (typeof item.images === 'object' && !Array.isArray(item.images)) {
                    const firstColorKey = Object.keys(item.images)[0];
                    firstImg = item.images[firstColorKey][0];
                } else if (Array.isArray(item.images)) {
                    firstImg = item.images[0];
                }
            }
            container.innerHTML += `
                <div class="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden relative group">
                    <button onclick="Store.removeFromWishlist('${item.id}'); window.location.reload();" class="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex justify-center items-center text-red-500 shadow z-10 hover:bg-red-500 hover:text-white transition-colors"><i class="fa-solid fa-xmark"></i></button>
                    <div class="h-64 bg-gray-100 overflow-hidden">
                        <img src="${firstImg}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700">
                    </div>
                    <div class="p-5 flex flex-col h-[180px]">
                        <h3 class="font-playfair text-lg font-bold text-dark mb-1 truncate">${item.name}</h3>
                        <p class="text-xs text-gray-500 mb-2">${item.category}</p>
                        <span class="text-gold font-bold text-lg mb-auto">₹${item.discountPrice}</span>
                        <button onclick="moveToCart('${item.id}')" class="w-full btn-gold py-2 rounded text-sm font-bold uppercase tracking-widest mt-4">Move to Cart</button>
                    </div>
                </div>
            `;
        });
    };

    window.moveToCart = (id) => {
        const item = Store.getProductById(id);
        if(item) {
            const size = item.sizes ? item.sizes[0] : 'Standard';
            const color = item.color || 'Default';
            Store.addToCart(item, 1, size, color);
            Store.removeFromWishlist(id);
            renderWishlist();
            alert("Moved to Cart!");
            window.location.reload();
        }
    };

    renderWishlist();
});
