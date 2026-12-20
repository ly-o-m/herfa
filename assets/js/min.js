const products = [
    { id: 1, name: "جزدان مطرز", cat: "tatreez", catName: "تطريز", maker: "أم محمد • غزة", price: 30, img: "assets/images/pouch.jpg", desc: "جزدان للمناسبات" },
    { id: 2, name: "حقيبة توت مطرزة", cat: "tatreez", catName: "تطريز", maker: "أم محمد • غزة", price: 85, img: "assets/images/tote.jpg", desc: "حقيبة عملية" },
    { id: 3, name: "محفظة علم فلسطين", cat: "tatreez", catName: "تطريز", maker: "أم محمد • غزة", price: 35, img: "assets/images/wallet.jpg", desc: "محفظة مطرزة" },
    { id: 4, name: "مخدة مطرزة", cat: "tatreez", catName: "تطريز", maker: "أم محمد • غزة", price: 55, img: "assets/images/pillow.jpg", desc: "مخدة للصالون" },
    { id: 5, name: "شال مطرز", cat: "tatreez", catName: "تطريز", maker: "أم محمد • غزة", price: 120, img: "assets/images/shawl.jpg", desc: "شال أصيل" },
    { id: 6, name: "كلتش أحمر مطرز", cat: "tatreez", catName: "تطريز", maker: "أم محمد • غزة", price: 70, img: "assets/images/clutch.jpg", desc: "كلتش سهرة" },
    { id: 7, name: "مفرش طاولة مطرز", cat: "tatreez", catName: "تطريز", maker: "أم محمد • غزة", price: 180, img: "assets/images/tablecloth.jpg", desc: "مفرش كامل" },
    { id: 8, name: "مفتول بيتي - كيلو", cat: "food", catName: "أكل بيتي", maker: "أم أحمد • خانيونس", price: 35, img: "assets/images/maftoul.jpg", desc: "مفتول على أصوله" },
    { id: 9, name: "محاشي مشكلة", cat: "food", catName: "أكل بيتي", maker: "أم أحمد • خانيونس", price: 45, img: "assets/images/mahashi.jpg", desc: "كوسا وباذنجان" },
    { id: 10, name: "ملوخية بيتي", cat: "food", catName: "أكل بيتي", maker: "أم أحمد • خانيونس", price: 25, img: "assets/images/molokhia.jpg", desc: "ملوخية طازة" },
    { id: 11, name: "مسخن - صينية", cat: "food", catName: "أكل بيتي", maker: "أم أحمد • خانيونس", price: 65, img: "assets/images/musakhan.jpg", desc: "مسخن بزيت وسماق" },
    { id: 12, name: "مقلوبة - صينية", cat: "food", catName: "أكل بيتي", maker: "أم أحمد • خانيونس", price: 55, img: "assets/images/maqluba.jpg", desc: "مقلوبة باذنجان" },
    { id: 13, name: "فلافل + حمص", cat: "food", catName: "أكل بيتي", maker: "أم أحمد • خانيونس", price: 20, img: "assets/images/falafel.jpg", desc: "فلافل مقرمشة" },
    { id: 14, name: "كنافة نابلسية", cat: "food", catName: "أكل بيتي", maker: "أم أحمد • خانيونس", price: 30, img: "assets/images/knafeh.jpg", desc: "كنافة بجبنة" },
    { id: 15, name: "ورق دوالي", cat: "food", catName: "أكل بيتي", maker: "أم أحمد • خانيونس", price: 40, img: "assets/images/dawali.jpg", desc: "ورق دوالي وليمون" },
    { id: 16, name: "حمص بطحينة", cat: "food", catName: "أكل بيتي", maker: "أم أحمد • خانيونس", price: 18, img: "assets/images/hummus.jpg", desc: "حمص بيتي" },
    { id: 17, name: "زعتر بلدي + زيت", cat: "food", catName: "أكل بيتي", maker: "أم أحمد • خانيونس", price: 40, img: "assets/images/zaatar.jpg", desc: "زعتر بلدي" },
    { id: 18, name: "عسل سدر - نص كيلو", cat: "honey", catName: "عسل", maker: "أم علي • رفح", price: 150, img: "assets/images/honey-sidr.jpg", desc: "بقوي المناعة" },
    { id: 19, name: "عسل زهر البرتقال", cat: "honey", catName: "عسل", maker: "أم علي • رفح", price: 85, img: "assets/images/honey-citrus.jpg", desc: "بهدي الأعصاب" },
    { id: 20, name: "عسل زهور برية", cat: "honey", catName: "عسل", maker: "أم علي • رفح", price: 75, img: "assets/images/honey-wild.jpg", desc: "فيتامينات طبيعية" },
    { id: 21, name: "عسل زعتر جبلي", cat: "honey", catName: "عسل", maker: "أم علي • رفح", price: 110, img: "assets/images/honey-thyme.jpg", desc: "للكحة والبلغم" },
    { id: 22, name: "قرص عسل طبيعي", cat: "honey", catName: "عسل", maker: "أم علي • رفح", price: 120, img: "assets/images/honeycomb.jpg", desc: "قرص كامل بشمعه" },
    { id: 23, name: "عسل أبيض كريمي", cat: "honey", catName: "عسل", maker: "أم علي • رفح", price: 95, img: "assets/images/honey-white.jpg", desc: "ناعم للأطفال" },
    { id: 24, name: "حقيبة كروشيه", cat: "crochet", catName: "كروشيه", maker: "أم أنس • غزة", price: 75, img: "assets/images/crochet1.jpg", desc: "حقيبة عملية" },
    { id: 25, name: "طاقية كروشيه", cat: "crochet", catName: "كروشيه", maker: "أم أنس • غزة", price: 40, img: "assets/images/crochet2.jpg", desc: "طاقية أطفال" },
    { id: 26, name: "مفرش كروشيه", cat: "crochet", catName: "كروشيه", maker: "أم أنس • غزة", price: 110, img: "assets/images/crochet3.jpg", desc: "مفرش طاولة" },
    { id: 27, name: "شنطة كروشيه ملونة", cat: "crochet", catName: "كروشيه", maker: "أم أنس • غزة", price: 65, img: "assets/images/crochet4.jpg", desc: "شنطة ملونة" },
    { id: 28, name: "دب كروشيه", cat: "crochet", catName: "كروشيه", maker: "أم أنس • غزة", price: 50, img: "assets/images/toy.jpg", desc: "لعبة آمنة" },
    { id: 29, name: "حرام كروشيه", cat: "crochet", catName: "كروشيه", maker: "أم أنس • غزة", price: 110, img: "assets/images/blanket.jpg", desc: "حرام شتوي" },
    { id: 30, name: "شمعة عود", cat: "candles", catName: "شموع", maker: "أم سارة • دير البلح", price: 30, img: "assets/images/oud.jpg", desc: "ريحة فخمة" },
    { id: 31, name: "شمعة ورد", cat: "candles", catName: "شموع", maker: "أم سارة • دير البلح", price: 28, img: "assets/images/rose.jpg", desc: "ريحة ورد" },
    { id: 32, name: "شمعة فانيلا", cat: "candles", catName: "شموع", maker: "أم سارة • دير البلح", price: 25, img: "assets/images/vanilla.jpg", desc: "ريحة حلوة" },
    { id: 33, name: "شمعة قهوة", cat: "candles", catName: "شموع", maker: "أم سارة • دير البلح", price: 24, img: "assets/images/coffee.jpg", desc: "ريحة قهوة" },
    { id: 34, name: "شمعة حمضيات", cat: "candles", catName: "شموع", maker: "أم سارة • دير البلح", price: 20, img: "assets/images/candle-citrus.jpg", desc: "برتقال وليمون" },
    { id: 35, name: "شمعة معطرة", cat: "candles", catName: "شموع", maker: "أم سارة • دير البلح", price: 22, img: "assets/images/candle.jpg", desc: "شمع صويا" },
    { id: 36, name: "شمعة لافندر", cat: "candles", catName: "شموع", maker: "أم سارة • دير البلح", price: 22, img: "assets/images/candle2.jpg", desc: "ريحة هادية" },
    { id: 37, name: "شمعة - تصميم تالت", cat: "candles", catName: "شموع", maker: "أم سارة • دير البلح", price: 26, img: "assets/images/candle3.jpg", desc: "شمعة معطرة" },
    { id: 38, name: "علبة هدية شموع", cat: "candles", catName: "شموع", maker: "أم سارة • دير البلح", price: 60, img: "assets/images/giftbox.jpg", desc: "3 شموع بعلبة" },
    { id: 39, name: "صابون زيت زيتون", cat: "candles", catName: "صابون", maker: "أم سارة • دير البلح", price: 18, img: "assets/images/soap.jpg", desc: "صابون طبيعي" },
    { id: 40, name: "صابون نابلسي", cat: "candles", catName: "صابون", maker: "أم سارة • دير البلح", price: 15, img: "assets/images/soap2.jpg", desc: "صابون نابلسي" },
];
let cart = []; let currentFilter = 'all';
function renderProducts(list = products) { const g = document.getElementById('shop'); if (!list.length) { g.innerHTML = '<p style="grid-column:span 4;text-align:center;padding:30px">ما لقينا منتج</p>'; return } g.innerHTML = list.map(p => `<div class="product-card"><img src="${p.img}"><div class="info"><span class="cat">${p.catName}</span><h3>${p.name}</h3><p class="maker">${p.maker}</p><p style="font-size:13px;color:#888">${p.desc}</p><div class="price-row"><span class="price">${p.price}₪</span><button class="add-btn" onclick="addToCart(${p.id})">+ أضيفي</button></div></div></div>`).join('') }
function filterProducts(cat, btn) { currentFilter = cat; document.querySelectorAll('.chip').forEach(c => c.classList.remove('active')); btn.classList.add('active'); renderProducts(cat === 'all' ? products : products.filter(p => p.cat === cat)) }
function searchProducts() { const q = document.getElementById('searchInput').value.trim(); renderProducts(products.filter(p => (p.name + p.maker + p.catName).includes(q) && (currentFilter === 'all' || p.cat === currentFilter))) }
function addToCart(id) { const it = cart.find(i => i.id === id); if (it) it.qty++; else { const p = products.find(x => x.id === id); cart.push({ ...p, qty: 1 }) } updateCart(); document.getElementById('cartDrawer').classList.add('open') }
function changeQty(id, d) { const it = cart.find(i => i.id === id); if (!it) return; it.qty += d; if (it.qty <= 0) cart = cart.filter(i => i.id !== id); updateCart() }
function updateCart() { document.getElementById('cartCount').textContent = cart.reduce((s, i) => s + i.qty, 0); const b = document.getElementById('cartItems'); b.innerHTML = cart.length ? cart.map(i => `<div class="cart-item"><img src="${i.img}"><b>${i.name}<br><small>${i.price}₪</small></b><button class="qty-btn" onclick="changeQty(${i.id},-1)">-</button><span>${i.qty}</span><button class="qty-btn" onclick="changeQty(${i.id},1)">+</button></div>`).join('') : '<p style="text-align:center;padding:30px;color:#999">سلتك فاضية</p>'; const t = cart.reduce((s, i) => s + i.price * i.qty, 0); const d = parseInt(document.getElementById('citySelect').value || 10); document.getElementById('cartTotal').textContent = t + '₪'; document.getElementById('deliveryCost').textContent = (cart.length ? d : 0) + '₪'; document.getElementById('grandTotal').textContent = (t + (cart.length ? d : 0)) + '₪' }
function toggleCart() { document.getElementById('cartDrawer').classList.toggle('open') }
function scrollToShop() { document.getElementById('shop').scrollIntoView({ behavior: 'smooth' }) }
function openWhatsApp(n) { alert('رح تتواصلي مع ' + n + ' على واتساب') }
function showArtisanCheck() { const sel = document.getElementById('customArtisan'); const check = document.getElementById('artisanCheck'); const txt = document.getElementById('artisanSelected'); if (sel.value) { check.style.display = 'block'; txt.textContent = '✅ تم اختيار: ' + sel.value; sel.style.border = '2px solid #25D366' } else { check.style.display = 'none'; txt.textContent = ''; sel.style.border = '1px solid #E8DCC8' } }
function checkout() { if (!cart.length) { alert('سلتك فاضية'); return } alert('تم استلام طلبك! 🎉'); cart = []; updateCart(); toggleCart() }
function submitCustom() { const n = document.getElementById('customName').value.trim(), ph = document.getElementById('customPhone').value.trim(), ty = document.getElementById('customType').value, ar = document.getElementById('customArtisan').value, de = document.getElementById('customDesc').value.trim(); if (!n || !ph || !de || !ar) { alert('لو سمحتي، عبي كل الخانات واختاري الحرفية'); return } document.getElementById('customMsg').innerHTML = 'تم إرسال طلبك بنجاح! 🎉<br>نوع الطلب: ' + ty + '<br>الحرفية: ' + ar + ' ✅<br>رح تتواصل معك خلال 24 ساعة'; document.getElementById('customMsg').classList.remove('hidden'); document.getElementById('customName').value = ''; document.getElementById('customPhone').value = ''; document.getElementById('customDesc').value = ''; document.getElementById('customArtisan').value = ''; showArtisanCheck() }
renderProducts(); updateCart();
function showArtisanCheck() {
    var sel = document.getElementById('customArtisan');
    var check = document.getElementById('artisanCheck');
    var txt = document.getElementById('artisanSelected');
    if (!sel) return;
    if (sel.value) {
        if (check) check.style.display = 'block';
        if (txt) txt.textContent = '✅ تم اختيار: ' + sel.value;
        sel.style.border = '2px solid #25D366';
    } else {
        if (check) check.style.display = 'none';
        if (txt) txt.textContent = '';
        sel.style.border = '1px solid #E8DCC8';
    }
}

function submitCustom() {
    var n = document.getElementById('customName');
    var ph = document.getElementById('customPhone');
    var ty = document.getElementById('customType');
    var ar = document.getElementById('customArtisan');
    var de = document.getElementById('customDesc');
    var msg = document.getElementById('customMsg');

    var nameVal = n ? n.value.trim() : '';
    var phoneVal = ph ? ph.value.trim() : '';
    var typeVal = ty ? ty.value : '';
    var artisanVal = ar ? ar.value : '';
    var descVal = de ? de.value.trim() : '';

    if (!nameVal || !phoneVal || !descVal || !artisanVal) {
        alert('لو سمحتي، عبي كل الخانات واختاري الحرفية');
        return false;
    }

    if (msg) {
        msg.innerHTML = 'تم إرسال طلبك بنجاح! 🎉<br>نوع الطلب: ' + typeVal + '<br>الحرفية: ' + artisanVal + ' ✅<br>رح تتواصل معك خلال 24 ساعة';
        msg.classList.remove('hidden');
        msg.style.display = 'block';
        msg.style.background = '#D1FAE5';
        msg.style.color = '#065F46';
        msg.style.padding = '14px';
        msg.style.borderRadius = '12px';
        msg.style.textAlign = 'center';
        msg.style.fontWeight = '800';
        msg.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    if (n) n.value = '';
    if (ph) ph.value = '';
    if (de) de.value = '';
    if (ar) ar.value = '';
    showArtisanCheck();
    return false;
}