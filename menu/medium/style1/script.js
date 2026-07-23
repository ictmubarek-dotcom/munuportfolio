// ==========================================
// MENU DATA (Categories: All, Foods, Drinks, Fast Foods, Specials)
// ==========================================
const menuItems = [
    {
        categoryKey: "foods",
        category: { en: "Foods", am: "ምግቦች" },
        name: { en: "Traditional Doro Tibs", am: "የዶሮ ጥብስ" },
        description: { en: "Tender cubed chicken sautéed with onions, garlic, and rosemary.", am: "በቀይ ሽንኩርት እና በቅቤ የተጠበሰ የዶሮ ጥብስ።" },
        ingredients: { en: "Chicken, Onion, Garlic, Berbere, Butter", am: "ዶሮ፣ ሽንኩርት፣ ነጭ ሽንኩርት፣ በርበሬ፣ ቅቤ" },
        price: "250 ETB",
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=500&q=80",
        isSpecial: false
    },
    {
        categoryKey: "drinks",
        category: { en: "Drinks", am: "መጠጦች" },
        name: { en: "Fresh Mango Juice", am: "የማንጎ ጭማቂ" },
        description: { en: "100% pure organic seasonal fresh mango blended smooth.", am: "100 በመቶ ንጹህና ትኩስ የማንጎ ጭማቂ።" },
        ingredients: { en: "Fresh Mango, Ice, Natural Sugar", am: "ትኩስ ማንጎ፣ በረዶ፣ ተፈጥሯዊ ስኳር" },
        price: "90 ETB",
        image: "https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=500&q=80",
        isSpecial: false
    },
    {
        categoryKey: "fast foods",
        category: { en: "Fast Foods", am: "ፈጣን ምግቦች" },
        name: { en: "Mesob Special Burger", am: "የሜሶብ ልዩ በርገር" },
        description: { en: "Juicy flame-grilled beef patty loaded with melted cheese.", am: "በቺዝ የተሞላ ልዩ የስጋ በርገር።" },
        ingredients: { en: "Bread, Beef Patty, Cheese, Salad, Special Sauce", am: "ፓን፣ የስጋ ፍርር፣ ቺዝ፣ ሰላጣ፣ ልዩ ሾርባ" },
        price: "180 ETB",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=500&q=80",
        isSpecial: false
    },
    {
        categoryKey: "specials",
        category: { en: "Specials", am: "ልዩ ምግቦች" },
        name: { en: "Chef's Royal Combo Platter", am: "የሼፍል ልዩ የቤተሰብ ፍርፍር" },
        description: { en: "An ultimate selection of our finest chef creations served with special sauce.", am: "በልዩ አሰራር የተዘጋጀ የቤተሰብ እና የልዩ እንግዶች ምርጥ ምርጫ።" },
        ingredients: { en: "Assorted Special Meats, Eggs, Special Spices", am: "ልዩ የተመረጡ ስጋዎች፣ እንቁላል፣ ልዩ ቅመማ ቅመሞች" },
        price: "450 ETB",
        image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=500&q=80",
        isSpecial: true
    },
    {
        categoryKey: "specials",
        category: { en: "Specials", am: "ልዩ ምግቦች" },
        name: { en: "Mesob Signature Coffee Mix", am: "የሜሶብ ልዩ የቡና ቅልቅል" },
        description: { en: "A secret blend of Ethiopian highland coffee with aromatic spices.", am: "ልዩ መዓዛ ባላቸው ቅመሞች የተዋሃደ የኢትዮጵያ ባህላዊ ልዩ ቡና።" },
        ingredients: { en: "Highland Coffee Beans, Traditional Spices", am: "የከፍተኛ ቦታ የቡና ፍሬዎች፣ ባህላዊ ቅመሞች" },
        price: "100 ETB",
        image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=500&q=80",
        isSpecial: true
    }
];

const categories = [
    { key: "all", en: "All", am: "ሁሉም" },
    { key: "foods", en: "Foods", am: "ምግቦች" },
    { key: "drinks", en: "Drinks", am: "መጠጦች" },
    { key: "fast foods", en: "Fast Foods", am: "ፈጣን ምግቦች" },
    { key: "specials", en: "Specials", am: "ልዩ ምግቦች" }
];

let currentLang = "en";
let currentActiveCategory = "all";

// DOM Elements
const categoryContainer = document.getElementById("category-container");
const menuGrid = document.getElementById("menu-grid");
const foodModal = document.getElementById("food-modal");
const closeModalBtn = document.getElementById("close-modal");
const themeToggle = document.getElementById("theme-toggle");
const langToggle = document.getElementById("lang-toggle");
const orderBtn = document.getElementById("order-btn");

// Modal Elements
const modalImg = document.getElementById("modal-img");
const modalName = document.getElementById("modal-name");
const modalDesc = document.getElementById("modal-desc");
const modalIngredients = document.getElementById("modal-ingredients");
const modalPrice = document.getElementById("modal-price");

// Initialize App
document.addEventListener("DOMContentLoaded", () => {
    renderCategories();
    renderMenu(menuItems);
    setupThemeToggle();
    setupLangToggle();
    setupOrderButton();
});

// Ripple Effect Generator
function createRipple(event) {
    const element = event.currentTarget;
    const existingRipple = element.querySelector(".ripple-element");
    if (existingRipple) existingRipple.remove();

    const circle = document.createElement("span");
    const diameter = Math.max(element.clientWidth, element.clientHeight);
    const radius = diameter / 2;
    const rect = element.getBoundingClientRect();

    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${event.clientX - rect.left - radius}px`;
    circle.style.top = `${event.clientY - rect.top - radius}px`;
    circle.className = "ripple-element";

    element.appendChild(circle);
    setTimeout(() => circle.remove(), 600);
}

// Render Categories
function renderCategories() {
    categoryContainer.innerHTML = "";
    categories.forEach(cat => {
        const btn = document.createElement("button");
        btn.className = `cat-btn ${cat.key === currentActiveCategory ? "active" : ""}`;
        btn.textContent = cat[currentLang];
        
        btn.addEventListener("click", (e) => {
            createRipple(e);
            document.querySelectorAll(".cat-btn").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            currentActiveCategory = cat.key;
            filterMenu(cat.key);
        });
        categoryContainer.appendChild(btn);
    });
}

// Filter Menu by Category Key
function filterMenu(categoryKey) {
    if (categoryKey === "all") {
        renderMenu(menuItems);
    } else {
        const filtered = menuItems.filter(item => item.categoryKey === categoryKey);
        renderMenu(filtered);
    }
}

// Render Menu Cards
function renderMenu(items) {
    menuGrid.innerHTML = "";
    if(items.length === 0) {
        menuGrid.innerHTML = `<p style="text-align:center; color:var(--text-secondary); width:100%;">${currentLang === 'am' ? 'በዚህ ምድብ ውስጥ ምንም እቃዎች የሉም።' : 'No items available in this category.'}</p>`;
        return;
    }
    
    items.forEach(item => {
        const card = document.createElement("div");
        // Apply special styling class if item is marked special
        card.className = `menu-card ${item.isSpecial ? 'special-card' : ''}`;
        
        card.innerHTML = `
            <img src="${item.image}" alt="${item.name[currentLang]}" class="card-img">
            <div class="card-info">
                <div class="card-header-row">
                    <span class="card-title">${item.name[currentLang]}</span>
                </div>
                <p class="card-desc">${item.description[currentLang]}</p>
                <div class="card-ing"><i class="fa-solid fa-utensils"></i> ${item.ingredients[currentLang]}</div>
                <div class="card-price">${item.price}</div>
            </div>
        `;

        card.addEventListener("click", (e) => {
            createRipple(e);
            openModal(item);
        });

        menuGrid.appendChild(card);
    });
}

// Open Food Details Modal
function openModal(item) {
    modalImg.src = item.image;
    modalName.textContent = item.name[currentLang];
    modalDesc.textContent = item.description[currentLang];
    modalIngredients.textContent = item.ingredients[currentLang];
    modalPrice.textContent = item.price;
    foodModal.classList.add("open");
}

// Close Modal Actions
closeModalBtn.addEventListener("click", () => foodModal.classList.remove("open"));
foodModal.addEventListener("click", (e) => {
    if (e.target === foodModal) foodModal.classList.remove("open");
});

// Theme Switcher Logic
function setupThemeToggle() {
    const htmlEl = document.documentElement;
    const icon = themeToggle.querySelector("i");

    themeToggle.addEventListener("click", (e) => {
        createRipple(e);
        if (htmlEl.getAttribute("data-theme") === "dark") {
            htmlEl.setAttribute("data-theme", "light");
            icon.className = "fa-solid fa-sun";
        } else {
            htmlEl.setAttribute("data-theme", "dark");
            icon.className = "fa-solid fa-moon";
        }
    });
}

// Language Switcher Logic
function setupLangToggle() {
    langToggle.addEventListener("click", (e) => {
        createRipple(e);
        currentLang = currentLang === "en" ? "am" : "en";
        langToggle.textContent = currentLang === "en" ? "አማ" : "EN";

        document.querySelectorAll("[data-en]").forEach(el => {
            if (el.dataset[currentLang]) {
                el.textContent = el.dataset[currentLang];
            }
        });

        renderCategories();
        filterMenu(currentActiveCategory);
    });
}

// Order Now Call Action Setup
function setupOrderButton() {
    if (orderBtn) {
        orderBtn.addEventListener("click", (e) => {
            createRipple(e);
            window.location.href = "tel:0970550916";
        });
    }
}