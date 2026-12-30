// Đổi trang theo địa chỉ (#bai-1, #tong-ket...). Không có JS thì mọi phần vẫn hiện đủ.
const trang = [...document.querySelectorAll('.trang')];
const menu = [...document.querySelectorAll('header nav a')];
const trongTrangDau = ['gioi-thieu', 've-minh', 'du-an'];

function doi() {
  let h = location.hash.slice(1) || 'gioi-thieu';
  if (!trongTrangDau.includes(h) && !trang.some(t => t.dataset.v === h)) h = 'gioi-thieu';
  const v = trongTrangDau.includes(h) ? 'gioi-thieu' : h;
  trang.forEach(t => t.classList.toggle('hien', t.dataset.v === v));
  const muc = /^bai-|^du-an$/.test(h) ? 'du-an' : h === 'tong-ket' ? 'tong-ket' : 'gioi-thieu';
  menu.forEach(a => a.hash === '#' + muc ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  const dich = h === 've-minh' || h === 'du-an' ? document.getElementById(h) : null;
  if (dich) dich.scrollIntoView({ behavior: 'instant' });
  else scrollTo({ top: 0, behavior: 'instant' });
}

addEventListener('hashchange', doi);
doi();

document.querySelectorAll('[data-den]').forEach(b => {
  b.onclick = () => document.getElementById(b.dataset.den).scrollIntoView();
});

// Khi in thì mở hết các phần thu gọn.
addEventListener('beforeprint', () => document.querySelectorAll('details').forEach(d => d.open = true));
