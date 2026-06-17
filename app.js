// Ensure DOM is fully loaded before executing scripts
document.addEventListener('DOMContentLoaded', () => {

    const animateNavBar = () => {
        const header = document.getElementById('mainHeader');
        if (header) {
            gsap.fromTo(header.querySelectorAll('a, button, .nav-item'), 
                { y: -20, opacity: 0 }, 
                { y: 0, opacity: 1, duration: 0.6, stagger: 0.05, ease: "power2.out" }
            );
        }
    };

    // 1. Preloader Animation (GSAP)
    const preloader = document.getElementById('preloader');
    if (preloader) {
        window.addEventListener('load', () => {
            gsap.to(preloader, {
                opacity: 0,
                duration: 1,
                delay: 0.5,
                onComplete: () => {
                    preloader.style.display = 'none';
                    animateNavBar();
                    // Initialize AOS after preloader
                    AOS.init({
                        duration: 1000,
                        once: true,
                        offset: 50,
                    });
                }
            });
        });
    } else {
        animateNavBar();
        AOS.init({ duration: 1000, once: true });
    }

    // 2. Sticky Header Effects
    const header = document.getElementById('mainHeader');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('shadow-md', 'bg-white/95');
                header.classList.remove('py-4');
                header.classList.add('py-2');
            } else {
                header.classList.remove('shadow-md', 'bg-white/95');
                header.classList.remove('py-2');
                header.classList.add('py-4');
            }
        });
    }

    // 3. Mobile Menu Toggle (Handled globally by store.js)

    // 4. Hero Slider Initialization (Swiper JS)
    if (document.querySelector('.heroSwiper')) {
        const heroSwiper = new Swiper('.heroSwiper', {
            loop: true,
            effect: 'fade',
            speed: 1500,
            autoplay: {
                delay: 5000,
                disableOnInteraction: false,
            },
            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
            },
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },
            on: {
                slideChangeTransitionStart: function () {
                    // Reset animations
                    const activeSlide = this.slides[this.activeIndex];
                    const elementsToAnimate = activeSlide.querySelectorAll('[data-aos]');
                    elementsToAnimate.forEach(el => {
                        el.classList.remove('aos-animate');
                    });
                },
                slideChangeTransitionEnd: function () {
                    // Trigger animations
                    const activeSlide = this.slides[this.activeIndex];
                    const elementsToAnimate = activeSlide.querySelectorAll('[data-aos]');
                    elementsToAnimate.forEach(el => {
                        el.classList.add('aos-animate');
                    });
                }
            }
        });
    }

    // 5. 3D Hover Effect for Cards
    const cards3d = document.querySelectorAll('.card-3d');
    cards3d.forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = ((y - centerY) / centerY) * -10; // Max 10 deg
            const rotateY = ((x - centerX) / centerX) * 10;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
        });
    });

    // 6. Generic Product Hover Setup (Optional JS enhancements)
    const productCards = document.querySelectorAll('.flip-card');
    productCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            gsap.to(card.querySelector('.flip-card-inner'), {
                boxShadow: '0 20px 40px rgba(212,175,55,0.15)',
                duration: 0.4
            });
        });
        card.addEventListener('mouseleave', () => {
            gsap.to(card.querySelector('.flip-card-inner'), {
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                duration: 0.4
            });
        });
    });

    // 7. Load More Products Functionality (Shop Page)
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    const productGrid = document.getElementById('product-grid');
    if (loadMoreBtn && productGrid) {
        let loadedCount = 0;
        
        loadMoreBtn.addEventListener('click', () => {
            // Disable button during animation
            loadMoreBtn.disabled = true;
            const originalText = loadMoreBtn.innerHTML;
            loadMoreBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin text-gold"></i> <span class="text-gray-400">Loading...</span>';
            
            // Mock API delay
            setTimeout(() => {
                const newProductsHTML = `
                    <!-- New Product 1 -->
                    <div class="bg-white rounded-xl shadow-sm hover:shadow-xl transition-shadow border border-gray-100 overflow-hidden group new-loaded-product">
                        <div class="relative h-64 bg-gray-100 overflow-hidden">
                            <div class="absolute top-3 left-3 bg-rosegold text-white text-[10px] px-2 py-1 uppercase tracking-widest rounded z-10">Trending</div>
                            <img src="assets/bridal.png" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Product">
                            <div class="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all z-10">
                                <button class="w-8 h-8 bg-white rounded-full flex justify-center items-center text-gray-500 hover:text-rosegold shadow"><i class="fa-regular fa-heart"></i></button>
                                <a href="product-detail.html" class="w-8 h-8 bg-white rounded-full flex justify-center items-center text-gray-500 hover:text-gold shadow"><i class="fa-regular fa-eye"></i></a>
                            </div>
                        </div>
                        <div class="p-5">
                            <div class="flex text-gold text-xs mb-2">
                                <i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i>
                                <span class="text-gray-400 ml-1">(52)</span>
                            </div>
                            <h3 class="font-playfair text-lg font-bold text-dark mb-1">Rajwadi Bridal Chuda</h3>
                            <p class="text-xs text-gray-500 mb-3">Premium Kundan Work</p>
                            <div class="flex justify-between items-center">
                                <span class="text-gold font-bold text-lg">₹6,999</span>
                                <button class="text-dark hover:text-gold transition-colors"><i class="fa-solid fa-cart-plus text-xl"></i></button>
                            </div>
                        </div>
                    </div>

                    <!-- New Product 2 -->
                    <div class="bg-white rounded-xl shadow-sm hover:shadow-xl transition-shadow border border-gray-100 overflow-hidden group new-loaded-product">
                        <div class="relative h-64 bg-gray-100 overflow-hidden">
                            <img src="assets/cosmetics.png" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Product">
                            <div class="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all z-10">
                                <button class="w-8 h-8 bg-white rounded-full flex justify-center items-center text-gray-500 hover:text-rosegold shadow"><i class="fa-regular fa-heart"></i></button>
                                <a href="product-detail.html" class="w-8 h-8 bg-white rounded-full flex justify-center items-center text-gray-500 hover:text-gold shadow"><i class="fa-regular fa-eye"></i></a>
                            </div>
                        </div>
                        <div class="p-5">
                            <div class="flex text-gold text-xs mb-2">
                                <i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-regular fa-star"></i>
                                <span class="text-gray-400 ml-1">(34)</span>
                            </div>
                            <h3 class="font-playfair text-lg font-bold text-dark mb-1">Luminous Blush Palette</h3>
                            <p class="text-xs text-gray-500 mb-3">4 Shades, Longwear</p>
                            <div class="flex justify-between items-center">
                                <span class="text-gold font-bold text-lg">₹1,199</span>
                                <button class="text-dark hover:text-gold transition-colors"><i class="fa-solid fa-cart-plus text-xl"></i></button>
                            </div>
                        </div>
                    </div>

                    <!-- New Product 3 -->
                    <div class="bg-white rounded-xl shadow-sm hover:shadow-xl transition-shadow border border-gray-100 overflow-hidden group new-loaded-product">
                        <div class="relative h-64 bg-gray-100 overflow-hidden">
                            <div class="absolute top-3 left-3 bg-dark text-white text-[10px] px-2 py-1 uppercase tracking-widest rounded z-10">Sale</div>
                            <img src="assets/necklace.png" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Product">
                            <div class="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all z-10">
                                <button class="w-8 h-8 bg-white rounded-full flex justify-center items-center text-gray-500 hover:text-rosegold shadow"><i class="fa-regular fa-heart"></i></button>
                                <a href="product-detail.html" class="w-8 h-8 bg-white rounded-full flex justify-center items-center text-gray-500 hover:text-gold shadow"><i class="fa-regular fa-eye"></i></a>
                            </div>
                        </div>
                        <div class="p-5">
                            <div class="flex text-gold text-xs mb-2">
                                <i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star-half-stroke"></i>
                                <span class="text-gray-400 ml-1">(156)</span>
                            </div>
                            <h3 class="font-playfair text-lg font-bold text-dark mb-1">Diamond Halo Pendant</h3>
                            <p class="text-xs text-gray-500 mb-3">Silver Finish</p>
                            <div class="flex justify-between items-center">
                                <span class="text-gold font-bold text-lg">₹2,499 <span class="text-gray-400 text-sm line-through font-normal">₹3,999</span></span>
                                <button class="text-dark hover:text-gold transition-colors"><i class="fa-solid fa-cart-plus text-xl"></i></button>
                            </div>
                        </div>
                    </div>
                `;
                
                // Append to grid
                productGrid.insertAdjacentHTML('beforeend', newProductsHTML);
                
                // Animate new products in
                const newProducts = productGrid.querySelectorAll('.new-loaded-product');
                gsap.fromTo(newProducts, 
                    { opacity: 0, y: 30 }, 
                    { opacity: 1, y: 0, duration: 0.6, stagger: 0.15, ease: 'power2.out',
                      onComplete: () => {
                          newProducts.forEach(el => el.classList.remove('new-loaded-product'));
                      }
                    }
                );
                
                loadedCount++;
                
                // Restore button
                if (loadedCount >= 2) {
                    loadMoreBtn.style.display = 'none'; // Hide if no more products (mocking end of data)
                } else {
                    loadMoreBtn.innerHTML = originalText;
                    loadMoreBtn.disabled = false;
                }
            }, 800); // Mock network request time
        });
    }

});
