// ====== DATOS ======
const pizzas8 = [
    {n:"1. Muzza", e:12000, m:6000},
    {n:"2. Doble Muzza", e:13900, m:7000},
    {n:"3. Fugazza", e:13200, m:6600},
    {n:"4. Especial", e:15000, m:7500},
    {n:"5. Cantimpalo", e:15000, m:7500},
    {n:"6. Pollo", e:16000, m:8000},
    {n:"7. Anchoas", e:14500, m:7300},
    {n:"8. Viena", e:14500, m:7300},
    {n:"9. Napolitana", e:14500, m:7300},
    {n:"10. Roquefort", e:17000, m:8500},
    {n:"11. Palmitos", e:18000, m:9000},
    {n:"12. Jamón Crudo", e:18000, m:9000},
    {n:"14. Ciboulette", e:13900, m:7000},
    {n:"15. Champignón", e:17000, m:8500},
    {n:"16. Choclo", e:14500, m:7300},
    {n:"17. 4 Quesos", e:18000, m:9000},
    {n:"18. Tropical", e:18000, m:9000},
    {n:"20. Baldomero ⭐", e:15500, m:7800, special:true},
    {n:"21. Cheddar y Doritos", e:18000, m:9000},
    {n:"22. Rúcula", e:14500, m:7300},
    {n:"24. Huevo Frito", e:15000, m:7500},
    {n:"25. Cheddar y Verdeo", e:17000, m:8500},
    {n:"26. Mortal 🔥", e:18000, m:9000, special:true},
    {n:"27. Fatality 🔥", e:18000, m:9000, special:true},
    {n:"28. Hulk 🔥", e:18000, m:9000, special:true},
    {n:"29. Triple Muzza", e:15500, m:7800},
];

const pizzas12 = [
    {n:"1. Muzza", e:24000, m:12000, c:6000},
    {n:"2. Doble Muzza", e:27800, m:13900, c:7000},
    {n:"3. Fugazza", e:26400, m:13200, c:6600},
    {n:"4. Especial", e:30000, m:15000, c:7500},
    {n:"5. Cantimpalo", e:30000, m:15000, c:7500},
    {n:"6. Pollo", e:32000, m:16000, c:8000},
    {n:"7. Anchoas", e:29000, m:14500, c:7300},
    {n:"8. Viena", e:29000, m:14500, c:7300},
    {n:"9. Napolitana", e:29000, m:14500, c:7300},
    {n:"10. Roquefort", e:34000, m:17000, c:8500},
    {n:"11. Palmitos", e:36000, m:18000, c:9000},
    {n:"12. Jamón Crudo", e:36000, m:18000, c:9000},
    {n:"14. Ciboulette", e:27800, m:13900, c:7000},
    {n:"15. Champignón", e:34000, m:17000, c:8500},
    {n:"16. Choclo", e:29000, m:14500, c:7300},
    {n:"17. 4 Quesos", e:36000, m:18000, c:9000},
    {n:"18. Tropical", e:36000, m:18000, c:9000},
    {n:"20. Baldomero ⭐", e:31000, m:15500, c:7800, special:true},
    {n:"21. Cheddar y Doritos", e:36000, m:18000, c:9000},
    {n:"22. Rúcula", e:29000, m:14500, c:7300},
    {n:"24. Huevo Frito", e:30000, m:15000, c:7500},
    {n:"25. Cheddar y Verdeo", e:34000, m:17000, c:8500},
    {n:"26. Mortal 🔥", e:36000, m:18000, c:9000, special:true},
    {n:"27. Fatality 🔥", e:36000, m:18000, c:9000, special:true},
    {n:"28. Hulk 🔥", e:36000, m:18000, c:9000, special:true},
    {n:"29. Triple Muzza", e:31000, m:15500, c:7800},
];

const promos = [
    {icon:"🍕🥟", desc:"1 Pizza Muzza + 6 Empanadas", price:18500},
    {icon:"🍕🥪", desc:"1 Pizza Especial + 1 Carlitos Común", price:20000},
    {icon:"🍔🥟", desc:"1 Torpedo de Hamburguesas + 6 Empanadas", price:19000},
    {icon:"🍕🍕", desc:"2 Pizzas Muzza", price:21000},
];

// ====== RENDER MENÚ ======
function fmt(n) { return '$' + n.toLocaleString('es-AR'); }

function renderMenu8() {
    const el = document.getElementById('menu-8p');
    el.innerHTML = pizzas8.map(p => `
        <div class="menu-item two-col${p.special ? ' special' : ''}">
            <span>${p.n}</span>
            <span><button class="add-btn" onclick="addToCart('${p.n.replace(/'/g, "\\'")} (8p Entera)', ${p.e})">${fmt(p.e)} +</button></span>
            <span><button class="add-btn" onclick="addToCart('${p.n.replace(/'/g, "\\'")} (8p Media)', ${p.m})">${fmt(p.m)} +</button></span>
        </div>`).join('');
}

function renderMenu12() {
    const el = document.getElementById('menu-12p');
    el.innerHTML = pizzas12.map(p => `
        <div class="menu-item three-col${p.special ? ' special' : ''}">
            <span>${p.n}</span>
            <span><button class="add-btn" onclick="addToCart('${p.n.replace(/'/g, "\\'")} (12p Entera)', ${p.e})">${fmt(p.e)} +</button></span>
            <span><button class="add-btn" onclick="addToCart('${p.n.replace(/'/g, "\\'")} (12p Media)', ${p.m})">${fmt(p.m)} +</button></span>
            <span><button class="add-btn" onclick="addToCart('${p.n.replace(/'/g, "\\'")} (12p Cuarto)', ${p.c})">${fmt(p.c)} +</button></span>
        </div>`).join('');
}

function renderPromos() {
    const el = document.getElementById('promos-grid');
    el.innerHTML = promos.map(p => `
        <div class="promo-card">
            <div class="promo-icon">${p.icon}</div>
            <div class="promo-desc">${p.desc.replace(' + ', '<br><span class="plus">+</span><br>')}</div>
            <div class="promo-price">${fmt(p.price)}</div>
            <button class="promo-add-btn" onclick="addToCart('Promo: ${p.desc.replace(/'/g, "\\'")}', ${p.price})">Agregar al pedido 🛒</button>
        </div>`).join('');
}

// ====== CARRITO ======
let cart = [];

function addToCart(name, price) {
    const idx = cart.findIndex(i => i.name === name);
    if (idx >= 0) { cart[idx].qty++; }
    else { cart.push({ name, price, qty: 1 }); }
    updateCartUI();
    showToast('✅ Agregado: ' + name.split('(')[0].trim());
    openCart();
}

function removeFromCart(name) {
    const idx = cart.findIndex(i => i.name === name);
    if (idx < 0) return;
    cart[idx].qty--;
    if (cart[idx].qty <= 0) cart.splice(idx, 1);
    updateCartUI();
}

function clearCart() {
    cart = [];
    updateCartUI();
}

function updateCartUI() {
    const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
    const count = cart.reduce((s, i) => s + i.qty, 0);

    const badge = document.getElementById('cart-count');
    badge.textContent = count;
    badge.classList.toggle('hidden', count === 0);

    document.getElementById('cart-total-price').textContent = fmt(total);

    const el = document.getElementById('cart-items');
    if (cart.length === 0) {
        el.innerHTML = '<p class="cart-empty">Tu carrito está vacío 🍕</p>';
        return;
    }
    el.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-info">
                <strong>${item.name}</strong>
                <small>${fmt(item.price)} c/u</small>
            </div>
            <div class="cart-item-controls">
                <button class="qty-btn" onclick="removeFromCart('${item.name.replace(/'/g, "\\'")}')">−</button>
                <span>${item.qty}</span>
                <button class="qty-btn" onclick="addToCart('${item.name.replace(/'/g, "\\'")}', ${item.price})">+</button>
            </div>
            <div class="cart-item-price">${fmt(item.price * item.qty)}</div>
        </div>`).join('');
}

function openCart() {
    document.getElementById('cart-drawer').classList.add('open');
    document.getElementById('cart-overlay').classList.add('open');
}

function closeCart() {
    document.getElementById('cart-drawer').classList.remove('open');
    document.getElementById('cart-overlay').classList.remove('open');
}

function sendToWhatsApp() {
    if (cart.length === 0) { showToast('⚠️ Agregá items primero'); return; }
    const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
    let msg = '🍕 *Hola! Quiero hacer un pedido:*\n\n';
    cart.forEach(i => { msg += `• ${i.qty}x ${i.name} → ${fmt(i.price * i.qty)}\n`; });
    msg += `\n*Total: ${fmt(total)}*`;
    window.open('https://wa.me/543413952817?text=' + encodeURIComponent(msg), '_blank');
}

function showToast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 2000);
}

function switchTab(id, btn) {
    document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.tab').forEach(el => el.classList.remove('active'));
    document.getElementById(id).classList.add('active');
    btn.classList.add('active');
}

// ====== INIT ======
renderMenu8();
renderMenu12();
renderPromos();
updateCartUI();
