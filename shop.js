document.addEventListener('DOMContentLoaded', () => {
    if (!document.getElementById('product-grid')) return;

    // Initialize Shop Hero Video Swiper
    if (typeof Swiper !== 'undefined' && document.querySelector('.shopHeroSwiper')) {
        new Swiper('.shopHeroSwiper', {
            loop: true,
            speed: 1000,
            autoplay: {
                delay: 8000,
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
                init: function () {
                    // Start playing the active video
                    const activeSlide = this.slides[this.activeIndex];
                    if (activeSlide) {
                        const video = activeSlide.querySelector('video');
                        if (video) {
                            video.muted = true;
                            video.play().catch(err => console.log('Autoplay play error', err));
                        }
                    }
                },
                slideChange: function () {
                    // Pause all videos
                    this.slides.forEach(slide => {
                        const video = slide.querySelector('video');
                        if (video) video.pause();
                    });
                    // Play the current active video
                    const activeSlide = this.slides[this.activeIndex];
                    if (activeSlide) {
                        const video = activeSlide.querySelector('video');
                        if (video) {
                            video.muted = true;
                            video.play().catch(err => console.log('Slide change play error', err));
                        }
                    }
                }
            }
        });
    }

    const grid = document.getElementById('product-grid');
    const showingText = document.getElementById('showing-text');
    const searchInput = document.getElementById('search-input');
    const sortSelect = document.getElementById('sort-select');
    const minPriceInput = document.getElementById('min-price-input');
    const maxPriceInput = document.getElementById('max-price-input');
    const clearAllBtn = document.getElementById('clear-all-btn');

    const bodyCategory = document.body.getAttribute('data-category');
    const products = Store.getProducts();

    // Parse URL Search parameters
    const urlParams = new URLSearchParams(window.location.search);
    const urlSearchQuery = urlParams.get('search') || '';
    const urlCategory = urlParams.get('category') || '';

    // Active Filter State
    const activeFilters = {
        categories: bodyCategory ? [bodyCategory] : (urlCategory ? [urlCategory] : []),
        colors: [],
        sizes: [],
        materials: [],
        ratings: [],
        availabilities: [],
        minPrice: null,
        maxPrice: null,
        searchQuery: urlSearchQuery,
        sortBy: 'featured'
    };

    // Pre-populate search input if present
    if (urlSearchQuery && searchInput) {
        searchInput.value = urlSearchQuery;
    }

    // Initialize sidebar layout (hide category list if pre-filtered)
    if (bodyCategory) {
        const catSection = document.getElementById('category-filter-section');
        if (catSection) catSection.style.display = 'none';
    }

    const getUniqueValues = (key) => {
        let items = products;
        if (bodyCategory) {
            items = products.filter(p => p.category === bodyCategory);
        }
        const values = new Set();
        items.forEach(p => {
            if (key === 'colors' || key === 'sizes') {
                const arr = p[key] || (p.color ? [p.color] : []);
                arr.forEach(val => values.add(val));
            } else if (p[key]) {
                values.add(p[key]);
            }
        });
        return Array.from(values);
    };

    // Render Filter Sidebar Dynamically
    const renderSidebarFilters = () => {
        // Categories
        if (!bodyCategory) {
            const catList = document.getElementById('categories-filter-list');
            if (catList) {
                catList.innerHTML = '';
                const cats = getUniqueValues('category');
                cats.forEach(c => {
                    catList.innerHTML += `
                        <label class="flex items-center space-x-3 cursor-pointer group">
                            <input type="checkbox" value="${c}" class="filter-category text-gold rounded border-gray-300 focus:ring-gold">
                            <span class="text-sm text-gray-700 group-hover:text-gold transition-colors">${c}</span>
                        </label>
                    `;
                });
            }
        }

        // Colors
        const colorList = document.getElementById('colors-filter-list');
        if (colorList) {
            colorList.innerHTML = '';
            const colors = getUniqueValues('colors');
            colors.forEach(col => {
                const isSelected = activeFilters.colors.includes(col);
                colorList.innerHTML += `
                    <button data-color="${col}" class="filter-color-btn px-3 py-1 text-xs border rounded-full transition-all hover:border-gold hover:text-gold ${isSelected ? 'border-gold bg-gold text-white hover:text-white' : 'border-gray-200 text-gray-600'}">
                        ${col}
                    </button>
                `;
            });
        }

        // Sizes
        const sizeList = document.getElementById('sizes-filter-list');
        if (sizeList) {
            sizeList.innerHTML = '';
            const sizes = getUniqueValues('sizes');
            sizes.forEach(s => {
                const isSelected = activeFilters.sizes.includes(s);
                sizeList.innerHTML += `
                    <button data-size="${s}" class="filter-size-btn px-3 py-1 text-xs border rounded transition-all hover:border-gold hover:text-gold ${isSelected ? 'border-gold bg-gold text-white hover:text-white' : 'border-gray-200 text-gray-600'}">
                        ${s}
                    </button>
                `;
            });
        }

        // Materials
        const matList = document.getElementById('materials-filter-list');
        if (matList) {
            matList.innerHTML = '';
            const mats = getUniqueValues('material');
            mats.forEach(m => {
                matList.innerHTML += `
                    <label class="flex items-center space-x-3 cursor-pointer group">
                        <input type="checkbox" value="${m}" class="filter-material text-gold rounded border-gray-300 focus:ring-gold">
                        <span class="text-sm text-gray-700 group-hover:text-gold transition-colors">${m}</span>
                    </label>
                `;
            });
        }

        // Ratings
        const ratList = document.getElementById('ratings-filter-list');
        if (ratList) {
            ratList.innerHTML = '';
            [5, 4, 3, 2, 1].forEach(r => {
                ratList.innerHTML += `
                    <label class="flex items-center space-x-3 cursor-pointer group">
                        <input type="checkbox" value="${r}" class="filter-rating text-gold rounded border-gray-300 focus:ring-gold">
                        <span class="text-sm text-gray-700 group-hover:text-gold transition-colors flex items-center gap-1">
                            ${r} <i class="fa-solid fa-star text-gold text-xs"></i> & Up
                        </span>
                    </label>
                `;
            });
        }

        // Availability
        const avList = document.getElementById('availability-filter-list');
        if (avList) {
            avList.innerHTML = '';
            ["In Stock", "Out of Stock"].forEach(av => {
                avList.innerHTML += `
                    <label class="flex items-center space-x-3 cursor-pointer group">
                        <input type="checkbox" value="${av}" class="filter-availability text-gold rounded border-gray-300 focus:ring-gold">
                        <span class="text-sm text-gray-700 group-hover:text-gold transition-colors">${av}</span>
                    </label>
                `;
            });
        }

        bindSidebarEvents();
    };

    const bindSidebarEvents = () => {
        // Categories Checkboxes
        document.querySelectorAll('.filter-category').forEach(cb => {
            cb.addEventListener('change', (e) => {
                if (e.target.checked) activeFilters.categories.push(e.target.value);
                else activeFilters.categories = activeFilters.categories.filter(c => c !== e.target.value);
                applyFilters();
            });
        });

        // Color buttons
        document.querySelectorAll('.filter-color-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const col = btn.getAttribute('data-color');
                if (activeFilters.colors.includes(col)) {
                    activeFilters.colors = activeFilters.colors.filter(c => c !== col);
                    btn.classList.remove('border-gold', 'bg-gold', 'text-white');
                    btn.classList.add('border-gray-200', 'text-gray-600');
                } else {
                    activeFilters.colors.push(col);
                    btn.classList.add('border-gold', 'bg-gold', 'text-white');
                    btn.classList.remove('border-gray-200', 'text-gray-600');
                }
                applyFilters();
            });
        });

        // Size buttons
        document.querySelectorAll('.filter-size-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const s = btn.getAttribute('data-size');
                if (activeFilters.sizes.includes(s)) {
                    activeFilters.sizes = activeFilters.sizes.filter(x => x !== s);
                    btn.classList.remove('border-gold', 'bg-gold', 'text-white');
                    btn.classList.add('border-gray-200', 'text-gray-600');
                } else {
                    activeFilters.sizes.push(s);
                    btn.classList.add('border-gold', 'bg-gold', 'text-white');
                    btn.classList.remove('border-gray-200', 'text-gray-600');
                }
                applyFilters();
            });
        });

        // Material Checkboxes
        document.querySelectorAll('.filter-material').forEach(cb => {
            cb.addEventListener('change', (e) => {
                if (e.target.checked) activeFilters.materials.push(e.target.value);
                else activeFilters.materials = activeFilters.materials.filter(m => m !== e.target.value);
                applyFilters();
            });
        });

        // Rating Checkboxes
        document.querySelectorAll('.filter-rating').forEach(cb => {
            cb.addEventListener('change', (e) => {
                const r = Number(e.target.value);
                if (e.target.checked) activeFilters.ratings.push(r);
                else activeFilters.ratings = activeFilters.ratings.filter(x => x !== r);
                applyFilters();
            });
        });

        // Availability Checkboxes
        document.querySelectorAll('.filter-availability').forEach(cb => {
            cb.addEventListener('change', (e) => {
                if (e.target.checked) activeFilters.availabilities.push(e.target.value);
                else activeFilters.availabilities = activeFilters.availabilities.filter(a => a !== e.target.value);
                applyFilters();
            });
        });
    };

    const applyFilters = () => {
        let results = [...products];

        // 1. Category Filter
        if (activeFilters.categories.length > 0) {
            results = results.filter(p => activeFilters.categories.includes(p.category));
        }

        // 2. Color Filter
        if (activeFilters.colors.length > 0) {
            results = results.filter(p => {
                const pCols = p.colors || (p.color ? [p.color] : []);
                return activeFilters.colors.some(c => pCols.includes(c));
            });
        }

        // 3. Size Filter
        if (activeFilters.sizes.length > 0) {
            results = results.filter(p => {
                const pSizes = p.sizes || [];
                return activeFilters.sizes.some(s => pSizes.includes(s));
            });
        }

        // 4. Material Filter
        if (activeFilters.materials.length > 0) {
            results = results.filter(p => activeFilters.materials.includes(p.material));
        }

        // 5. Rating Filter
        if (activeFilters.ratings.length > 0) {
            results = results.filter(p => {
                const minRating = Math.min(...activeFilters.ratings);
                return p.rating >= minRating;
            });
        }

        // 6. Availability Filter
        if (activeFilters.availabilities.length > 0) {
            results = results.filter(p => activeFilters.availabilities.includes(p.availability));
        }

        // 7. Price Filter
        if (activeFilters.minPrice !== null) {
            results = results.filter(p => p.discountPrice >= activeFilters.minPrice);
        }
        if (activeFilters.maxPrice !== null) {
            results = results.filter(p => p.discountPrice <= activeFilters.maxPrice);
        }

        // 8. Search query
        if (activeFilters.searchQuery.trim() !== '') {
            const query = activeFilters.searchQuery.toLowerCase();
            results = results.filter(p => {
                const nameMatch = p.name.toLowerCase().includes(query);
                const catMatch = p.category.toLowerCase().includes(query);
                const colMatch = (p.color ? p.color.toLowerCase() : '').includes(query);
                return nameMatch || catMatch || colMatch;
            });
        }

        // 9. Sorting
        if (activeFilters.sortBy === 'price-low') {
            results.sort((a, b) => a.discountPrice - b.discountPrice);
        } else if (activeFilters.sortBy === 'price-high') {
            results.sort((a, b) => b.discountPrice - a.discountPrice);
        }

        renderGrid(results);
    };

    const renderGrid = (items) => {
        grid.innerHTML = '';
        if (showingText) {
            showingText.innerHTML = `Showing <span class="font-bold text-dark">${items.length}</span> Products`;
        }

        if (items.length === 0) {
            grid.innerHTML = '<div class="col-span-full py-12 text-center text-gray-500">No products found matching your filters.</div>';
            return;
        }

        const wishlist = Store.getWishlist();

        items.forEach(p => {
            const isWishlisted = wishlist.some(item => item.id === p.id);
            const heartIconClass = isWishlisted ? 'fa-solid text-red-500' : 'fa-regular text-gray-500';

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

            const priceHTML = p.discountPrice < p.price ? 
                `<span class="text-gold font-bold text-lg">₹${p.discountPrice} <span class="text-gray-400 text-sm line-through font-normal">₹${p.price}</span></span>` : 
                `<span class="text-gold font-bold text-lg">₹${p.price}</span>`;

            grid.innerHTML += `
                <div class="bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden group">
                    <div class="relative h-64 bg-gray-100 overflow-hidden">
                        <img src="${firstImg}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="${p.name}">
                        <div class="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all z-10">
                            <button onclick="toggleWish('${p.id}')" id="heart-btn-${p.id}" class="w-8 h-8 bg-white rounded-full flex justify-center items-center hover:scale-110 transition-transform shadow">
                                <i class="${heartIconClass} fa-heart"></i>
                            </button>
                            <a href="product-details.html?id=${p.id}" class="w-8 h-8 bg-white rounded-full flex justify-center items-center text-gray-500 hover:text-gold shadow"><i class="fa-regular fa-eye"></i></a>
                        </div>
                    </div>
                    <div class="p-5">
                        <div class="flex text-gold text-xs mb-2">
                            ${'<i class="fa-solid fa-star"></i>'.repeat(Math.floor(p.rating))}
                            ${p.rating % 1 !== 0 ? '<i class="fa-solid fa-star-half-stroke"></i>' : ''}
                            <span class="text-gray-400 ml-1">(${p.reviews})</span>
                        </div>
                        <h3 class="font-playfair text-lg font-bold text-dark mb-1 truncate">${p.name}</h3>
                        <p class="text-xs text-gray-500 mb-3">${p.subcategory} | ${p.material || 'Premium'}</p>
                        <div class="flex justify-between items-center">
                            ${priceHTML}
                            <button onclick="quickAddCart('${p.id}')" class="text-dark hover:text-gold transition-colors"><i class="fa-solid fa-cart-plus text-xl"></i></button>
                        </div>
                    </div>
                </div>
            `;
        });
    };

    window.toggleWish = (id) => {
        const prod = Store.getProductById(id);
        if(!prod) return;
        const wl = Store.getWishlist();
        const exists = wl.some(item => item.id === id);
        
        if (exists) {
            Store.removeFromWishlist(id);
        } else {
            Store.addToWishlist(prod);
        }

        // Update target heart UI
        const btn = document.getElementById(`heart-btn-${id}`);
        if(btn) {
            const icon = btn.querySelector('i');
            if (exists) {
                icon.className = 'fa-regular fa-heart text-gray-500';
            } else {
                icon.className = 'fa-solid fa-heart text-red-500 animate-pulse';
            }
        }
    };

    window.quickAddCart = (id) => {
        const prod = Store.getProductById(id);
        if(prod) {
            const size = prod.sizes ? prod.sizes[0] : 'Standard';
            const color = prod.color || 'Default';
            Store.addToCart(prod, 1, size, color);
            alert("Added to Cart!");
        }
    };

    // Bind Search Suggestions, Price Inputs & Sorts
    const suggestionsBox = document.getElementById('search-suggestions');

    const showSuggestions = (query) => {
        if (!suggestionsBox) return;
        if (!query.trim()) {
            suggestionsBox.classList.add('hidden');
            suggestionsBox.innerHTML = '';
            return;
        }

        const lowerQuery = query.toLowerCase();

        // 1. Matches Categories
        const allCategories = Array.from(new Set(products.map(p => p.category)));
        const matchedCategories = allCategories.filter(cat => cat.toLowerCase().includes(lowerQuery));

        // 2. Matches Products
        const matchedProducts = products.filter(p => 
            p.name.toLowerCase().includes(lowerQuery) || 
            p.category.toLowerCase().includes(lowerQuery) || 
            (p.color ? p.color.toLowerCase() : '').includes(lowerQuery)
        ).slice(0, 5);

        if (matchedCategories.length === 0 && matchedProducts.length === 0) {
            suggestionsBox.innerHTML = '<div class="p-3 text-sm text-gray-500 text-center">No options found</div>';
            suggestionsBox.classList.remove('hidden');
            return;
        }

        let html = '';

        // Render matched categories
        if (matchedCategories.length > 0) {
            html += '<div class="p-2 bg-gray-50 text-[10px] font-bold uppercase tracking-wider text-gray-400">Categories</div>';
            matchedCategories.forEach(cat => {
                html += `
                    <div class="suggestion-item p-3 hover:bg-gold/5 cursor-pointer text-sm text-dark font-medium transition-colors flex items-center gap-2" onclick="selectCategorySuggestion('${cat}')">
                        <i class="fa-solid fa-folder text-gold/80"></i> Search in "${cat}"
                    </div>
                `;
            });
        }

        // Render matched products
        if (matchedProducts.length > 0) {
            html += '<div class="p-2 bg-gray-50 text-[10px] font-bold uppercase tracking-wider text-gray-400">Products</div>';
            matchedProducts.forEach(p => {
                let img = '';
                if (p.images) {
                    if (Array.isArray(p.images)) {
                        img = p.images[0];
                    } else if (typeof p.images === 'object') {
                        const firstColorKey = Object.keys(p.images)[0];
                        img = p.images[firstColorKey][0];
                    }
                }
                html += `
                    <a href="product-details.html?id=${p.id}" class="suggestion-item p-3 hover:bg-gold/5 cursor-pointer flex items-center gap-3 transition-colors border-b last:border-b-0">
                        <img src="${img}" class="w-8 h-10 object-cover rounded border border-gray-100">
                        <div class="flex-grow min-w-0">
                            <div class="text-sm font-bold text-dark truncate">${p.name}</div>
                            <div class="text-[10px] text-gray-400 uppercase tracking-wide">${p.category}</div>
                        </div>
                        <div class="text-xs font-bold text-gold">₹${p.discountPrice}</div>
                    </a>
                `;
            });
        }

        suggestionsBox.innerHTML = html;
        suggestionsBox.classList.remove('hidden');
    };

    window.selectCategorySuggestion = (cat) => {
        if (searchInput) {
            searchInput.value = cat;
            activeFilters.searchQuery = cat;
            applyFilters();
        }
        if (suggestionsBox) {
            suggestionsBox.classList.add('hidden');
        }
    };

    // Close suggestions box on clicking outside
    document.addEventListener('click', (e) => {
        if (suggestionsBox && !suggestionsBox.contains(e.target) && e.target !== searchInput) {
            suggestionsBox.classList.add('hidden');
        }
    });

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value;
            activeFilters.searchQuery = query;
            applyFilters();
            showSuggestions(query);
        });

        searchInput.addEventListener('focus', (e) => {
            showSuggestions(e.target.value);
        });
    }

    if (sortSelect) {
        sortSelect.addEventListener('change', (e) => {
            activeFilters.sortBy = e.target.value;
            applyFilters();
        });
    }

    if (minPriceInput) {
        minPriceInput.addEventListener('input', (e) => {
            activeFilters.minPrice = e.target.value !== '' ? Number(e.target.value) : null;
            applyFilters();
        });
    }

    if (maxPriceInput) {
        maxPriceInput.addEventListener('input', (e) => {
            activeFilters.maxPrice = e.target.value !== '' ? Number(e.target.value) : null;
            applyFilters();
        });
    }

    if (clearAllBtn) {
        clearAllBtn.addEventListener('click', () => {
            activeFilters.colors = [];
            activeFilters.sizes = [];
            activeFilters.materials = [];
            activeFilters.ratings = [];
            activeFilters.availabilities = [];
            activeFilters.minPrice = null;
            activeFilters.maxPrice = null;
            activeFilters.searchQuery = '';
            
            if (searchInput) searchInput.value = '';
            if (minPriceInput) minPriceInput.value = '';
            if (maxPriceInput) maxPriceInput.value = '';
            
            document.querySelectorAll('.filter-category, .filter-material, .filter-rating, .filter-availability').forEach(cb => cb.checked = false);
            
            renderSidebarFilters();
            applyFilters();
        });
    }

    // Initial render
    renderSidebarFilters();
    applyFilters();
});
