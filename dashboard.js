document.addEventListener('DOMContentLoaded', () => {
    const renderDashboard = () => {
        const user = Store.getCurrentUser();
        if (!user) {
            window.location.href = 'login.html';
            return;
        }

        const orders = Store.getOrders();
        const wishlist = Store.getWishlist();

        // Update Stats
        const totalOrdersEl = document.getElementById('dash-total-orders');
        const totalWishlistEl = document.getElementById('dash-total-wishlist');
        if(totalOrdersEl) totalOrdersEl.textContent = orders.length;
        if(totalWishlistEl) totalWishlistEl.textContent = wishlist.length;

        // Update Profile Info
        const nameEl = document.getElementById('dash-name');
        const emailEl = document.getElementById('dash-email');
        const mobileEl = document.getElementById('dash-mobile');
        
        if(nameEl) nameEl.textContent = user.name || 'User';
        if(emailEl) emailEl.textContent = user.email || 'N/A';
        if(mobileEl) mobileEl.textContent = user.mobile || 'N/A';

        // Update Orders Table
        const tbody = document.getElementById('dash-orders-tbody');
        if (tbody) {
            tbody.innerHTML = '';
            if (orders.length === 0) {
                tbody.innerHTML = '<tr><td colspan="5" class="py-4 text-center text-gray-500">No orders found.</td></tr>';
            } else {
                orders.forEach(order => {
                    tbody.innerHTML += `
                        <tr class="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                            <td class="py-4 px-4 font-bold text-dark">#${order.id}</td>
                            <td class="py-4 px-4 text-sm text-gray-600">${new Date(order.date).toLocaleDateString()}</td>
                            <td class="py-4 px-4">
                                <span class="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded font-bold">${order.status}</span>
                            </td>
                            <td class="py-4 px-4 font-bold text-gold">${order.total}</td>
                            <td class="py-4 px-4 text-right">
                                <a href="tracking.html?id=${order.id}" class="text-sm border border-gray-300 rounded px-3 py-1 hover:border-gold hover:text-gold transition-colors">Track</a>
                            </td>
                        </tr>
                    `;
                });
            }
        }
    };

    renderDashboard();
});
