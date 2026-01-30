// ===== PRODUCTS DATA =====
const products = [
    {
      id: 1,
      name: "Fresh Milk",
      price: 100,
      category: "milk",
      image: "https://img.freepik.com/premium-photo/fresh-milk-glass-bottle-white-background_875825-44982.jpg",
      description: "Pure cow milk, 1 Litre"
    },
    {
      id: 2,
      name: "Ghee",
      price: 1200,
      category: "solid",
      image: "https://www.shutterstock.com/image-photo/pure-desi-ghee-ghi-clarified-260nw-1502269898.jpg",
      description: "Pure clarified butter, 1 Litre"
    },
    {
      id: 3,
      name: "Fresh Paneer",
      price: 850,
      category: "solid",
      image: "https://thumbs.dreamstime.com/b/two-fresh-paneer-cubes-indian-cheese-white-surface-shadows-healthy-snack-traditional-meal-cuisine-ingredient-vegan-420745629.jpg",
      description: "Homemade cottage cheese, 1 Kg"
    },
    {
      id: 4,
      name: "Tofu",
      price: 350,
      category: "solid",
      image: "https://media.gettyimages.com/id/1488679296/photo/block-of-fresh-tofu-on-wooden-background-close-up-shot-romania.jpg?s=612x612&w=gi&k=20&c=S7-bF7XIGfHEWYT8P8xAiTBReQemgRkgQKkMjN3Ijns=",
      description: "Fresh soy tofu, 1 Kg"
    },
    {
      id: 5,
      name: "Buttermilk",
      price: 50,
      category: "drink",
      image: "https://thumbs.dreamstime.com/b/refreshing-indian-chaas-spiced-buttermilk-drink-clay-pot-enjoyed-desert-sunset-beautiful-traditional-397327633.jpg",
      description: "Traditional spiced buttermilk, 1 Litre"
    },
    {
      id: 6,
      name: "Fresh Butter",
      price: 1100,
      category: "solid",
      image: "https://www.bulletproof.com/wp-content/uploads/2019/06/Homemade-butter_header.jpg",
      description: "Creamy homemade butter, 1 Kg"
    },
    {
      id: 7,
      name: "Kurauni",
      price: 850,
      category: "solid",
      image: "https://www.vegrecipesofindia.com/wp-content/uploads/2014/10/khoya-mawa-recipe4.jpg",
      description: "Traditional milk solid, 1 Kg"
    },
    {
      id: 8,
      name: "Sweet Cup Curd",
      price: 40,
      category: "solid",
      image: "https://cdn.prod.website-files.com/64931d2aee18510b47f4bb1f/6685ac20f1316f7a50ffe27c_Mishti-Doi-Recipe-Cover-Image.jpg",
      description: "Sweetened yogurt, per cup"
    },
    {
      id: 9,
      name: "Plain Curd",
      price: 160,
      category: "solid",
      image: "https://upload.wikimedia.org/wikipedia/commons/4/45/Curd_in_a_traditional_Manipuri_earthen_pot.JPG",
      description: "Homemade plain yogurt, 1 Kg"
    }
  ];
  
  // ===== CART SYSTEM =====
  let cart = [];
  let currentFilter = "all";
  let promoUsed = false;
  const promoCode = "DAIRY5";
  const promoMaxUses = 100;
  let promoUsageCount = localStorage.getItem('dairy5_uses') ? parseInt(localStorage.getItem('dairy5_uses')) : 0;
  
  // ===== DOM ELEMENTS =====
  const elements = {
    productsGrid: document.querySelector('.products-grid'),
    cartSidebar: document.querySelector('.cart-sidebar'),
    cartOverlay: document.querySelector('.cart-overlay'),
    cartItems: document.querySelector('.cart-items'),
    cartCount: document.querySelector('.cart-count'),
    floatingCount: document.querySelector('.floating-count'),
    subtotal: document.getElementById('subtotal'),
    total: document.getElementById('total'),
    closeCart: document.querySelector('.close-cart'),
    floatingCart: document.querySelector('.floating-cart'),
    promoInput: document.getElementById('promo-input'),
    applyPromo: document.getElementById('apply-promo'),
    checkoutBtn: document.getElementById('checkout'),
    filterBtns: document.querySelectorAll('.filter-btn')
  };
  
  // ===== INITIALIZE APP =====
  document.addEventListener('DOMContentLoaded', () => {
    loadCart();
    renderProducts();
    updateCartDisplay();
    setupEventListeners();
    
    // Show welcome message
    setTimeout(() => {
      console.log("🎉 Bhattarai Dairy Website Loaded Successfully!");
      console.log("🛒 Cart items:", cart.length);
      console.log("🎁 Promo uses:", promoUsageCount);
    }, 100);
  });
  
  // ===== RENDER PRODUCTS =====
  function renderProducts() {
    elements.productsGrid.innerHTML = '';
    
    const filteredProducts = currentFilter === "all" 
      ? products 
      : products.filter(p => p.category === currentFilter);
    
    filteredProducts.forEach(product => {
      const productElement = document.createElement('div');
      productElement.className = 'product-card';
      productElement.innerHTML = `
        <img src="${product.image}" alt="${product.name}" class="product-img">
        <div class="product-info">
          <h3 class="product-title">${product.name}</h3>
          <span class="product-category">${product.category.toUpperCase()}</span>
          <p class="product-description">${product.description}</p>
          <p class="product-price">Rs. ${product.price}</p>
          <button class="add-to-cart" data-id="${product.id}">
            <i class="fas fa-cart-plus"></i> Add to Cart
          </button>
        </div>
      `;
      elements.productsGrid.appendChild(productElement);
    });
    
    // Add event listeners to new buttons
    document.querySelectorAll('.add-to-cart').forEach(button => {
      button.addEventListener('click', (e) => {
        const productId = parseInt(e.target.closest('.add-to-cart').dataset.id);
        addToCart(productId);
      });
    });
  }
  
  // ===== CART FUNCTIONS =====
  function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
      existingItem.quantity++;
    } else {
      cart.push({
        ...product,
        quantity: 1
      });
    }
    
    saveCart();
    updateCartDisplay();
    showNotification(`${product.name} added to cart!`);
  }
  
  function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartDisplay();
  }
  
  function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;
    
    item.quantity += change;
    
    if (item.quantity <= 0) {
      removeFromCart(productId);
    } else {
      saveCart();
      updateCartDisplay();
    }
  }
  
  // ===== UPDATE CART DISPLAY =====
  function updateCartDisplay() {
    // Update cart counts
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    elements.cartCount.textContent = totalItems;
    elements.floatingCount.textContent = totalItems;
    
    // Render cart items
    renderCartItems();
    
    // Update totals
    updateCartTotals();
  }
  
  function renderCartItems() {
    elements.cartItems.innerHTML = '';
    
    if (cart.length === 0) {
      elements.cartItems.innerHTML = `
        <div style="text-align: center; padding: 40px; color: #666;">
          <i class="fas fa-shopping-cart" style="font-size: 48px; opacity: 0.3; margin-bottom: 15px;"></i>
          <p>Your cart is empty</p>
          <p style="font-size: 14px; margin-top: 5px;">Add some dairy products!</p>
        </div>
      `;
      return;
    }
    
    cart.forEach(item => {
      const cartItem = document.createElement('div');
      cartItem.className = 'cart-item';
      cartItem.innerHTML = `
        <div>
          <div class="item-name">${item.name}</div>
          <div class="item-price">Rs. ${item.price}</div>
        </div>
        <div class="item-quantity">
          <button class="quantity-btn" data-id="${item.id}" data-change="-1">-</button>
          <span>${item.quantity}</span>
          <button class="quantity-btn" data-id="${item.id}" data-change="1">+</button>
          <button class="remove-item" data-id="${item.id}">Remove</button>
        </div>
      `;
      elements.cartItems.appendChild(cartItem);
    });
    
    // Add event listeners to quantity buttons
    document.querySelectorAll('.quantity-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const productId = parseInt(e.target.dataset.id);
        const change = parseInt(e.target.dataset.change);
        updateQuantity(productId, change);
      });
    });
    
    // Add event listeners to remove buttons
    document.querySelectorAll('.remove-item').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const productId = parseInt(e.target.dataset.id);
        removeFromCart(productId);
      });
    });
  }
  
  function updateCartTotals() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    elements.subtotal.textContent = subtotal.toFixed(2);
    
    let discount = 0;
    
    // Auto discount on orders above 1000
    if (subtotal >= 1000) {
      discount = subtotal * 0.05;
    }
    
    // Promo code discount
    if (promoUsed) {
      discount = Math.max(discount, subtotal * 0.05);
    }
    
    const total = Math.max(0, subtotal - discount + 30); // Add Rs. 30 delivery
    elements.total.textContent = total.toFixed(2);
  }
  
  // ===== PROMO CODE =====
  function applyPromoCode() {
    const inputCode = elements.promoInput.value.trim().toUpperCase();
    
    if (promoUsed) {
      alert("Promo code already applied!");
      return;
    }
    
    if (promoUsageCount >= promoMaxUses) {
      alert("Sorry, this promo code has reached its usage limit!");
      return;
    }
    
    if (inputCode === promoCode) {
      promoUsed = true;
      promoUsageCount++;
      localStorage.setItem('dairy5_uses', promoUsageCount);
      alert(`🎉 Promo code applied! You saved 5% (Used: ${promoUsageCount}/${promoMaxUses})`);
      updateCartTotals();
    } else {
      alert("Invalid promo code. Use DAIRY5 for 5% off");
    }
  }
  
  // ===== CHECKOUT TO WHATSAPP =====
  function checkout() {
    if (cart.length === 0) {
      alert("Your cart is empty! Add products first.");
      return;
    }
    
    const subtotal = parseFloat(elements.subtotal.textContent);
    if (subtotal < 300) {
      alert(`Minimum order is Rs. 300. You need Rs. ${(300 - subtotal).toFixed(2)} more.`);
      return;
    }
    
    // Prepare order summary
    const orderItems = cart.map(item => 
      `• ${item.name}: ${item.quantity} × Rs. ${item.price} = Rs. ${item.quantity * item.price}`
    ).join('%0A');
    
    const totalAmount = parseFloat(elements.total.textContent);
    
    // Create WhatsApp message
    const message = `*🛒 NEW ORDER - BHATTARAI DAIRY UDHYOG*%0A%0A` +
                    `*📍 Location:* Kalikanagar Chauraha, Butwal%0A` +
                    `*📞 Phone:* 9857088097%0A%0A` +
                    `*📦 ORDER DETAILS:*%0A${orderItems}%0A%0A` +
                    `*💰 BILL SUMMARY:*%0A` +
                    `Subtotal: Rs. ${subtotal.toFixed(2)}%0A` +
                    `Delivery: Rs. 30%0A` +
                    (promoUsed ? `Discount: 5% applied%0A` : '') +
                    `*TOTAL: Rs. ${totalAmount.toFixed(2)}*%0A%0A` +
                    `*🚚 DELIVERY INFO:*%0A` +
                    `• Delivery within 2 hours%0A` +
                    `• Cash on delivery only%0A%0A` +
                    `*👤 CUSTOMER DETAILS:*%0A` +
                    `Name: ______________%0A` +
                    `Phone: ______________%0A` +
                    `Address: ______________%0A%0A` +
                    `Please fill your details and send to confirm order.`;
    
    const whatsappURL = `https://wa.me/9857088097?text=${message}`;
    window.open(whatsappURL, '_blank');
    
    // Don't clear cart immediately
    alert("Order template sent to WhatsApp! Please fill your details there.");
  }
  
  // ===== UI CONTROLS =====
  function openCart() {
    elements.cartSidebar.classList.add('active');
    elements.cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
  
  function closeCart() {
    elements.cartSidebar.classList.remove('active');
    elements.cartOverlay.classList.remove('active');
    document.body.style.overflow = 'auto';
  }
  
  function filterProducts(category) {
    currentFilter = category;
    
    // Update active filter button
    elements.filterBtns.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.filter === category);
    });
    
    renderProducts();
  }
  
  function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: #4caf50;
      color: white;
      padding: 15px 25px;
      border-radius: 10px;
      box-shadow: 0 5px 15px rgba(0,0,0,0.2);
      z-index: 2000;
      animation: slideIn 0.3s ease;
    `;
    notification.innerHTML = `
      <i class="fas fa-check-circle"></i> ${message}
    `;
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
      notification.style.animation = 'slideOut 0.3s ease forwards';
      setTimeout(() => notification.remove(), 300);
    }, 3000);
  }
  
  // Add animation styles
  const style = document.createElement('style');
  style.textContent = `
    @keyframes slideIn {
      from { transform: translateX(100%); opacity: 0; }
      to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
      to { transform: translateX(100%); opacity: 0; }
    }
  `;
  document.head.appendChild(style);
  
  // ===== EVENT LISTENERS =====
  function setupEventListeners() {
    // Cart controls
    elements.closeCart.addEventListener('click', closeCart);
    elements.cartOverlay.addEventListener('click', closeCart);
    elements.floatingCart.addEventListener('click', openCart);
    document.querySelector('.cart-icon a').addEventListener('click', (e) => {
      e.preventDefault();
      openCart();
    });
    
    // Promo code
    elements.applyPromo.addEventListener('click', applyPromoCode);
    elements.promoInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') applyPromoCode();
    });
    
    // Checkout
    elements.checkoutBtn.addEventListener('click', checkout);
    
    // Filter buttons
    elements.filterBtns.forEach(btn => {
      btn.addEventListener('click', () => filterProducts(btn.dataset.filter));
    });
    
    // Order button
    document.querySelector('.order-btn').addEventListener('click', (e) => {
      e.preventDefault();
      document.querySelector('#products').scrollIntoView({ behavior: 'smooth' });
    });
    
    // Smooth scroll for navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        if (this.getAttribute('href') === '#cart') return;
        
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
          targetElement.scrollIntoView({ behavior: 'smooth' });
          
          // Update active nav link
          document.querySelectorAll('.main-nav a').forEach(link => {
            link.classList.remove('active');
          });
          this.classList.add('active');
        }
      });
    });
  }
  
  // ===== LOCAL STORAGE =====
  function saveCart() {
    localStorage.setItem('bhattaraiCart', JSON.stringify(cart));
  }
  
  function loadCart() {
    const savedCart = localStorage.getItem('bhattaraiCart');
    if (savedCart) {
      cart = JSON.parse(savedCart);
    }
  }