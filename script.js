// Ganti nomor WA (format 628xxxx) dan URL katalog sesuai toko Anda
    const WA_NUMBER = "6283191997433";
    const CATALOG_URL = window.location.href.startsWith("http")
      ? window.location.href
      : "https://angkringan-masbro.example.com";

    const MENUS = [
      { id: 1, name: "Americano", cat: "Coffee", price: 15000, image: "assets/kopi-tubruk.jpg", desc: "Kopi hitam klasik dengan rasa yang tegas." },
      { id: 2, name: "Amer Peach", cat: "Coffee", price: 18000, image: "assets/kopi-susu.jpg", photoEffect: "peach", desc: "Kopi dingin dengan sentuhan rasa peach." },
      { id: 3, name: "Amer Lemon", cat: "Coffee", price: 18000, image: "assets/kopi-susu.jpg", photoEffect: "citrus", desc: "Kopi segar dengan sentuhan citrus." },
      { id: 4, name: "Sanger", cat: "Coffee", price: 17000, image: "assets/kopi-susu.jpg", desc: "Kopi dan susu dengan rasa khas yang seimbang." },
      { id: 5, name: "Coffee Latte", cat: "Coffee", price: 18000, image: "assets/susu-jahe.jpg", desc: "Espresso lembut berpadu dengan susu." },
      { id: 6, name: "Coffee Pandan", cat: "Coffee", price: 22000, image: "assets/matcha.jpg", desc: "Kopi susu dengan aroma pandan yang harum." },
      { id: 7, name: "Coffee Rose", cat: "Coffee", price: 22000, image: "assets/susu-jahe.jpg", photoEffect: "rose", desc: "Kopi creamy dengan sentuhan aroma mawar." },
      { id: 8, name: "Cappuccino", cat: "Coffee", price: 17000, image: "assets/kopi-tubruk.jpg", desc: "Kopi dengan susu berbusa dan rasa yang kaya." },
      { id: 9, name: "Kopsuren", cat: "Coffee", price: 22000, image: "assets/kopi-susu.jpg", desc: "Kopi susu dengan manis gula aren." },
      { id: 10, name: "Butterscotch", cat: "Coffee", price: 28000, image: "assets/kopi-susu.jpg", desc: "Kopi susu dengan rasa butterscotch yang lembut." },
      { id: 11, name: "Spanish Latte", cat: "Coffee", price: 20000, image: "assets/susu-jahe.jpg", desc: "Espresso dan susu dengan rasa manis creamy." },
      { id: 12, name: "Salted Caramel", cat: "Coffee", price: 26000, image: "assets/kopi-susu.jpg", desc: "Kopi susu dengan paduan karamel dan sedikit gurih." },
      { id: 13, name: "Peanut Butter", cat: "Coffee", price: 22000, image: "assets/kopi-tubruk.jpg", desc: "Kopi creamy dengan rasa kacang yang khas." },
      { id: 14, name: "Vanilla Latte", cat: "Coffee", price: 22000, image: "assets/susu-jahe.jpg", desc: "Espresso susu dengan aroma vanilla." },
      { id: 15, name: "Mochachino", cat: "Coffee", price: 20000, image: "assets/kopi-susu.jpg", desc: "Perpaduan kopi, susu, dan cokelat." },
      { id: 16, name: "Merryberry", cat: "Coffee", price: 18000, image: "assets/kopi-susu.jpg", photoEffect: "berry", desc: "Kopi susu dengan sentuhan rasa buah beri." },
      { id: 17, name: "Mountblanc", cat: "Mocktail", price: 20000, image: "assets/teh-tarik.jpg", desc: "Minuman mocktail segar dengan tampilan berlapis." },
      { id: 18, name: "Strawberry Freeze", cat: "Mocktail", price: 22000, image: "assets/teh-tarik.jpg", photoEffect: "berry", desc: "Minuman dingin rasa stroberi yang menyegarkan." },
      { id: 19, name: "Chocolate", cat: "Non-Coffee", price: 18000, image: "assets/kopi-susu.jpg", desc: "Minuman cokelat creamy, nikmat hangat atau dingin." },
      { id: 20, name: "Taro", cat: "Non-Coffee", price: 18000, image: "assets/susu-jahe.jpg", photoEffect: "taro", desc: "Minuman taro lembut dengan rasa manis yang pas." },
      { id: 21, name: "Red Velvet", cat: "Non-Coffee", price: 18000, image: "assets/kopi-susu.jpg", photoEffect: "red", desc: "Minuman red velvet creamy dan lembut." },
      { id: 22, name: "Creamy Rose", cat: "Non-Coffee", price: 22000, image: "assets/teh-tarik.jpg", photoEffect: "rose", desc: "Minuman susu creamy dengan aroma mawar." },
      { id: 23, name: "Ice Tea", cat: "Tea", price: 10000, image: "assets/es-teh-kampul.jpg", desc: "Teh dingin klasik yang ringan dan menyegarkan." },
      { id: 24, name: "Lemon Tea", cat: "Tea", price: 15000, image: "assets/es-teh-kampul.jpg", photoEffect: "citrus", desc: "Teh dingin dengan rasa lemon yang segar." },
      { id: 25, name: "Peach Tea", cat: "Tea", price: 15000, image: "assets/es-teh-kampul.jpg", photoEffect: "peach", desc: "Teh dengan rasa buah peach yang manis." },
      { id: 26, name: "Leci Tea", cat: "Tea", price: 18000, image: "assets/es-teh-kampul.jpg", desc: "Teh segar dengan sentuhan rasa leci." },
      { id: 27, name: "Rose Tea", cat: "Tea", price: 18000, image: "assets/teh-tarik.jpg", photoEffect: "rose", desc: "Teh harum dengan sentuhan aroma mawar." },
      { id: 28, name: "Strawberry Tea", cat: "Tea", price: 18000, image: "assets/es-teh-kampul.jpg", photoEffect: "berry", desc: "Teh segar dengan rasa stroberi." },
      { id: 29, name: "Green Tea", cat: "Tea", price: 14000, image: "assets/matcha.jpg", desc: "Teh hijau dengan rasa ringan dan khas." },
      { id: 30, name: "Milk Tea", cat: "Tea", price: 15000, image: "assets/teh-tarik.jpg", desc: "Teh susu lembut untuk dinikmati kapan saja." },
      { id: 31, name: "Matcha Latte", cat: "Special Matcha", price: 20000, image: "assets/matcha.jpg", desc: "Matcha dan susu dengan rasa creamy." },
      { id: 32, name: "Strawberry Matcha", cat: "Special Matcha", price: 22000, image: "assets/matcha.jpg", photoEffect: "berry", desc: "Matcha berpadu dengan rasa stroberi." },
      { id: 33, name: "Cumulus Matcha", cat: "Special Matcha", price: 22000, image: "assets/matcha.jpg", desc: "Matcha creamy dengan racikan spesial." },
      { id: 34, name: "Rose Matcha", cat: "Special Matcha", price: 22000, image: "assets/matcha.jpg", photoEffect: "rose", desc: "Matcha dengan sentuhan aroma mawar." },
      { id: 35, name: "Caramel Matcha", cat: "Special Matcha", price: 22000, image: "assets/matcha.jpg", photoEffect: "caramel", desc: "Matcha lembut dengan manis karamel." },
      { id: 36, name: "Brown Sugar Matcha", cat: "Special Matcha", price: 22000, image: "assets/matcha.jpg", photoEffect: "chocolate", desc: "Matcha susu dengan manis gula merah." },
      { id: 37, name: "Oreo Matcha", cat: "Special Matcha", price: 22000, image: "assets/matcha.jpg", photoEffect: "chocolate", desc: "Matcha creamy dengan sentuhan Oreo." }
    ];

    const CATEGORIES = [
      { label: "Semua", value: "Semua" },
      { label: "Kopi", value: "Coffee" },
      { label: "Non-Kopi", value: "Non-Coffee" },
      { label: "Teh", value: "Tea" },
      { label: "Matcha Spesial", value: "Special Matcha" },
      { label: "Mocktail", value: "Mocktail" }
    ];
    let activeCategory = "Semua";
    let cart = {};

    const formatRp = (num) => "Rp " + num.toLocaleString("id-ID");

    function initQR() {
      new QRCode(document.getElementById("qrcodeLarge"), {
        text: CATALOG_URL,
        width: 210,
        height: 210
      });
      document.getElementById("qrUrlLabel").textContent = CATALOG_URL;
    }

    function renderTabs() {
      const tabsEl = document.getElementById("categoryTabs");
      tabsEl.innerHTML = CATEGORIES.map(category => `
        <button class="tab ${category.value === activeCategory ? "active" : ""}" onclick="selectCategory('${category.value}')">${category.label}</button>
      `).join("");
    }

    function selectCategory(cat) {
      activeCategory = cat;
      renderTabs();
      renderMenu();
    }

    function renderMenu() {
      const q = document.getElementById("searchInput").value.toLowerCase().trim();
      const filtered = MENUS.filter(item => {
        const matchCat = activeCategory === "Semua" || item.cat === activeCategory;
        const matchText = item.name.toLowerCase().includes(q) || item.desc.toLowerCase().includes(q);
        return matchCat && matchText;
      });

      document.getElementById("menuCount").textContent = `${filtered.length} minuman`;
      const grid = document.getElementById("menuGrid");
      if (!filtered.length) {
        grid.innerHTML = `<p class="empty-state">Menu tidak ditemukan.</p>`;
        return;
      }

      grid.innerHTML = filtered.map(item => `
        <div class="card">
          <div class="menu-art photo-${item.photoEffect || "natural"}">
            <img src="${item.image}" alt="${item.name}" loading="lazy" decoding="async" />
          </div>
          <div class="menu-content">
            <div class="card-top">
              <div>
                ${item.badge ? `<span class="badge">${item.badge}</span>` : ""}
                <h3>${item.name}</h3>
              </div>
            </div>
            <p class="desc">${item.desc}</p>
            <div class="card-foot">
              <span class="price">${formatRp(item.price)}</span>
              <button class="add-btn" onclick="addToCart(${item.id})">+ Tambah</button>
            </div>
          </div>
        </div>
      `).join("");
    }

    function addToCart(id) {
      cart[id] = (cart[id] || 0) + 1;
      updateCartBar();
    }

    function changeQty(id, delta) {
      cart[id] = (cart[id] || 0) + delta;
      if (cart[id] <= 0) delete cart[id];
      updateCartBar();
      renderCartItems();
    }

    function updateCartBar() {
      let count = 0, total = 0;
      for (const [id, qty] of Object.entries(cart)) {
        const item = MENUS.find(m => m.id === Number(id));
        if (item) {
          count += qty;
          total += item.price * qty;
        }
      }
      document.getElementById("cartCount").textContent = `${count} item`;
      document.getElementById("cartTotal").textContent = formatRp(total);
    }

    function openCartModal() {
      renderCartItems();
      document.getElementById("cartModal").classList.add("open");
    }

    function openQrModal() {
      document.getElementById("qrModal").classList.add("open");
    }

    function closeModal(id) {
      document.getElementById(id).classList.remove("open");
    }

    function renderCartItems() {
      const list = document.getElementById("cartItemsList");
      const entries = Object.entries(cart);
      if (!entries.length) {
        list.innerHTML = `<p class="empty-cart">Keranjang masih kosong. Pilih menu dulu ya.</p>`;
        return;
      }
      list.innerHTML = entries.map(([id, qty]) => {
        const item = MENUS.find(m => m.id === Number(id));
        return `
          <div class="cart-item">
            <div>
              <strong>${item.name}</strong><br />
              <small class="item-subtotal">${formatRp(item.price * qty)}</small>
            </div>
            <div class="qty-controls">
              <button onclick="changeQty(${item.id}, -1)">-</button>
              <span>${qty}</span>
              <button onclick="changeQty(${item.id}, 1)">+</button>
            </div>
          </div>
        `;
      }).join("");
    }

    function checkoutWhatsApp() {
      const entries = Object.entries(cart);
      if (!entries.length) {
        alert("Tambahkan minimal 1 menu terlebih dahulu.");
        return;
      }
      const note = document.getElementById("orderNote").value.trim();
      let lines = ["Halo rose_streetcoffe, saya mau pesan:"];
      let total = 0;

      entries.forEach(([id, qty]) => {
        const item = MENUS.find(m => m.id === Number(id));
        const sub = item.price * qty;
        total += sub;
        lines.push(`- ${item.name} x${qty} (${formatRp(sub)})`);
      });

      lines.push(`Total: *${formatRp(total)}*`);
      if (note) lines.push(`Catatan/Meja: ${note}`);

      const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
      window.open(url, "_blank");
    }

    initQR();
    renderTabs();
    renderMenu();
    updateCartBar();
