const title = document.getElementById('shop-name');
title.textContent = shop.name;
document.title = shop.name + ' · Каталог пиротехники';
document.getElementById('region').textContent = shop.region;
const contact = document.getElementById("contact");
const linkTemplate = contact.firstElementChild;
contact.replaceChildren();
for (const value of [shop.phone, shop.phone2]) {
const number = (value || "").trim();
const dial = number.replace(/[\s()—-]/g, '');

if (/^\+?\d{7,15}$/.test(dial)) {
  const link = linkTemplate.cloneNode(true);
  contact.append(link);
  link.href = 'tel:' + dial;
  link.querySelector('span').textContent = number;
  contact.hidden = false;
}
}
const snow = document.getElementById('snow');
if (shop.snow) {
  for (let i=0; i<56; i++) {
    const flake = document.createElement('i');
    flake.style.cssText = 'left:' + Math.random()*98 + '%;width:' + (1+Math.random()*3) +
      'px;animation-duration:' + (7+Math.random()*10) + 's;animation-delay:-' + (1+Math.random()*16) + 's';
    snow.append(flake);
  }
}
