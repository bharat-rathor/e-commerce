const fs = require('fs');
const path = require('path');

const footerContent = `    <!-- Footer -->
    <footer class="bg-dark text-white pt-20 pb-10 relative overflow-hidden mt-auto">
        <div class="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10"></div>
        <div class="container mx-auto px-4 lg:px-8 relative z-10">
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16 border-b border-white/10 pb-16">
                
                <!-- Company Info -->
                <div data-aos="fade-up" data-aos-delay="100">
                    <h2 class="text-3xl font-playfair text-gradient-gold mb-6 uppercase tracking-widest">Savariya</h2>
                    <p class="text-gray-400 text-sm leading-relaxed mb-6">Your ultimate destination for premium luxury bangles, exclusive cosmetics, and elegant bridal collections. We bring tradition and modern grace together.</p>
                    <div class="flex space-x-4">
                        <a href="#" class="w-10 h-10 rounded-full border border-gold text-gold flex items-center justify-center hover:bg-gold hover:text-dark transition-all"><i class="fa-brands fa-instagram"></i></a>
                        <a href="#" class="w-10 h-10 rounded-full border border-gold text-gold flex items-center justify-center hover:bg-gold hover:text-dark transition-all"><i class="fa-brands fa-facebook-f"></i></a>
                        <a href="#" class="w-10 h-10 rounded-full border border-gold text-gold flex items-center justify-center hover:bg-gold hover:text-dark transition-all"><i class="fa-brands fa-pinterest-p"></i></a>
                    </div>
                </div>

                <!-- Links -->
                <div data-aos="fade-up" data-aos-delay="200">
                    <h3 class="font-playfair text-xl mb-6 text-white tracking-wider">Quick Links</h3>
                    <ul class="space-y-3 text-sm text-gray-400">
                        <li><a href="#" class="hover:text-gold transition-colors">About Us</a></li>
                        <li><a href="#" class="hover:text-gold transition-colors">Contact Us</a></li>
                        <li><a href="#" class="hover:text-gold transition-colors">Store Locator</a></li>
                        <li><a href="#" class="hover:text-gold transition-colors">Track Order</a></li>
                        <li><a href="#" class="hover:text-gold transition-colors">FAQs</a></li>
                    </ul>
                </div>

                <!-- Policies -->
                <div data-aos="fade-up" data-aos-delay="300">
                    <h3 class="font-playfair text-xl mb-6 text-white tracking-wider">Policies</h3>
                    <ul class="space-y-3 text-sm text-gray-400">
                        <li><a href="#" class="hover:text-gold transition-colors">Shipping Policy</a></li>
                        <li><a href="#" class="hover:text-gold transition-colors">Return & Exchange</a></li>
                        <li><a href="#" class="hover:text-gold transition-colors">Privacy Policy</a></li>
                        <li><a href="#" class="hover:text-gold transition-colors">Terms of Service</a></li>
                    </ul>
                </div>

                <!-- Newsletter -->
                <div data-aos="fade-up" data-aos-delay="400">
                    <h3 class="font-playfair text-xl mb-6 text-white tracking-wider">Newsletter</h3>
                    <p class="text-gray-400 text-sm mb-4">Subscribe to receive updates, access to exclusive deals, and more.</p>
                    <form class="flex flex-col gap-3">
                        <input type="email" placeholder="Enter your email" class="bg-white/5 border border-white/20 text-white px-4 py-3 rounded-lg focus:outline-none focus:border-gold transition-colors text-sm">
                        <button type="button" class="btn-gold py-3 rounded-lg text-sm font-bold tracking-widest uppercase">Subscribe</button>
                    </form>
                </div>

            </div>

            <!-- Bottom -->
            <div class="flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
                <p>&copy; 2026 Savariya Bangles & Novelty. All Rights Reserved.</p>
                <div class="flex items-center gap-4 mt-4 md:mt-0 text-xl">
                    <i class="fa-brands fa-cc-visa hover:text-white transition-colors cursor-pointer"></i>
                    <i class="fa-brands fa-cc-mastercard hover:text-white transition-colors cursor-pointer"></i>
                    <i class="fa-brands fa-cc-stripe hover:text-white transition-colors cursor-pointer"></i>
                    <i class="fa-brands fa-cc-paypal hover:text-white transition-colors cursor-pointer"></i>
                </div>
            </div>
        </div>
    </footer>`;

const filesToUpdate = ['shop.html', 'product-detail.html', 'cart.html', 'wishlist.html', 'login.html', 'dashboard.html'];

filesToUpdate.forEach(file => {
    const filePath = path.join(__dirname, file);
    if (fs.existsSync(filePath)) {
        let content = fs.readFileSync(filePath, 'utf8');
        // Replace everything from <footer to </footer>
        content = content.replace(/<footer[\s\S]*?<\/footer>/, footerContent);
        fs.writeFileSync(filePath, content, 'utf8');
        console.log(\`Updated \${file}\`);
    }
});
