// Đổi trang theo địa chỉ: #bai-3 mở bài 3, #bai-3/sp mở phần Sản phẩm của bài 3.
// Không có JS thì mọi phần vẫn hiện đủ.
const trang = [...document.querySelectorAll('.trang')];
const menu = [...document.querySelectorAll('header nav a')];
const rong = matchMedia('(min-width: 961px)');
const TEN_PHAN = ['muc', 'qua', 'sp', 'nhin'];
let trangCu = '';

function doi() {
  let [h, phan] = location.hash.slice(1).split('/');
  if (h !== 've-minh' && h !== 'du-an' && !trang.some(t => t.dataset.v === h)) h = 'gioi-thieu';
  if (!TEN_PHAN.includes(phan)) phan = 'muc';
  const v = h === 've-minh' || h === 'du-an' ? 'gioi-thieu' : h;
  trang.forEach(t => t.classList.toggle('hien', t.dataset.v === v));

  const hienTai = trang.find(t => t.dataset.v === v);
  hienTai.querySelectorAll('.tab').forEach(s => s.classList.toggle('hien', s.dataset.tab === phan));
  hienTai.querySelectorAll('.muc a').forEach(a => a.dataset.tab === phan ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
  const ke = hienTai.querySelector('.ke');
  if (ke) {
    const sau = TEN_PHAN[TEN_PHAN.indexOf(phan) + 1];
    ke.hidden = !sau;
    if (sau) ke.href = `#${v}/${sau}`;
  }

  const muc = /^bai-|^du-an$/.test(h) ? 'du-an' : h === 'tong-ket' ? 'tong-ket' : 'gioi-thieu';
  menu.forEach(a => a.hash === '#' + muc ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));

  const dich = h === 've-minh' || h === 'du-an' ? document.getElementById(h) : null;
  if (dich) dich.scrollIntoView({ behavior: 'instant' });
  // Trên điện thoại mọi phần nằm nối nhau, nên bỏ qua phần đã chọn và về đầu bài.
  else if (rong.matches || v !== trangCu) scrollTo({ top: 0, behavior: 'instant' });
  trangCu = v;
}

addEventListener('hashchange', doi);
doi();

// Khi in thì mở hết các phần thu gọn.
addEventListener('beforeprint', () => document.querySelectorAll('details').forEach(d => d.open = true));
