const ADMIN_PASSWORD = "123456";

// Catálogo base por defecto
const defaultGames = [
    {
        id: 1,
        title: "Blue Archive",
        category: "RPG",
        mechanic: "Mundo Abierto",
        price: 20.00,
        verified: true,
        isAI: false,
        description: "Blue Archive es un RPG táctico gratuito de Nexon Games ambientado en Kivotos, una enorme ciudad académica dividida en distritos dirigidos por distintas escuelas.",
        image: "https://lutear.com/wp-content/uploads/2025/07/Blue-Archive-portada.jpg",
        video: "VIDEOS/Blue_Archive.mp4",
        gallery: {
            scene: "https://img.utdstc.com/screen/ce4/4ab/ce44ab7f1f1706a212342a34fd7728b5b609291a7f463297c724498716f9974d:600",
            gameplay: "VIDEOS/Blue_Archive_Gameplay.mp4",
            art: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSw-TUfqg8UsDNPnHqIa86kpx-mYZuARSLkX-pqBZNl5sQAOEqWTXZKyqM&s=10"
        },
        approved: true,
        history: [110, 99, 89]
    },
    {
        id: 2,
        title: "Skullgirls",
        category: "Estrategia",
        mechanic: "Combate por Turnos",
        price: 20.00,
        verified: true,
        isAI: false,
        description: "Skullgirls es un frenético videojuego de lucha en 2D ambientado en el oscuro y estilizado Reino Canopy. La trama gira en torno al Skull Heart (Corazón de Calavera), un antiguo y misterioso artefacto capaz de conceder cualquier deseo a una mujer.",
        image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/245170/header.jpg?t=1794425994",
        video: "videos/skullgirls.mp4",
        gallery: {
            scene: "https://assets.nintendo.com/image/upload/ar_16:9,b_auto:border,c_lpad/b_white/f_auto/q_auto/dpr_2.0/store/software/switch/70070000016039/e4256d16c7c07fa4f0be3f255718321ef1799fd89934c09862b28d28e146d462",
            gameplay: "VIDEOS/Skullgirls_Gameplay.mp4",
            art: "https://i.pinimg.com/1200x/e4/77/dc/e477dc2abe7f299f8fe2cb6ab2d462ad.jpg"
        },
        approved: true,
        history: [45, 50, 45]
    },
    {
        id: 3,
        title: "Left 4 dead 3",
        category: "Indie",
        mechanic: "Roguelike",
        price: 2.50,
        verified: true,
        isAI: false,
        description: "Aventura cooperativa de supervivencia contra hordas infectadas, enfocada en el trabajo en equipo, la gestión de recursos y rejugabilidad en cada partida.",
        image: "https://images.steamusercontent.com/ugc/2273816816208351873/494F9570D4164576C052409C8B374964757D23E9/?imw=637&imh=358&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=true",
        video: "videos/Left_4_Dead_3.mp4",
        gallery: {
            scene: "https://images.steamusercontent.com/ugc/2019336896560629304/A77277746B0461BAF0DFE10E27B32E6300E831CC/?imw=5000&imh=5000&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false",
            gameplay: "VIDEOS/Left_4_Dead_3_Gameplay.mp4",
            art: "https://f.rpp-noticias.io/2019/04/18/370137_779762.jpg?width=1020&quality=80"
        },
        approved: true,
        history: [35, 35, 29]
    },
    {
        id: 4,
        title: "Grand Theft Auto VII",
        category: "Acción",
        mechanic: "Multijugador Cooperativo",
        price: 777.00,
        verified: true,
        isAI: true,
        description: "Propuesta de acción urbana de alto ritmo con misiones cooperativas, persecuciones y exploración en un entorno de gran escala.",
        image: "https://i.ytimg.com/vi/jL2vpkpDVBY/maxresdefault.jpg",
        video: "videos/gta_vii.mp4",
        gallery: {
            scene: "https://media.gtanet.com/images/4037_gta3_screenshot.jpg",
            gameplay: "VIDEOS/Gta_vii_Gameplay.mp4",
            art: "https://media.rockstargames.com/rockstargames/img/global/news/upload/gta3_hd-desktops.jpg"
        },
        approved: true,
        history: [75, 65, 65]
    },
    {
        id: 5,
        title: "Genshin Impact",
        category: "RPG",
        mechanic: "Roguelike",
        price: 1.00,
        verified: true,
        isAI: false,
        description: "Genshin Impact es un RPG de acción de mundo abierto desarrollado por HoYoverse donde encarnas a un viajero o viajera de otro mundo que recorre el continente de Teyvat para encontrar a su hermano gemelo perdido y desentrañar los secretos de los dioses elementales",
        image: "https://webstatic.hoyoverse.com/upload/uploadstatic/contentweb/20210210/2021021012301131386.jpg",
        video: "videos/Genshin_Impact.mp4",
        gallery: {
            scene: "https://static0.thegamerimages.com/wordpress/wp-content/uploads/2021/07/Genshin-Impact-Inazuma-Suburbs.jpg?q=50&fit=crop&w=825&dpr=1.5",
            gameplay: "VIDEOS/Genshin_Impact_Gameplay.mp4",
            art: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBLkQUwu6OlJKm1hQGhSRMe3cDhbum9kf93ujfe9zYHTjy-zKC5qWULPk&s=10"
        },
        approved: true,
        history: [25, 20, 19]
    },
    {
        id: 6,
        title: "Cuphead",
        category: "Acción",
        mechanic: "Mundo Abierto",
        price: 60.00,
        verified: true,
        isAI: false,
        description: "Cuphead es un videojuego de acción y disparos (run and gun) de 2017 creado por StudioMDHR. Sigue a los hermanos Cuphead y Mugman, quienes pierden una apuesta contra el Diablo en su casino y deben recolectar los contratos de alma de otros deudores para salvar las suyas",
        image: "https://gmedia.playstation.com/is/image/SIEPDC/cuphead-keyart-01-en-15dec21?$native$",
        video: "videos/Cuphead.mp4",
        gallery: {
            scene: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwmLjuTGf5pqIbqtmM2U99wBlJLUl_NU6sDGiIRoE3F1gc-vAFdMEog_k&s=10",
            gameplay: "VIDEOS/Cuphead_Gameplay.mp4",
            art: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHoHrSlUE-MizKFyAze_u-1Niu3fkEImQLJiBAHaYShWyJgSeqzwmM1ZAN&s=10"
        },
        approved: true,
        history: [120, 105, 95]
    },
    {
        id: 7,
        title: "Pokemon Purpura",
        category: "RPG",
        mechanic: "Roguelike",
        price: 120.00,
        verified: true,
        isAI: false,
        description: "Pokémon Púrpura es un RPG de mundo abierto para Nintendo Switch (lanzado el 18 de noviembre de 2022) ambientado en la región de Paldea, donde asumes el papel de un nuevo estudiante de la Academia Uva que emprende una búsqueda del tesoro junto a Miraidon y los Pokémon iniciales Sprigatito, Fuecoco o Quaxly",
        image: "https://www.nintendo.com/eu/media/images/10_share_images/games_15/nintendo_switch_4/2x1_NSwitch_PokemonScarletViolet_Violet_esES_image1600w.jpg",
        video: "videos/Pokemon_Escarlata.mp4",
        gallery: {
            scene: "https://imagenes.hobbyconsolas.com/files/image_1920_1080/uploads/imagenes/2023/04/25/690158f581e69.jpeg",
            gameplay: "VIDEOS/Pokemon_Gameplay.mp4",
            art: "https://i.ytimg.com/vi/pBWffN1pyvU/maxresdefault.jpg"
        },
        approved: true,
        history: [25, 20, 19]
    },
    {
        id: 8,
        title: "Slime Rancher",
        category: "Acción",
        mechanic: "Mundo Abierto",
        price: 60.00,
        verified: true,
        isAI: false,
        description: "Slime Rancher es un videojuego de aventura, exploración y gestión en primera persona protagonizado por Beatrix LeBeau, una joven ranchera que viaja a mil años luz de la Tierra, a la Lejana, Lejana Pradera, para ganarse la vida criando criaturas gelatinosas llamadas slimes",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRb9F0189uzEYz3rWcv9dB3lUpHkuK3FDEE01riLLK_GrFOZSzhOjL8zPk&s=10",
        video: "videos/Slime_Rancher.mp4",
        gallery: {
            scene: "https://miro.medium.com/v2/resize:fit:1400/1*EHkgkRutXCHSskulwotPCA.jpeg",
            gameplay: "VIDEOS/Slime_Rancher_Gameplay.mp4",
            art: "https://pixelkin.org/wp-content/uploads/2020/01/Slime-Rancher-Key-Art.jpg"
        },
        approved: true,
        history: [120, 105, 95]
    }
];

// Si el catálogo guardado en el navegador es de una versión vieja, se limpia solo
const DATA_VERSION = '7';
if (localStorage.getItem('playpixel_version') !== DATA_VERSION) {
    localStorage.removeItem('playpixel_games');
    localStorage.removeItem('playpixel_sales');
    localStorage.removeItem('playpixel_history');
    localStorage.setItem('playpixel_version', DATA_VERSION);
}

// Cargar datos persistentes desde localStorage para compartir entre index.html, dev.html y admin.html
let games = JSON.parse(localStorage.getItem('playpixel_games')) || defaultGames;
let totalSales = parseFloat(localStorage.getItem('playpixel_sales')) || 0;
let purchaseHistory = JSON.parse(localStorage.getItem('playpixel_history')) || [];
let currentUser = null;
let cart = [];
let wishlist = [];

function saveState() {
    localStorage.setItem('playpixel_games', JSON.stringify(games));
    localStorage.setItem('playpixel_sales', totalSales.toString());
    localStorage.setItem('playpixel_history', JSON.stringify(purchaseHistory));
}

function resetDemoData() {
    localStorage.removeItem('playpixel_games');
    localStorage.removeItem('playpixel_sales');
    localStorage.removeItem('playpixel_history');
    location.reload();
}

// --- ALMACENAMIENTO DE ARCHIVOS Y VIDEOS (IndexedDB) ---
const BLOCKED_EXT = ['exe', 'bat', 'cmd', 'msi', 'scr', 'com', 'vbs', 'ps1', 'js', 'jar', 'dll'];
const ALLOWED_GAME_EXT = ['zip', 'rar', '7z', 'html'];
const ALLOWED_VIDEO_EXT = ['mp4', 'webm'];
const MAX_VIDEO_MB = 60;
const MAX_FILE_MB = 100;

function openFilesDB() {
    return new Promise((resolve, reject) => {
        const req = indexedDB.open('playpixel_files', 1);
        req.onupgradeneeded = () => req.result.createObjectStore('files');
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
    });
}

async function saveFile(key, blob) {
    const db = await openFilesDB();
    return new Promise((resolve, reject) => {
        const tx = db.transaction('files', 'readwrite');
        tx.objectStore('files').put(blob, key);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
        tx.onabort = () => reject(tx.error);
    });
}

async function getFile(key) {
    const db = await openFilesDB();
    return new Promise((resolve, reject) => {
        const req = db.transaction('files', 'readonly').objectStore('files').get(key);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => reject(req.error);
    });
}

async function deleteFile(key) {
    const db = await openFilesDB();
    return new Promise((resolve, reject) => {
        const tx = db.transaction('files', 'readwrite');
        tx.objectStore('files').delete(key);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
    });
}

function removeGameFiles(id) {
    deleteFile('video_' + id).catch(() => {});
    deleteFile('file_' + id).catch(() => {});
}

function formatSize(bytes) {
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
}

function getExt(fileName) {
    return fileName.includes('.') ? fileName.split('.').pop().toLowerCase() : '';
}

function gameIcon(game) {
    return game.icon || '🎮';
}

function escapeHTML(text) {
    return String(text).replace(/[&<>"']/g, c => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    }[c]));
}

// Renderiza un video local (.mp4 / .webm) normalizando carpeta VIDEOS/ o videos/
function renderLocalVideoHTML(videoPath, fitMode = 'contain') {
    const primarySrc = videoPath.replace(/^videos\//i, 'VIDEOS/');
    const fallbackSrc = videoPath.replace(/^VIDEOS\//i, 'videos/');
    return `<video src="${escapeHTML(primarySrc)}" data-fallback-src="${escapeHTML(fallbackSrc)}"
                onerror="if(!this.dataset.triedFallback && this.dataset.fallbackSrc){this.dataset.triedFallback='1';this.src=this.dataset.fallbackSrc;}"
                style="width:100%; height:100%; object-fit:${fitMode}; background-color:var(--bg-panel);"
                controls muted loop playsinline preload="metadata"></video>`;
}

function renderFallbackSlideHTML(item) {
    return `<div style="width:100%; height:100%; background:${item.gradient}; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:0.75rem; padding:2rem; text-align:center;">
                <span style="font-size:4rem;">${item.emoji}</span>
                <strong style="font-size:1.25rem;">${escapeHTML(item.thumbTitle)}</strong>
                <span class="subtitle">${escapeHTML(item.caption)}</span>
            </div>`;
}

// Portada o video para tarjetas de index.html y carrusel principal
function getVideoHTML(game) {
    if (game.hasVideoFile) {
        return `<video data-video-key="video_${game.id}" style="width:100%; height:100%; object-fit:cover;"
                    controls muted loop playsinline preload="metadata"></video>`;
    }

    if (game.image) {
        return `<img src="${escapeHTML(game.image)}" alt="${escapeHTML(game.title)}"
                    onerror="this.outerHTML='<span style=&quot;font-size:2.8rem;&quot;>${gameIcon(game)}</span>';"
                    style="width:100%; height:100%; object-fit:contain; background-color:var(--bg-panel);">`;
    }

    if (!game.video) return gameIcon(game);
    return renderLocalVideoHTML(game.video, 'cover');
}

// --- LÓGICA DE LA TIENDA (index.html) ---
function renderGames(list) {
    const grid = document.getElementById('gamesGrid');
    if (!grid) return;

    grid.innerHTML = '';
    const approvedList = list.filter(g => g.approved);
    document.getElementById('resultsCount').textContent = `${approvedList.length} juegos encontrados`;

    approvedList.forEach(game => {
        const card = document.createElement('div');
        card.className = 'game-card';
        const banner = getVideoHTML(game);
        card.innerHTML = `
            <div class="game-banner">
                <div class="badges">
                    ${game.verified ? '<span class="badge badge-safe">🛡️ Antivirus OK</span>' : ''}
                    ${game.isAI ? '<span class="badge badge-ai">⚠️ Hecho con IA</span>' : '<span class="badge badge-human">✨ 100% Artesanal</span>'}
                </div>
                ${banner}
            </div>
            <div class="game-body">
                <div class="game-title"><a class="game-title-link" href="juego.html?id=${game.id}">${escapeHTML(game.title)}</a></div>
                <div class="game-meta">${escapeHTML(game.category)} • ${escapeHTML(game.mechanic)}</div>
                <button class="btn-outline btn-small mb-medium" style="width: fit-content;" onclick="showPriceHistory(${game.id})">📈 Ver histórico de precios</button>
                <div class="game-footer">
                    <span class="price">S/ ${game.price.toFixed(2)}</span>
                    <div class="card-actions">
                        <button class="btn-outline" title="Añadir a deseados" onclick="toggleWishlist(${game.id})">❤️</button>
                        <button class="btn-primary" onclick="addToCart(${game.id})">+ Carrito</button>
                    </div>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
    loadStoredVideos();
}

async function loadStoredVideos() {
    const els = document.querySelectorAll('video[data-video-key]');
    for (const el of els) {
        try {
            const blob = await getFile(el.dataset.videoKey);
            if (blob) el.src = URL.createObjectURL(blob);
        } catch (e) { /* sin acción si falla */ }
    }
}

function filterGames() {
    const searchInput = document.getElementById('searchInput');
    if (!searchInput) return;

    const text = searchInput.value.toLowerCase();
    const cat = document.getElementById('categoryFilter').value;
    const mech = document.getElementById('mechanicFilter').value;
    const onlyVerified = document.getElementById('verifiedFilter').checked;
    const noAI = document.getElementById('noAiFilter').checked;

    const filtered = games.filter(g => {
        return g.title.toLowerCase().includes(text) &&
               (cat === 'all' || g.category === cat) &&
               (mech === 'all' || g.mechanic === mech) &&
               (!onlyVerified || g.verified) &&
               (!noAI || !g.isAI);
    });

    renderGames(filtered);
}

function resetFilters() {
    document.getElementById('searchInput').value = '';
    document.getElementById('categoryFilter').value = 'all';
    document.getElementById('mechanicFilter').value = 'all';
    document.getElementById('verifiedFilter').checked = true;
    document.getElementById('noAiFilter').checked = false;
    filterGames();
}

function registerUser() {
    const name = document.getElementById('userNameInput').value.trim();
    const age = parseInt(document.getElementById('userAgeInput').value);
    const msgBox = document.getElementById('authMessage');

    if (!name || isNaN(age)) {
        msgBox.innerHTML = '<div class="alert alert-error">Por favor completa tu nombre y edad.</div>';
        return;
    }
    if (age < 13) {
        msgBox.innerHTML = '<div class="alert alert-error">Restricción de edad: Debes tener al menos 13 años para crear una cuenta.</div>';
        return;
    }

    currentUser = { name, age };
    document.getElementById('authBtn').textContent = `👤 ${name} (${age} años)`;
    msgBox.innerHTML = '';
    closeModal('authModal');
}

function addToCart(id) {
    const game = games.find(g => g.id === id);
    if (!cart.some(item => item.id === id)) {
        cart.push(game);
        updateCartUI();
    }
}

function updateCartUI() {
    const countEl = document.getElementById('cartCount');
    if (!countEl) return;

    countEl.textContent = cart.length;
    const container = document.getElementById('cartItems');
    container.innerHTML = cart.length === 0 ? '<p class="subtitle">Tu carrito está vacío.</p>' : '';

    let total = 0;
    cart.forEach((item, index) => {
        total += item.price;
        container.innerHTML += `
            <div class="cart-item-row">
                <span>${gameIcon(item)} ${escapeHTML(item.title)}</span>
                <div>
                    <strong>S/ ${item.price.toFixed(2)}</strong>
                    <button class="btn-outline btn-small" style="margin-left: 8px;" onclick="removeFromCart(${index})">✖</button>
                </div>
            </div>
        `;
    });
    document.getElementById('cartTotal').textContent = `S/ ${total.toFixed(2)}`;
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

// --- PAGO SIMULADO ---
let currentPayMethod = '';

function checkout() {
    if (cart.length === 0) return alert("Agrega al menos un juego al carrito.");
    if (!currentUser) {
        closeModal('cartModal');
        openModal('authModal');
        document.getElementById('authMessage').innerHTML = '<div class="alert alert-info">🔒 Por seguridad, inicia sesión o regístrate antes de completar tu compra.</div>';
        return;
    }

    currentPayMethod = document.getElementById('paymentMethod').value;
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    closeModal('cartModal');
    openPaymentModal(currentPayMethod, total);
}

function openPaymentModal(method, total) {
    const form = document.getElementById('payForm');
    const btn = document.getElementById('payBtn');
    document.getElementById('payTitle').textContent = `Pagar con ${method}`;
    document.getElementById('payTotal').textContent = `S/ ${total.toFixed(2)}`;
    document.getElementById('payMessage').innerHTML = '';
    btn.disabled = false;
    btn.textContent = 'Confirmar pago';

    if (method === 'Yape / Plin') {
        form.innerHTML = `
            <div class="form-group">
                <label for="yapePhone">Número de celular</label>
                <input type="text" id="yapePhone" maxlength="9" placeholder="9XXXXXXXX">
            </div>
            <div class="form-group">
                <label for="yapeCode">Código de aprobación (6 dígitos)</label>
                <input type="text" id="yapeCode" maxlength="6" placeholder="123456">
            </div>
            <p class="subtitle mb-medium">Abre tu app, ingresa a "Yapear" y copia el código de aprobación.</p>`;
    } else if (method === 'Tarjeta Crédito/Débito') {
        form.innerHTML = `
            <div class="form-group">
                <label for="cardName">Nombre en la tarjeta</label>
                <input type="text" id="cardName" placeholder="Como aparece en la tarjeta">
            </div>
            <div class="form-group">
                <label for="cardNumber">Número de tarjeta</label>
                <input type="text" id="cardNumber" maxlength="19" placeholder="4111 1111 1111 1111" oninput="formatCardNumber(this)">
            </div>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:1rem;">
                <div class="form-group">
                    <label for="cardExp">Vence (MM/AA)</label>
                    <input type="text" id="cardExp" maxlength="5" placeholder="12/30" oninput="formatExpiry(this)">
                </div>
                <div class="form-group">
                    <label for="cardCvv">CVV</label>
                    <input type="text" id="cardCvv" maxlength="3" placeholder="123">
                </div>
            </div>
            <p class="subtitle mb-medium">Demo: una tarjeta que termine en 0000 simula un pago rechazado.</p>`;
    } else {
        const cip = Math.floor(10000000 + Math.random() * 90000000);
        form.innerHTML = `
            <div class="alert alert-info" style="text-align:center;">
                Tu Código de Pago (CIP):<br>
                <span style="font-size:1.8rem; font-weight:800; letter-spacing:3px;">${cip}</span>
            </div>
            <p class="subtitle mb-medium">Paga en cualquier agente, bodega o banca por internet indicando este código.
            Cuando hayas pagado, presiona el botón de abajo.</p>`;
        btn.textContent = '✅ Ya realicé el pago (XD)';
    }
    openModal('paymentModal');
}

function formatCardNumber(input) {
    const digits = input.value.replace(/\D/g, '').slice(0, 16);
    input.value = digits.replace(/(.{4})/g, '$1 ').trim();
}

function formatExpiry(input) {
    let v = input.value.replace(/\D/g, '').slice(0, 4);
    if (v.length > 2) v = v.slice(0, 2) + '/' + v.slice(2);
    input.value = v;
}

function showPayError(msg) {
    document.getElementById('payMessage').innerHTML = `<div class="alert alert-error">${msg}</div>`;
}

function processPayment() {
    const method = currentPayMethod;
    const btn = document.getElementById('payBtn');

    if (method === 'Yape / Plin') {
        const phone = document.getElementById('yapePhone').value.trim();
        const code = document.getElementById('yapeCode').value.trim();
        if (!/^9\d{8}$/.test(phone)) return showPayError('Ingresa un celular válido de 9 dígitos que empiece con 9.');
        if (!/^\d{6}$/.test(code)) return showPayError('El código de aprobación debe tener 6 dígitos.');
    }

    if (method === 'Tarjeta Crédito/Débito') {
        const name = document.getElementById('cardName').value.trim();
        const num = document.getElementById('cardNumber').value.replace(/\s/g, '');
        const exp = document.getElementById('cardExp').value;
        const cvv = document.getElementById('cardCvv').value;

        if (!name) return showPayError('Ingresa el nombre del titular.');
        if (!/^\d{16}$/.test(num)) return showPayError('El número de tarjeta debe tener 16 dígitos.');
        if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(exp)) return showPayError('La fecha debe tener el formato MM/AA.');

        const [mm, yy] = exp.split('/').map(Number);
        const now = new Date();
        if (2000 + yy < now.getFullYear() || (2000 + yy === now.getFullYear() && mm < now.getMonth() + 1)) {
            return showPayError('La tarjeta está vencida.');
        }
        if (!/^\d{3}$/.test(cvv)) return showPayError('El CVV debe tener 3 dígitos.');

        if (num.endsWith('0000')) {
            btn.disabled = true;
            btn.textContent = '⏳ Procesando...';
            document.getElementById('payMessage').innerHTML = '';
            setTimeout(() => {
                btn.disabled = false;
                btn.textContent = 'Confirmar pago';
                showPayError('❌ Pago rechazado por el banco emisor. Intenta con otra tarjeta.');
            }, 1500);
            return;
        }
    }

    btn.disabled = true;
    btn.textContent = '⏳ Procesando pago...';
    document.getElementById('payMessage').innerHTML = '';

    setTimeout(() => finalizePurchase(method), 2000);
}

function finalizePurchase(method) {
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    const operacion = 'OP-' + Date.now().toString().slice(-8);

    purchaseHistory.push({
        date: new Date().toLocaleString(),
        items: cart.map(g => ({ id: g.id, title: g.title, licenseKey: generateLicenseKey() })),
        total,
        method,
        operacion
    });
    totalSales += total;
    cart = [];
    saveState();
    updateCartUI();
    updateHistoryUI();
    closeModal('paymentModal');
    showDownloads(purchaseHistory.length - 1);
}

// --- DESCARGAS ---
function generateLicenseKey() {
    const part = () => Math.random().toString(36).slice(2, 6).toUpperCase().padEnd(4, 'X');
    return `${part()}-${part()}-${part()}-${part()}`;
}

function showDownloads(purchaseIndex) {
    const purchase = purchaseHistory[purchaseIndex];
    const container = document.getElementById('downloadItems');
    document.getElementById('downloadOp').textContent = purchase.operacion || '';

    container.innerHTML = '';
    purchase.items.forEach((item, i) => {
        container.innerHTML += `
            <div class="cart-item-row">
                <span>🎮 <strong>${escapeHTML(item.title)}</strong></span>
                <button class="btn-accent btn-small" onclick="downloadGame(${purchaseIndex}, ${i})">⬇ Descargar</button>
            </div>`;
    });
    openModal('downloadModal');
}

async function downloadGame(purchaseIndex, itemIndex) {
    const purchase = purchaseHistory[purchaseIndex];
    const item = purchase.items[itemIndex];

    const original = games.find(g => g.id === item.id);
    if (original && original.gameFile) {
        try {
            const stored = await getFile('file_' + original.id);
            if (stored) {
                triggerDownload(stored, original.gameFile.name);
                return;
            }
        } catch (e) { /* entrega demo de respaldo */ }
    }

    const title = escapeHTML(item.title);
    const key = item.licenseKey || generateLicenseKey();

    const html = `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${title} - Demo PlayPixel</title>
<style>
  body { margin:0; min-height:100vh; display:flex; align-items:center; justify-content:center;
         background:#0f172a; color:#f8fafc; font-family:'Segoe UI',sans-serif; text-align:center; }
  .box { background:#1e293b; border:1px solid #334155; border-radius:12px; padding:2rem; max-width:420px; width:90%; }
  h1 { margin:0 0 .25rem; } .muted { color:#94a3b8; font-size:.85rem; }
  .key { background:#0b1120; border-radius:6px; padding:.5rem; margin:1rem 0; letter-spacing:2px; color:#10b981; font-weight:700; }
  button { background:#3b82f6; color:#fff; border:none; border-radius:8px; padding:.7rem 1.4rem; font-size:1rem; cursor:pointer; }
  button:hover { background:#2563eb; }
  #score { font-size:2rem; font-weight:800; margin:1rem 0; }
</style>
</head>
<body>
  <div class="box">
    <h1>🎮 ${title}</h1>
    <p class="muted">Demo oficial descargada desde PlayPixel</p>
    <div class="key">${key}</div>
    <p class="muted">Operación: ${escapeHTML(purchase.operacion || '-')} • Pagado con ${escapeHTML(purchase.method)}</p>
    <div id="score">0 / 10</div>
    <button id="btn" onclick="play()">⚡ Recolectar energía</button>
    <p class="muted" id="msg">Haz clic 10 veces para completar la demo.</p>
  </div>
  <script>
    var n = 0;
    function play() {
      n++;
      document.getElementById('score').textContent = n + ' / 10';
      if (n >= 10) {
        document.getElementById('msg').textContent = '🏆 ¡Demo completada! Gracias por jugar.';
        document.getElementById('btn').disabled = true;
      }
    }
  </script>
</body>
</html>`;

    const safeName = item.title.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').toLowerCase();
    triggerDownload(new Blob([html], { type: 'text/html' }), `${safeName}-demo-playpixel.html`);
}

function triggerDownload(blob, fileName) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function toggleWishlist(id) {
    const game = games.find(g => g.id === id);
    const exists = wishlist.findIndex(w => w.id === id);
    exists > -1 ? wishlist.splice(exists, 1) : wishlist.push(game);

    document.getElementById('wishCount').textContent = wishlist.length;
    const container = document.getElementById('wishlistItems');
    container.innerHTML = wishlist.length === 0 ? '<p class="subtitle">No tienes juegos guardados.</p>' : '';
    wishlist.forEach(w => {
        container.innerHTML += `<div class="cart-item-row"><span>${gameIcon(w)} <strong>${escapeHTML(w.title)}</strong></span><span>S/ ${w.price.toFixed(2)}</span></div>`;
    });
}

function updateHistoryUI() {
    const container = document.getElementById('historyItems');
    if (!container) return;

    container.innerHTML = purchaseHistory.length === 0 ? '<p class="subtitle">Aún no has realizado compras.</p>' : '';
    purchaseHistory.forEach((h, idx) => {
        const downloads = h.items.map((it, i) =>
            `<button class="btn-outline btn-small" style="margin:2px;" onclick="downloadGame(${idx}, ${i})">⬇ ${escapeHTML(it.title)}</button>`
        ).join('');
        container.innerHTML += `
            <div class="alert alert-success">
                <strong>Fecha:</strong> ${escapeHTML(h.date)}<br>
                <strong>Operación:</strong> ${escapeHTML(h.operacion || '-')}<br>
                <strong>Total:</strong> S/ ${h.total.toFixed(2)} (${escapeHTML(h.method)})<br>
                <div style="margin-top:6px;">${downloads}</div>
            </div>
        `;
    });
}

function showPriceHistory(id) {
    const game = games.find(g => g.id === id);
    document.getElementById('priceModalTitle').textContent = `📈 Histórico: ${game.title}`;
    const chart = document.getElementById('priceChartContainer');
    chart.innerHTML = '';
    const months = ['Hace 2 meses', 'Mes pasado', 'Hoy'];
    const max = Math.max(...game.history);

    game.history.forEach((val, i) => {
        const heightPct = (val / max) * 100;
        chart.innerHTML += `
            <div class="chart-bar-col">
                <span style="font-size: 0.8rem; font-weight: bold; margin-bottom: 4px;">S/ ${val}</span>
                <div class="chart-bar" style="height: ${heightPct}%;"></div>
                <span style="font-size: 0.75rem; color: var(--text-muted); margin-top: 6px;">${months[i]}</span>
            </div>
        `;
    });
    openModal('priceHistoryModal');
}

// --- LÓGICA DEL DESARROLLADOR (dev.html) ---
function setUploadStatus(html) {
    const el = document.getElementById('uploadStatus');
    if (el) el.innerHTML = html;
}

function uploadError(msg) {
    setUploadStatus(`<div class="alert alert-error">${msg}</div>`);
}

function runFakeScan() {
    return new Promise(resolve => {
        let pct = 0;
        const steps = ['📤 Subiendo archivos...', '🛡️ Escaneando con antivirus...', '🔍 Verificando integridad...'];
        const timer = setInterval(() => {
            pct += 10;
            setUploadStatus(`<div class="alert alert-info">${steps[Math.min(2, Math.floor(pct / 34))]}
                <div class="progress"><div class="progress-bar" style="width:${pct}%"></div></div></div>`);
            if (pct >= 100) { clearInterval(timer); resolve(); }
        }, 200);
    });
}

async function uploadGame() {
    const title = document.getElementById('devTitle').value.trim();
    const description = document.getElementById('devDescription')?.value.trim() || '';
    const category = document.getElementById('devCategory').value;
    const mechanic = document.getElementById('devMechanic').value;
    const price = parseFloat(document.getElementById('devPrice').value);
    const isAI = document.getElementById('devAi').checked;
    const videoFile = document.getElementById('devVideoFile').files[0] || null;
    const videoUrl = document.getElementById('devVideoUrl').value.trim();
    const gameFile = document.getElementById('devGameFile').files[0] || null;

    if (!title || isNaN(price) || price < 0) {
        return uploadError('Completa correctamente el título y el precio del juego.');
    }

    if (videoFile) {
        if (!videoFile.type.startsWith('video/') || !ALLOWED_VIDEO_EXT.includes(getExt(videoFile.name))) {
            return uploadError('El video debe ser un archivo .mp4 o .webm.');
        }
        if (videoFile.size > MAX_VIDEO_MB * 1024 * 1024) {
            return uploadError(`El video pesa ${formatSize(videoFile.size)}. El máximo permitido es ${MAX_VIDEO_MB} MB.`);
        }
    }

    if (gameFile) {
        const ext = getExt(gameFile.name);
        if (BLOCKED_EXT.includes(ext)) {
            return uploadError(`🛡️ Antivirus: se bloqueó "${gameFile.name}" porque los archivos .${ext} pueden ejecutar código. Sube tu juego en .zip, .rar, .7z o .html.`);
        }
        if (!ALLOWED_GAME_EXT.includes(ext)) {
            return uploadError('Formato no permitido. Sube tu juego en .zip, .rar, .7z o .html.');
        }
        if (gameFile.size > MAX_FILE_MB * 1024 * 1024) {
            return uploadError(`El archivo pesa ${formatSize(gameFile.size)}. El máximo permitido es ${MAX_FILE_MB} MB.`);
        }
    }

    const id = Date.now();
    const btn = document.getElementById('uploadBtn');
    btn.disabled = true;

    try {
        await runFakeScan();
        if (videoFile) await saveFile('video_' + id, videoFile);
        if (gameFile) await saveFile('file_' + id, gameFile);
    } catch (e) {
        removeGameFiles(id);
        btn.disabled = false;
        return uploadError('No se pudo guardar el archivo en el navegador (¿poco espacio?). Prueba con archivos más livianos.');
    }

    games.push({
        id,
        title,
        description,
        category,
        mechanic,
        price,
        verified: true,
        isAI,
        icon: "🕹️",
        video: videoFile ? '' : videoUrl,
        hasVideoFile: !!videoFile,
        gameFile: gameFile ? { name: gameFile.name, size: gameFile.size } : null,
        uploaded: true,
        approved: false,
        history: [price, price, price]
    });

    saveState();
    ['devTitle', 'devDescription', 'devVideoUrl', 'devVideoFile', 'devGameFile'].forEach(f => {
        const el = document.getElementById(f);
        if (el) el.value = '';
    });
    document.getElementById('devAi').checked = false;
    btn.disabled = false;
    updateDevTable();
    setUploadStatus('<div class="alert alert-success">🛡️ Escaneo antivirus completado. Tu juego fue enviado a la bandeja de revisión del Administrador.</div>');
}

function updateDevTable() {
    const tbody = document.getElementById('devTableBody');
    if (!tbody) return;

    tbody.innerHTML = '';
    document.getElementById('statGames').textContent = games.length;
    document.getElementById('statSales').textContent = `S/ ${totalSales.toFixed(2)}`;

    games.forEach(g => {
        const files = [];
        if (g.hasVideoFile) files.push('🎬 Video subido');
        else if (g.video) files.push('🎬 Video local');
        if (g.gameFile) files.push(`📦 ${escapeHTML(g.gameFile.name)} (${formatSize(g.gameFile.size)})`);

        tbody.innerHTML += `
            <tr>
                <td>${gameIcon(g)} ${escapeHTML(g.title)}</td>
                <td>${escapeHTML(g.category)}</td>
                <td class="subtitle">${files.length ? files.join('<br>') : '—'}</td>
                <td>
                    ${g.approved
                        ? '<span style="color: var(--accent);">✅ Aprobado y Publicado</span>'
                        : '<span style="color: var(--warning);">⏳ En revisión por Admin</span>'}
                </td>
                <td>S/ ${g.price.toFixed(2)}</td>
                <td>
                    <button class="btn-outline btn-small" onclick="editPrice(${g.id})">Editar Precio</button>
                    ${g.uploaded ? `<button class="btn-outline btn-small" style="border-color: var(--danger); color: #fca5a5;" onclick="deleteMyGame(${g.id})">🗑 Eliminar</button>` : ''}
                </td>
            </tr>
        `;
    });
}

function deleteMyGame(id) {
    const game = games.find(g => g.id === id);
    if (confirm(`¿Eliminar "${game.title}" y sus archivos?`)) {
        removeGameFiles(id);
        games = games.filter(g => g.id !== id);
        saveState();
        updateDevTable();
    }
}

function editPrice(id) {
    const game = games.find(g => g.id === id);
    const newPrice = prompt(`Nuevo precio para ${game.title} (S/):`, game.price);

    if (newPrice && !isNaN(parseFloat(newPrice))) {
        game.price = parseFloat(newPrice);
        game.history[2] = game.price;
        saveState();
        updateDevTable();
    }
}

// --- LÓGICA DEL ADMINISTRADOR (admin.html) ---
function updateAdminTable() {
    const tbody = document.getElementById('adminTableBody');
    if (!tbody) return;

    tbody.innerHTML = '';
    const approvedCount = games.filter(g => g.approved).length;
    const pendingCount = games.filter(g => !g.approved).length;

    document.getElementById('adminApprovedCount').textContent = approvedCount;
    document.getElementById('adminPendingCount').textContent = pendingCount;
    document.getElementById('statSales').textContent = `S/ ${totalSales.toFixed(2)}`;

    games.forEach(g => {
        tbody.innerHTML += `
            <tr>
                <td>${gameIcon(g)} <strong>${escapeHTML(g.title)}</strong></td>
                <td>${escapeHTML(g.category)} (${escapeHTML(g.mechanic)})</td>
                <td>
                    🛡️ Antivirus OK •
                    ${g.isAI
                        ? '<span style="color: var(--warning);">⚠️ Con IA</span>'
                        : '<span style="color: #38bdf8;">✨ Artesanal</span>'}
                    ${g.gameFile ? '<br>📦 ' + escapeHTML(g.gameFile.name) : ''}${g.hasVideoFile ? ' 🎬 Video' : ''}
                </td>
                <td>S/ ${g.price.toFixed(2)}</td>
                <td>
                    ${g.approved
                        ? '<span style="color: var(--accent);">✅ Publicado</span>'
                        : '<span style="color: var(--warning);">⏳ Pendiente</span>'}
                </td>
                <td>
                    ${!g.approved
                        ? `<button class="btn-accent btn-small" onclick="approveGame(${g.id})">✔ Aprobar</button>`
                        : ''}
                    <button class="btn-outline btn-small" style="border-color: var(--danger); color: #fca5a5;" onclick="rejectGame(${g.id})">✖ Desaprobar</button>
                </td>
            </tr>
        `;
    });
}

function approveGame(id) {
    const game = games.find(g => g.id === id);
    game.approved = true;
    saveState();
    updateAdminTable();
    alert(`✅ "${game.title}" ha sido aprobado y ya es visible en la tienda.`);
}

function rejectGame(id) {
    const game = games.find(g => g.id === id);
    if (confirm(`¿Estás seguro de desaprobar y retirar "${game.title}" del catálogo?`)) {
        removeGameFiles(id);
        games = games.filter(g => g.id !== id);
        saveState();
        updateAdminTable();
    }
}

// --- ACCESO CON CONTRASEÑA AL PANEL ADMIN (admin.html) ---
function checkAdminAccess() {
    const content = document.getElementById('adminContent');
    if (!content) return;

    const autorizado = sessionStorage.getItem('playpixel_admin') === 'ok';
    content.style.display = autorizado ? 'block' : 'none';
    if (autorizado) {
        closeModal('adminLoginModal');
    } else {
        openModal('adminLoginModal');
        document.getElementById('adminPasswordInput').focus();
    }
}

function loginAdmin() {
    const input = document.getElementById('adminPasswordInput');
    const msg = document.getElementById('adminLoginMessage');

    if (input.value === ADMIN_PASSWORD) {
        sessionStorage.setItem('playpixel_admin', 'ok');
        msg.innerHTML = '';
        input.value = '';
        checkAdminAccess();
    } else {
        msg.innerHTML = '<div class="alert alert-error">❌ Contraseña incorrecta. Intenta de nuevo.</div>';
        input.value = '';
        input.focus();
    }
}

function logoutAdmin() {
    sessionStorage.removeItem('playpixel_admin');
    checkAdminAccess();
}

// Modales
function openModal(id) {
    document.getElementById(id).classList.add('active');
}

function closeModal(id) {
    document.getElementById(id).classList.remove('active');
}

// --- CARRUSEL DE 4 JUEGOS DESTACADOS (index.html) ---
const FEATURED_IDS = [1, 2, 3, 4];
let heroSlideIndex = 0;
let heroTimer = null;

function getGameGallery(game) {
    const g = (game.gallery && typeof game.gallery === 'object' && !Array.isArray(game.gallery))
        ? game.gallery
        : {};

    return [
        {
            label: 'Escena',
            caption: `Escena de ${game.title}`,
            imageUrl: g.scene || '',
            gradient: 'linear-gradient(135deg, #1e3a8a, #0f172a)',
            emoji: gameIcon(game)
        },
        {
            label: 'Gameplay',
            caption: `Gameplay de ${game.title} • ${game.mechanic}`,
            videoUrl: g.gameplay || '',
            imageUrl: '',
            gradient: 'linear-gradient(135deg, #065f46, #1e293b)',
            emoji: '⚡'
        },
        {
            label: 'Arte',
            caption: `Arte conceptual y estilo visual de ${game.title}`,
            imageUrl: g.art || '',
            gradient: 'linear-gradient(135deg, #312e81, #0b1120)',
            emoji: '🎨'
        }
    ];
}

function getTrailerHTML(game) {
    if (game.hasVideoFile) {
        return `<video data-video-key="video_${game.id}" style="width:100%; height:100%; object-fit:contain; background-color:var(--bg-panel);"
                    controls muted loop playsinline preload="metadata"></video>`;
    }

    if (!game.video) {
        return `<div style="font-size:2.5rem; text-align:center;">${gameIcon(game)}<p class="subtitle">Sin tráiler disponible</p></div>`;
    }

    return renderLocalVideoHTML(game.video, 'contain');
}

function renderFeaturedCarousel() {
    const container = document.getElementById('featuredCarousel');
    if (!container) return;

    const featured = FEATURED_IDS
        .map(id => games.find(g => g.id === id && g.approved))
        .filter(Boolean)
        .slice(0, 4);

    if (!featured.length) {
        container.style.display = 'none';
        return;
    }

    heroSlideIndex = heroSlideIndex % featured.length;

    container.innerHTML = `
        <button class="carousel-btn prev" onclick="moveHeroSlide(-1)" aria-label="Anterior">❮</button>
        <button class="carousel-btn next" onclick="moveHeroSlide(1)" aria-label="Siguiente">❯</button>
        ${featured.map((game, idx) => `
            <div class="hero-slide ${idx === heroSlideIndex ? 'active' : ''}">
                <div class="hero-media">
                    <div class="badges">
                        ${game.verified ? '<span class="badge badge-safe">🛡️ Antivirus OK</span>' : ''}
                        ${game.isAI ? '<span class="badge badge-ai">⚠️ Hecho con IA</span>' : '<span class="badge badge-human">✨ 100% Artesanal</span>'}
                    </div>
                    ${getVideoHTML(game)}
                </div>
                <div class="hero-info">
                    <span class="results-badge" style="width: fit-content;">⭐ Destacado #${idx + 1}</span>
                    <h2>${escapeHTML(game.title)}</h2>
                    <p class="subtitle">${escapeHTML(game.category)} • ${escapeHTML(game.mechanic)}</p>
                    <p style="font-size: 0.92rem; color: var(--text-main);">
                        ${escapeHTML(game.description || `Explora ${game.title} con verificación de seguridad PlayPixel y descarga inmediata.`)}
                    </p>
                    <div class="price">S/ ${game.price.toFixed(2)}</div>
                    <div class="hero-actions">
                        <a href="juego.html?id=${game.id}"><button class="btn-primary">🎬 Ver Tráiler y Galería</button></a>
                        <button class="btn-accent" onclick="addToCart(${game.id})">+ Carrito</button>
                        <button class="btn-outline" onclick="toggleWishlist(${game.id})">❤️</button>
                    </div>
                </div>
            </div>
        `).join('')}
        <div class="carousel-dots">
            ${featured.map((_, idx) => `
                <button class="carousel-dot ${idx === heroSlideIndex ? 'active' : ''}" onclick="setHeroSlide(${idx})" aria-label="Ir a diapositiva ${idx + 1}"></button>
            `).join('')}
        </div>
    `;

    loadStoredVideos();
    clearInterval(heroTimer);
    heroTimer = setInterval(() => moveHeroSlide(1), 6500);
}

function renderGameplaySlide(item) {
    const rawVideo = item.videoUrl || (/\.(mp4|webm)(\?.*)?$/i.test(item.imageUrl || '') ? item.imageUrl : '');
    if (rawVideo) {
        return renderLocalVideoHTML(rawVideo, 'contain');
    }

    if (item.imageUrl) {
        const fallback = renderFallbackSlideHTML(item).replace(/"/g, '&quot;');
        return `<img src="${escapeHTML(item.imageUrl)}" alt="${escapeHTML(item.thumbTitle)}"
                    onerror="this.outerHTML='${fallback}';"
                    style="width:100%; height:100%; object-fit:contain; background-color:var(--bg-panel);">`;
    }

    return renderFallbackSlideHTML(item);
}

function setHeroSlide(index) {
    const slides = document.querySelectorAll('#featuredCarousel .hero-slide');
    const dots = document.querySelectorAll('#featuredCarousel .carousel-dot');
    if (!slides.length) return;

    heroSlideIndex = (index + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle('active', i === heroSlideIndex));
    dots.forEach((d, i) => d.classList.toggle('active', i === heroSlideIndex));
}

function moveHeroSlide(step) {
    const slides = document.querySelectorAll('#featuredCarousel .hero-slide');
    if (!slides.length) return;
    setHeroSlide(heroSlideIndex + step);
}

// --- PÁGINA PERSONALIZADA DEL JUEGO (juego.html) ---
let detailSlideIndex = 0;

function renderGameDetail() {
    const view = document.getElementById('gameDetailView');
    if (!view) return;

    const params = new URLSearchParams(window.location.search);
    const id = parseInt(params.get('id'), 10);
    const game = games.find(g => g.id === id) || games[0];

    if (!game) {
        view.innerHTML = `<div class="alert alert-error">Juego no encontrado. <a href="index.html">Volver a la tienda</a></div>`;
        return;
    }

    document.title = `PlayPixel | ${game.title}`;
    const gallery = getGameGallery(game);
    const slides = [
        {
            kind: 'video',
            thumbTitle: '🎬 Tráiler Oficial',
            caption: `Tráiler de ${game.title}`
        },
        ...gallery.map(item => ({
            kind: 'gallery',
            thumbTitle: `🖼️ ${item.label}`,
            caption: item.caption,
            videoUrl: item.videoUrl || '',
            imageUrl: item.imageUrl || '',
            gradient: item.gradient,
            emoji: item.emoji
        }))
    ];

    detailSlideIndex = 0;

    view.innerHTML = `
        <div class="detail-header">
            <div>
                <a href="index.html" class="subtitle" style="text-decoration: none;">← Volver al catálogo</a>
                <h1 style="margin-top: 0.25rem;">${gameIcon(game)} ${escapeHTML(game.title)}</h1>
            </div>
            <div class="badges" style="position: static;">
                ${game.verified ? '<span class="badge badge-safe">🛡️ Antivirus OK</span>' : ''}
                ${game.isAI ? '<span class="badge badge-ai">⚠️ Hecho con IA</span>' : '<span class="badge badge-human">✨ 100% Artesanal</span>'}
            </div>
        </div>

        <section class="media-showcase" aria-label="Galería multimedia del juego">
            <div class="showcase-stage">
                <button class="carousel-btn prev" onclick="moveDetailSlide(-1, ${slides.length})" aria-label="Anterior">❮</button>
                <button class="carousel-btn next" onclick="moveDetailSlide(1, ${slides.length})" aria-label="Siguiente">❯</button>
                ${slides.map((sl, i) => `
                    <div class="showcase-slide ${i === 0 ? 'active' : ''}" data-detail-slide="${i}">
                        ${sl.kind === 'video'
                            ? `<div style="width: 100%; height: 100%;">${getTrailerHTML(game)}</div>`
                            : renderGameplaySlide(sl)
                        }
                    </div>
                `).join('')}
            </div>

            <div class="showcase-caption">
                <span id="detailCaption" style="font-weight: 600;">${escapeHTML(slides[0].caption)}</span>
                <span class="subtitle" id="detailCounter">1 / ${slides.length}</span>
            </div>

            <div class="showcase-thumbs">
                ${slides.map((sl, i) => `
                    <button class="thumb-card ${i === 0 ? 'active' : ''}" data-detail-thumb="${i}" onclick="setDetailSlide(${i}, ${slides.length})">
                        ${escapeHTML(sl.thumbTitle)}
                    </button>
                `).join('')}
            </div>
        </section>

        <div class="detail-grid">
            <div class="filters-panel">
                <h2>Acerca de este juego</h2>
                <p style="margin-bottom: 1rem;">
                    ${escapeHTML(game.description || `${game.title} es un título de la categoría ${game.category} centrado en ${game.mechanic}, disponible en PlayPixel con verificación previa.`)}
                </p>
                <p class="stat-item"><strong>Categoría:</strong> ${escapeHTML(game.category)}</p>
                <p class="stat-item"><strong>Mecánica principal:</strong> ${escapeHTML(game.mechanic)}</p>
                <p class="stat-item"><strong>Origen del contenido:</strong> ${game.isAI ? 'Contiene elementos generados con IA' : 'Elaboración artesanal'}</p>
            </div>

            <div class="filters-panel">
                <h2>Comprar en PlayPixel</h2>
                <div class="price mb-medium" style="font-size: 1.75rem;">S/ ${game.price.toFixed(2)}</div>
                <button class="btn-accent full-width mb-medium" onclick="addToCart(${game.id}); openModal('cartModal');">⚡ Añadir y Comprar</button>
                <button class="btn-outline full-width mb-medium" onclick="toggleWishlist(${game.id})">❤️ Guardar en Deseados</button>
                <button class="btn-outline full-width" onclick="showPriceHistory(${game.id})">📈 Ver Histórico de Precios</button>
            </div>
        </div>
    `;
    loadStoredVideos();
}

function setDetailSlide(index, total) {
    detailSlideIndex = (index + total) % total;
    const slides = document.querySelectorAll('[data-detail-slide]');
    const thumbs = document.querySelectorAll('[data-detail-thumb]');
    const counter = document.getElementById('detailCounter');
    const caption = document.getElementById('detailCaption');

    slides.forEach((el, i) => el.classList.toggle('active', i === detailSlideIndex));
    thumbs.forEach((el, i) => el.classList.toggle('active', i === detailSlideIndex));
    if (counter) counter.textContent = `${detailSlideIndex + 1} / ${total}`;

    const activeThumb = thumbs[detailSlideIndex];
    if (caption && activeThumb) {
        caption.textContent = activeThumb.textContent.trim();
    }
}

function moveDetailSlide(step, total) {
    setDetailSlide(detailSlideIndex + step, total);
}

// Inicialización automática según la página abierta
filterGames();
updateCartUI();
updateHistoryUI();
updateDevTable();
updateAdminTable();
checkAdminAccess();
renderFeaturedCarousel();
renderGameDetail();