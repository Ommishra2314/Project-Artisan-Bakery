const CONFIG = {
    freeAbove: 999, delivery: 80, gst: .05
};

let COUPONS = load("lb_coupons", null) || {
    WELCOME10: {
        pct: 10, min: 0, exp: "2027-12-31"
    }, LOVELY15: {
        pct: 15, min: 1200, exp: "2027-12-31"
    }, FIRSTORDER: {
        flat: 150, min: 800, exp: "2027-12-31"
    }
};

const DEFAULT_P_RAW = [
    ["c1", "Chocolate Truffle Cake", "Cakes", 750, "Dark chocolate ganache layers", 4.8, 1, 1],
    ["c2", "Black Forest Cake", "Cakes", 700, "Cherries, cream and chocolate shavings", 4.7, 1, 0],
    ["c3", "Red Velvet Cake", "Cakes", 850, "Cream cheese frosting", 4.8, 1, 1],
    ["c4", "Butterscotch Cake", "Cakes", 650, "Crunchy praline and caramel", 4.6, 1, 0],
    ["c5", "Pineapple Cake", "Cakes", 620, "Fresh pineapple and whipped cream", 4.5, 1, 0],
    ["c6", "Fresh Fruit Cake", "Cakes", 800, "Seasonal fruit, vanilla sponge", 4.6, 1, 0],
    ["k1", "Chocolate Chip Cookies", "Cookies", 320, "Box of 8, brown butter dough", 4.7, 0, 1],
    ["k2", "Nankhatai", "Cookies", 260, "Classic ghee shortbread, box of 10", 4.8, 0, 1],
    ["k3", "Elaichi Shortbread", "Cookies", 300, "Cardamom butter shortbread", 4.6, 0, 0],
    ["k4", "Rose Pistachio Cookies", "Cookies", 360, "Rose-scented, pistachio crumb", 4.7, 0, 0],
    ["k5", "Jeera Cookies", "Cookies", 240, "Savoury cumin biscuits", 4.4, 0, 0],
    ["d1", "Chocolate Brownie", "Desserts", 180, "Fudgy, walnut-topped", 4.7, 0, 1],
    ["d2", "Tiramisu Jar", "Desserts", 260, "Mascarpone and coffee", 4.6, 0, 0],
    ["d3", "Cheesecake Slice", "Desserts", 290, "Baked New York style", 4.7, 0, 0],
    ["d4", "Assorted Cupcakes", "Desserts", 420, "Box of 4", 4.5, 0, 0],
    ["f1", "Rasmalai Cake", "Indian Fusion", 950, "Saffron milk soak, cardamom cream", 4.9, 1, 1],
    ["f2", "Kesar Pista Cake", "Indian Fusion", 900, "Saffron sponge, pistachio", 4.8, 1, 0],
    ["f3", "Gulab Jamun Cheesecake", "Indian Fusion", 380, "Syrup-soaked jamun on cheesecake", 4.8, 0, 1],
    ["f4", "Gulkand Rose Cupcakes", "Indian Fusion", 450, "Box of 4", 4.6, 0, 0],
    ["f5", "Thandai Cookies", "Indian Fusion", 340, "Fennel, almond, saffron spice", 4.5, 0, 0],
    ["f6", "Elaichi Milk Cake", "Indian Fusion", 780, "Milk-soaked cardamom sponge", 4.7, 1, 0],
    ["a3", "Seeded Whole Wheat Sourdough", "Artisan Bakery", 340, "Naturally leavened with a hearty seed crust, 600 g", 4.9, 0, 1],
    ["a4", "Almond Croissant", "Artisan Bakery", 220, "Twice-baked, filled with almond cream, each", 4.8, 0, 1],
    ["a5", "Cinnamon Morning Bun", "Artisan Bakery", 190, "Laminated layers rolled in fragrant cinnamon sugar, each", 4.7, 0, 0],
    ["a6", "Cardamom Brioche Buns", "Artisan Bakery", 260, "Soft, buttery buns with a gentle elaichi aroma, pack of 4", 4.8, 0, 0],
    ["a7", "Paneer Pesto Focaccia", "Artisan Bakery", 320, "Olive oil focaccia with paneer, herbs and cherry tomato, 400 g", 4.7, 0, 1],
    ["a8", "Spinach Feta Puff", "Artisan Bakery", 180, "Hand-folded, crisp pastry with spinach and feta, each", 4.6, 0, 0],
    ["a9", "Chocolate Hazelnut Babka", "Artisan Bakery", 390, "Twisted brioche with cocoa and roasted hazelnut, 450 g", 4.9, 0, 1],
    ["a10", "Masala Cheese Loaf", "Artisan Bakery", 300, "Savoury bake with cheddar, herbs and a mild Indian spice, 400 g", 4.7, 0, 0],
    ["h1", "Premium Cookie Box", "Hampers", 899, "Assorted cookies, gift-wrapped", 4.8, 0, 1],
    ["h2", "Festive Dessert Hamper", "Hampers", 1499, "Brownies, cookies, jars", 4.9, 0, 1],
    ["h3", "Celebration Gift Hamper", "Hampers", 1999, "Cake, cookies, chocolates", 4.8, 0, 0]
];
const mapP = a => ({
    id: a[0], name: a[1], cat: a[2], price: a[3], desc: a[4], rating: a[5], cake: a[6] === 1, best: a[7] === 1, stock: 20, img: ""
});
const DEFAULT_P = DEFAULT_P_RAW.map(mapP);
let P = DEFAULT_P.slice();

{
    const sv = load("lb_products", null);
    if (sv) {
        P = sv.filter(p => p.id !== "a1" && p.id !== "a2");
        const fresh = DEFAULT_P.filter(d => d.cat === "Artisan Bakery" && !P.some(x => x.id === d.id));
        if (fresh.length)
            P = [...P, ...fresh];
    }
}

const saveProducts = () => save("lb_products", P);

const PHOTOS = {
    c1: 'https://crm.lamara.in/products/products/1744953959item_Chocolate_Simnel_best_bangalore_birthday_cake.jpeg',
    c2: 'https://images.pexels.com/photos/29487464/pexels-photo-29487464.jpeg?auto=compress&cs=tinysrgb&w=900',
    c3: 'https://images.pexels.com/photos/33339343/pexels-photo-33339343.jpeg?auto=compress&cs=tinysrgb&w=900',
    c4: 'https://cdnnew.igp.com/f_auto%2Cq_auto%2Ct_prodth/products/p-golden-butterscotch-celebration-cake-457744-m.jpg',
    c5: 'https://images.pexels.com/photos/34637993/pexels-photo-34637993.jpeg?auto=compress&cs=tinysrgb&w=900',
    c6: 'https://images.pexels.com/photos/15071187/pexels-photo-15071187.jpeg?auto=compress&cs=tinysrgb&w=900',
    k1: 'https://images.pexels.com/photos/38931533/pexels-photo-38931533.jpeg?auto=compress&cs=tinysrgb&w=900',
    k2: 'https://www.lifeberrys.com/img/article/nankhatai-1663406327-lb.jpg',
    k3: 'https://images.pexels.com/photos/7886775/pexels-photo-7886775.jpeg?auto=compress&cs=tinysrgb&w=900',
    k4: 'https://crumbandsponge.com/cdn/shop/files/image_3231add8-6eea-4c81-9a68-a1cf76cdb54e.jpg?v=1683236489&width=900',
    k5: 'https://static.toiimg.com/thumb/75677794.cms?height=800&imgsize=1422703&width=800',
    d1: 'https://images.pexels.com/photos/39074559/pexels-photo-39074559.jpeg?auto=compress&cs=tinysrgb&w=900',
    d2: 'https://www.fnp.com/images/pr/l/v20200829112601/tiramisu-jar-cake_1.jpg',
    d3: 'https://images.pexels.com/photos/10964778/pexels-photo-10964778.jpeg?auto=compress&cs=tinysrgb&w=900',
    d4: 'https://images.pexels.com/photos/36332470/pexels-photo-36332470.jpeg?auto=compress&cs=tinysrgb&w=900',
    f1: 'https://ovenmagick.com/cdn/shop/files/38.png?v=1710310331&width=900',
    f2: 'https://cakeybakey.in/image/cache/catalog/keshar%20pista%20cake-739x762.jpg',
    f3: 'https://cdn.indiaphile.info/wp-content/uploads/2022/12/stp-gulab-jamun-cheesecake-4284.jpg?width=900',
    f4: 'https://img-global.cpcdn.com/recipes/9a3bd91c791665d0/680x781cq80/eggless-gulkand-cupcakes-recipe-main-photo.jpg',
    f5: 'https://images.archanaskitchen.com/images/recipes/snack-recipes/indian-snack-recipes/Eggless_Thandai_Cookies_04a15b32e8.jpg',
    f6: 'https://i0.wp.com/annikaeats.com/wp-content/uploads/2024/10/DSC_0921.jpg?fit=683%2C1024&ssl=1',
    h1: 'https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy%2Cf_auto%2Cq_auto/51ef207b6d95ecbbc2c5bbadc852bd09',
    h2: 'https://images.pexels.com/photos/29638660/pexels-photo-29638660.jpeg?auto=compress&cs=tinysrgb&w=900',
    h3: 'https://cdn.uengage.io/uploads/7175/image-878713-1772111556.jpeg',
    a3: 'assets/artisan-seeded-sourdough.jpg',
    a4: 'assets/artisan-almond-croissant.jpg',
    a5: 'assets/artisan-cinnamon-roll.jpg',
    a6: 'assets/artisan-cardamom-brioche.jpg',
    a7: 'assets/artisan-paneer-focaccia.jpg',
    a8: 'assets/artisan-spinach-feta-puff.jpg',
    a9: 'assets/artisan-chocolate-babka.jpg',
    a10: 'assets/artisan-masala-cheese-loaf.jpg',
};
P.forEach(p => p.img = PHOTOS[p.id] || p.img || "");

const CATS = ["Cakes", "Artisan Bakery", "Cookies", "Desserts", "Indian Fusion", "Hampers"];

const SIZES = {
    "0.5 kg": 1, "1 kg": 1.8, "1.5 kg": 2.6
};

const HUES = ["#f3d9c6", "#ead7b5", "#f0c9c0", "#e3d3bd", "#e8cfa8"];

const $ = s => document.querySelector(s), app = $("#app");

const rs = n => "₹" + Math.round(n).toLocaleString("en-IN");

const esc = s => String(s).replace(/[&<>"']/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[c]));

function load(k, d) {
    try {
        return JSON.parse(localStorage.getItem(k)) || d;
    }
    catch (e) {
        return d;
    }
}

function save(k, v) {
    try {
        localStorage.setItem(k, JSON.stringify(v));
    }
    catch (e) { }
}

let cart = load("lb_cart", []), wish = load("lb_wish", []), coupon = load("lb_coupon", null);
cart = cart.filter(l => P.some(p => p.id === l.id));
wish = wish.filter(id => P.some(p => p.id === id));

function toast(m) {
    const t = $("#toast");
    t.textContent = m;
    t.classList.add("on");
    clearTimeout(toast.h);
    toast.h = setTimeout(() => t.classList.remove("on"), 1800);
}

const prod = id => P.find(p => p.id === id);

const unit = l => {
    const p = prod(l.id);
    return p.price * (p.cake ? (SIZES[l.size] || 1) : 1);
};

function totals() {
    const sub = cart.reduce((s, l) => s + unit(l) * l.q, 0);
    let disc = 0, msg = "";
    if (coupon) {
        const c = COUPONS[coupon];
        if (!c)
            msg = "Coupon not found";
        else if (new Date(c.exp) < new Date())
            msg = "Coupon expired";
        else if (sub < c.min)
            msg = "Add " + rs(c.min - sub) + " more to use " + coupon;
        else
            disc = c.pct ? sub * c.pct / 100 : Math.min(c.flat, sub);
    }
    const net = sub - disc, ship = !sub ? 0 : (net >= CONFIG.freeAbove ? 0 : CONFIG.delivery), tax = net * CONFIG.gst;
    return {
        sub, disc, msg, ship, tax, total: net + ship + tax
    };
}

function stars(r) {
    return "★".repeat(Math.round(r)) + "☆".repeat(5 - Math.round(r)) + " " + r;
}

function counts() {
    $("#cc").textContent = cart.reduce((s, l) => s + l.q, 0);
    $("#wc").textContent = wish.length;
    save("lb_cart", cart);
    save("lb_wish", wish);
    save("lb_coupon", coupon);
    const u = me();
    $("#acc").textContent = u ? (u.name || u.email.split("@")[0]).trim().split(" ")[0] : "Login";
    $("#acc").title = u ? "My account" : "Log in";
    $("#acc").href = u ? "#account" : "#login";
}

function pic(p) {
    const i = P.indexOf(p) % 5;
    return `<div class="ph" style="background:${HUES[i]}"><img src="${esc(p.img)}" alt="${esc(p.name)}" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()"><span>${esc(p.name)}</span></div>`;
}

function card(p) {
    const i = P.indexOf(p) % 5;
    return `<article class="card">${pic(p)}<div class="cb">${p.best ? '<span class="tag">Bestseller</span>' : ''}<h3>${esc(p.name)}</h3>
<div class="muted">${esc(p.desc)}</div>
<div class="muted" aria-label="Rating ${p.rating}">${stars(p.rating)}</div>
<div class="price">${p.cake ? "From " : ""}${rs(p.price)}</div>${p.cake ? `<select id="sz-${p.id}" aria-label="Size">${Object.keys(SIZES).map(s => `<option>${s}</option>`).join("")}</select>` : ""}
<div class="sp"><button class="btn sm" data-add="${p.id}" ${p.stock < 1 ? "disabled" : ""}>${p.stock < 1 ? "Sold out" : "Add to cart"}</button><button class="btn sm alt" data-wish="${p.id}" aria-pressed="${wish.includes(p.id)}">${wish.includes(p.id) ? "♥ Saved" : "♡ Save"}</button></div>
</div>
</article>`;
}

function home() {
    return `<div class="hero"><p class="eyebrow">Artisan Bakery &amp; Designer Cake Shop</p><h1>A Little Tradition. A Lot of Indulgence.</h1><p>Discover handcrafted delights where timeless Indian flavours meet the art of modern baking.</p>
<div class="row"><a class="btn" href="#shop">Explore Our Collection</a><a class="btn alt" href="#custom">Order a Celebration Cake</a></div>
</div>
<section>
<h2>Shop by category</h2>
<div class="cats">${CATS.map(c => `<a class="cat" href="#shop/${c}" style="text-decoration:none">${c}</a>`).join("")}</div>
</section>
<section>
<h2>Our Artisan Bakery</h2>
<p class="muted">Small-batch breads and viennoiserie, slow-fermented and baked fresh every morning.</p>
<div class="grid">${P.filter(p => p.cat === "Artisan Bakery").map(card).join("")}</div>
</section>
<section>
<h2>Bestsellers</h2>
<div class="grid">${P.filter(p => p.best).map(card).join("")}</div>
</section>
<section>
<h2>Artisan Bakery's Special Collection</h2>
<div class="grid">${P.filter(p => p.cat === "Indian Fusion").slice(0, 4).map(card).join("")}</div>
</section>
<section>
<h2>Customer reviews</h2>
<p class="muted">Sample reviews shown for demonstration. They will be replaced by genuine customer reviews.</p>
<div class="rev">
<div class="card">
<div class="stars" aria-label="5 out of 5 stars">★★★★★</div>
<p>“The Rasmalai Cake was the star of our family dinner. Soft, not too sweet, and the saffron flavour was lovely.”</p>
<div class="who"><strong>Priya Sharma</strong><span class="muted"> · Ludhiana</span></div>
</div>
<div class="card">
<div class="stars" aria-label="5 out of 5 stars">★★★★★</div>
<p>“Ordered the Chocolate Truffle Cake for my wife's birthday. Rich, moist and arrived well packed.”</p>
<div class="who"><strong>Arjun Mehta</strong><span class="muted"> · Jalandhar</span></div>
</div>
<div class="card">
<div class="stars" aria-label="4 out of 5 stars">★★★★☆</div>
<p>“Nankhatai tastes just like home. Crumbly and full of ghee. Would love a larger box size.”</p>
<div class="who"><strong>Simran Kaur</strong><span class="muted"> · Phagwara</span></div>
</div>
<div class="card">
<div class="stars" aria-label="5 out of 5 stars">★★★★★</div>
<p>“The Festive Dessert Hamper made a perfect Diwali gift. Everyone in the office asked where it was from.”</p>
<div class="who"><strong>Rohit Verma</strong><span class="muted"> · Amritsar</span></div>
</div>
<div class="card">
<div class="stars" aria-label="4 out of 5 stars">★★★★☆</div>
<p>“Gulab Jamun Cheesecake is a fun twist. Creamy base, and the jamun on top was soft.”</p>
<div class="who"><strong>Ananya Iyer</strong><span class="muted"> · Chandigarh</span></div>
</div>
</div>
</section>
`;
}

let F = {
    q: "", cat: "", egg: false, sort: "pop", max: 2500
};

function shopList() {
    let r = P.filter(p => (!F.cat || p.cat === F.cat) && (!F.q || (p.name + p.desc + p.cat).toLowerCase().includes(F.q.toLowerCase())) && p.price <= F.max && (!F.egg || p.cake));
    r.sort((a, b) => F.sort === "lo" ? a.price - b.price : F.sort === "hi" ? b.price - a.price : F.sort === "rt" ? b.rating - a.rating : (b.best - a.best) || b.rating - a.rating);
    return r.length ? `<div class="grid">${r.map(card).join("")}</div>` : `<p>No products match. Clear a filter or try another search.</p>`;
}

function shop(cat) {
    if (cat !== undefined)
        F.cat = cat;
    return `<h2 id="sh">${esc(F.cat || "All products")}</h2>
<div class="bar2"><input id="q" type="search" placeholder="Search cakes, flavours…" value="${esc(F.q)}" aria-label="Search"><select id="cat" aria-label="Category"><option value="">All categories</option>${CATS.map(c => `<option ${F.cat === c ? "selected" : ""}>${c}</option>`).join("")}</select><select id="sort" aria-label="Sort"><option value="pop" ${F.sort === "pop" ? "selected" : ""}>Popularity</option><option value="rt" ${F.sort === "rt" ? "selected" : ""}>Rating</option><option value="lo" ${F.sort === "lo" ? "selected" : ""}>Price: low to high</option><option value="hi" ${F.sort === "hi" ? "selected" : ""}>Price: high to low</option></select>
<label class="row"><input type="range" id="max" min="200" max="2500" step="100" value="${F.max}">Up to ${rs(F.max)}</label>
<label class="row"><input type="checkbox" id="egg" ${F.egg ? "checked" : ""}>Cakes (eggless option)</label>
<button class="btn sm alt" id="clr">Clear filters</button></div>
<div id="res">${shopList()}</div>`;
}

function cartV() {
    if (!cart.length)
        return `<h2>Your cart</h2>
<p>Your cart is empty.</p>
<a class="btn" href="#shop">Continue shopping</a>`;
    const t = totals();
    return `<h2>Your cart</h2>
<div class="lines">${cart.map((l, i) => {
        const p = prod(l.id);
        return `<div class="line">${pic(p)}<div><strong>${esc(p.name)}</strong>
<div class="muted">${p.cake ? esc(l.size) + " · " + esc(l.egg) : ""} ${rs(unit(l))}</div>
</div>
<div class="row"><button class="btn sm alt" data-q="${i}:-1" aria-label="Decrease">−</button><span>${l.q}</span><button class="btn sm alt" data-q="${i}:1" aria-label="Increase">+</button><button class="btn sm alt" data-rm="${i}">Remove</button></div>
</div>`;
    }).join("")}</div>
 <div class="bar2"><input id="cp" placeholder="Coupon code" value="${esc(coupon || "")}" aria-label="Coupon code"><button class="btn sm" id="apc">Apply</button>${coupon ? '<button class="btn sm alt" id="rmc">Remove</button>' : ""}</div>${t.msg ? `<div class="err">${esc(t.msg)}</div>` : ""}
 <div class="sum">
<div><span>Subtotal</span><span>${rs(t.sub)}</span></div>
<div><span>Discount</span><span>−${rs(t.disc)}</span></div>
<div><span>Delivery</span><span>${t.ship ? rs(t.ship) : "Free"}</span></div>
<div><span>GST (5%)</span><span>${rs(t.tax)}</span></div>
<div class="t"><span>Payable</span><span>${rs(t.total)}</span></div>
</div>
 <div class="row" style="margin-top:14px"><a class="btn alt" href="#shop">Continue shopping</a><a class="btn" href="#checkout">Proceed to checkout</a></div>`;
}

function wishV() {
    return `<h2>Wishlist</h2>${wish.length ? `<div class="grid">${wish.map(prod).filter(Boolean).map(card).join("")}</div>` : `<p>Nothing saved yet. Tap Save on any product.</p>
<a class="btn" href="#shop">Browse the shop</a>`}`;
}

function checkout() {
    if (!cart.length)
        return `<h2>Checkout</h2>
<p>Your cart is empty.</p>
<a class="btn" href="#shop">Browse the shop</a>`;
    const t = totals();
    return `<h2>Checkout</h2>
<p class="muted">Payment: Cash on delivery</p>
 <form class="f" id="co" novalidate>
<label>Full name<input name="name" required autocomplete="name" value="${esc((me() || {}).name || "")}"></label>
<label>Mobile number<input name="phone" required inputmode="numeric" autocomplete="tel" value="${esc((me() || {}).phone || "")}"></label>
<label>Email<input name="email" type="email" required value="${esc((me() || {}).email || "")}"></label>
 <label>House / flat and street<input name="addr" required></label>
<label>Area and landmark<input name="area" required></label>
<label>City<input name="city" required></label>
<label>PIN code<input name="pin" required inputmode="numeric" maxlength="6"></label>
 <label>Delivery date<input name="date" type="date" required min="${new Date(Date.now() + 864e5).toISOString().slice(0, 10)}"></label>
<label>Delivery type<select name="mode"><option>Home delivery</option><option>Store pickup</option></select></label>
<label>Gift message (optional)<textarea name="msg" rows="2"></textarea></label>
 <div class="err" id="ce"></div>
<div class="sum">
<div class="t"><span>Payable</span><span>${rs(t.total)}</span></div>
</div>
<button class="btn">Place order (cash on delivery)</button></form>`;
}

function custom() {
    return `<h2>Custom cake designer</h2>
<p>Pick your options for an estimate. Designs are confirmed manually by the bakery before any payment.</p>
<form class="f" id="cu">
<label>Occasion<select name="o"><option>Birthday</option><option>Wedding</option><option>Anniversary</option><option>Baby shower</option><option>Engagement</option><option>Corporate</option></select></label>
 <label>Weight<select name="w">${["0.5 kg", "1 kg", "1.5 kg", "2 kg", "3 kg"].map(w => `<option>${w}</option>`).join("")}</select></label>
<label>Flavour<select name="fl"><option>Chocolate</option><option>Vanilla</option><option>Red velvet</option><option>Rasmalai</option><option>Kesar pista</option></select></label>
 <label>Egg<select name="e"><option>Eggless</option><option>Regular</option></select></label>
<label>Decoration<select name="d"><option value="0">Simple</option><option value="300">Themed toppers</option><option value="700">Detailed fondant art</option></select></label>
<label>Message on cake<input name="m" maxlength="40"></label>
<label>Mobile number<input name="ph" required inputmode="numeric" placeholder="10-digit number"></label>
<label>Delivery date<input name="dt" type="date" required min="${new Date(Date.now() + 864e5).toISOString().slice(0, 10)}"></label>
 <div class="sum">
<div class="t"><span>Estimated price</span><span id="est"></span></div>
</div>
<button class="btn">Send design enquiry</button></form>`;
}

let keepF = false;

function route() {
    let h = "home";
    try {
        h = decodeURIComponent(location.hash.slice(1)) || "home";
    }
    catch (e) { }
    const [v, arg] = h.split("/"), views = {
        home, shop: () => keepF ? shop() : shop(arg || ""), cart: cartV, wishlist: wishV, checkout, custom, ...EXT.views
    };
    app.innerHTML = (Object.prototype.hasOwnProperty.call(views, v) ? views[v](arg) : "") || home();
    document.querySelectorAll("nav a").forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + h));
    counts();
    bind(v);
    if (Object.prototype.hasOwnProperty.call(EXT.bind, v))
        EXT.bind[v](arg);
    menu(false);
    if (!keepF) {
        window.scrollTo(0, 0);
        app.focus({ preventScroll: true });
    }
}

function rerender() {
    const y = scrollY;
    keepF = true;
    try {
        route();
    }
    finally {
        keepF = false;
    }
    scrollTo(0, y);
}

function bind(v) {
    if (v === "shop") {
        const g = i => $("#" + i), bar = $(".bar2");
        const upd = () => {
            F.q = g("q").value;
            F.cat = g("cat").value;
            F.sort = g("sort").value;
            F.max = +g("max").value;
            F.egg = g("egg").checked;
            g("max").nextSibling.textContent = "Up to " + rs(F.max);
            g("sh").textContent = F.cat || "All products";
            g("res").innerHTML = shopList();
        };
        bar.addEventListener("input", upd);
        bar.addEventListener("change", upd);
        $("#clr").onclick = () => {
            F = {
                q: "", cat: "", egg: false, sort: "pop", max: 2500
            };
            rerender();
        };
    }
    if (v === "cart") {
        const a = $("#apc"), cp = $("#cp");
        if (a && cp)
            cp.onkeydown = e => {
                if (e.key === "Enter") {
                    e.preventDefault();
                    a.click();
                }
            };
        if (a)
            a.onclick = () => {
                const c = $("#cp").value.trim().toUpperCase();
                if (!COUPONS[c]) {
                    toast("Coupon not found");
                    return;
                }
                coupon = c;
                rerender();
            };
        const r = $("#rmc");
        if (r)
            r.onclick = () => {
                coupon = null;
                rerender();
            };
    }
    if (v === "checkout") {
        const f = $("#co");
        if (f)
            f.onsubmit = e => {
                e.preventDefault();
                const d = Object.fromEntries(new FormData(f)), er = [];
                if (!d.name.trim())
                    er.push("Enter your full name.");
                if (!/^[6-9]\d{9}$/.test(d.phone.trim()))
                    er.push("Enter a valid 10-digit Indian mobile number.");
                if (!/^\S+@\S+\.\S+$/.test(d.email.trim()))
                    er.push("Enter a valid email.");
                if (!/^\d{6}$/.test(d.pin.trim()))
                    er.push("Enter a 6-digit PIN code.");
                if (!d.addr.trim() || !d.area.trim() || !d.city.trim())
                    er.push("Complete the delivery address.");
                if (!d.date)
                    er.push("Choose a delivery date.");
                cart.forEach(l => {
                    const p = prod(l.id);
                    if (p.stock < l.q)
                        er.push(p.name + " has only " + p.stock + " left.");
                });
                $("#ce").textContent = er.join(" ");
                if (er.length)
                    return;
                const t = totals();
                const o = {
                    id: "LB" + Date.now().toString(36).toUpperCase(), date: new Date().toISOString(), email: d.email.trim().toLowerCase(), customer: d.name.trim(), phone: d.phone.trim(), addr: [d.addr, d.area, d.city, d.pin].map(x => x.trim()).join(", "), when: d.date, mode: d.mode, msg: d.msg, items: cart.map(l => ({
                        id: l.id, name: prod(l.id).name, size: l.size, egg: l.egg, q: l.q, unit: unit(l)
                    })), sub: t.sub, disc: t.disc, coupon: t.disc ? coupon : null, ship: t.ship, tax: t.tax, total: t.total, pay: "Cash on delivery (unpaid)", status: "Order placed"
                };
                cart.forEach(l => {
                    prod(l.id).stock -= l.q;
                });
                saveProducts();
                O.set([o, ...O.get()]);
                cart = [];
                coupon = null;
                counts();
                location.hash = "#done/" + o.id;
            };
    }
    if (v === "custom") {
        const f = $("#cu"), W = {
            "0.5 kg": 600, "1 kg": 1100, "1.5 kg": 1600, "2 kg": 2100, "3 kg": 3000
        }, u = () => {
            const d = Object.fromEntries(new FormData(f));
            $("#est").textContent = "from " + rs(W[d.w] + (+d.d) + (d.fl === "Rasmalai" || d.fl === "Kesar pista" ? 150 : 0));
        };
        f.onchange = u;
        u();
        f.onsubmit = e => {
            e.preventDefault();
            const d = Object.fromEntries(new FormData(f));
            if (!/^[6-9]\d{9}$/.test(d.ph.trim())) {
                toast("Enter a valid 10-digit mobile number");
                return;
            }
            const q = load("lb_enq", []);
            q.unshift({
                id: "CK" + Date.now().toString(36).toUpperCase(), by: d.ph.trim(), o: d.o, w: d.w, fl: d.fl, e: d.e, m: d.m, dt: d.dt, est: $("#est").textContent
            });
            save("lb_enq", q);
            f.reset();
            u();
            toast("Enquiry saved. The bakery will confirm the design before any payment.");
        };
    }
}

document.addEventListener("click", e => {
    const b = e.target.closest("[data-add],[data-wish],[data-q],[data-rm]");
    if (!b)
        return;
    const d = b.dataset;
    if (d.add) {
        const p = prod(d.add), sel = b.closest(".card")?.querySelector("select"), size = p.cake ? (sel ? sel.value : Object.keys(SIZES)[0]) : "", egg = p.cake ? "Eggless" : "", k = cart.find(l => l.id === p.id && l.size === size), max = Math.min(10, p.stock);
        if (k && k.q >= max) {
            toast("Maximum quantity reached");
            return;
        }
        if (k)
            k.q++;
        else
            cart.push({
                id: p.id, size, egg, q: 1
            });
        counts();
        toast("Added to cart");
    }
    if (d.wish) {
        const i = wish.indexOf(d.wish), on = i < 0;
        on ? wish.push(d.wish) : wish.splice(i, 1);
        if (location.hash.startsWith("#wishlist")) {
            rerender();
        }
        else {
            counts();
            document.querySelectorAll('[data-wish="' + d.wish + '"]').forEach(x => {
                x.textContent = on ? "♥ Saved" : "♡ Save";
                x.setAttribute("aria-pressed", on);
            });
        }
        toast(on ? "Saved to wishlist" : "Removed from wishlist");
    }
    if (d.q) {
        const [i, n] = d.q.split(":");
        cart[i].q = Math.max(1, Math.min(10, prod(cart[i].id).stock, cart[i].q + +n));
        rerender();
    }
    if (d.rm) {
        cart.splice(+d.rm, 1);
        rerender();
    }
});

const hd = $("#hd"), mt = $("#mt");

function menu(open) {
    hd.classList.toggle("open", open);
    mt.setAttribute("aria-expanded", String(open));
    mt.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}

mt.onclick = () => menu(!hd.classList.contains("open"));

document.addEventListener("click", e => {
    if (hd.classList.contains("open") && (e.target.closest("nav a") || !e.target.closest("#hd")))
        menu(false);
});

addEventListener("keydown", e => {
    if (e.key === "Escape")
        menu(false);
});

addEventListener("resize", () => {
    if (innerWidth > 980)
        menu(false);
});

addEventListener("hashchange", route);

route();
