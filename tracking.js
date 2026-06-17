document.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    const orderId = params.get('id');
    const timeline = document.getElementById('timeline');
    const orderInfo = document.getElementById('order-info');

    const statuses = [
        { name: "Order Placed", desc: "Your order has been received and is under review." },
        { name: "Confirmed", desc: "Your order has been confirmed by our sales team." },
        { name: "Processing", desc: "Items are being picked and packed for shipment." },
        { name: "Shipped", desc: "Your order is with our delivery partner." },
        { name: "Out For Delivery", desc: "Your order is arriving today." },
        { name: "Delivered", desc: "Your order has been successfully delivered." }
    ];

    const renderTimeline = (order) => {
        if (!timeline) return;
        timeline.innerHTML = '';
        
        if (orderInfo) {
            orderInfo.innerHTML = `
                <div class="mb-6 border-b pb-4 text-sm text-gray-600">
                    <p class="font-bold text-dark text-base mb-1">Order #${order.id}</p>
                    <p>Date Placed: ${new Date(order.date).toLocaleString()}</p>
                    <p>Grand Total: <span class="text-gold font-bold">${order.total}</span></p>
                    <p>Shipping to: ${order.address.name}, ${order.address.city}</p>
                </div>
            `;
        }

        const currentStatusIndex = statuses.findIndex(s => s.name.toLowerCase() === order.status.toLowerCase());
        
        statuses.forEach((status, idx) => {
            const isActive = idx <= currentStatusIndex;
            const isCompleted = idx < currentStatusIndex;
            
            const dotClass = isActive ? 'bg-gold ring-4 ring-gold/20' : 'bg-gray-300';
            const textClass = isActive ? 'text-dark font-bold' : 'text-gray-500';
            const opacityClass = isActive ? '' : 'opacity-50';

            timeline.innerHTML += `
                <div class="relative pl-8 pb-8 ${opacityClass}">
                    <!-- Vertical Line Connecting Dots -->
                    ${idx < statuses.length - 1 ? `<div class="absolute left-2 top-3 -ml-px h-full w-0.5 ${idx < currentStatusIndex ? 'bg-gold' : 'bg-gray-200'}"></div>` : ''}
                    
                    <!-- Bullet Point -->
                    <div class="absolute left-0 top-1.5 flex h-4.5 w-4.5 items-center justify-center">
                        <div class="h-4 w-4 rounded-full ${dotClass} flex items-center justify-center">
                            ${isCompleted ? '<i class="fa-solid fa-check text-[9px] text-white"></i>' : ''}
                        </div>
                    </div>

                    <!-- Content -->
                    <div class="min-w-0 flex-1">
                        <div class="text-base ${textClass}">${status.name}</div>
                        <p class="text-xs text-gray-500 mt-1">${status.desc}</p>
                    </div>
                </div>
            `;
        });
    };

    const trackBtn = document.getElementById('track-btn');
    const orderInput = document.getElementById('order-id-input');

    if (orderId) {
        const order = Store.getOrders().find(o => o.id === orderId);
        if (order) {
            renderTimeline(order);
        } else {
            if (timeline) timeline.innerHTML = '<div class="text-center text-red-500 font-bold">Order ID not found!</div>';
        }
    } else {
        if (timeline) timeline.innerHTML = '<div class="text-center text-gray-500">Please enter an Order ID above to track your order.</div>';
    }

    if (trackBtn && orderInput) {
        trackBtn.addEventListener('click', () => {
            const id = orderInput.value.trim();
            if (id) {
                window.location.href = `tracking.html?id=${id}`;
            }
        });
    }
});
