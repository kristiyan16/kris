// === ДАННИ ===
const cars = [
  {id:'c200', name:'Mercedes C 200', cls:'C Class', year:2023, hp:204, engine:'1.5L I4 Turbo', transmission:'9G-TRONIC', fuel:'Бензин', price:'85 000 лв.', phone:'+359 2 900 1001', img:'https://www.driva.com.au/static/c5251f23b75626da3ed5e359dceb5510/7141e/e1d43f53-2a5b-4d44-8568-7a1048ec86ce_image1.png'},
  {id:'c300', name:'Mercedes C 300', cls:'C Class', year:2023, hp:255, engine:'2.0L I4 Turbo', transmission:'9G-TRONIC', fuel:'Бензин', price:'95 000 лв.', phone:'+359 2 900 1002', img:'https://s3.ecompletocarros.dev/images/lojas/285/veiculos/211768/veiculoInfoVeiculoImagesMobile/vehicle_image_1727755278_d41d8cd98f00b204e9800998ecf8427e.jpeg'},
  {id:'e200', name:'Mercedes E 200', cls:'E Class', year:2024, hp:197, engine:'2.0L I4', transmission:'9G-TRONIC', fuel:'Бензин', price:'110 000 лв.', phone:'+359 2 900 2001', img:'https://autoimage.capitalone.com/cms/Auto/assets/images/3147-hero-2024-mercedes-eclass-review.jpg'},
  {id:'e300', name:'Mercedes E 300', cls:'E Class', year:2024, hp:258, engine:'2.0L I4 Turbo', transmission:'9G-TRONIC', fuel:'Бензин', price:'120 000 лв.', phone:'+359 2 900 2002', img:'https://alobaidi-cars.com/wp-content/uploads/2024/08/Mercedes-Benz-E-200-2024-White-2.webp'},
  {id:'s350', name:'Mercedes S 350', cls:'S Class', year:2022, hp:286, engine:'3.0L V6', transmission:'9G-TRONIC', fuel:'Бензин', price:'210 000 лв.', phone:'+359 2 900 3001', img:'https://hips.hearstapps.com/hmg-prod/images/2021-mercedes-benz-s580-172-edit-1631555006.jpg?crop=0.684xw:0.576xh;0.284xw,0.424xh&resize=2048:*'},
  {id:'s500', name:'Mercedes S 500', cls:'S Class', year:2022, hp:429, engine:'3.0L Inline-6 MHEV', transmission:'9G-TRONIC', fuel:'Бензин', price:'260 000 лв.', phone:'+359 2 900 3002', img:'https://www.cnet.com/a/img/resize/fdc5b970a32ce07085a65b9aac60b515738b9188/hub/2022/07/18/340047e6-e2a6-43ce-8512-537be9578e84/2022-mercedes-benz-s500-ogi-1.jpg?auto=webp&fit=crop&height=675&width=1200'},
  {id:'gle350', name:'Mercedes GLE 350', cls:'SUV', year:2023, hp:255, engine:'2.0L I4 Turbo', transmission:'9G-TRONIC', fuel:'Бензин', price:'155 000 лв.', phone:'+359 2 900 4001', img:'https://www.inghamdriven.nz/wp-content/files/stock/CNM/9430/20566_01.jpg'},
  {id:'gls450', name:'Mercedes GLS 450', cls:'SUV', year:2024, hp:362, engine:'3.0L I6 MHEV', transmission:'9G-TRONIC', fuel:'Бензин', price:'190 000 лв.', phone:'+359 2 900 4002', img:'https://media.ed.edmunds-media.com/mercedes-benz/gls-class/2024/oem/2024_mercedes-benz_gls-class_4dr-suv_amg-gls-63_fq_oem_1_1600.jpg'},
  {id:'gt64s', name:'Mercedes AMG GT63 S', cls:'AMG', year:2024, hp:639, engine:'4.0L V8 Biturbo', transmission:'AMG SPEEDSHIFT MCT 9G', fuel:'Бензин', price:'330 000 лв.', phone:'+359 2 900 5001', img:'https://vehicle-images.dealerinspire.com/301c-11000871/W1K7X7KBXRV003298/c5e78ddb75da621b0a25ad16750505ac.jpg'}
];

// === ФАВОРИТИ ===
let favoriteList = JSON.parse(localStorage.getItem('favoriteList') || '[]');

// === CSS ===
const style = document.createElement('style');
style.textContent = `
.model-info-box{
  background:#fff;
  padding:20px;
  border-radius:12px;
  color:#111;
  box-shadow:0 6px 18px rgba(0,0,0,0.25);
}

.model-info-grid{
  display:grid;
  grid-template-columns:1fr 1fr;
  gap:12px;
}

.model-info-item{
  background:#f4f4f4;
  padding:12px 14px;
  border-radius:10px;
  font-size:15px;
  border:1px solid #ddd;
}
.model-info-item strong{
  color:#0b5aa6;
}

.back-btn{
  padding:10px 14px;
  background:#777;
  color:#fff;
  border-radius:8px;
  text-decoration:none;
  cursor:pointer;
}
`;
document.head.appendChild(style);

// === РУТИРАНЕ ===
function renderRoute(){
  const hash = location.hash.replace('#','') || 'home';

  if(hash.startsWith('model/')){
    renderModelPage(hash.split('/')[1]);
    setActiveLink('models');
    return;
  }

  switch(hash){
    case 'home': renderHome(); setActiveLink('home'); break;
    case 'models': renderModels(); setActiveLink('models'); break;
    case 'favorites': renderFavorites(); setActiveLink('favorites'); break;
    case 'about': renderAbout(); setActiveLink('about'); break;
    case 'contact': renderContact(); setActiveLink('contact'); break;
    case 'inquiry': renderInquiry(); setActiveLink('inquiry'); break;
    default: renderHome(); setActiveLink('home');
  }
}

function setActiveLink(name){
  document.querySelectorAll('nav a').forEach(a=>
    a.classList.toggle('active', a.getAttribute('href')==='#'+name)
  );
}

// === ГЛАВНА ===
function renderHome(){
  document.getElementById('app').innerHTML = `
    <section class='hero'>
      <div class='left'>
        <h1>Добре дошли в Mercedes Showcase</h1>
        <p>Разгледайте моделите Mercedes.</p>
        <p style='margin-top:12px'>
          <a href='#models' style='background:var(--accent);color:#fff;padding:10px 14px;border-radius:8px;text-decoration:none'>Виж модели</a>
        </p>
      </div>
    </section>
    ${renderModelsPreview()}
  `;
  attachCardEvents();
}

function renderModelsPreview(){
  return `
    <section style='margin-top:28px'>
      <h2 style='color:#fff'>Избрани модели</h2>
      <div class='grid'>${cars.slice(0,4).map(c=>cardHtml(c)).join('')}</div>
    </section>
  `;
}

// === МОДЕЛИ ===
function renderModels(){
  document.getElementById('app').innerHTML = `
    <section>
      <h2 style='color:#fff'>Всички модели</h2>
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:14px">
        <input type="text" id="searchInput" placeholder="Търси модел..." style="padding:8px;border-radius:6px;border:1px solid #ccc">
        <select id="classFilter" style="padding:8px;border-radius:6px;border:1px solid:#ccc">
          <option value="">Всички класове</option>
          <option value="C Class">C Class</option>
          <option value="E Class">E Class</option>
          <option value="S Class">S Class</option>
          <option value="SUV">SUV</option>
          <option value="AMG">AMG</option>
        </select>
      </div>
      <div class='grid' id='modelsGrid'>${cars.map(c=>cardHtml(c)).join('')}</div>
    </section>
  `;
  attachCardEvents();
  attachFilters();
}

// === КАРТИ ===
function cardHtml(c){
  const isFav = favoriteList.includes(c.id) ? "active" : "";
  return `
    <article class='card' data-id='${c.id}'>
      <div class="favorite-star ${isFav}" data-fav='${c.id}'>★</div>
      <img src='${c.img}' alt='${c.name}'>
      <h3>${c.name}</h3>
      <div style='display:flex;justify-content:space-between;align-items:center'>
        <small>${c.cls} (${c.year})</small>
        <small style='font-weight:700'>${c.hp} к.с.</small>
      </div>
      <p style='margin-top:4px;font-weight:600'>Цена: ${c.price}</p>
      <div style='display:flex;gap:8px;margin-top:6px'>
        <button class='view-btn' data-id='${c.id}' style='flex:1;padding:10px 14px;border:none;border-radius:6px;background:#777;color:#fff;cursor:pointer'>Виж</button>
      </div>
    </article>
  `;
}

// === СЪБИТИЯ ===
function attachCardEvents(){
  document.querySelectorAll('.card').forEach(el=>{
    el.addEventListener('click', e=>{
      if(e.target.classList.contains('view-btn') ||
         e.target.classList.contains('favorite-star')) return;

      location.hash = `model/${el.dataset.id}`;
    });
  });

  document.querySelectorAll(".favorite-star").forEach(star=>{
    star.addEventListener("click", e=>{
      e.stopPropagation();
      const id = star.dataset.fav;

      if(favoriteList.includes(id)){
        favoriteList = favoriteList.filter(x=>x!==id);
      } else {
        favoriteList.push(id);
      }

      localStorage.setItem("favoriteList", JSON.stringify(favoriteList));
      renderRoute();
    });
  });

  document.querySelectorAll('.view-btn').forEach(btn=>{
    btn.addEventListener('click', e=>{
      e.stopPropagation();
      location.hash=`model/${btn.dataset.id}`;
    });
  });
}

// === ФИЛТРИ ===
function attachFilters(){
  const search = document.getElementById('searchInput');
  const select = document.getElementById('classFilter');
  const grid = document.getElementById('modelsGrid');

  function filter(){
    const q = search.value.toLowerCase();
    const cls = select.value;

    const filtered = cars.filter(c =>
      c.name.toLowerCase().includes(q) && (!cls || c.cls === cls)
    );

    grid.innerHTML = filtered.map(c=>cardHtml(c)).join('');
    attachCardEvents();
  }

  search.addEventListener('input', filter);
  select.addEventListener('change', filter);
}

// === ЛЮБИМИ ===
function renderFavorites(){
  const favCars = cars.filter(c=>favoriteList.includes(c.id));

  if(favCars.length === 0){
    document.getElementById('app').innerHTML =
      `<h2 style='color:#fff;text-align:center'>Нямате любими модели.</h2>`;
    return;
  }

  document.getElementById('app').innerHTML = `
    <section>
      <h2 style='color:#fff'>Любими модели</h2>
      <div class='grid'>${favCars.map(c=>cardHtml(c)).join('')}</div>
    </section>
  `;
  attachCardEvents();
}

// === ДЕТАЙЛНА СТРАНИЦА ===
function renderModelPage(id){
  const car=cars.find(x=>x.id===id);
  if(!car){ renderNotFound(); return; }

  document.getElementById('app').innerHTML = `
    <section class="model-page" style="max-width:900px;margin:0 auto">

      <img src="${car.img}" style="width:100%;border-radius:12px;margin-bottom:20px">

      <h2 style="text-align:center;color:#fff;margin-bottom:20px">${car.name}</h2>

      <div class="model-info-box">

        <div class="model-info-grid">
          <div class="model-info-item"><strong>Година:</strong> ${car.year}</div>
          <div class="model-info-item"><strong>Клас:</strong> ${car.cls}</div>
          <div class="model-info-item"><strong>К.с.:</strong> ${car.hp}</div>
          <div class="model-info-item"><strong>Двигател:</strong> ${car.engine}</div>
          <div class="model-info-item"><strong>Скоростна кутия:</strong> ${car.transmission}</div>
          <div class="model-info-item"><strong>Гориво:</strong> ${car.fuel}</div>
          <div class="model-info-item"><strong>Цена:</strong> ${car.price}</div>
          <div class="model-info-item"><strong>Тел.:</strong> <a href="tel:${car.phone}">${car.phone}</a></div>
        </div>

      </div>

      <div style="text-align:center;margin-top:20px;display:flex;gap:10px;justify-content:center">
        <a href="#contact" style="padding:10px 14px;background:var(--accent);color:#fff;border-radius:8px;text-decoration:none">Свържи се</a>

        <!-- Истински назад -->
        <button onclick="history.back()" class="back-btn">Назад</button>
      </div>

    </section>
  `;

  window.scrollTo(0,0);
}

// === ЗА НАС ===
function renderAbout(){
  document.getElementById('app').innerHTML = `
    <section style="padding:20px;max-width:900px;margin:auto">
      <div style="background:#fff;color:#000;padding:20px;border-radius:12px;box-shadow:0 4px 14px rgba(0,0,0,0.25)">
        <h2>За нас</h2>
        <p>Mercedes Showcase е модерна платформа за любители на Mercedes.</p>
      </div>
    </section>
  `;
}

// === КОНТАКТИ ===
function renderContact(){
  document.getElementById('app').innerHTML = `
    <section style="padding:20px;max-width:900px;margin:auto">
      <div style="background:#fff;color:#000;padding:20px;border-radius:12px;box-shadow:0 4px 14px rgba(0,0,0,0.25)">
        <h2>Контакти</h2>
        <p><strong>Телефон:</strong> +359 2 900 0000</p>
        <p><strong>Email:</strong> info@mercedes-showcase.bg</p>
        <p><strong>Адрес:</strong> София, бул. България 100</p>
      </div>
    </section>
  `;
}

// === ЗАПИТВАНЕ ===
function renderInquiry(){
  document.getElementById('app').innerHTML = `
    <section style="padding:20px;color:#fff;max-width:900px;margin:auto">
      <h2>Изпратете запитване</h2>
      <p>Ще се свържем с вас до 24 часа.</p>

      <form id="inquiryForm" style="display:flex;flex-direction:column;gap:10px;margin-top:10px">
        <input type="text" id="inqName" placeholder="Име" required style="padding:8px;border-radius:6px;border:1px solid #ccc">
        <input type="email" id="inqEmail" placeholder="Email" required style="padding:8px;border-radius:6px;border:1px solid #ccc">
        <textarea id="inqMessage" placeholder="Съобщение" required style="padding:8px;border-radius:6px;border:1px solid:#ccc;height:140px"></textarea>
        <button type="submit" style="padding:10px 14px;border:none;border-radius:8px;background:var(--accent);color:#fff;cursor:pointer">Изпрати</button>
      </form>
    </section>
  `;

  document.getElementById("inquiryForm").addEventListener("submit", e=>{
    e.preventDefault();

    const name = document.getElementById("inqName").value.trim();
    const email = document.getElementById("inqEmail").value.trim();
    const msg = document.getElementById("inqMessage").value.trim();

    if(!name || !email || !msg){
      alert("Моля попълнете всички полета.");
      return;
    }

    alert("Вашето запитване е изпратено успешно! Благодарим.");
    location.hash = "home";
  });
}

// === ГРЕШКА ===
function renderNotFound(){
  document.getElementById('app').innerHTML = `
    <h2 style='color:#fff;text-align:center'>Страницата не е намерена</h2>
  `;
}

// === СТАРТ ===
window.addEventListener('hashchange', renderRoute);
renderRoute();
