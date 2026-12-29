// Ganti nomor WA (format 628xxxx) dan URL katalog sesuai toko Anda
    const WA_NUMBER = "6285760705847";
    const MENUS = [
      { id: 1, name: "Americano", cat: "Coffee", price: 15000 },
      { id: 2, name: "Amer Peach", cat: "Coffee", price: 18000 },
      { id: 3, name: "Amer Lemon", cat: "Coffee", price: 18000 },
      { id: 4, name: "Sanger", cat: "Coffee", price: 20000 },
      { id: 5, name: "Cafe Latte", cat: "Coffee", price: 20000, sugarChoice: true },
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
      { id: 31, name: "Matcha Latte", cat: "Special Matcha", price: 20000, sugarChoice: true },
      { id: 32, name: "Strawberry Matcha", cat: "Special Matcha", price: 22000 },
      { id: 33, name: "Cumulus Matcha", cat: "Special Matcha", price: 22000 },
      { id: 34, name: "Rose Matcha", cat: "Special Matcha", price: 22000 },
      { id: 35, name: "Caramel Matcha", cat: "Special Matcha", price: 22000 },
      { id: 36, name: "Brown Sugar Matcha", cat: "Special Matcha", price: 22000 },
      { id: 37, name: "Dimsum Ayam", cat: "Dimsum", price: 18000, note: "4 pieces" },
      { id: 38, name: "Dimsum Udang", cat: "Dimsum", price: 20000, note: "3 pieces" },
      { id: 39, name: "Dimsum Kepiting", cat: "Dimsum", price: 20000, note: "3 pieces" },
      { id: 40, name: "Dimsum Rumput Laut", cat: "Dimsum", price: 20000, note: "3 pieces" },
      { id: 41, name: "Lumpia", cat: "Dimsum", price: 15000, note: "2 pieces" },
      { id: 42, name: "Lumpia Goreng", cat: "Dimsum", price: 18000, note: "2 pieces" },
      { id: 43, name: "Dimsum Mix", cat: "Dimsum", price: 26000, note: "4 pieces" },
      { id: 44, name: "Ayam Goreng", cat: "Dimsum", price: 20000, note: "4 pieces" },
      { id: 45, name: "Ayam Mentai", cat: "Mentai", price: 35000, note: "6 pieces" },
      { id: 46, name: "Ayam Mentai", cat: "Mentai", price: 48000, note: "8 pieces" },
      { id: 47, name: "Ayam Mentai", cat: "Mentai", price: 108000, note: "16 pieces" },
      { id: 48, name: "Ayam Mentai", cat: "Mentai", price: 130000, note: "20 pieces" },
      { id: 49, name: "Mix Mentai", cat: "Mentai", price: 48000, note: "6 pieces" },
      { id: 50, name: "Lumpia Goreng Mentai", cat: "Mentai", price: 33000, note: "3 pieces" },
      { id: 51, name: "Kentang Goreng", cat: "Snack", price: 15000 },
      { id: 52, name: "Sosis Goreng", cat: "Snack", price: 20000 },
      { id: 53, name: "Mix Platter", cat: "Snack", price: 30000 },
      { id: 54, name: "Nugget", cat: "Snack", price: 15000 },
      { id: 55, name: "Keju Slice", cat: "Add-on", price: 3000 },
      { id: 56, name: "Chili Oil", cat: "Add-on", price: 3000 }
    ];

    const CATEGORIES = [
      { label: "Semua", value: "Semua" },
      { label: "Coffee", value: "Coffee" },
      { label: "Non-Coffee", value: "Non-Coffee" },
      { label: "Teh", value: "Tea" },
      { label: "Matcha Spesial", value: "Special Matcha" },
      { label: "Mocktail", value: "Mocktail" },
      { label: "Dimsum", value: "Dimsum" },
      { label: "Mentai", value: "Mentai" },
      { label: "Snack", value: "Snack" },
      { label: "Add-on", value: "Add-on" }
    ];
    let activeCategory = "Semua";
    let cart = {};
    let selectedTemperatures = {};
    let selectedSugars = {};
    const SUGAR_CHOICES = ["Tambah Gula", "Non Gula"];

    const formatRp = (num) => "Rp " + num.toLocaleString("id-ID");
    const hasTemperatureChoice = (item) => item.id !== 24 && ["Coffee", "Mocktail", "Non-Coffee", "Tea", "Special Matcha"].includes(item.cat);
    const hasSugarChoice = (item) => item.sugarChoice === true;
    const getSelectedSugar = (id) => selectedSugars[id] || SUGAR_CHOICES[0];
    const getSelectionLabel = (item) => [
      hasTemperatureChoice(item) ? (selectedTemperatures[item.id] || "Ice") : "",
      hasSugarChoice(item) ? getSelectedSugar(item.id) : ""
    ].filter(Boolean).join(", ");
    const getCartItem = (key) => {
      const [id, temperature, sugar] = key.split("|");
      return { item: MENUS.find(menu => menu.id === Number(id)), temperature, sugar };
    };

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
        const searchableText = `${item.note || ""} ${hasSugarChoice(item) ? SUGAR_CHOICES.join(" ") : ""}`.toLowerCase();
        const matchText = item.name.toLowerCase().includes(q) || searchableText.includes(q);
        return matchCat && matchText;
      });

      document.getElementById("menuCount").textContent = `${filtered.length} menu`;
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
        { value: "Special Matcha", label: "SPECIALIS MATCHA", column: "right" },
        { value: "Dimsum", label: "DIMSUM", column: "left" },
        { value: "Mentai", label: "MENTAI", column: "right" },
        { value: "Snack", label: "SNACK", column: "left" },
        { value: "Add-on", label: "ADD ON", column: "right" }
      ];
      const renderCategory = category => {
        const items = filtered.filter(item => item.cat === category.value);
        if (!items.length) return "";
        return `
          <section class="menu-category" data-category="${category.value}">
            <h3>${category.label}</h3>
            <ul class="menu-list">
              ${items.map(item => `
                <li class="menu-item ${hasSugarChoice(item) ? "has-sugar-choice" : ""}" data-menu-id="${item.id}">
                  <div class="menu-product">
                    <div class="menu-name-group">
                      <span class="menu-name">${item.name}</span>
                      ${item.note && !hasSugarChoice(item) ? `<small>${item.note}</small>` : ""}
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
                  ${hasSugarChoice(item) ? `
                    <div class="sugar-options" role="group" aria-label="Pilih gula untuk ${item.name}">
                      ${SUGAR_CHOICES.map(choice => `
                        <button
                          class="temperature-option sugar-option ${getSelectedSugar(item.id) === choice ? "active" : ""}"
                          type="button"
                          aria-pressed="${getSelectedSugar(item.id) === choice}"
                          onclick="selectSugar(${item.id}, '${choice}')"
                        >${choice}</button>
                      `).join("")}
                    </div>
                  ` : ""}
                  <span class="price">${formatRp(item.price)}</span>
                  <button class="add-btn" onclick="addMenuToCart(${item.id})" aria-label="Tambah ${item.name}${getSelectionLabel(item) ? ` ${getSelectionLabel(item)}` : ""} ke pesanan">+</button>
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
      addButton.setAttribute("aria-label", `Tambah ${itemName} ${getSelectionLabel(MENUS.find(item => item.id === id))} ke pesanan`);
    }

    function selectSugar(id, choice) {
      if (!SUGAR_CHOICES.includes(choice)) return;
      selectedSugars[id] = choice;
      const menuItem = document.querySelector(`.menu-item[data-menu-id="${id}"]`);
      if (!menuItem) return;
      menuItem.querySelectorAll(".sugar-option").forEach(button => {
        const isSelected = button.textContent.trim() === choice;
        button.classList.toggle("active", isSelected);
        button.setAttribute("aria-pressed", String(isSelected));
      });
      const item = MENUS.find(menu => menu.id === id);
      menuItem.querySelector(".add-btn").setAttribute("aria-label", `Tambah ${item.name} ${getSelectionLabel(item)} ke pesanan`);
    }

    function addMenuToCart(id) {
      const item = MENUS.find(menu => menu.id === id);
      if (!item) return;
      const temperature = hasTemperatureChoice(item) ? (selectedTemperatures[id] || "Ice") : "";
      const sugar = hasSugarChoice(item) ? getSelectedSugar(id) : "";
      addToCart(id, temperature, sugar);
    }

    function addToCart(id, temperature = "", sugar = "") {
      const key = `${id}${temperature || sugar ? `|${temperature}` : ""}${sugar ? `|${sugar}` : ""}`;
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
      const cartBar = document.querySelector(".cart-bar");
      const isEmpty = count === 0;
      cartBar.classList.toggle("is-empty", isEmpty);
      cartBar.setAttribute("aria-hidden", String(isEmpty));
      document.getElementById("cartCount").textContent = `${count} item`;
      document.getElementById("cartTotal").textContent = formatRp(total);
      document.getElementById("cartGrandTotal").textContent = formatRp(total);
    }

    function openCartModal() {
      renderCartItems();
      document.getElementById("cartModal").classList.add("open");
    }

    function closeModal(id) {
      document.getElementById(id).classList.remove("open");
    }

    function updatePaymentSelection() {
      const selectedMethod = document.querySelector('input[name="paymentMethod"]:checked');
      const isQris = selectedMethod.value === "qris";
      document.querySelectorAll(".payment-option").forEach(option => {
        option.classList.toggle("selected", option.querySelector('input[name="paymentMethod"]').checked);
      });
      document.getElementById("paymentQrPanel").hidden = !isQris;
      document.getElementById("checkoutButton").disabled = isQris && !document.getElementById("qrisProofReady").checked;
    }

    function renderCartItems() {
      const list = document.getElementById("cartItemsList");
      const entries = Object.entries(cart);
      if (!entries.length) {
        list.innerHTML = `<p class="empty-cart">Keranjang masih kosong. Pilih menu dulu ya.</p>`;
        return;
      }
      list.innerHTML = entries.map(([key, qty]) => {
        const { item, temperature, sugar } = getCartItem(key);
        if (!item) return "";
        return `
          <div class="cart-item">
            <div>
              <strong>${item.name}${temperature || sugar ? ` <span class="cart-temperature">(${[temperature, sugar].filter(Boolean).join(", ")})</span>` : ""}</strong><br />
              ${item.note ? `<small class="cart-item-note">${item.note}</small><br />` : ""}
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
      const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked').value;
      const qrisProofReady = document.getElementById("qrisProofReady");
      if (paymentMethod === "qris" && !qrisProofReady.checked) {
        validationMessage.textContent = "Centang konfirmasi pembayaran QRIS dan siapkan screenshot bukti transfer terlebih dahulu.";
        validationMessage.hidden = false;
        qrisProofReady.focus();
        return;
      }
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
        `Pembayaran : ${paymentMethod === "qris" ? "QRIS" : "Cash"}`,
        "",
        "*DETAIL PESANAN*"
      ];
      let total = 0, itemNumber = 0;

      entries.forEach(([key, qty]) => {
        const { item, temperature, sugar } = getCartItem(key);
        if (!item) return;
        const sub = item.price * qty;
        total += sub;
        itemNumber += 1;
        const itemNumberLabel = `${itemNumber}.`;
        const indent = "\u00A0".repeat(itemNumberLabel.length + 3);
        const options = [item.note, temperature, sugar].filter(Boolean).map(option => option.toUpperCase());
        lines.push(`${itemNumberLabel}\u200B ${item.name.toUpperCase()}${options.length ? ` (${options.join(", ")})` : ""} x ${qty}`);
        lines.push(`${indent}subtotal  : ${formatRp(sub)}`);
      });

      lines.push("------------------------------");
      lines.push(`*TOTAL: ${formatRp(total)}*`);
      if (paymentMethod === "qris") {
        lines.push("");
        lines.push("(Mohon lampirkan screenshot bukti pembayaran QRIS di bawah pesan ini)");
      }

      const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
      window.open(url, "_blank");
    }

    renderTabs();
    renderMenu();
    updateCartBar();
    document.querySelectorAll('input[name="paymentMethod"]').forEach(input => {
      input.addEventListener("change", updatePaymentSelection);
    });
    document.getElementById("qrisProofReady").addEventListener("change", updatePaymentSelection);
    updatePaymentSelection();
