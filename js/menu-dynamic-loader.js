(function(){
  const shopsContainerId = 'food-shops';
  const menusContainerId = 'shop-menus';
  const totalEl = () => document.getElementById('grand-total');

  const slug = s => (s||'').toString().toLowerCase()
    .replace(/[^a-z0-9]+/g,'-').replace(/(^-|-$)/g,'');

  // cart
  const CART = new Map();
  const fmt = n => '$' + Number(n||0).toFixed(2);

  function getItemId(item){
    return (item.id != null && item.id !== '') ? String(item.id) : slug(item.category+'-'+item.name);
  }

  function setCartQty(item, qty){
    const id = getItemId(item);
    if(qty <= 0) CART.delete(id);
    else CART.set(id, { item, qty });
    updateGrandTotal();
  }

  function updateGrandTotal(){
    let sum = 0, itemCount = 0;
    CART.forEach(({item, qty}) => { sum += (item.price||0)*qty; itemCount += qty; });
    if (totalEl()) totalEl().textContent = fmt(sum);

    const countEl = document.getElementById('cart-item-count');
    if (countEl) countEl.textContent = itemCount;

    const proceedBtn = document.getElementById('proceed-to-order-btn');
    if (proceedBtn) proceedBtn.style.display = itemCount > 0 ? 'block' : 'none';

    saveCartToStorage();
  }

  function saveCartToStorage() {
    const cartArray = [];
    CART.forEach(({item, qty}) => {
      cartArray.push({
        id: item.id, name: item.name, category: item.category,
        price: item.price, quantity: qty, img: item.img
      });
    });
    localStorage.setItem('ntu_cart', JSON.stringify(cartArray));
    console.log('Cart saved to localStorage:', cartArray);
  }

  // modal/proceed
  window.proceedToOrderFromMenu = function() {
    if (CART.size === 0) { alert('Your cart is empty!'); return; }
    showOrderSummaryModal();
  };

  function showOrderSummaryModal() {
    const modal = document.getElementById('order-summary-modal');
    const itemsList = document.getElementById('modal-items-list');
    const modalTotal = document.getElementById('modal-grand-total');
    itemsList.innerHTML = '';
    let total = 0;

    CART.forEach(({item, qty}) => {
      const subtotal = (item.price||0) * qty;
      total += subtotal;
      const div = document.createElement('div');
      div.style.cssText='display:flex;justify-content:space-between;align-items:center;padding:12px;background:var(--bg);border-radius:12px;margin-bottom:12px;';
      div.innerHTML = `
        <div><strong style="color:var(--teal)">${item.name}</strong>
        <div style="font-size:.9em;color:var(--muted)">${item.category}</div></div>
        <div style="display:flex;gap:16px;align-items:center;">
          <span style="background:var(--teal);color:#fff;padding:6px 14px;border-radius:12px;font-weight:600;">× ${qty}</span>
          <span style="font-weight:600;color:var(--muted)">${fmt(item.price)}</span>
          <span style="font-weight:700;color:var(--coral)}">${fmt(subtotal)}</span>
        </div>`;
      itemsList.appendChild(div);
    });

    modalTotal.textContent = fmt(total);
    modal.style.display = 'flex';
  }

  window.saveCartAndRedirect = function () {
    let total = 0;
    CART.forEach(({item, qty}) => total += (item.price||0)*qty);

    const cartSummary = { items: [], total, timestamp: new Date().toISOString() };
    CART.forEach(({item, qty}) => cartSummary.items.push({
      id: item.id, name: item.name, category: item.category,
      price: item.price, quantity: qty, subtotal: (item.price||0)*qty, img: item.img
    }));
    localStorage.setItem('ntu_cart_summary', JSON.stringify(cartSummary));
    console.log('Cart summary saved for order page:', cartSummary);
    window.location.href = 'order.html';
  };

  // row/section builders
  function qtyCell(item, qty, addBtn){
    const td = document.createElement('td');
    const wrap = document.createElement('div');
    wrap.className = 'qty-wrap';
    wrap.style.cssText='display:inline-flex;align-items:center;gap:8px;background:#fff;border:1px solid #e8e8e8;border-radius:10px;padding:4px 8px;';
    const minus = document.createElement('button');
    minus.className='qty-btn'; minus.textContent='–';
    minus.style.cssText='border:none;background:#f5f5f5;border-radius:8px;padding:4px 8px;cursor:pointer;';
    const num = document.createElement('span');
    num.className='qty-num'; num.textContent=String(qty);
    num.style.cssText='min-width:24px;text-align:center;font-weight:600;';
    const plus = document.createElement('button');
    plus.className='qty-btn'; plus.textContent='+';
    plus.style.cssText='border:none;background:#f5f5f5;border-radius:8px;padding:4px 8px;cursor:pointer;';

    plus.addEventListener('click', ()=>{ const n=Number(num.textContent)+1; num.textContent=String(n); setCartQty(item,n); });
    minus.addEventListener('click', ()=>{ const n=Math.max(0, Number(num.textContent)-1); num.textContent=String(n); setCartQty(item,n);
      if(n===0){ 
        if(addBtn){ addBtn.disabled=false; addBtn.textContent='Add'; }
        td.innerHTML='';
      }
    });

    wrap.append(minus,num,plus);
    td.appendChild(wrap);
    return td;
  }

  function toRow(item){
    const tr = document.createElement('tr');

    // Item
    const tdName = document.createElement('td');
    tdName.innerHTML = `${item.name||''}<br><small>${item.id?('ID: '+item.id):''}</small>`;

    // Category
    const tdCat = document.createElement('td');
    tdCat.textContent = item.category || '';

    // Price
    const tdPrice = document.createElement('td');
    tdPrice.textContent = Number(item.price||0).toFixed(2);

    // Add button
    const tdAdd = document.createElement('td');
    const addBtn = document.createElement('button');
    addBtn.className='btn';
    addBtn.textContent='Add';
    tdAdd.appendChild(addBtn);

    // Qty column (empty until Add is clicked)
    const tdQty = document.createElement('td');

    addBtn.addEventListener('click', ()=>{
      addBtn.disabled = true;
      addBtn.textContent = 'Added';
      setCartQty(item, 1);
      // show qty controls in the Qty column
      tdQty.replaceWith(qtyCell(item, 1, addBtn));
    }, { once:true });

    tr.append(tdName, tdCat, tdPrice, tdAdd, tdQty);
    return tr;
  }

  function createShopCard(cat){
    const card = document.createElement('div');
    card.className = 'shop-card';
    card.setAttribute('data-name', cat.toLowerCase());
    card.setAttribute('data-cat', cat);
    card.style.cssText = 'background:#fff;border:2.5px solid transparent;border-radius:14px;box-shadow:0 4px 16px #0001;padding:18px 18px 12px 18px;display:flex;flex-direction:column;align-items:center;width:360px;transition:border-color .18s ease, box-shadow .18s ease;';

    const categoryImageMap = {
      'Nasi Padang': 'nasi padang.png',
      'Mini Wok': 'mini wok.png',
      'Muslim Food': 'muslim food.png',
      'Go Makan': 'roasted delights.png',
      'Fish Soup & Ban Mian': 'Fish Soup.png',
      'Fruit': 'fruit.png',
      'Snack/ Soft Drink': 'fruit.png',
      'Hot/Cold Drinks': 'Hot And Cold drinks.png',
      'Sandwiches and Salad Bar': 'sandwich.png',
      'Western Food': 'westernFood.png',
      'Seafood Pao Fan / Mee': 'pao fan.png',
      'Chinese Food (Mixed Rice)': 'mixed rice.png',
      'Noodle': 'noodle shop.png',
      'Roasted Delights': 'roasted delights.png'
    };

    const img = document.createElement('img');
    const imgFilename = categoryImageMap[cat] || `${slug(cat)}.png`;
    img.src = `images/${encodeURIComponent(imgFilename)}`;
    img.alt = cat;
    img.onerror = function(){ this.onerror=null; this.src='assets/item-placeholder.jpg'; };
    img.style.cssText='width:180px;height:120px;object-fit:cover;border-radius:12px;box-shadow:0 6px 20px #0002;';
    const h4 = document.createElement('h4'); h4.style.cssText='margin:12px 0 6px 0;'; h4.textContent=cat;
    const p = document.createElement('p'); p.style.cssText='font-size:.98em;color:var(--muted);text-align:center;'; p.textContent=`Browse items from ${cat}.`;
    const btn = document.createElement('button'); btn.className='btn'; btn.setAttribute('data-cat',cat); btn.style.cssText='margin-top:8px;width:100%;'; btn.textContent='Select';

    card.append(img,h4,p,btn);
    return card;
  }

  function createMenuSection(cat){
  const sec = document.createElement('div');
  sec.id = `${slug(cat)}-menu`;
  sec.className = 'shop-menu';
  sec.style.display = 'none';
  sec.innerHTML = `
    <h3 style="color:var(--teal);margin-bottom:12px;">${cat} Menu</h3>
    <table class="menu-table">
      <thead>
        <tr><th>Item</th><th>Category</th><th>Price (SGD)</th><th>Add</th><th>Qty</th></tr>
      </thead>
      <tbody id="${slug(cat)}-body"></tbody>
    </table>
  `;
  return sec;
}


  function highlightSelectedCard(cat){
    document.querySelectorAll('.shop-card').forEach(c => c.classList.remove('selected'));
    const cards = Array.from(document.querySelectorAll('.shop-card h4'));
    const found = cards.find(h => h.textContent === cat);
    if (found) found.parentElement.classList.add('selected');
  }

  function showMenu(cat){
    document.querySelectorAll('.shop-menu').forEach(m => m.style.display = 'none');
    const sec = document.getElementById(`${slug(cat)}-menu`);
    if (sec) sec.style.display = 'block';
    highlightSelectedCard(cat);
  }

  
  async function init(){
    const items = menuData;
    

    const byCat = {};
    items.forEach(it => { const c = it.category || 'General'; (byCat[c] ||= []).push(it); });

    const shops = document.getElementById(shopsContainerId);
    const menus = document.getElementById(menusContainerId);
    shops.innerHTML = ''; menus.innerHTML = '';

    Object.keys(byCat).forEach(cat => {
      shops.appendChild(createShopCard(cat));
      const sec = createMenuSection(cat);
      menus.appendChild(sec);
      const body = sec.querySelector(`#${slug(cat)}-body`);
      byCat[cat].forEach(item => body.appendChild(toRow(item)));
    });

    // Category chips
    const chipsWrap = document.getElementById('category-chips');
    if (chipsWrap){
      chipsWrap.innerHTML = '';
      const allChip = document.createElement('button');
      allChip.className = 'chip active'; allChip.textContent = 'All'; allChip.dataset.cat = '';
      chipsWrap.appendChild(allChip);

      Object.keys(byCat).forEach(cat => {
        const chip = document.createElement('button');
        chip.className = 'chip'; chip.textContent = cat; chip.dataset.cat = cat;
        chipsWrap.appendChild(chip);
      });

      chipsWrap.addEventListener('click', (e)=>{
        const chip = e.target.closest('.chip'); if(!chip) return;
        chipsWrap.querySelectorAll('.chip').forEach(c=>c.classList.remove('active'));
        chip.classList.add('active');
        const cat = chip.dataset.cat;

        // Filter cards by chip and search term
        const q = (document.getElementById('shop-search')?.value||'').trim().toLowerCase();
        Array.from(shops.children).forEach(card => {
          const name = card.getAttribute('data-name')||'';
          const matchCat = !cat || name === cat.toLowerCase();
          const matchSearch = !q || name.includes(q);
          card.style.display = matchCat && matchSearch ? '' : 'none';
        });

        if (cat){ showMenu(cat); }
      });
    }

    // Card click
    shops.addEventListener('click', (e)=>{
      const btn = e.target.closest('button[data-cat]');
      const cardEl = e.target.closest('.shop-card');
      if(btn){ showMenu(btn.getAttribute('data-cat')); return; }
      if(cardEl){ const c = cardEl.getAttribute('data-cat'); if(c) showMenu(c); }
    });

    // Search
    const searchEl = document.getElementById('shop-search');
    if (searchEl){
      const runFilter = ()=>{
        const q = searchEl.value.trim().toLowerCase();
        const activeChip = document.querySelector('#category-chips .chip.active');
        const chipCat = activeChip?.dataset.cat || '';
        Array.from(shops.children).forEach(card => {
          const name = card.getAttribute('data-name')||'';
          const matchCat = !chipCat || name === chipCat.toLowerCase();
          const matchSearch = !q || name.includes(q);
          card.style.display = matchCat && matchSearch ? '' : 'none';
        });
      };
      searchEl.addEventListener('input', runFilter);
    }

    // Auto-open first category
    const firstCat = Object.keys(byCat)[0];
    if(firstCat && window.innerWidth > 900){ showMenu(firstCat); }

   //error control
    window.selectShop = function(name){ showMenu(name); };

    updateGrandTotal(); 
  }

  window.addEventListener('DOMContentLoaded', ()=>{ init().catch(console.error); });
})();
