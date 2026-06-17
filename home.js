document.addEventListener('DOMContentLoaded', () => {
    const products = Store.getProducts();

    const renderGrid = (containerId, items) => {
        const grid = document.getElementById(containerId);
        if (!grid) return;
        grid.innerHTML = '';

        if (items.length === 0) {
            grid.innerHTML = '<div class="col-span-full text-center text-gray-500 py-6">No products available.</div>';
            return;
        }

        const wishlist = Store.getWishlist();

        items.forEach(p => {
            const isWishlisted = wishlist.some(item => item.id === p.id);
            const heartIconClass = isWishlisted ? 'fa-solid text-red-500' : 'fa-regular text-gray-400';

            // Get first image
            let firstImg = '';
            if (p.images) {
                if (Array.isArray(p.images)) {
                    firstImg = p.images[0];
                } else if (typeof p.images === 'object') {
                    const firstColorKey = Object.keys(p.images)[0];
                    firstImg = p.images[firstColorKey][0];
                }
            }

            const discountTag = p.discountPrice < p.price ? 
                `<div class="absolute top-4 left-4 z-10 bg-gold text-white text-xs px-2 py-1 rounded font-bold uppercase tracking-wider">-${Math.round((p.price - p.discountPrice)/p.price * 100)}%</div>` : '';

            const priceHTML = p.discountPrice < p.price ? 
                `<span class="text-gold font-bold text-lg">₹${p.discountPrice}</span>
                 <span class="text-gray-400 line-through text-sm">₹${p.price}</span>` : 
                `<span class="text-gold font-bold text-lg">₹${p.price}</span>`;

            grid.innerHTML += `
                <div class="swiper-slide p-3" data-aos="fade-up">
                    <div class="flip-card h-[450px]">
                        <div class="flip-card-inner w-full h-full relative rounded-xl shadow-xl">
                            <!-- Front -->
                            <div class="flip-card-front absolute w-full h-full bg-white rounded-xl overflow-hidden flex flex-col">
                                ${discountTag}
                                <div class="h-2/3 w-full bg-gray-100 relative">
                                    <img src="${firstImg}" class="w-full h-full object-cover" alt="${p.name}">
                                </div>
                                <div class="h-1/3 p-5 flex flex-col justify-center text-center border-t border-gray-100">
                                    <p class="text-xs text-gray-400 uppercase tracking-widest mb-1">${p.category}</p>
                                    <h3 class="font-playfair text-lg font-bold text-dark truncate">${p.name}</h3>
                                    <div class="mt-2 flex justify-center items-center gap-3">
                                        ${priceHTML}
                                    </div>
                                </div>
                            </div>
                            <!-- Back -->
                            <div class="flip-card-back absolute w-full h-full bg-dark text-white rounded-xl overflow-hidden flex flex-col items-center justify-center p-6 border border-gold/30 shadow-[0_0_30px_rgba(212,175,55,0.2)]">
                                <h3 class="font-playfair text-2xl mb-2 text-gradient-gold truncate w-full text-center">${p.name.split(' ')[0]}</h3>
                                <p class="text-center text-gray-300 text-sm mb-6 line-clamp-3">${p.description}</p>
                                <div class="flex flex-col gap-3 w-full">
                                    <button onclick="quickAddCart('${p.id}')" class="btn-gold w-full py-3 rounded-full text-sm font-bold uppercase tracking-widest flex justify-center items-center gap-2">
                                        <i class="fa-solid fa-cart-shopping"></i> Add to Cart
                                    </button>
                                    <div class="flex gap-3">
                                        <button onclick="toggleWish('${p.id}', this)" class="flex-1 border border-white/20 hover:border-white hover:bg-white/10 py-3 rounded-full transition-all flex justify-center items-center">
                                            <i class="${heartIconClass} fa-heart"></i>
                                        </button>
                                        <a href="product-details.html?id=${p.id}" class="flex-1 border border-white/20 hover:border-white hover:bg-white/10 py-3 rounded-full transition-all flex justify-center items-center">
                                            <i class="fa-regular fa-eye"></i>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        });
    };

    window.toggleWish = (id, btn) => {
        const prod = products.find(p => p.id === id);
        if (!prod) return;
        const wl = Store.getWishlist();
        const exists = wl.some(item => item.id === id);

        if (exists) {
            Store.removeFromWishlist(id);
            if (btn) btn.querySelector('i').className = 'fa-regular fa-heart text-gray-400';
        } else {
            Store.addToWishlist(prod);
            if (btn) btn.querySelector('i').className = 'fa-solid fa-heart text-red-500 animate-pulse';
        }
    };

    window.quickAddCart = (id) => {
        const prod = products.find(p => p.id === id);
        if (prod) {
            const size = prod.sizes ? prod.sizes[0] : 'Standard';
            const color = prod.color || 'Default';
            Store.addToCart(prod, 1, size, color);
            alert("Added to Cart!");
        }
    };

    // Filter products for each grid
    const trending = products.filter(p => p.rating >= 4.7).slice(0, 12);
    const newArrivals = products.slice(-12);
    const bridal = products.filter(p => p.category === "Bridal Chuda").slice(0, 12);
    const jewellery = products.filter(p => p.category === "Jewellery").slice(0, 12);
    const cosmetics = products.filter(p => p.category === "Cosmetics").slice(0, 12);

    renderGrid('trending-grid', trending);
    renderGrid('new-arrivals-grid', newArrivals);
    renderGrid('bridal-collection-grid', bridal);
    renderGrid('jewellery-collection-grid', jewellery);
    renderGrid('cosmetics-collection-grid', cosmetics);

    // Initialize Swiper for each product carousel on home page (Marquee style)
    if (typeof Swiper !== 'undefined') {
        const productSwipers = document.querySelectorAll('.productSwiper');
        productSwipers.forEach(el => {
            const wrapper = el.closest('.product-carousel-wrapper') || el;
            const swiper = new Swiper(el, {
                slidesPerView: 1,
                spaceBetween: 10,
                loop: true,
                freeMode: {
                    enabled: true,
                    momentum: false,
                },
                autoplay: {
                    delay: 0,
                    disableOnInteraction: false,
                    reverseDirection: true,
                    pauseOnMouseEnter: false,
                },
                speed: 4000,
                navigation: {
                    nextEl: wrapper.querySelector('.swiper-button-next'),
                    prevEl: wrapper.querySelector('.swiper-button-prev'),
                },
                pagination: {
                    el: el.querySelector('.swiper-pagination') || wrapper.querySelector('.swiper-pagination'),
                    clickable: true,
                },
                breakpoints: {
                    640: {
                        slidesPerView: 2,
                        spaceBetween: 20,
                    },
                    1024: {
                        slidesPerView: 3,
                        spaceBetween: 30,
                    },
                    1280: {
                        slidesPerView: 4,
                        spaceBetween: 30,
                    }
                }
            });
            
            // Stop the left-to-right marquee scrolling when clicked and show options
            el.addEventListener('click', () => {
                swiper.autoplay.stop();
                wrapper.classList.add('marquee-stopped');
            });
            
            // Resume the left-to-right marquee scrolling when hovered (mouseenter)
            el.addEventListener('mouseenter', () => {
                swiper.autoplay.start();
                wrapper.classList.remove('marquee-stopped');
            });
            
            // Resume the left-to-right marquee scrolling when the mouse leaves (mouseleave)
            el.addEventListener('mouseleave', () => {
                swiper.autoplay.start();
                wrapper.classList.remove('marquee-stopped');
            });
        });
    }

    // Re-initialize 3D Card tilt or GSAP if needed
    if (typeof AOS !== 'undefined') {
        AOS.refresh();
    }
});
