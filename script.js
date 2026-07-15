const menu = [
  {id:'margarita',name:'Margarita',category:'classicas',price:500,desc:'Molho de tomate, mozzarella e azeitonas.',featured:true},
  {id:'vegetais',name:'Vegetais',category:'classicas',price:750,desc:'Molho de tomate, mozzarella, cebola, pimento verde, azeitonas e cogumelos.',featured:true},
  {id:'frango',name:'Frango',category:'classicas',price:700,desc:'Natas, mozzarella, frango, cebola e cogumelos.'},
  {id:'carpaccio',name:'Carpaccio',category:'classicas',price:950,desc:'Natas, mozzarella, carpaccio de vaca, parmesão, rúcula e tomate-cereja.',featured:true},
  {id:'norueguesa',name:'Norueguesa',category:'classicas',price:990,desc:'Natas, mozzarella, carpaccio de salmão, limão e cebolinho.'},
  {id:'especial-chef',name:'Especial Chef',category:'classicas',price:850,desc:'Molho de tomate, natas, mozzarella, carne estufada, cebola e cogumelos.'},
  {id:'atum',name:'Atum',category:'classicas',price:820,desc:'Molho de tomate, mozzarella, atum fresco, cebola, azeitonas e tomate-cereja.'},
  {id:'chourico',name:'Chouriço',category:'classicas',price:700,desc:'Molho de tomate, mozzarella, chouriço, tomate-cereja e azeitonas.'},
  {id:'regina',name:'Regina',category:'classicas',price:750,desc:'Molho de tomate, mozzarella, fiambre e cogumelos.'},
  {id:'quatro-queijos',name:'4 Queijos',category:'classicas',price:950,desc:'Natas, mozzarella, gorgonzola, cheddar, emmental e mel.',featured:true},
  {id:'supreme',name:'Supreme',category:'classicas',price:950,desc:'Molho de tomate, mozzarella, chouriço, carne estufada, cogumelos, pimento verde, cebola e azeitonas.'},
  {id:'regina-bianca',name:'Regina Bianca',category:'classicas',price:780,desc:'Natas, mozzarella, fiambre e cogumelos.'},
  {id:'mexicana',name:'Mexicana',category:'classicas',price:820,desc:'Molho de tomate, mozzarella, carne moída, pimento verde, cebola e azeitonas.',featured:true},
  {id:'presunto',name:'Presunto',category:'classicas',price:890,desc:'Molho de tomate, mozzarella, presunto, tomate-cereja, rúcula e azeitonas.'},

  {id:'calzone',name:'Calzone',category:'gourmet',price:850,desc:'Molho de tomate, mozzarella, fiambre, cogumelos e ovo.',featured:true},
  {id:'frango-bbq',name:'Frango BBQ',category:'gourmet',price:850,desc:'Molho barbecue, mozzarella, frango, cogumelos e pimento verde.',featured:true},
  {id:'genovese',name:'Genovese',category:'gourmet',price:1050,desc:'Pesto cremoso, mozzarella, presunto, tomate-cereja e parmesão.'},
  {id:'texiana',name:'Texiana',category:'gourmet',price:850,desc:'Tomate e natas, mozzarella, frango, bacon grelhado, tomate, salsa e alho.'},
  {id:'ressaca',name:'Ressaca',category:'gourmet',price:900,desc:'Molho de tomate, mozzarella, salsicha picante, chouriço, cebola roxa e molho piri-piri.'},
  {id:'triple-chourico',name:'Triple Chouriço',category:'gourmet',price:900,desc:'Molho de tomate, mozzarella, chouriço, kabanos e azeitonas.'},
  {id:'chicken-parmesan',name:'Chicken Parmesan',category:'gourmet',price:800,desc:'Molho de tomate, mozzarella, frango, tomate-cereja e parmesão.'},
  {id:'carbonara',name:'Carbonara',category:'gourmet',price:900,desc:'Natas, mozzarella, bacon e cebola grelhados, cebolinho, parmesão e ovo.'},
  {id:'camarao-alhinho',name:'Camarão Alhinho',category:'gourmet',price:850,desc:'Molho de tomate, mozzarella, camarão ao alho, rúcula e salsa.'},
  {id:'carnivora',name:'Carnívora',category:'gourmet',price:900,desc:'Molho de tomate, mozzarella, carne moída, chouriço, bacon, ovo e barbecue.',featured:true},
  {id:'babalaza',name:'Babalaza',category:'gourmet',price:900,desc:'Molho de tomate, mozzarella, salsicha picante, frango, cebola roxa e piri-piri.'},
  {id:'little-italy',name:'Little Italy',category:'gourmet',price:1250,desc:'Molho de tomate, mozzarella, fiambre, bacon, presunto, tomate-cereja, parmesão e rúcula.',featured:true},
  {id:'milano',name:'Milano',category:'gourmet',price:800,desc:'Natas, mozzarella, gorgonzola, courgette, cebola roxa, azeitonas pretas e tomate-cereja.'},
  {id:'pepperoni',name:'Pepperoni',category:'gourmet',price:1150,desc:'Molho de tomate, dose dupla de mozzarella e pepperoni.'},
  {id:'camarao-qwehli',name:'Camarão & Qwehli',category:'gourmet',price:1000,desc:'Molho de tomate, mozzarella, camarões, tomate-cereja, cebola roxa, pimento, natas e cebolinho.'},
  {id:'lagosta',name:'Lagosta',category:'gourmet',price:1200,desc:'Molho de tomate, mozzarella, lagosta grelhada, cebola roxa, tomate-cereja e rúcula.',featured:true},
  {id:'piggy-lovers',name:'Piggy Lovers',category:'gourmet',price:1250,desc:'Molho de tomate, mozzarella, fiambre, bacon, chouriço, mortadela e tomate-cereja.'},
  {id:'meat-lovers',name:'Meat Lovers',category:'gourmet',price:1200,desc:'Molho de tomate, mozzarella, cheddar, carne moída, carne estufada, frango, chouriço e cebolinho.'},

  {id:'financier',name:'Financier',category:'pastelaria',price:200,desc:'Pastelaria de inspiração francesa.'},
  {id:'fondant',name:'Fondant',category:'pastelaria',price:250,desc:'Bolo de chocolate fondant.',featured:true},
  {id:'brookie',name:'Brookie',category:'pastelaria',price:250,desc:'Combinação de brownie e cookie.',featured:true},
  {id:'baba-rum',name:'Baba ao Rum',category:'pastelaria',price:180,desc:'Clássico de pastelaria francesa com rum.'},

  {id:'agua',name:'Água Bonaqua 50 cl+',category:'bebidas',price:40,desc:'Água engarrafada.'},
  {id:'coca-1l',name:'Coca-Cola 1 L',category:'bebidas',price:140,desc:'Refrigerante.'},
  {id:'coca-33',name:'Coca-Cola 33 cl',category:'bebidas',price:70,desc:'Refrigerante.'},
  {id:'coca-zero-35',name:'Coca-Cola / Zero 35 cl+',category:'bebidas',price:45,desc:'Refrigerante.'},
  {id:'cappy-manga',name:'Cappy Manga',category:'bebidas',price:90,desc:'Sumo de manga.'},
  {id:'cappy-laranja',name:'Cappy Laranja',category:'bebidas',price:90,desc:'Sumo de laranja.'},
  {id:'cappy-maracuja',name:'Cappy Maracujá',category:'bebidas',price:90,desc:'Sumo de maracujá.'},
  {id:'txilar',name:'Txilar 33 cl',category:'bebidas',price:75,desc:'Bebida indicada no menu público.'},
  {id:'fanta-1l',name:'Fanta Laranja 1 L',category:'bebidas',price:140,desc:'Refrigerante.'},
  {id:'fanta-33',name:'Fanta Laranja 33 cl',category:'bebidas',price:70,desc:'Refrigerante.'},
  {id:'fanta-35',name:'Fanta Laranja 35 cl+',category:'bebidas',price:45,desc:'Refrigerante.'},
  {id:'sprite-1l',name:'Sprite 1 L',category:'bebidas',price:140,desc:'Refrigerante.'},
  {id:'sprite-33',name:'Sprite 33 cl',category:'bebidas',price:70,desc:'Refrigerante.'},
  {id:'sprite-35',name:'Sprite 35 cl+',category:'bebidas',price:45,desc:'Refrigerante.'},
  {id:'sparletta',name:'Sparletta 33 cl',category:'bebidas',price:70,desc:'Refrigerante.'},
  {id:'heineken',name:'Heineken 33 cl',category:'bebidas',price:120,desc:'Cerveja.'},

  {id:'ex-fiambre',name:'Fiambre',category:'extras',price:100,desc:'Extra de carne.'},
  {id:'ex-bife-chefe',name:'Bife do Chefe',category:'extras',price:150,desc:'Extra de carne.'},
  {id:'ex-bife-mexicana',name:'Bife à Mexicana',category:'extras',price:120,desc:'Extra de carne.'},
  {id:'ex-frango',name:'Frango',category:'extras',price:110,desc:'Extra de carne.'},
  {id:'ex-chourico',name:'Chouriço',category:'extras',price:110,desc:'Extra de carne.'},
  {id:'ex-pepperoni',name:'Pepperoni',category:'extras',price:350,desc:'Extra de carne.'},
  {id:'ex-bacon',name:'Bacon',category:'extras',price:120,desc:'Extra de carne.'},
  {id:'ex-presunto',name:'Presunto',category:'extras',price:200,desc:'Extra de carne.'},
  {id:'ex-carpaccio',name:'Carpaccio de vaca',category:'extras',price:150,desc:'Extra de carne.'},
  {id:'ex-mozzarella',name:'Mozzarella',category:'extras',price:150,desc:'Extra de queijo.'},
  {id:'ex-emmental',name:'Emmental',category:'extras',price:120,desc:'Extra de queijo.'},
  {id:'ex-cheddar',name:'Cheddar',category:'extras',price:120,desc:'Extra de queijo.'},
  {id:'ex-parmesao',name:'Parmesão',category:'extras',price:200,desc:'Extra de queijo.'},
  {id:'ex-gorgonzola',name:'Gorgonzola',category:'extras',price:150,desc:'Extra de queijo.'},
  {id:'ex-molho-tomate',name:'Molho de tomate',category:'extras',price:80,desc:'Extra vegetal.'},
  {id:'ex-cebola',name:'Cebola',category:'extras',price:50,desc:'Extra vegetal.'},
  {id:'ex-ovo',name:'Ovo',category:'extras',price:60,desc:'Extra.'},
  {id:'ex-cogumelos',name:'Cogumelos',category:'extras',price:100,desc:'Extra vegetal.'},
  {id:'ex-azeitonas',name:'Azeitonas pretas',category:'extras',price:100,desc:'Extra vegetal.'},
  {id:'ex-tomate-cereja',name:'Tomate-cereja',category:'extras',price:50,desc:'Extra vegetal.'},
  {id:'ex-pimento',name:'Pimento verde',category:'extras',price:50,desc:'Extra vegetal.'},
  {id:'ex-rucula',name:'Rúcula',category:'extras',price:50,desc:'Extra vegetal.'},
  {id:'ex-atum',name:'Atum fresco',category:'extras',price:110,desc:'Extra de peixe.'},
  {id:'ex-camarao',name:'Camarão',category:'extras',price:150,desc:'Extra de marisco.'},
  {id:'ex-salmao',name:'Salmão',category:'extras',price:300,desc:'Extra de peixe.'},
  {id:'ex-camarao-qwehli',name:'Camarão Qwehli',category:'extras',price:400,desc:'Extra de marisco indicado no menu público.'}
];

const labels={classicas:'Pizza clássica',gourmet:'Pizza gourmet',pastelaria:'Pastelaria',bebidas:'Bebida',extras:'Ingrediente extra'};
const grid=document.querySelector('[data-menu-grid]');
const status=document.querySelector('[data-menu-status]');
const search=document.querySelector('[data-menu-search]');
let activeFilter='destaques';

const money=value=>`${value.toLocaleString('pt-MZ')} MT`;

function renderMenu(){
  const query=(search?.value||'').trim().toLocaleLowerCase('pt');
  let items=menu.filter(item=>activeFilter==='destaques'?item.featured:item.category===activeFilter);
  if(query){
    items=menu.filter(item=>`${item.name} ${item.desc} ${labels[item.category]}`.toLocaleLowerCase('pt').includes(query));
  }
  grid.innerHTML=items.map(item=>`<article class="menu-card">
    <div class="menu-card-top"><span class="menu-card-category">${labels[item.category]}</span><b class="menu-card-price">${item.price.toLocaleString('pt-MZ')} <small>MT</small></b></div>
    <h3>${item.name}</h3><p>${item.desc}</p>
    <button class="menu-add" type="button" data-add="${item.id}">Adicionar ao pedido +</button>
  </article>`).join('');
  status.textContent=`${items.length} ${items.length===1?'item':'itens'} apresentados`;
}

document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{
  activeFilter=button.dataset.filter;
  document.querySelectorAll('[data-filter]').forEach(item=>item.classList.toggle('is-active',item===button));
  if(search) search.value='';
  renderMenu();
}));
search?.addEventListener('input',renderMenu);

const cart=new Map();
const drawer=document.querySelector('[data-cart-drawer]');
const backdrop=document.querySelector('[data-cart-backdrop]');
const cartItems=document.querySelector('[data-cart-items]');
const cartEmpty=document.querySelector('[data-cart-empty]');
const cartSummary=document.querySelector('[data-cart-summary]');

function addToCart(id){
  cart.set(id,(cart.get(id)||0)+1);
  updateCart();
}
function changeQty(id,delta){
  const next=(cart.get(id)||0)+delta;
  if(next<=0)cart.delete(id);else cart.set(id,next);
  updateCart();
}
function updateCart(){
  const entries=[...cart.entries()].map(([id,qty])=>({item:menu.find(entry=>entry.id===id),qty})).filter(entry=>entry.item);
  const count=entries.reduce((sum,entry)=>sum+entry.qty,0);
  const total=entries.reduce((sum,entry)=>sum+entry.item.price*entry.qty,0);
  document.querySelectorAll('[data-cart-count]').forEach(node=>node.textContent=count);
  cartItems.innerHTML=entries.map(({item,qty})=>`<div class="cart-row"><div><h3>${item.name}</h3><small>${labels[item.category]}</small><div class="qty"><button type="button" data-qty="${item.id}" data-delta="-1" aria-label="Retirar uma unidade">−</button><span>${qty}</span><button type="button" data-qty="${item.id}" data-delta="1" aria-label="Adicionar uma unidade">+</button></div></div><div class="cart-row-right"><b>${money(item.price*qty)}</b><small>${money(item.price)} cada</small></div></div>`).join('');
  cartEmpty.hidden=count>0;cartSummary.hidden=count===0;
  document.querySelector('[data-cart-total]').textContent=money(total);
  const lines=entries.map(({item,qty})=>`• ${qty}× ${item.name} — ${money(item.price*qty)}`);
  const text=`Olá PIZZABOX! Gostaria de confirmar esta encomenda:\n\n${lines.join('\n')}\n\nSubtotal indicativo: ${money(total)}\n\nPor favor confirmem disponibilidade, valor final, taxa de entrega e tempo estimado.`;
  document.querySelector('[data-whatsapp-order]').href=`https://wa.me/258858008800?text=${encodeURIComponent(text)}`;
}

grid?.addEventListener('click',event=>{const button=event.target.closest('[data-add]');if(button){addToCart(button.dataset.add);button.textContent='Adicionado ✓';setTimeout(()=>button.textContent='Adicionar ao pedido +',1000)}});
cartItems?.addEventListener('click',event=>{const button=event.target.closest('[data-qty]');if(button)changeQty(button.dataset.qty,Number(button.dataset.delta))});
document.querySelector('[data-cart-clear]')?.addEventListener('click',()=>{cart.clear();updateCart()});

function openCart(){drawer.classList.add('is-open');backdrop.classList.add('is-open');drawer.setAttribute('aria-hidden','false');document.body.classList.add('is-locked');drawer.querySelector('[data-cart-close]').focus()}
function closeCart(){drawer.classList.remove('is-open');backdrop.classList.remove('is-open');drawer.setAttribute('aria-hidden','true');document.body.classList.remove('is-locked')}
document.querySelectorAll('[data-cart-open]').forEach(button=>button.addEventListener('click',openCart));
document.querySelector('[data-cart-close]')?.addEventListener('click',closeCart);
backdrop?.addEventListener('click',closeCart);

const navToggle=document.querySelector('[data-nav-toggle]');
const navLinks=document.querySelector('[data-nav-links]');
navToggle?.addEventListener('click',()=>{const open=navLinks.classList.toggle('is-open');navToggle.setAttribute('aria-expanded',String(open))});
navLinks?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{navLinks.classList.remove('is-open');navToggle.setAttribute('aria-expanded','false')}));

const header=document.querySelector('[data-header]');
window.addEventListener('scroll',()=>header?.classList.toggle('is-scrolled',window.scrollY>20),{passive:true});

const menuModal=document.querySelector('[data-menu-board]');
function openMenuBoard(){menuModal.classList.add('is-open');menuModal.setAttribute('aria-hidden','false');document.body.classList.add('is-locked')}
function closeMenuBoard(){menuModal.classList.remove('is-open');menuModal.setAttribute('aria-hidden','true');document.body.classList.remove('is-locked')}
document.querySelector('[data-menu-board-open]')?.addEventListener('click',openMenuBoard);
document.querySelector('[data-modal-close]')?.addEventListener('click',closeMenuBoard);
menuModal?.addEventListener('click',event=>{if(event.target===menuModal)closeMenuBoard()});

const lightbox=document.querySelector('[data-lightbox-modal]');
const lightboxImage=document.querySelector('[data-lightbox-image]');
function closeLightbox(){lightbox.classList.remove('is-open');lightbox.setAttribute('aria-hidden','true');document.body.classList.remove('is-locked')}
document.querySelectorAll('[data-lightbox]').forEach(button=>button.addEventListener('click',()=>{lightboxImage.src=button.dataset.lightbox;lightboxImage.alt=button.querySelector('img')?.alt||'Fotografia PIZZABOX';lightbox.classList.add('is-open');lightbox.setAttribute('aria-hidden','false');document.body.classList.add('is-locked')}));
document.querySelector('[data-lightbox-close]')?.addEventListener('click',closeLightbox);
lightbox?.addEventListener('click',event=>{if(event.target===lightbox)closeLightbox()});

document.addEventListener('keydown',event=>{if(event.key==='Escape'){closeCart();closeMenuBoard();closeLightbox()}});

const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}}),{threshold:.08});
document.querySelectorAll('.reveal').forEach(item=>observer.observe(item));
document.querySelectorAll('[data-year]').forEach(node=>node.textContent=new Date().getFullYear());

renderMenu();
updateCart();
