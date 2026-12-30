// Đổi trang theo địa chỉ: #bai-3 mở bài 3, #bai-3/sp mở phần Sản phẩm của bài 3.
// Không có JS thì mọi phần vẫn hiện đủ.
const trang = [...document.querySelectorAll('.trang')];
const menu = [...document.querySelectorAll('header nav a')];
const rong = matchMedia('(min-width: 961px)');
const TEN_PHAN = ['muc', 'qua', 'sp', 'nhin'];
let trangCu = '';

function docDiaChi() {
  let [h, phan] = location.hash.slice(1).split('/');
  if (h !== 've-minh' && h !== 'du-an' && !trang.some(t => t.dataset.v === h)) h = 'gioi-thieu';
  if (!TEN_PHAN.includes(phan)) phan = 'muc';
  const v = h === 've-minh' || h === 'du-an' ? 'gioi-thieu' : h;
  return { h, v, phan };
}

// Đặt ô tô màu nằm đúng dưới mục đang chọn.
function datO(nav) {
  const a = nav && nav.querySelector('a[aria-current]');
  if (!a) return;
  const o = { x: a.offsetLeft, y: a.offsetTop, w: a.offsetWidth, h: a.offsetHeight };
  for (const k in o) nav.style.setProperty('--' + k, o[k] + 'px');
}
const datLaiO = () => {
  datO(document.querySelector('header nav'));
  datO(document.querySelector('.trang.hien .muc'));
};

function doi() {
  const { h, v: _v, phan } = docDiaChi();
  const v = _v;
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
  datLaiO();
}

// Phần cũ mờ đi trước, rồi phần mới mới hiện lên.
const itChuyenDong = matchMedia('(prefers-reduced-motion: reduce)');
let luot = 0;
let dangMo = [];
function chuyen() {
  const lan = ++luot;
  dangMo.forEach(a => a.cancel());
  dangMo = [];
  const cu = document.querySelector('.trang.hien');
  const moi = docDiaChi();
  if (!cu || itChuyenDong.matches) return doi();

  let can = [];
  if (cu.dataset.v !== moi.v) can = [...cu.querySelectorAll('.trai > *, .phai > *')];
  else {
    const tab = cu.querySelector('.tab.hien');
    if (rong.matches && tab && tab.dataset.tab !== moi.phan) {
      can = [tab];
      // ô chọn trượt ngay khi bấm, không đợi nội dung
      cu.querySelectorAll('.muc a').forEach(a => a.dataset.tab === moi.phan ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
      datLaiO();
    }
  }
  if (!can.length) return doi();

  dangMo = can.map(e => e.animate(
    { opacity: [1, 0], transform: ['none', 'translateY(-8px)'] },
    { duration: 130, easing: 'ease-in', fill: 'forwards' }
  ));
  setTimeout(() => {
    if (lan !== luot) return;
    dangMo.forEach(a => a.cancel());
    dangMo = [];
    doi();
  }, 130);
}

addEventListener('hashchange', chuyen);
addEventListener('resize', datLaiO);
document.fonts.ready.then(datLaiO);
doi();

// Khi in thì mở hết các phần thu gọn.
addEventListener('beforeprint', () => document.querySelectorAll('details').forEach(d => d.open = true));
