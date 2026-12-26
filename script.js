// Ganti nomor WA (format 628xxxx) dan URL katalog sesuai toko Anda
    const WA_NUMBER = "6283191997433";
    const CATALOG_URL = "https://rose-streetcoffe.vercel.app";

    const MENUS = [
      { id: 1, name: "Americano", cat: "Coffee", price: 15000 },
      { id: 2, name: "Amer Peach", cat: "Coffee", price: 18000 },
      { id: 3, name: "Amer Lemon", cat: "Coffee", price: 18000 },
      { id: 4, name: "Sanger", cat: "Coffee", price: 20000 },
      { id: 5, name: "Cafe Latte", cat: "Coffee", price: 20000, note: "Tambah gula / non gula" },
      { id: 6, name: "Coffee Pandan", cat: "Coffee", price: 22000 },
      { id: 7, name: "Coffee Rose", cat: "Coffee", price: 22000 },
      { id: 8, name: "Cappuccino", cat: "Coffee", price: 20000 },
      { id: 9, name: "Kopsuren", cat: "Coffee", price: 22000 },
      { id: 10, name: "Butterscotch", cat: "Coffee", price: 28000 },
      { id: 11, name: "Spanish Latte", cat: "Coffee", price: 20000 },
      { id: 12, name: "Salted Caramel", cat: "Coffee", price: 26000 },
      { id: 13, name: "Peanut Butter", cat: "Coffee", price: 26000 },
      { id: 14, name: "Vanilla Latte", cat: "Coffee", price: 22000 },
      { id: 15, name: "Hazelnut Latte", cat: "Coffee", price: 22000 },
      { id: 16, name: "Mocachino", cat: "Coffee", price: 20000 },
      { id: 17, name: "Merryberry", cat: "Coffee", price: 18000 },
      { id: 18, name: "Mountblanc", cat: "Mocktail", price: 22000 },
      { id: 19, name: "Chocolate", cat: "Non-Coffee", price: 20000 },
      { id: 20, name: "Taro", cat: "Non-Coffee", price: 18000 },
      { id: 21, name: "Red Velvet", cat: "Non-Coffee", price: 18000 },
      { id: 22, name: "Hazelnut", cat: "Non-Coffee", price: 18000 },
      { id: 23, name: "Creamy Rose", cat: "Non-Coffee", price: 22000 },
      { id: 24, name: "Ice Tea", cat: "Tea", price: 10000 },
      { id: 25, name: "Lemon Tea", cat: "Tea", price: 18000 },
      { id: 26, name: "Peach Tea", cat: "Tea", price: 18000 },
      { id: 27, name: "Lychee Tea", cat: "Tea", price: 18000 },
      { id: 28, name: "Rose Tea", cat: "Tea", price: 18000 },
      { id: 29, name: "Strawberry Tea", cat: "Tea", price: 18000 },
      { id: 30, name: "Milk Tea", cat: "Tea", price: 18000 },
      { id: 31, name: "Matcha Latte", cat: "Special Matcha", price: 20000, note: "Tambah gula / non gula" },
      { id: 32, name: "Strawberry Matcha", cat: "Special Matcha", price: 22000 },
      { id: 33, name: "Cumulus Matcha", cat: "Special Matcha", price: 22000 },
      { id: 34, name: "Rose Matcha", cat: "Special Matcha", price: 22000 },
      { id: 35, name: "Caramel Matcha", cat: "Special Matcha", price: 22000 },
      { id: 36, name: "Brown Sugar Matcha", cat: "Special Matcha", price: 22000 }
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
    let selectedTemperatures = {};

    const formatRp = (num) => "Rp " + num.toLocaleString("id-ID");
    const hasTemperatureChoice = (item) => item.id !== 24;
    const getCartItem = (key) => {
      const [id, temperature] = key.split("|");
      return { item: MENUS.find(menu => menu.id === Number(id)), temperature };
    };

    function initQR() {
      const qrContainer = document.getElementById("qrcodeLarge");
      new QRCode(qrContainer, {
        text: CATALOG_URL,
        width: 240,
        height: 240
      });
      qrContainer.removeAttribute("title");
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
        const matchText = item.name.toLowerCase().includes(q) || (item.note || "").toLowerCase().includes(q);
        return matchCat && matchText;
      });

      document.getElementById("menuCount").textContent = `${filtered.length} minuman`;
      const grid = document.getElementById("menuGrid");
      if (!filtered.length) {
        grid.innerHTML = `<p class="empty-state">Menu tidak ditemukan.</p>`;
        return;
      }

      const categories = [
        { value: "Coffee", label: "COFFEE", column: "left" },
        { value: "Mocktail", label: "MOCKTAIL", column: "left" },
        { value: "Non-Coffee", label: "NON-COFFEE", column: "right" },
        { value: "Tea", label: "TEA", column: "right" },
        { value: "Special Matcha", label: "SPECIALIS MATCHA", column: "right" }
      ];
      const renderCategory = category => {
        const items = filtered.filter(item => item.cat === category.value);
        if (!items.length) return "";
        return `
          <section class="menu-category" data-category="${category.value}">
            <h3>${category.label}</h3>
            <ul class="menu-list">
              ${items.map(item => `
                <li class="menu-item" data-menu-id="${item.id}">
                  <div class="menu-item-info">
                    <div class="menu-product">
                      <div class="menu-name-group">
                        <span class="menu-name">${item.name}</span>
                        ${item.note ? `<small>${item.note}</small>` : ""}
                      </div>
                      ${hasTemperatureChoice(item) ? `
                        <div class="temperature-options" role="group" aria-label="Pilih suhu ${item.name}">
                          ${["Ice", "Hot"].map(temperature => `
                            <button
                              class="temperature-option ${(selectedTemperatures[item.id] || "Ice") === temperature ? "active" : ""}"
                              type="button"
                              aria-pressed="${(selectedTemperatures[item.id] || "Ice") === temperature}"
                              onclick="selectTemperature(${item.id}, '${temperature}')"
                            >${temperature === "Ice" ? "❄" : "♨"} ${temperature}</button>
                          `).join("")}
                        </div>
                      ` : ""}
                    </div>
                  </div>
                  <span class="price">${formatRp(item.price)}</span>
                  <button class="add-btn" onclick="addToCart(${item.id}, '${hasTemperatureChoice(item) ? (selectedTemperatures[item.id] || "Ice") : ""}')" aria-label="Tambah ${item.name}${hasTemperatureChoice(item) ? ` ${selectedTemperatures[item.id] || "Ice"}` : ""} ke pesanan">+</button>
                </li>
              `).join("")}
            </ul>
          </section>
        `;
      };
      grid.innerHTML = ["left", "right"].map(column => `
        <div class="menu-column">
          ${categories.filter(category => category.column === column).map(renderCategory).join("")}
        </div>
      `).join("");
    }

    function selectTemperature(id, temperature) {
      selectedTemperatures[id] = temperature;
      const menuItem = document.querySelector(`.menu-item[data-menu-id="${id}"]`);
      if (!menuItem) return;
      menuItem.querySelectorAll(".temperature-option").forEach(button => {
        const isSelected = button.textContent.trim().endsWith(temperature);
        button.classList.toggle("active", isSelected);
        button.setAttribute("aria-pressed", String(isSelected));
      });
      const itemName = MENUS.find(item => item.id === id).name;
      const addButton = menuItem.querySelector(".add-btn");
      addButton.setAttribute("aria-label", `Tambah ${itemName} ${temperature} ke pesanan`);
      addButton.setAttribute("onclick", `addToCart(${id}, '${temperature}')`);
    }

    function addToCart(id, temperature = "") {
      const key = temperature ? `${id}|${temperature}` : String(id);
      cart[key] = (cart[key] || 0) + 1;
      updateCartBar();
    }

    function changeQty(key, delta) {
      cart[key] = (cart[key] || 0) + delta;
      if (cart[key] <= 0) delete cart[key];
      updateCartBar();
      renderCartItems();
    }

    function updateCartBar() {
      let count = 0, total = 0;
      for (const [key, qty] of Object.entries(cart)) {
        const { item } = getCartItem(key);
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
      list.innerHTML = entries.map(([key, qty]) => {
        const { item, temperature } = getCartItem(key);
        if (!item) return "";
        return `
          <div class="cart-item">
            <div>
              <strong>${item.name}${temperature ? ` <span class="cart-temperature">(${temperature})</span>` : ""}</strong><br />
              <small class="item-subtotal">${formatRp(item.price * qty)}</small>
            </div>
            <div class="qty-controls">
              <button onclick="changeQty('${key}', -1)" aria-label="Kurangi ${item.name}">-</button>
              <span>${qty}</span>
              <button onclick="changeQty('${key}', 1)" aria-label="Tambah ${item.name}">+</button>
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
      const tableNumberInput = document.getElementById("tableNumber");
      const customerNameInput = document.getElementById("customerName");
      const tableNumber = tableNumberInput.value.trim();
      const customerName = customerNameInput.value.trim();
      const validationMessage = document.getElementById("orderValidationMessage");
      const missingFields = [];
      if (!tableNumber) missingFields.push("nomor meja");
      if (!customerName) missingFields.push("nama pemesan");
      if (missingFields.length) {
        validationMessage.textContent = `Silakan isi ${missingFields.join(" dan ")} terlebih dahulu.`;
        validationMessage.hidden = false;
        (tableNumber ? customerNameInput : tableNumberInput).focus();
        return;
      }
      if (!/^[0-9]+$/.test(tableNumber)) {
        validationMessage.textContent = "Nomor meja hanya boleh berisi angka.";
        validationMessage.hidden = false;
        tableNumberInput.focus();
        return;
      }
      if (!/^[\p{L}\p{M}]+(?:[ '\u2019-][\p{L}\p{M}]+)*$/u.test(customerName)) {
        validationMessage.textContent = "Nama pemesan hanya boleh berisi huruf, spasi, tanda hubung, atau apostrof.";
        validationMessage.hidden = false;
        customerNameInput.focus();
        return;
      }
      validationMessage.hidden = true;

      let lines = [
        "*PESANAN ROSE STREET COFFEE*",
        `Nomor meja : ${tableNumber}`,
        `Atas nama   : ${customerName}`,
        "",
        "*DETAIL PESANAN*"
      ];
      let total = 0, itemNumber = 0;

      entries.forEach(([key, qty]) => {
        const { item, temperature } = getCartItem(key);
        if (!item) return;
        const sub = item.price * qty;
        total += sub;
        itemNumber += 1;
        const itemNumberLabel = `${itemNumber}.`;
        const indent = "\u00A0".repeat(itemNumberLabel.length + 3);
        lines.push(`${itemNumberLabel}\u200B ${item.name.toUpperCase()}${temperature ? ` (${temperature.toUpperCase()})` : ""} x ${qty}`);
        lines.push(`${indent}subtotal  : ${formatRp(sub)}`);
      });

      lines.push("------------------------------");
      lines.push(`*TOTAL: ${formatRp(total)}*`);

      const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
      window.open(url, "_blank");
    }

    initQR();
    renderTabs();
    renderMenu();
    updateCartBar();
