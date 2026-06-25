// ==============================
// script.js – Interactivity Hub
// ==============================
document.addEventListener('DOMContentLoaded', () => {
  // ---------- GLOBAL STATE ----------
  let cartCount = 0;
  const cartBadge = document.getElementById('cart-count');
  const updateCartBadge = () => {
    cartBadge.textContent = cartCount;
    cartBadge.style.display = cartCount === 0 ? 'none' : 'flex';
  };
  updateCartBadge(); // initial hide if zero

  // ---------- MOUSE TRACKING FOR HERO CARD LIGHTING ----------
  const heroCard = document.getElementById('hero-card');
  if (heroCard) {
    heroCard.addEventListener('mousemove', (e) => {
      const rect = heroCard.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      heroCard.style.setProperty('--mouse-x', `${x}%`);
      heroCard.style.setProperty('--mouse-y', `${y}%`);
    });

    heroCard.addEventListener('mouseleave', () => {
      heroCard.style.setProperty('--mouse-x', '50%');
      heroCard.style.setProperty('--mouse-y', '50%');
    });
  }

  // ---------- ADD TO CART (with delegation) ----------
  document.addEventListener('click', (e) => {
    const addBtn = e.target.closest('.add-to-cart-btn');
    if (!addBtn || addBtn.classList.contains('added')) return;

    e.preventDefault();
    cartCount++;
    updateCartBadge();

    // Visual feedback: "Added!" state
    addBtn.classList.add('added');
    const originalHTML = addBtn.innerHTML;
    addBtn.innerHTML = '<i class="ri-check-line"></i> Added!';

    setTimeout(() => {
      addBtn.classList.remove('added');
      addBtn.innerHTML = originalHTML;
    }, 2000);
  });

  // ---------- FILTER TABS ----------
  const filterButtons = document.querySelectorAll('.filter-btn');
  const productCards = document.querySelectorAll('.product-card');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active state
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      productCards.forEach(card => {
        if (filter === 'all') {
          card.style.display = '';
        } else {
          const categories = card.dataset.category.split(/\s+/);
          card.style.display = categories.includes(filter) ? '' : 'none';
        }
      });
    });
  });

  // ---------- SPECS SIDEBAR ----------
  const openBtn = document.getElementById('open-specs-sidebar');
  const closeBtn = document.getElementById('close-specs-sidebar');
  const sidebar = document.getElementById('specs-sidebar');
  const backdrop = document.getElementById('sidebar-backdrop');

  const openSidebar = () => {
    sidebar.classList.add('open');
    sidebar.setAttribute('aria-hidden', 'false');
    backdrop.classList.add('active');
    backdrop.setAttribute('aria-hidden', 'false');
  };

  const closeSidebar = () => {
    sidebar.classList.remove('open');
    sidebar.setAttribute('aria-hidden', 'true');
    backdrop.classList.remove('active');
    backdrop.setAttribute('aria-hidden', 'true');
  };

  openBtn?.addEventListener('click', openSidebar);
  closeBtn?.addEventListener('click', closeSidebar);
  backdrop?.addEventListener('click', closeSidebar);

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && sidebar.classList.contains('open')) {
      closeSidebar();
    }
  });

  // ---------- OPTIONAL: SEARCH HIGHLIGHT (just for interaction) ----------
  const searchInput = document.getElementById('site-search');
  searchInput?.addEventListener('keyup', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      // Placeholder for search action – could filter products
      console.log('Search term:', searchInput.value);
    }
  });
});