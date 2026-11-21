const EXT = { views: {}, bind: {} };

const ST = ["Order placed", "Confirmed", "Preparing", "Ready for dispatch", "Out for delivery", "Delivered", "Cancelled"];

const users = () => load("lb_users", []);

const me = () => {
    const s = load("lb_session", null);
    return s && users().find(u => u.email === s.email) || null;
};

function sha256js(msg) {
    const b = new TextEncoder().encode(msg), pr = [];
    for (let n = 2; pr.length < 64; n++)
        if (pr.every(p => n % p))
            pr.push(n);
    const fr = x => Math.floor((x - Math.floor(x)) * 4294967296);
    const K = pr.map(p => fr(Math.cbrt(p))), H = pr.slice(0, 8).map(p => fr(Math.sqrt(p)));
    const len = ((b.length + 9 + 63) >> 6) << 6, m = new Uint8Array(len), dv = new DataView(m.buffer);
    m.set(b);
    m[b.length] = 0x80;
    dv.setUint32(len - 8, Math.floor(b.length * 8 / 4294967296));
    dv.setUint32(len - 4, (b.length * 8) >>> 0);
    const rot = (x, n) => (x >>> n) | (x << (32 - n)), w = new Uint32Array(64);
    for (let o = 0; o < len; o += 64) {
        for (let i = 0; i < 16; i++)
            w[i] = dv.getUint32(o + i * 4);
        for (let i = 16; i < 64; i++) {
            const a = w[i - 15], c = w[i - 2];
            w[i] = (w[i - 16] + (rot(a, 7) ^ rot(a, 18) ^ (a >>> 3)) + w[i - 7] + (rot(c, 17) ^ rot(c, 19) ^ (c >>> 10))) >>> 0;
        }
        let [a, bb, c, d, e, f, g, h] = H;
        for (let i = 0; i < 64; i++) {
            const t1 = (h + (rot(e, 6) ^ rot(e, 11) ^ rot(e, 25)) + ((e & f) ^ (~e & g)) + K[i] + w[i]) >>> 0;
            const t2 = ((rot(a, 2) ^ rot(a, 13) ^ rot(a, 22)) + ((a & bb) ^ (a & c) ^ (bb & c))) >>> 0;
            h = g; g = f; f = e; e = (d + t1) >>> 0; d = c; c = bb; bb = a; a = (t1 + t2) >>> 0;
        }
        [a, bb, c, d, e, f, g, h].forEach((v, i) => H[i] = (H[i] + v) >>> 0);
    }
    return H.map(v => v.toString(16).padStart(8, "0")).join("");
}

const sha = async (t) => {
    if (window.crypto && crypto.subtle) {
        try {
            return [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t)))].map(b => b.toString(16).padStart(2, "0")).join("");
        }
        catch (e) { }
    }
    return sha256js(t);
};

const mkHash = async (pw) => {
    const salt = [...crypto.getRandomValues(new Uint32Array(4))].join("-");
    return { salt, hash: await sha(salt + pw) };
};

const goHome = () => {
    if (location.hash === "#home")
        route();
    else
        location.hash = "#home";
};

const signIn = u => {
    save("lb_session", { email: u.email });
    goHome();
};

const box = (t, b) => `<div class="authbox">
<h2>${t}</h2>${b}</div>`;

const O = { get: () => load("lb_orders", []), set: v => save("lb_orders", v) };

EXT.views.done = id => {
    const o = O.get().find(x => x.id === id);
    if (!o)
        return `<h2>Order not found</h2>
<a class="btn" href="#shop">Continue shopping</a>`;
    return `<h2>Thank you for choosing Artisan Bakery!</h2>
<div class="note">Order <strong>${esc(o.id)}</strong> is saved in this browser (demo). Payment: ${esc(o.pay)}. No email or SMS is sent in this version.</div>
 <p>${esc(o.customer)} · ${new Date(o.date).toLocaleDateString("en-IN")}<br>${esc(o.addr)}</p>
<div class="lines">${o.items.map(i => `<div class="line">
<div><strong>${esc(i.name)}</strong>
<div class="muted">${esc(i.size || "")} ×${i.q}</div>
</div>
<strong>${rs(i.unit * i.q)}</strong></div>`).join("")}</div>
 <div class="sum" style="margin-top:14px">
<div class="t"><span>Total</span><span>${rs(o.total)}</span></div>
</div>
<div class="row" style="margin-top:14px"><a class="btn" href="#track/${esc(o.id)}">Track order</a><a class="btn alt" href="#shop">Continue shopping</a></div>`;
};

EXT.views.login = () => me() ? EXT.views.account() : box("Log in", `<form class="f" id="lg">
<label>Email<input name="email" type="email" required autocomplete="email"></label>
<label>Password<input name="pw" type="password" required autocomplete="current-password"></label>
<a class="fp" href="#forgot">Forgot password?</a>
<div class="err" id="le"></div>
<button class="btn">Log in</button></form>
<p class="muted">New to Artisan Bakery? <a href="#signup">Create an account</a></p>`);

EXT.bind.login = () => {
    const f = $("#lg");
    if (!f)
        return EXT.bind.account();
    f.onsubmit = async (e) => {
        e.preventDefault();
        const d = Object.fromEntries(new FormData(f)), u = users().find(x => x.email === d.email.trim().toLowerCase());
        if (!u || u.hash !== await sha(u.salt + d.pw)) {
            $("#le").textContent = "Email or password is incorrect.";
            return;
        }
        signIn(u);
    };
};

EXT.views.signup = () => me() ? EXT.views.account() : box("Create account", `<form class="f" id="su">
<label>Full name<input name="name" required autocomplete="name"></label>
<label>Email<input name="email" type="email" required autocomplete="email"></label>
<label>Mobile number<input name="phone" required inputmode="numeric" maxlength="10" autocomplete="tel" placeholder="10-digit number"></label>
<label>Password (8+ characters)<input name="pw" type="password" required minlength="8" autocomplete="new-password"></label>
<label>Confirm password<input name="pw2" type="password" required minlength="8" autocomplete="new-password"></label>
<div class="err" id="se"></div>
<button class="btn">Create account</button></form>
<p class="muted">Already have an account? <a href="#login">Log in</a></p>`);

EXT.bind.signup = () => {
    const f = $("#su");
    if (!f)
        return EXT.bind.account();
    f.onsubmit = async (e) => {
        e.preventDefault();
        const d = Object.fromEntries(new FormData(f)), em = d.email.trim().toLowerCase(), er = $("#se");
        if (d.name.trim().length < 2) {
            er.textContent = "Enter your full name.";
            return;
        }
        if (!/^[6-9]\d{9}$/.test(d.phone.trim())) {
            er.textContent = "Enter a valid 10-digit Indian mobile number.";
            return;
        }
        if (d.pw.length < 8) {
            er.textContent = "Password must be at least 8 characters.";
            return;
        }
        if (d.pw !== d.pw2) {
            er.textContent = "Passwords do not match.";
            return;
        }
        if (users().some(x => x.email === em)) {
            er.textContent = "An account with this email already exists. Log in instead.";
            return;
        }
        const u = {
            name: d.name.trim(), phone: d.phone.trim(), email: em, ...await mkHash(d.pw), created: new Date().toISOString()
        };
        save("lb_users", [...users(), u]);
        signIn(u);
    };
};

EXT.views.forgot = () => box("Reset your password", `<form class="f" id="fg">
<div class="note">Email delivery is not connected yet, so in this demo you can set a new password right here. The live site will email a reset link instead.</div>
<label>Email<input name="email" type="email" required autocomplete="email"></label>
<label>New password (8+ characters)<input name="pw" type="password" required minlength="8" autocomplete="new-password"></label>
<div class="err" id="fe"></div>
<button class="btn">Reset password</button></form>
<p class="muted"><a href="#login">Back to log in</a></p>`);

EXT.bind.forgot = () => {
    const f = $("#fg");
    if (!f)
        return;
    f.onsubmit = async (e) => {
        e.preventDefault();
        const d = Object.fromEntries(new FormData(f)), er = $("#fe"), all = users(), u = all.find(x => x.email === d.email.trim().toLowerCase());
        if (!u) {
            er.textContent = "No account found with this email.";
            return;
        }
        if (d.pw.length < 8) {
            er.textContent = "Password must be at least 8 characters.";
            return;
        }
        Object.assign(u, await mkHash(d.pw));
        save("lb_users", all);
        toast("Password updated. Please log in.");
        location.hash = "#login";
    };
};

EXT.views.account = () => {
    const u = me();
    if (!u)
        return EXT.views.login();
    const os = O.get().filter(o => o.email === u.email);
    return `<h2>My account</h2>
<p>${esc(u.name || "")}<br>${esc(u.email)}${u.phone ? " · " + esc(u.phone) : ""}</p>
<div class="row"><button class="btn sm alt" id="lo">Log out</button></div>
<h3 style="margin-top:28px">Order history</h3>${os.length ? os.map(o => `<div class="card" style="padding:14px;margin-bottom:10px"><strong>${esc(o.id)}</strong> · ${new Date(o.date).toLocaleDateString("en-IN")} · ${rs(o.total)} · ${esc(o.status)}<div class="muted">${o.items.map(i => esc(i.name) + " ×" + i.q).join(", ")}</div>
</div>`).join("") : "<p>No orders yet.</p>"}`;
};

EXT.bind.account = () => {
    if ($("#lg"))
        return EXT.bind.login();
    const b = $("#lo");
    if (b)
        b.onclick = () => {
            try {
                localStorage.removeItem("lb_session");
            }
            catch (e) { }
            goHome();
        };
};

const findOrder = id => O.get().find(x => x.id === String(id || "").trim().toUpperCase());

function trackHTML(o) {
    if (!o)
        return `<div class="note">We couldn’t find an order with that ID. Please check the order ID on your confirmation page and try again.</div>`;
    const cur = ST.indexOf(o.status), dt = d => new Date(d).toLocaleDateString("en-IN", {
        day: "numeric", month: "short", year: "numeric"
    });
    return `<div class="card trk">
<div class="trkh">
<div>
<div class="muted">Order ID</div>
<strong style="font-size:20px">${esc(o.id)}</strong></div>
<div>
<div class="muted">Placed on</div>
<strong>${dt(o.date)}</strong></div>
<div>
<div class="muted">Delivery date</div>
<strong>${esc(o.when)}</strong></div>
<div>
<div class="muted">Total</div>
<strong>${rs(o.total)}</strong></div>
<span class="badge ${o.status === "Cancelled" ? "bad" : ""}">${esc(o.status)}</span></div>
 ${o.status === "Cancelled" ? `<p class="err">This order was cancelled.</p>` : `<ol class="stp" aria-label="Order progress">${ST.slice(0, 6).map((s, i) => `<li class="${i <= cur ? "done" : ""}">${s}</li>`).join("")}</ol>`}
 <div class="cols">
<div>
<h3>Items</h3>${o.items.map(i => `<div class="muted" style="margin-bottom:4px">${esc(i.name)}${i.size ? " (" + esc(i.size) + ")" : ""} × ${i.q}</div>`).join("")}</div>
<div>
<h3>${esc(o.mode)}</h3>
<div class="muted">${esc(o.customer)}<br>${esc(o.addr)}<br>Payment: ${esc(o.pay)}</div>
</div>
</div>
</div>`;
}

EXT.views.track = id => `<h2>Track your order</h2>
<p class="muted">Enter the order ID shown on your order confirmation.</p>
<form class="row" id="tk" style="margin:14px 0 22px"><input name="id" required placeholder="Order ID, for example LBXXXXXX" value="${esc(id || "")}" aria-label="Order ID" style="padding:11px 14px;border-radius:99px;border:1px solid var(--line);background:var(--card);min-width:min(320px,100%)"><button class="btn">Track order</button></form>
<div id="tr">${id ? trackHTML(findOrder(id)) : ""}</div>`;

EXT.bind.track = () => {
    if (!$("#tk"))
        return;
    $("#tk").onsubmit = e => {
        e.preventDefault();
        $("#tr").innerHTML = trackHTML(findOrder(new FormData(e.target).get("id")));
    };
};
