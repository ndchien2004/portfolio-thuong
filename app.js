const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const tinh=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* ---- Tấm chỉ: nối đinh i với đinh k*i. k nguyên thì hình có k-1 đỉnh ---- */
let inan=false;
const MAU=['#1d1b52','#d3203f','#fffef8'];
function ve(c,o){
 const css=c.clientWidth||(inan?380:0);if(!css)return;const d=Math.min(devicePixelRatio||1,2),s=Math.round(css*d);
 if(c.width!==s){c.width=c.height=s}
 const g=c.getContext('2d'),R=s*.475,m=s/2,n=o.n,nho=css<130;g.clearRect(0,0,s,s);if(inan&&!nho){g.fillStyle='#f7c325';g.beginPath();g.arc(m,m,m,0,7);g.fill()}
 const P=i=>{const a=i/n*2*Math.PI+Math.PI+(o.xoay||0),r=R*(1-o.meo*(1-Math.cos(2*a+1))/2);return[m+r*Math.cos(a),m+r*Math.sin(a)]};
 const M=nho?[o.mau||MAU[0]]:MAU,het=n*o.moc;
 M.forEach((mau,j)=>{g.beginPath();for(let i=0;i<het;i++){if(M.length>1&&Math.floor(i/n*6)%3!==j)continue;const[a,b]=P(i),[x,y]=P(i*o.k);g.moveTo(a,b);g.lineTo(x,y)}g.strokeStyle=mau;g.lineWidth=(nho?.65:.85)*d;g.stroke()});
 if(!nho){g.fillStyle=MAU[0];const b=Math.max(1,Math.round(n/110));for(let i=0;i<n;i+=b){const[x,y]=P(i);g.beginPath();g.arc(x,y,1.7*d,0,7);g.fill()}}
}
const em=t=>t<0?0:t>1?1:1-Math.pow(1-t,3),tam=[];
$$('canvas.chi').forEach(c=>{const nho=!!c.closest('.vong');
 const t={c,k:+c.dataset.k,n:nho?(c.closest(".day")?44:90):330,mau:c.dataset.mau,meo:0,moc:1,t0:0,thay:false,nho};tam.push(t);
 new IntersectionObserver(e=>{const v=e[0].isIntersecting;if(v&&!t.thay)t.t0=performance.now();t.thay=v;if(v)chay()},{threshold:.05}).observe(c)});
let dang=false;
function khung(now){let con=false;
 for(const t of tam){if(!t.thay)continue;const e=(now-t.t0)/(t.nho?900:2600),p=tinh||inan?1:em(e);
  t.kn=t.tay??(t.k+(1-p)*1.6);t.moc=tinh||inan?1:em(e*1.6);
  t.meo=t.nho||tinh||inan?0:.16*(1+Math.sin(now/3800))/2*Math.min(1,Math.max(0,e-1));
  if(!t.nho||e<1.1||t.ve!==t.c.clientWidth){ve(t.c,{k:t.kn,n:t.n,meo:t.meo,moc:t.moc,mau:t.mau});t.ve=t.c.clientWidth}
  if(!tinh&&(!t.nho||e<1.1))con=true}
 dang=con;if(con)requestAnimationFrame(khung)}
function chay(){if(!dang){dang=true;requestAnimationFrame(khung)}}
addEventListener('resize',()=>{tam.forEach(t=>t.ve=0);chay()});
const keo=$('#keo');keo.oninput=()=>{const t=tam[0];t.tay=+keo.value;$('#dinh').textContent=Number.isInteger(+keo.value)?(keo.value-1)+' đỉnh':'đang đan';if(tinh)ve(t.c,{k:t.tay,n:t.n,meo:0,moc:1});chay()};
addEventListener('beforeprint',()=>{inan=true;tam.forEach(t=>ve(t.c,{k:t.k,n:t.n,meo:0,moc:1,mau:t.mau}))});addEventListener('afterprint',()=>{inan=false;chay()});
/* ---- Ba trang ---- */
function mo(cuon){let h=location.hash.slice(1)||'gioi-thieu';const b=/^bai-[1-6]$/.test(h),tr=b?'du-an':h;if(!$(`[data-trang="${tr}"]`)){h='gioi-thieu'}
 const T=$(`[data-trang="${b?'du-an':h}"]`).dataset.trang;$$('[data-trang]').forEach(x=>x.hidden=x.dataset.trang!==T);
 $$('nav a').forEach(a=>a.getAttribute('href')==='#'+T?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 $('#mucluc').hidden=b;$$('.baihoc').forEach(x=>x.hidden=x.id!=='p-'+h);$('.day').hidden=!b;
 $$('.day a').forEach(a=>a.getAttribute('href')==='#'+h?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));
 if(cuon)scrollTo({top:0,behavior:'instant'});chay()}
addEventListener('hashchange',()=>mo(true));
$$('.baihoc').forEach(b=>{const n=$$('.the button',b),p=$$('[role=tabpanel]',b);const chon=i=>{n.forEach((x,j)=>{x.setAttribute('aria-selected',i===j);x.tabIndex=i===j?0:-1;p[j].hidden=i!==j})};
 n.forEach((x,i)=>{x.id=b.id+'-t'+i;p[i].id=b.id+'-n'+i;x.setAttribute('aria-controls',p[i].id);p[i].setAttribute('aria-labelledby',x.id);x.onclick=()=>chon(i);x.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){const j=(i+d+n.length)%n.length;chon(j);n[j].focus()}}});chon(0)});
/* ảnh/video minh chứng: có tệp thì hiện, chưa có thì giữ ô hướng dẫn */
$$('[data-tep]').forEach(o=>{const v=/mp4$/.test(o.dataset.tep),m=document.createElement(v?'video':'img');const xong=()=>{const f=document.createElement('figure'),c=document.createElement('figcaption');c.textContent=o.dataset.chu;f.append(m,c);o.replaceWith(f)};
 if(v){m.controls=true;m.preload='metadata';m.onloadedmetadata=xong}else{m.alt=o.dataset.chu;m.onload=xong}m.src='assets/minh-chung/'+o.dataset.tep});
const nhom=(r,f)=>{const b=$$('button',r);b.forEach((x,i)=>x.onclick=()=>{b.forEach(y=>y.setAttribute('aria-pressed',x===y));f(i,x)});b[0].click()};
/* ---- Bài 1 ---- */
const TH='ThucHanh_GiangThuong/',G='GhiChuQuanTrong.txt',D='DiChuyen.txt';
const B=[['Mở File Explorer','Nhấn Windows + E.','Cửa sổ có thanh địa chỉ và danh sách tệp.',[],[]],
['Chọn nơi lưu','Vào This PC, mở Documents.','Thanh địa chỉ ghi Documents.',[],[]],
['Tạo thư mục mang tên mình','New > Folder, nhập ThucHanh_GiangThuong.','Thư mục mới hiện trong danh sách.',['*'+TH],[]],
['Mở thư mục vừa tạo','Nhấp đúp vào thư mục.','Đường dẫn kết thúc bằng ThucHanh_GiangThuong.',[TH],[]],
['Tạo tệp ghi chú','New > Text Document, đặt tên GhiChu.txt.','Không bị lặp đuôi thành .txt.txt.',[TH,'*  GhiChu.txt'],[]],
['Đổi tên cho dễ nhận','Nhấn F2, sửa thành GhiChuQuanTrong.txt.','Vẫn chỉ có một tệp, tên đã khác.',[TH,'*  '+G],[]],
['Tạo thư mục con','New > Folder, nhập TaiLieu.','TaiLieu nằm cùng cấp với tệp ghi chú.',[TH,'  '+G,'*  TaiLieu/'],[]],
['Sao chép','Ctrl + C ở thư mục chính, Ctrl + V trong TaiLieu.','Có hai bản ở hai nơi.',[TH,'  '+G,'  TaiLieu/','*    '+G],[]],
['Di chuyển','Tạo DiChuyen.txt, Ctrl + X rồi Ctrl + V vào TaiLieu.','Nguồn không còn tệp, đích có tệp.',[TH,'  '+G,'  TaiLieu/','    '+G,'*    '+D],[]],
['Xóa thường','Chọn bản sao trong TaiLieu, nhấn Delete.','Tệp nằm trong Thùng rác, bản gốc còn nguyên.',[TH,'  '+G,'  TaiLieu/','-    '+G,'    '+D],['*'+G]],
['Xóa hẳn','Chọn DiChuyen.txt, nhấn Shift + Delete.','Tệp mất và không có trong Thùng rác.',[TH,'  '+G,'  TaiLieu/','-    '+D],[G]],
['Khôi phục','Mở Recycle Bin, chọn Restore.','Bản sao về lại TaiLieu, giữ nguyên tên.',[TH,'  '+G,'  TaiLieu/','*    '+G],[]]];
let b1=0;const dong=x=>{const c=x[0]==='*'?'moi':x[0]==='-'?'mat':'',t=c?x.slice(1):x,l=t.length-t.trimStart().length;return `<div style="padding-left:${l*.7}em"><span class="${c}">${t.trim()}</span></div>`};
const buoc=()=>{const s=B[b1];$('#b1so').textContent=`Bước ${b1+1} trên 12`;$('#b1ten').textContent=s[0];$('#b1lam').textContent=s[1];$('#b1dau').textContent=s[2];$('#cay').innerHTML='Documents/'+s[3].map(x=>dong(x)).join('')+'<hr>Recycle Bin'+(s[4].length?s[4].map(dong).join(''):'<div style="opacity:.75">(trống)</div>');$('#lui').disabled=!b1;$('#toi').disabled=b1===11};
$('#lui').onclick=()=>{b1--;buoc()};$('#toi').onclick=()=>{b1++;buoc()};buoc();
const Hoa=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D').split(/[^A-Za-z0-9]+/).filter(Boolean).map(w=>w[0].toUpperCase()+w.slice(1)).join('').replace(/(\d)([A-Z])/g,(m,a,b)=>a+b.toLowerCase());
const dat=()=>{const a=$('#dt1').value.trim(),n=[a&&a.padStart(2,'0'),Hoa($('#dt2').value),$('#dt3').value,Hoa($('#dt4').value)].filter(Boolean).join('_');$('#dtra').textContent=n||'Nhập nội dung để tạo tên'};
$$('#dt input,#dt select').forEach(x=>x.oninput=dat);dat();
$('#b1in').innerHTML=B.map((x,i)=>`<tr><td>${i+1}. ${x[0]}</td><td>${x[1]}</td><td>${x[2]}</td></tr>`).join('');
/* ---- Bài 2 ---- */
const N=[['Chen et al. 2021','Evaluating large language models trained on code','Tiền ấn phẩm',[5,2,4,5,2],'https://arxiv.org/abs/2107.03374'],['Pearce et al. 2022','Asleep at the keyboard?','Hội nghị IEEE S&P',[4,5,4,5,3],''],['Peng et al. 2023','The impact of AI on developer productivity','Tiền ấn phẩm',[4,2,4,5,3],'https://arxiv.org/abs/2302.06590'],['Barke et al. 2023','Grounded Copilot','Tạp chí PACMPL',[4,5,4,4,3],'https://doi.org/10.1145/3586030'],['Perry et al. 2023','Do users write more insecure code with AI assistants?','Hội nghị ACM CCS',[5,5,4,5,3],'https://doi.org/10.1145/3576915.3623157'],['Ziegler et al. 2024',"Measuring GitHub Copilot's impact on productivity",'Tạp chí CACM',[4,5,3,4,4],'https://doi.org/10.1145/3633453'],['Jimenez et al. 2024','SWE-bench','Hội nghị ICLR',[5,5,5,5,4],'https://openreview.net/forum?id=VTF8yNQM66'],['Hou et al. 2024','LLMs for software engineering: a systematic review','Tạp chí TOSEM',[4,5,5,5,4],'https://doi.org/10.1145/3695988'],['Becker et al. 2025','Impact of early-2025 AI on experienced developers','Tiền ấn phẩm',[4,2,5,4,5],'https://arxiv.org/abs/2507.09089'],['Forsgren et al. 2018','Accelerate','Sách',[5,4,4,5,2],''],['Taulli 2024','AI-assisted programming','Sách',[3,4,2,2,4],''],['Stack Overflow 2025','2025 Developer Survey','Khảo sát mở',[3,3,3,3,5],'https://survey.stackoverflow.co/2025/'],['DORA 2025','State of AI-assisted software development','Báo cáo mở',[4,4,4,4,5],'https://cloud.google.com/devops/state-of-devops']];
const TS=[15,25,30,15,15],o=$$('.ts input');
const xep=()=>{const w=o.map(x=>+x.value),t=w.reduce((a,b)=>a+b,0)||1;o.forEach((x,i)=>x.previousElementSibling.textContent=Math.round(w[i]/t*100)+'%');
 $('#nguon').innerHTML=N.map((n,i)=>({n,i,d:n[3].reduce((a,x,j)=>a+x*w[j],0)/t})).sort((a,b)=>b.d-a.d||a.i-b.i).map(({n,i,d})=>{const r=Math.round(d*100)/100,m=r>=4.25?'Rất cao':r>=3.5?'Cao':r>=2.75?'Trung bình':'Thấp';return `<tr><td>[${i+1}] ${n[4]?`<a href="${n[4]}">${n[0]}</a>`:n[0]}<br>${n[1]}</td><td>${n[2]}</td>${n[3].map(x=>`<td class="n">${x}</td>`).join('')}<td class="n"><b>${r.toFixed(2).replace('.',',')}</b></td><td>${m}</td></tr>`}).join('')};
o.forEach(x=>x.oninput=xep);$('#goc').onclick=()=>{o.forEach((x,i)=>x.value=TS[i]);xep()};xep();
/* ---- Bài 3 ---- */
nhom($('#muc3'),i=>$$('#p-bai-3 .muc3').forEach((x,j)=>x.hidden=i!==j));
addEventListener('beforeprint',()=>$$('.muc3').forEach(x=>x.hidden=false));
/* ---- Bài 4 ---- */
const NK=[['02/11','Họp khởi động, nhận việc, xem 3 mẫu bảng hỏi cùng chủ đề rồi lập dàn ý 4 phần.','Discord, Trello','Dàn ý bảng hỏi'],['03/11','Viết bảng hỏi bản đầu 20 câu, nhận 9 bình luận, rút còn 18 câu. Chạy thử với 3 bạn và mở khảo sát lúc 21:30.','Docs, Drive, Discord','Phiếu khảo sát chính thức'],['04/11','Gửi phiếu vào 4 nhóm lớp. Đến 22:10 mới có 58 phiếu nên đề xuất mở thêm kênh chia sẻ.','Discord, Drive','Nhóm nhờ thêm câu lạc bộ và nhóm khoa'],['05/11','Đóng phiếu lúc 15:00 với 126 phiếu, làm sạch trên bản sao, loại 9 phiếu, trình bày ở họp giữa kỳ.','Sheets, Discord, Trello','117 phiếu hợp lệ, tệp ghi chú làm sạch'],['06/11','Mã hóa câu hỏi mở thành 6 nhóm ý, lập bảng tần suất, vẽ 6 biểu đồ, viết Chương 2.','Sheets, Docs','Chương 2 và 6 biểu đồ'],['07/11','Đối chiếu số liệu giữa Chương 2, Chương 3 và slide, xử lý 5 bình luận.','Docs, Drive, Discord','Ba sản phẩm dùng cùng một bộ số'],['08/11','Đọc chéo Mở đầu và Kết luận, kiểm biểu đồ trong PDF cuối, dọn thư mục dữ liệu.','Docs, Drive','Bản nộp không lệch số liệu']];
$('#ngay').innerHTML=NK.map(x=>`<button type="button">${x[0]}</button>`).join('');nhom($('#ngay'),i=>{const x=NK[i];$('#nk').innerHTML=`<p>${x[1]}</p><p><b>Công cụ:</b> ${x[2]}. <b>Kết quả:</b> ${x[3]}.</p>`});
$('#nkin').innerHTML=NK.map(x=>`<tr><td>${x[0]}</td><td>${x[1]}</td><td>${x[2]}</td><td>${x[3]}</td></tr>`).join('');
/* ---- Bài 5 ---- */
const KB=[[0,5,'Hook: “Code 3 tiếng mà chưa xong task nào?”','Giữ lại. Ngắn và đúng chỗ đau của người xem.'],[5,10,'Giới thiệu Pomodoro: 25 phút làm, 5 phút nghỉ','Giữ ý, viết lại thành cụm chữ đọc được trong 2 đến 3 giây.'],[10,16,'Bước 1: chọn một task cụ thể','Thêm ví dụ của dev: “Viết API đăng nhập”, chứ không phải “Làm backend”.'],[16,22,'Bước 2: hẹn giờ 25 phút, tắt thông báo','Rút chữ trên màn hình còn “Hẹn giờ 25 phút”.'],[22,28,'Bước 3: nghỉ 5 phút, sau 4 lượt nghỉ dài','Giữ ý, rút chữ.'],[28,34,'Lợi ích: tăng 40% năng suất','Bỏ. AI đưa con số mà không kèm nguồn, mình không kiểm chứng được.'],[34,40,'Mẹo cho dev: ghi chú chỗ đang làm dở','Giữ lại và viết rõ hơn: ghi một dòng “đang dở ở đâu” trước khi nghỉ.'],[40,45,'Kêu gọi hành động: lưu và chia sẻ','Giữ ý, rút chữ.']];
$('#kb').innerHTML=KB.map(x=>`<button type="button" style="flex:${x[1]-x[0]}" aria-label="Giây ${x[0]} đến ${x[1]}">${x[0]}s</button>`).join('');nhom($('#kb'),i=>{const x=KB[i];$('#kbra').innerHTML=`<p><b>Giây ${x[0]} đến ${x[1]}, ChatGPT viết:</b> ${x[2]}</p><p><b>Mình xử lý:</b> ${x[3]}</p>`});
$('#kbin').innerHTML=KB.map(x=>`<tr><td>${x[0]}–${x[1]}s</td><td>${x[2]}</td><td>${x[3]}</td></tr>`).join('');
/* ---- Bài 6 ---- */
const TT=[['Đang kiểm tra tập trung tại lớp, bạn mở AI chỉ để tra một định nghĩa.',1,'Mức đỏ cấm mọi hình thức, kể cả tra cứu.'],['Báo cáo làm ở nhà, đề không ghi gì về AI. Bạn nhờ AI soát lỗi chính tả.',0,'Đề không ghi thì bài về nhà mặc định mức vàng, và soát chính tả là hỗ trợ được phép.'],['Vẫn báo cáo đó, bạn dán nguyên ba đoạn AI viết rồi nộp.',1,'Mức vàng không cho nộp nguyên đầu ra của AI.'],['Bạn dán bảng điểm có tên của cả lớp vào AI để nhờ tính trung bình.',1,'Không được nhập dữ liệu cá nhân lên công cụ AI, ở mức nào cũng vậy.'],['Đề ghi rõ mức xanh. Bạn dùng AI sinh mã thử rồi chạy lại từng ca.',0,'Mức xanh cho dùng rộng như công cụ nghề nghiệp, và bạn vẫn kiểm chứng đầu ra.']];
let q=0;const hoi=()=>{$('#ttso').textContent=`Tình huống ${q+1} trên ${TT.length}`;$('#tt').textContent=TT[q][0];$('#ttra').textContent='';$$('#ttchon button').forEach(b=>b.setAttribute('aria-pressed','false'))};
$$('#ttchon button').forEach((b,i)=>b.onclick=()=>{$$('#ttchon button').forEach(x=>x.setAttribute('aria-pressed',x===b));$('#ttra').textContent=(i===TT[q][1]?'Đúng. ':'Chưa đúng. ')+TT[q][2]});$('#ttke').onclick=()=>{q=(q+1)%TT.length;hoi()};hoi();
$('#ttin').innerHTML=TT.map(x=>`<tr><td>${x[0]}</td><td>${x[1]?'Không được':'Được'}</td><td>${x[2]}</td></tr>`).join('');
mo(false);
