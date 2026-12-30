const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const tinh=matchMedia('(prefers-reduced-motion:reduce)').matches,rong=matchMedia('(min-width:961px)');
const TT_={};let sanSang=false;const bao=(k,v)=>{TT_[k]=v;if(sanSang)setTimeout(()=>k==='b3'?hien(false):canh())};
/* ================= 126 chấm ================= */
const N126=126,COT=[3,11,6,13,1,9,4,12,7],LOAI=i=>COT[Math.floor(i/14)]===i%14,MAN='#4a0d2b',MO='#e88fb1',DO='#ff3d14',DOMO='#ffa08a',TRANG='#ffffff';
const cv=$('#cham'),g=cv.getContext('2d'),san=$('.san');
const CHM=Array.from({length:N126},(_,i)=>({x:0,y:0,r:0,c:MAN,i}));let chay=false,t0=0,moc=0,chuot=null;
const EM=t=>t<0?0:t>=1?1:1-Math.pow(1-t,4);
function khung(now){const t=now-t0;g.setTransform(moc,0,0,moc,0,0);g.clearRect(0,0,cv.width,cv.height);let con=false;
 for(const d of CHM){const p=tinh?1:EM((t-d.tre)/d.dai);if(p<1)con=true;
  /* đi theo đường cong nhẹ thay vì đường thẳng */
  const u=Math.sin(p*Math.PI)*d.cong;d.x=d.x0+(d.x1-d.x0)*p-(d.y1-d.y0)*u;d.y=d.y0+(d.y1-d.y0)*p+(d.x1-d.x0)*u;d.r=d.r0+(d.r1-d.r0)*p;
  let x=d.x,y=d.y;if(chuot){const a=x-chuot[0],b=y-chuot[1],l=Math.hypot(a,b)||1,f=Math.max(0,1-l/90);d.dx=(d.dx||0)+(a/l*f*22-(d.dx||0))*.2;d.dy=(d.dy||0)+(b/l*f*22-(d.dy||0))*.2}else{d.dx=(d.dx||0)*.84;d.dy=(d.dy||0)*.84}
  if(Math.abs(d.dx)+Math.abs(d.dy)>.3)con=true;
  g.fillStyle=p>.35?d.c1:d.c0;g.beginPath();g.arc(x+d.dx,y+d.dy,Math.max(0,d.r),0,7);g.fill()}
 if(con||(chuot&&now-chuot[2]<400))requestAnimationFrame(khung);else chay=false}
const noi=()=>{if(!chay){chay=true;requestAnimationFrame(khung)}};
function xep(P,nhan,nhanh){ /* P: 126 điểm {x,y,r,s} ; s: 0 mờ, 1 đậm, 2 trắng, hoặc mã màu ; loai: chỗ của phiếu bị loại */
 const w=san.clientWidth,h=san.clientHeight;moc=Math.min(devicePixelRatio||1,2);if(cv.width!==Math.round(w*moc)||cv.height!==Math.round(h*moc)){cv.width=w*moc;cv.height=h*moc}
 let o=P;if(P.some(p=>p.loai)){const a=P.filter(p=>p.loai),b=P.filter(p=>!p.loai);o=CHM.map((d,i)=>LOAI(i)?a.shift():b.shift())}
 t0=performance.now();CHM.forEach((d,i)=>{const p=o[i],s=p.s??1;d.x0=d.x||p.x;d.y0=d.y||p.y;d.r0=d.r;d.c0=d.c1||MAN;d.x1=p.x;d.y1=p.y;d.r1=p.r;
  d.c1=typeof s==='string'?s:LOAI(i)?(s?DO:DOMO):s===2?TRANG:s?MAN:MO;d.tre=nhanh?0:i*2.6;d.dai=nhanh?420:900;d.cong=((i*7919%13)/13-.5)*.5});
 const L=$('#nhan');L.innerHTML='';(nhan||[]).forEach(([x,y,t,k='',dx=0,dy=0])=>{const e=document.createElement('span');e.className=k;e.textContent=t;e.style.cssText=`left:${x}px;top:${y}px;--dx:${dx}%;--dy:${dy}%`;L.append(e)});noi()}
/* ---- cách xếp ---- */
const hop=()=>{const w=san.clientWidth,h=san.clientHeight;if(rong.matches){const s=innerWidth*.44,p=Math.max(28,innerWidth*.032);return{x:p,y:86,w:s-2*p,h:h-86-172}}return{x:22,y:62,w:w-44,h:h-62-122}};
const luoi=(n,b,c,st)=>{const r=Math.ceil(n/c),p=Math.min(b.w/c,b.h/r),ox=b.x+(b.w-p*c)/2,oy=b.y+(b.h-p*r)/2;return Array.from({length:n},(_,i)=>({x:ox+(i%c+.5)*p,y:oy+(Math.floor(i/c)+.5)*p,r:p*.41,s:st?st(i):1}))};
const chong=(ds,b,k,st,duoi=26)=>{const m=ds.length,R=Math.max(...ds.map(n=>Math.ceil(n/k))),p=Math.min(b.w/(m*k+(m-1)*.8),(b.h-duoi)/R),kc=Math.max(.8,Math.min(2.2,(b.w/p-m*k)/(m-1))),tw=p*(m*k+(m-1)*kc),ox=b.x+(b.w-tw)/2,day=b.y+b.h-duoi-(b.h-duoi-p*R)/2,o=[],tam=[];
 ds.forEach((n,j)=>{const x0=ox+j*(k+kc)*p;for(let i=0;i<n;i++)o.push({x:x0+(i%k+.5)*p,y:day-(Math.floor(i/k)+.5)*p,r:p*.41,s:st?st(j,i):1});tam.push([x0+k*p/2,day+8,day-Math.ceil(n/k)*p])});return[o,tam]};
const cum=(n,x,y,R,s=1,dac=1)=>{const k=R/Math.sqrt(n);return Array.from({length:n},(_,i)=>{const a=i*2.39996,l=k*Math.sqrt(i+.5)*(dac===1?.93:.58);return{x:x+l*Math.cos(a),y:y+l*Math.sin(a),r:k*(dac===1?.72:.86),s}})};
const hangNgang=(ds,b,st,kc=1.35)=>{const M=Math.max(...ds),p=Math.min(b.w/M,b.h/(ds.length*kc)),o=[];const y0=b.y+(b.h-p*ds.length*kc)/2;ds.forEach((n,j)=>{for(let i=0;i<n;i++)o.push({x:b.x+(i+.5)*p,y:y0+(j+.5)*kc*p,r:p*.41,s:st?st(j,i):1})});return[o,j=>y0+(j+.5)*kc*p,p]};
/* lấy mẫu một hình bất kỳ thành đúng 126 chấm */
const nhoH={};function khuon(ten,ve){if(nhoH[ten])return nhoH[ten];const S=300,c=document.createElement('canvas');c.width=c.height=S;const q=c.getContext('2d',{willReadFrequently:true});ve(q,S);const d=q.getImageData(0,0,S,S).data,co=(x,y)=>d[((y|0)*S+(x|0))*4+3]>120;let kq;
 for(let p=40;p>8;p-=.25){const o=[];for(let y=p/2;y<S;y+=p)for(let x=p/2;x<S;x+=p)if(co(x,y))o.push([x/S,y/S]);if(o.length>N126)break;if(o.length)kq=[o,p/S]}
 const[o,p]=kq;const m=o.slice();for(let i=0;m.length<N126;i++)m.push(o[(i*37)%o.length]);return nhoH[ten]=[m,p]}
const hinh=(k,b,st)=>{const s=Math.min(b.w,b.h),ox=b.x+(b.w-s)/2,oy=b.y+(b.h-s)/2;return k[0].map(([x,y],i)=>({x:ox+x*s,y:oy+y*s,r:k[1]*s*.42,s:st?st(i):1}))};
const thuMuc=()=>khuon('tm',(q,S)=>{q.beginPath();q.roundRect(0,40,130,90,16);q.fill();q.beginPath();q.roundRect(0,78,S,186,18);q.fill()});
const hoi_=()=>khuon('?',(q,S)=>{q.lineWidth=62;q.lineCap='butt';q.beginPath();q.arc(150,96,62,Math.PI,Math.PI*2.32);q.quadraticCurveTo(150,170,150,212);q.stroke();q.beginPath();q.arc(150,264,34,0,7);q.fill()});
/* ---- tên THƯƠNG, lưới chữ 5 x 7 ---- */
const CHU={T:['11111','00100','00100','00100','00100','00100','00100'],H:['10001','10001','10001','11111','10001','10001','10001'],U:['10001','10001','10001','10001','10001','10001','01110'],O:['01110','10001','10001','10001','10001','10001','01110'],N:['10001','11001','10101','10011','10001','10001','10001'],G:['01110','10001','10000','10111','10001','10001','01110']};
const chu_=ds=>{const P=[];let x=0;for(const[c,m]of ds){CHU[c].forEach((h,y)=>[...h].forEach((v,i)=>{if(v==='1')P.push([x+i,y])}));if(m===1)P.push([x+5,.1],[x+5.75,-.65]);if(m===2)P.push([x+4.75,.25],[x+5.6,-.4]);x+=m?7.5:6.1}return[P,x-1.1]};
function tenThuong(b){const hai=b.h>b.w*.75,D=[['T'],['H'],['U',1],['O',2],['N'],['G']],H=hai?20:10.2;let P,W;
 if(hai){const[a,w]=chu_(D.slice(0,3)),[c,v]=chu_(D.slice(3));W=Math.max(w+1,v);P=[...a,...c.map(([x,y])=>[x,y+9.4])]}else[P,W]=chu_(D);
 const p=Math.min(b.w/W,b.h/H),ox=b.x,oy=b.y+Math.max(0,(b.h-p*H)/2)+p*1.1,o=P.map(([a,c])=>({x:ox+(a+.5)*p,y:oy+(c+.5)*p,r:p*.45})),con=N126-o.length;for(let i=0;i<con;i++)o.push({x:ox+(i+.5)*W/con*p,y:oy+(hai?18:8.6)*p,r:p*(hai?.2:.3)});return o}
const PIP={1:[4],2:[2,6],3:[2,4,6],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]};
function xucXac(to){const o=[],S=san.getBoundingClientRect();$$('.kho i').forEach((e,j)=>{const k=j+1,r=e.getBoundingClientRect(),n=[];for(let i=0;i<k;i++)n.push(Math.floor(21/k)+(i<21%k?1:0));n.forEach((m,i)=>{const q=PIP[k][i];o.push(...cum(m,r.left-S.left+r.width*(.24+.26*(q%3)),r.top-S.top+r.height*(.24+.26*Math.floor(q/3)),r.width*(k===1?.27:k<4?.135:.105)*(to===j?1.18:1),1,2))})});return o}
/* ---- mỗi phần một cảnh, số chấm là số liệu thật trong bài ---- */
const giua=(t,y,k='')=>null;
const DAY=[0,0,58,126,117,117,117],KBn=[14,14,17,17,17,17,17,13];
const CANH={
've-minh':b=>[luoi(126,b,14),[],'126 phiếu, xếp thành 9 hàng 14. Mỗi hàng có đúng một phiếu phải loại, vì 9 trên 126 là một phần mười bốn.'],
'bai-1.0':b=>[hinh(thuMuc(),b),[],'126 chấm chui gọn vào một thư mục. Để rời thì lộn xộn, có chỗ thì tìm được.'],
'bai-1.1':b=>{const k=TT_.b1||0,[o,t]=chong([11,11,11,11,11,11,10,10,10,10,10,10],b,1,j=>j<k?1:j===k?2:0);return[o,t.map((v,i)=>[v[0],v[1],i+1,'nho',-50]),`Mười hai cột là mười hai bước. Cột trắng là bước ${k+1}, bấm Tiếp trong bài để đi.`]},
'bai-1.2':b=>{const[o,t]=chong([63,63],b,7);return[o,[[t[0][0],t[0][1],'Bản gốc','',-50],[t[1][0],t[1][1],'Bản sao','',-50]],'Copy rồi Paste: hai cụm giống hệt nhau, chỉ khác chỗ đứng. Cut thì chỉ còn một.']},
'bai-1.2.1':b=>{const[o]=hangNgang([32,32,31,31].map(x=>x),b);return[luoi(126,b,18,i=>Math.floor(i/18)%2?0:1),[],'Tên có quy tắc thì mắt nhìn lướt cũng thấy hàng nào ra hàng nấy.']},
'bai-1.3':b=>{const[o,t]=chong([63,63],b,7,j=>j?0:1);return[o,[[t[0][0],t[0][1],'Giữ lại','',-50],[t[1][0],t[1][1],'Còn trong Thùng rác','',-50]],'Delete chỉ làm mờ đi, vẫn lấy lại được. Shift + Delete thì mất luôn.']},
'bai-2.0':b=>[luoi(126,b,14,i=>i<106?1:0),[],'84% lập trình viên đã hoặc định dùng công cụ AI: 106 trên 126 chấm. (Stack Overflow, 2025)'],
'bai-2.0.2':b=>{const[o,t]=chong([87,20,19],b,5);return[o,[[t[0][0],t[0][1],'9 bài báo','',-50],[t[1][0],t[1][1],'2 sách','',-50],[t[2][0],t[2][1],'2 báo cáo','',-50]],'Mười ba tài liệu giữ lại, chia theo loại. 126 chấm chia đều theo tỉ lệ.']},
'bai-2.1':b=>{const[o]=[luoi(126,b,14,i=>i%14<7&&Math.floor(i/14)<5?1:0)];return[o,[],'Mỗi toán tử là một nhát cắt: từ cả đám đông, chỉ giữ lại góc cần tìm.']},
'bai-2.2':b=>{const d=TT_.b2||[],T=d.reduce((a,x)=>a+x[1],0)||1;let n=d.map(x=>Math.floor(x[1]/T*126)),i=0;while(n.reduce((a,x)=>a+x,0)<126)n[i++%13]++;const m=rong.matches?142:118,[o,y]=hangNgang(n,{...b,x:b.x+m,w:b.w-m},j=>j<1?2:1,1.5);return[o,d.map((x,j)=>[b.x,y(j),x[0].replace(' et al.',''),'nho',0,-50]),'Mỗi hàng là một nguồn, càng dài càng nhiều điểm. Kéo trọng số, chấm tự xếp lại hạng.']},
'bai-2.3':b=>{const[o,t]=chong([94,32],b,7,j=>j?2:1);return[o,[[t[0][0],t[0][1],'Nhanh hơn 55,8%','',-50],[t[1][0],t[1][1],'Chậm hơn 19%','',-50]],'Hai nghiên cứu nói ngược nhau: Peng 2023 và Becker 2025. Chiều cao đúng tỉ lệ hai con số.']},
'bai-2.3.1':b=>[luoi(126,b,14,i=>i<50?DO:MAN),[],'Khoảng 40% trong 1.689 chương trình do Copilot sinh ra có lỗ hổng: 50 trên 126 chấm.'],
'bai-3.0':b=>{const c=b.w/3,R=Math.min(c*.46,b.h*.4);return[[0,1,2].flatMap(i=>cum(42,b.x+c*(i+.5),b.y+b.h*.45,R)),['Tóm tắt','Giải thích','Ra đề'].map((t,i)=>[b.x+c*(i+.5),b.y+b.h*.45+R+14,t,'',-50]),'Ba tác vụ, mỗi tác vụ 42 chấm. Cùng một công cụ, chỉ đổi cách hỏi.']},
'bai-3.1':b=>{const m=TT_.b3||0;if(m===2)return[luoi(126,b,14),[],'Nâng cao: đủ vai trò, từng bước và ví dụ mẫu. Chấm vào hàng.'];if(m===1){const c=b.w/3,R=Math.min(c*.44,b.h*.42);return[[0,1,2].flatMap(i=>cum(42,b.x+c*(i+.5),b.y+b.h/2,R)),[],'Cải tiến: có cấu trúc và giới hạn. Chấm đã biết mình thuộc nhóm nào.']}
 return[Array.from({length:126},(_,i)=>{const a=Math.sin(i*127.1)*43758.5453,c=Math.sin(i*311.7)*43758.5453;return{x:b.x+(a-Math.floor(a))*b.w,y:b.y+(c-Math.floor(c))*b.h,r:Math.min(b.w,b.h)*.022}}),[],'Cơ bản: hỏi trống không thì câu trả lời đi đâu cũng được.']},
'bai-3.2':b=>{const[o,t]=chong([33,46,47],{...b,y:b.y+40,h:b.h-40},4);return[o,['6,3','8,7','9,0'].map((x,i)=>[t[i][0],t[i][2]-8,x,'to',-50,-100]).concat(['Cơ bản','Cải tiến','Nâng cao'].map((x,i)=>[t[i][0],t[i][1],x,'',-50])),'Điểm trung bình theo ba mức. Bước nhảy lớn nằm ở mức giữa.']},
'bai-4.0':b=>[luoi(126,b,14),[],'Và đây là lúc 126 chấm ra đời: 126 phiếu của khảo sát thói quen dùng mạng xã hội.'],
'bai-4.0.2':b=>CANH['bai-4.2.2'](b),
'bai-4.1':b=>{const k=TT_.b4||0,n=DAY[k];const sach=k>3;return[luoi(126,b,14,0).map((p,i)=>({...p,s:sach?(LOAI(i)?0:1):i<n?1:0})),[],[`Ngày 02/11: chưa có phiếu nào, mới họp và lập dàn ý.`,`Ngày 03/11: mở khảo sát lúc 21:30, chỗ trống đang chờ.`,`Ngày 04/11: đến 22:10 mới có 58 phiếu.`,`Ngày 05/11: đóng phiếu lúc 15:00, đủ 126.`,`Ngày 06/11: phân tích trên 117 phiếu sạch, 9 phiếu đã mờ đi.`,`Ngày 07/11: đối chiếu cùng một bộ số 117 ở mọi chương.`,`Ngày 08/11: nộp bài, không lệch số liệu.`][k]]},
'bai-4.1.1':b=>[luoi(126,b,14,i=>i<58?1:0),[],'Báo số phiếu mỗi tối trên Discord nên tối 04/11 cả nhóm biết ngay: mới có 58.'],
'bai-4.2':b=>{const m=b.w*.22,A=luoi(117,{...b,w:b.w-m},9),B=luoi(9,{x:b.x+b.w-m*.8,y:b.y,w:m*.8,h:b.h},1).map(p=>({...p,loai:1,r:A[0].r}));const q=A[0].r*2.5,yc=b.y+b.h/2;B.forEach((p,i)=>{p.y=yc+(i-4)*q;p.x=b.x+b.w-m*.4});return[[...A,...B],[[b.x+b.w-m*.4,yc-4.7*q,'9 loại','',-50,-100]],'Chín chấm đỏ tách ra: trả lời trùng, bỏ trống trên 30%, hoặc chọn một đáp án cho mọi câu. Còn lại 117.']},
'bai-4.2.1':b=>{let k=0;return[luoi(126,b,14).map((p,i)=>({...p,s:LOAI(i)?0:k++<78?1:0})),[],'78 trên 117 phiếu thường xuyên lướt mạng khi tự học, tức 66,7%. Con số này đi vào báo cáo, giải pháp và slide.']},
'bai-4.2.2':b=>{const[o,t]=chong([44,42,40],{...b,y:b.y+40,h:b.h-40},4,j=>j===1?2:1);return[o,['35%','33%','32%'].map((x,i)=>[t[i][0],t[i][2]-8,x,'to',-50,-100]).concat(['Nguyên','Thương','Hiền'].map((x,i)=>[t[i][0],t[i][1],x,'',-50])),'Đóng góp do nhóm thống nhất. Cột trắng là phần của Giang Thương.']},
'bai-4.3':b=>[luoi(126,b,14,i=>i<58?1:i<100?TRANG:0),[],'Tối 04/11: 58 phiếu, còn thiếu 42 chấm trắng mới đủ chỉ tiêu 100. Báo ngay nên hôm sau kịp xoay.'],
'bai-5.0':b=>{const[o,t]=chong([18,18,18,18,18,18,18],b,2);return[o,t.map((v,i)=>[v[0],v[1],'Cảnh '+(i+1),'nho',-50]),'Bảy cảnh, mỗi cảnh 18 chấm, tổng cộng khoảng 35 giây.']},
'bai-5.1':b=>{const k=TT_.b5||0,[o,t]=chong(KBn,b,2,j=>j===k?TRANG:j===5?DO:MAN);return[o,['0','5','10','16','22','28','34','40'].map((x,i)=>[t[i][0],t[i][1],x+'s','nho',-50]),'Kịch bản 45 giây, mỗi giây gần 3 chấm. Cột đỏ là đoạn “tăng 40% năng suất” không có nguồn, bị bỏ.']},
'bai-5.2':b=>[luoi(126,b,14,i=>i<98?1:0),[],'Cắt từ 45 giây còn 35: 28 chấm mờ đi, 98 chấm ở lại.'],
'bai-5.3':b=>[luoi(126,b,14,i=>i<44?2:1),[],'AI đóng góp khoảng 35%, là 44 chấm trắng. Phần còn lại là người làm.'],
'bai-6.0':b=>{const R=Math.min(b.h/6.6,b.w*.3),x=b.x+b.w*.36;return[[['#ff3d14',0],['#ffe14d',1],['#1f8a5b',2]].flatMap(([c,i])=>cum(42,x,b.y+b.h*(i*2+1)/6,R,c)),[['Đỏ','cấm'],['Vàng','hỗ trợ có giới hạn'],['Xanh','dùng rộng']].flatMap(([t,m],i)=>[[x+R+22,b.y+b.h*(i*2+1)/6-2,t,'to',0,-100],[x+R+22,b.y+b.h*(i*2+1)/6+6,m]]),'Ba mức dùng AI theo hướng dẫn của Khoa CNTT, ĐH Kinh tế Quốc dân. Đề không ghi thì bài về nhà mặc định là vàng.']},
'bai-6.1.1':b=>{const[o,t]=chong([90,36],b,7,j=>j?2:1);return[o,[[t[0][0],t[0][1],'Tự nghĩ','',-50],[t[1][0],t[1][1],'AI hỏi ngược','',-50]],'Hình minh họa: để AI đặt câu hỏi, còn phần trả lời giữ lại cho mình.']},
'bai-6.2':b=>{const P=[[.04,.86],[.3,.86],[.5,.58],[.5,.4],[.7,.14],[.96,.14]].map(([x,y])=>[b.x+x*b.w,b.y+y*b.h]),o=[],R=Math.min(b.w,b.h)*.045,L=P.slice(1).map((p,i)=>Math.hypot(p[0]-P[i][0],p[1]-P[i][1])),T=L.reduce((a,x)=>a+x,0);for(let i=0;i<120;i++){let d=(i+.5)/120*T,k=0;while(d>L[k]&&k<4)d-=L[k++];const f=d/L[k];o.push({x:P[k][0]+(P[k+1][0]-P[k][0])*f,y:P[k][1]+(P[k+1][1]-P[k][1])*f,r:Math.min(R*.3,T/120*.44)})}P.forEach(p=>o.push({x:p[0],y:p[1],r:R,s:2}));
 return[o,['Xem luật','Lọc dữ liệu','Tự nghĩ trước','Kiểm chứng','Khai báo','Bảo vệ bài'].map((t,i)=>[P[i][0]+(i===5?R:i===2||i===3?R*1.6:i===0?-R:0),P[i][1]+(i===2||i===3?0:i===4?-R*1.5:R*1.5),t,'',i===5?-100:i===2||i===3||i===0?0:-50,i===2||i===3?-50:i===4?-100:0]),'Tuyến “AI có trách nhiệm”, sáu ga. Bỏ ga nào thì bài chưa nên đến đích.']},
'bai-6.3':b=>{const[o,t]=chong([63,63],b,7,j=>j?0:1);return[o,[[t[0][0],t[0][1],'AI giúp đi qua','',-50],[t[1][0],t[1][1],'AI đi thay','',-50]],'Cùng một công cụ. Một bên người học còn đó, một bên người học mờ đi.']},
'tong-ket':b=>[hinh(hoi_(),b),[],'Bài nào cũng dẫn về cùng một câu hỏi: làm sao biết điều này đúng?']};
CANH['bai-6.1']=CANH['bai-6.0'];
/* ================= điều hướng, chia trang ================= */
const THU=['gioi-thieu','ve-minh','du-an','bai-1','bai-2','bai-3','bai-4','bai-5','bai-6','tong-ket'];let V='',T=0,P=0;
const bv=()=>$(`article[data-v="${V}"]`),o_=()=>{const a=bv();if(!a)return null;const t=$$('[role=tabpanel]',a);return t.length?t[T]:$('.vai>div',a)};
$$('.vai').forEach(v=>{const t=$$('[role=tabpanel]',v);(t.length?t:[v.firstElementChild]).forEach(p=>{const con=[...p.children];let k=null;con.forEach(e=>{if(!k||e.id==='dt'||(e.querySelector&&e.querySelector('#nguon'))||(e.tagName==='H3'&&(k.children.length>1||!k.firstElementChild?.classList.contains('dan')))){k=document.createElement('section');k.className='nhom';p.append(k)}k.append(e)})})});
const nhoCo=new Map();
function goi(n,H){let t=0,h=0,du=0;n.forEach(x=>{const c=x.offsetHeight,d=c-parseFloat(getComputedStyle(x).paddingBottom);if(h&&h+d>H){t++;h=0}x.tr=t;du=Math.max(du,h+d-H);h+=c});return[t+1,du]}
function chia(){const p=o_();if(!p)return 1;const n=$$('.nhom',p),v=$('.vai',bv());if(!rong.matches){v.style.fontSize='';n.forEach(x=>{x.hidden=false;x.tr=0});return 1}
 n.forEach(x=>x.hidden=false);n.forEach(x=>x.classList.remove('cuoi'));const H=v.clientHeight-2,khoa_=[V,T,H,v.clientWidth,TT_.b3].join();let c=nhoCo.get(khoa_);
 if(!c){const thu=[];for(let f=20;f>=12.5;f-=.5){v.style.fontSize=f+'px';thu.push([f,...goi(n,H)])}const vuaKhit=thu.filter(x=>x[2]<=0&&x[0]>=14),khit=thu.filter(x=>x[2]<=0),ds=vuaKhit.length?vuaKhit:khit.length?khit.slice(0,1):thu.slice(-1);const m=Math.min(...ds.map(x=>x[1]));c=ds.find(x=>x[1]===m)[0];if($$('img',p).every(i=>i.complete))nhoCo.set(khoa_,c)}
 v.style.fontSize=c+'px';return goi(n,H)[0]}
function hien(nhanh){const a=bv();if(!a){canh();return}const ts=$$('.the button',a);ts.forEach((x,j)=>{x.setAttribute('aria-selected',T===j);x.tabIndex=T===j?0:-1});$$('[role=tabpanel]',a).forEach((x,j)=>x.hidden=T!==j);
 const m=chia();if(P<0||P>=m)P=m-1;if(rong.matches)$$('.nhom',o_()).filter(x=>!(x.hidden=x.tr!==P)).at(-1)?.classList.add('cuoi');$('.vai',a).scrollTop=0;$('#trang').innerHTML=m>1?Array.from({length:m},(_,i)=>`<i class="${i===P?'d':''}"></i>`).join('')+`<span class="an">Trang ${P+1} trên ${m}</span>`:'';
 const cuoi=P===m-1&&(!ts.length||T===ts.length-1),i=THU.indexOf(V);$('#toi2').textContent=cuoi?(V==='tong-ket'?'Về đầu trang':/bai-[1-5]/.test(V)?'Bài sau':'Tiếp'):P===m-1&&ts[T+1]?ts[T+1].textContent:'Tiếp';canh(nhanh)}
let khoa='';
function canh(nhanh){const n=V==='gioi-thieu'||V==='du-an';if(!san.clientWidth)return;let k;
 if(V==='gioi-thieu'){k=V;const c=$('#cho').getBoundingClientRect(),s=san.getBoundingClientRect();xep(tenThuong({x:c.left-s.left,y:c.top-s.top,w:c.width,h:c.height}),[],nhanh)}
 else if(V==='du-an'){k=V;xep(xucXac(-1),[],nhanh)}
 else{const p=o_(),g0=rong.matches?$$('.nhom',p).findIndex(x=>!x.hidden):0,ks=[`${V}.${T}.${g0}`,`${V}.${T}`,V];k=ks.find(x=>CANH[x]);if(!k)return;const[a,l,t]=CANH[k](hop());xep(a,l.filter(Boolean),nhanh||(k===khoa));$('#ke').textContent=t}khoa=k}
function den(v,cuoi){V=v;const a=bv();T=0;P=0;if(cuoi&&a){T=Math.max(0,$$('.the button',a).length-1);P=-1}document.body.dataset.o=v;$$('article').forEach(x=>x.hidden=x!==a);
 const nh=/^bai/.test(v)?'du-an':v==='ve-minh'?'gioi-thieu':v;$$('header nav a').forEach(x=>x.hash==='#'+nh?x.setAttribute('aria-current','page'):x.removeAttribute('aria-current'));$$('.xx a').forEach(x=>x.hash==='#'+v?x.setAttribute('aria-current','page'):x.removeAttribute('aria-current'));scrollTo(0,0);hien()}
let lui_=false;const tuHash=()=>{const h=location.hash.slice(1);den(THU.includes(h)?h:'gioi-thieu',lui_);lui_=false};
function buocToi(d){const a=bv(),n=a?$$('.the button',a).length:0,m=a?chia():1;if(a&&rong.matches&&P+d>=0&&P+d<m){P+=d;return hien()}if(a&&T+d>=0&&T+d<n){T+=d;P=d>0?0:-1;hien();if(!rong.matches)scrollTo({top:0,behavior:'smooth'});return}
 const i=THU.indexOf(V)+d;if(i<0)return;lui_=d<0;location.hash=THU[i]||THU[0]}
$('#toi2').onclick=()=>buocToi(1);$('#lui').onclick=()=>buocToi(-1);addEventListener('hashchange',tuHash);
$$('.the button').forEach(b=>{b.onclick=()=>{T=$$('button',b.parentElement).indexOf(b);P=0;hien()};b.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(!d)return;e.preventDefault();e.stopPropagation();const s=$$('button',b.parentElement),x=s[(s.indexOf(b)+d+s.length)%s.length];x.click();x.focus()}});
addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(!d||e.altKey||e.ctrlKey||e.metaKey||$('#to').open||e.target.closest('input,select'))return;buocToi(d)});
let cho_;addEventListener('resize',()=>{clearTimeout(cho_);cho_=setTimeout(()=>hien(true),120)});
if(matchMedia('(hover:hover)').matches&&!tinh){san.addEventListener('pointermove',e=>{const s=san.getBoundingClientRect();chuot=[e.clientX-s.left,e.clientY-s.top,performance.now()];noi()});san.addEventListener('pointerleave',()=>{chuot=null;noi()})}
$$('.kho a').forEach((a,j)=>{a.onpointerenter=()=>V==='du-an'&&xep(xucXac(j),[],true);a.onpointerleave=()=>V==='du-an'&&xep(xucXac(-1),[],true)});
const to=$('#to');$$('figure img').forEach(i=>{i.tabIndex=0;i.setAttribute('role','button');const m=()=>{const x=$('img',to);x.src=i.src;x.alt=i.alt;to.showModal()};i.onclick=m;i.onkeydown=e=>{if(e.key==='Enter')m()};i.addEventListener('load',()=>{if(sanSang&&i.offsetParent)hien(true)})});$('button',to).onclick=()=>to.close();
/* ================= phần tương tác trong từng bài ================= */
{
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
const buoc=()=>{const s=B[b1];bao("b1",b1);$('#b1so').textContent=`Bước ${b1+1} trên 12`;$('#b1ten').textContent=s[0];$('#b1lam').textContent=s[1];$('#b1dau').textContent=s[2];$('#cay').innerHTML='Documents/'+s[3].map(x=>dong(x)).join('')+'<hr>Recycle Bin'+(s[4].length?s[4].map(dong).join(''):'<div style="opacity:.75">(trống)</div>');$('#b1lui').disabled=!b1;$('#b1toi').disabled=b1===11};
$('#b1lui').onclick=()=>{b1--;buoc()};$('#b1toi').onclick=()=>{b1++;buoc()};buoc();
const Hoa=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D').split(/[^A-Za-z0-9]+/).filter(Boolean).map(w=>w[0].toUpperCase()+w.slice(1)).join('').replace(/(\d)([A-Z])/g,(m,a,b)=>a+b.toLowerCase());
const dat=()=>{const a=$('#dt1').value.trim(),n=[a&&a.padStart(2,'0'),Hoa($('#dt2').value),$('#dt3').value,Hoa($('#dt4').value)].filter(Boolean).join('_');$('#dtra').textContent=n||'Nhập nội dung để tạo tên'};
$$('#dt input,#dt select').forEach(x=>x.oninput=dat);dat();
$('#b1in').innerHTML=B.map((x,i)=>`<tr><td>${i+1}. ${x[0]}</td><td>${x[1]}</td><td>${x[2]}</td></tr>`).join('');
/* ---- Bài 2 ---- */
const N=[['Chen et al. 2021','Evaluating large language models trained on code','Tiền ấn phẩm',[5,2,4,5,2],'https://arxiv.org/abs/2107.03374'],['Pearce et al. 2022','Asleep at the keyboard?','Hội nghị IEEE S&P',[4,5,4,5,3],''],['Peng et al. 2023','The impact of AI on developer productivity','Tiền ấn phẩm',[4,2,4,5,3],'https://arxiv.org/abs/2302.06590'],['Barke et al. 2023','Grounded Copilot','Tạp chí PACMPL',[4,5,4,4,3],'https://doi.org/10.1145/3586030'],['Perry et al. 2023','Do users write more insecure code with AI assistants?','Hội nghị ACM CCS',[5,5,4,5,3],'https://doi.org/10.1145/3576915.3623157'],['Ziegler et al. 2024',"Measuring GitHub Copilot's impact on productivity",'Tạp chí CACM',[4,5,3,4,4],'https://doi.org/10.1145/3633453'],['Jimenez et al. 2024','SWE-bench','Hội nghị ICLR',[5,5,5,5,4],'https://openreview.net/forum?id=VTF8yNQM66'],['Hou et al. 2024','LLMs for software engineering: a systematic review','Tạp chí TOSEM',[4,5,5,5,4],'https://doi.org/10.1145/3695988'],['Becker et al. 2025','Impact of early-2025 AI on experienced developers','Tiền ấn phẩm',[4,2,5,4,5],'https://arxiv.org/abs/2507.09089'],['Forsgren et al. 2018','Accelerate','Sách',[5,4,4,5,2],''],['Taulli 2024','AI-assisted programming','Sách',[3,4,2,2,4],''],['Stack Overflow 2025','2025 Developer Survey','Khảo sát mở',[3,3,3,3,5],'https://survey.stackoverflow.co/2025/'],['DORA 2025','State of AI-assisted software development','Báo cáo mở',[4,4,4,4,5],'https://cloud.google.com/devops/state-of-devops']];
const TS=[15,25,30,15,15],o=$$('.ts input');
const xep=()=>{const w=o.map(x=>+x.value),t=w.reduce((a,b)=>a+b,0)||1;o.forEach((x,i)=>x.previousElementSibling.textContent=Math.round(w[i]/t*100)+'%');
 bao('b2',N.map((n,i)=>[n[0],n[3].reduce((a,x,j)=>a+x*w[j],0)/t]).sort((a,b)=>b[1]-a[1]));
 $('#nguon').innerHTML=N.map((n,i)=>({n,i,d:n[3].reduce((a,x,j)=>a+x*w[j],0)/t})).sort((a,b)=>b.d-a.d||a.i-b.i).map(({n,i,d})=>{const r=Math.round(d*100)/100,m=r>=4.25?'Rất cao':r>=3.5?'Cao':r>=2.75?'Trung bình':'Thấp';return `<tr><td>[${i+1}] ${n[4]?`<a href="${n[4]}">${n[0]}</a>`:n[0]} <span>${n[1]}</span></td><td>${n[2]}</td>${n[3].map(x=>`<td class="n">${x}</td>`).join('')}<td class="n"><b>${r.toFixed(2).replace('.',',')}</b></td><td>${m}</td></tr>`}).join('')};
o.forEach(x=>x.oninput=xep);$('#goc').onclick=()=>{o.forEach((x,i)=>x.value=TS[i]);xep()};xep();
/* ---- Bài 3 ---- */
nhom($('#muc3'),i=>{bao('b3',i);$$('article .muc3').forEach((x,j)=>x.hidden=i!==j)});
/* ---- Bài 4 ---- */
const NK=[['02/11','Họp khởi động, nhận việc, xem 3 mẫu bảng hỏi cùng chủ đề rồi lập dàn ý 4 phần.','Discord, Trello','Dàn ý bảng hỏi'],['03/11','Viết bảng hỏi bản đầu 20 câu, nhận 9 bình luận, rút còn 18 câu. Chạy thử với 3 bạn và mở khảo sát lúc 21:30.','Docs, Drive, Discord','Phiếu khảo sát chính thức'],['04/11','Gửi phiếu vào 4 nhóm lớp. Đến 22:10 mới có 58 phiếu nên đề xuất mở thêm kênh chia sẻ.','Discord, Drive','Nhóm nhờ thêm câu lạc bộ và nhóm khoa'],['05/11','Đóng phiếu lúc 15:00 với 126 phiếu, làm sạch trên bản sao, loại 9 phiếu, trình bày ở họp giữa kỳ.','Sheets, Discord, Trello','117 phiếu hợp lệ, tệp ghi chú làm sạch'],['06/11','Mã hóa câu hỏi mở thành 6 nhóm ý, lập bảng tần suất, vẽ 6 biểu đồ, viết Chương 2.','Sheets, Docs','Chương 2 và 6 biểu đồ'],['07/11','Đối chiếu số liệu giữa Chương 2, Chương 3 và slide, xử lý 5 bình luận.','Docs, Drive, Discord','Ba sản phẩm dùng cùng một bộ số'],['08/11','Đọc chéo Mở đầu và Kết luận, kiểm biểu đồ trong PDF cuối, dọn thư mục dữ liệu.','Docs, Drive','Bản nộp không lệch số liệu']];
$('#ngay').innerHTML=NK.map(x=>`<button type="button">${x[0]}</button>`).join('');nhom($('#ngay'),i=>{bao('b4',i);const x=NK[i];$('#nk').innerHTML=`<p>${x[1]}</p><p><b>Công cụ:</b> ${x[2]}. <b>Kết quả:</b> ${x[3]}.</p>`});
$('#nkin').innerHTML=NK.map(x=>`<tr><td>${x[0]}</td><td>${x[1]}</td><td>${x[2]}</td><td>${x[3]}</td></tr>`).join('');
/* ---- Bài 5 ---- */
const KB=[[0,5,'Hook: “Code 3 tiếng mà chưa xong task nào?”','Giữ lại. Ngắn và đúng chỗ đau của người xem.'],[5,10,'Giới thiệu Pomodoro: 25 phút làm, 5 phút nghỉ','Giữ ý, viết lại thành cụm chữ đọc được trong 2 đến 3 giây.'],[10,16,'Bước 1: chọn một task cụ thể','Thêm ví dụ của dev: “Viết API đăng nhập”, chứ không phải “Làm backend”.'],[16,22,'Bước 2: hẹn giờ 25 phút, tắt thông báo','Rút chữ trên màn hình còn “Hẹn giờ 25 phút”.'],[22,28,'Bước 3: nghỉ 5 phút, sau 4 lượt nghỉ dài','Giữ ý, rút chữ.'],[28,34,'Lợi ích: tăng 40% năng suất','Bỏ. AI đưa con số mà không kèm nguồn, mình không kiểm chứng được.'],[34,40,'Mẹo cho dev: ghi chú chỗ đang làm dở','Giữ lại và viết rõ hơn: ghi một dòng “đang dở ở đâu” trước khi nghỉ.'],[40,45,'Kêu gọi hành động: lưu và chia sẻ','Giữ ý, rút chữ.']];
$('#kb').innerHTML=KB.map(x=>`<button type="button" style="flex:${x[1]-x[0]}" aria-label="Giây ${x[0]} đến ${x[1]}">${x[0]}s</button>`).join('');nhom($('#kb'),i=>{bao('b5',i);const x=KB[i];$('#kbra').innerHTML=`<p><b>Giây ${x[0]} đến ${x[1]}, ChatGPT viết:</b> ${x[2]}</p><p><b>Mình xử lý:</b> ${x[3]}</p>`});
$('#kbin').innerHTML=KB.map(x=>`<tr><td>${x[0]}–${x[1]}s</td><td>${x[2]}</td><td>${x[3]}</td></tr>`).join('');
/* ---- Bài 6 ---- */
const TT=[['Đang kiểm tra tập trung tại lớp, bạn mở AI chỉ để tra một định nghĩa.',1,'Mức đỏ cấm mọi hình thức, kể cả tra cứu.'],['Báo cáo làm ở nhà, đề không ghi gì về AI. Bạn nhờ AI soát lỗi chính tả.',0,'Đề không ghi thì bài về nhà mặc định mức vàng, và soát chính tả là hỗ trợ được phép.'],['Vẫn báo cáo đó, bạn dán nguyên ba đoạn AI viết rồi nộp.',1,'Mức vàng không cho nộp nguyên đầu ra của AI.'],['Bạn dán bảng điểm có tên của cả lớp vào AI để nhờ tính trung bình.',1,'Không được nhập dữ liệu cá nhân lên công cụ AI, ở mức nào cũng vậy.'],['Đề ghi rõ mức xanh. Bạn dùng AI sinh mã thử rồi chạy lại từng ca.',0,'Mức xanh cho dùng rộng như công cụ nghề nghiệp, và bạn vẫn kiểm chứng đầu ra.']];
let q=0;const hoi=()=>{$('#ttso').textContent=`Tình huống ${q+1} trên ${TT.length}`;$('#tt').textContent=TT[q][0];$('#ttra').textContent='';$$('#ttchon button').forEach(b=>b.setAttribute('aria-pressed','false'))};
$$('#ttchon button').forEach((b,i)=>b.onclick=()=>{$$('#ttchon button').forEach(x=>x.setAttribute('aria-pressed',x===b));$('#ttra').textContent=(i===TT[q][1]?'Đúng. ':'Chưa đúng. ')+TT[q][2]});$('#ttke').onclick=()=>{q=(q+1)%TT.length;hoi()};hoi();
$('#ttin').innerHTML=TT.map(x=>`<tr><td>${x[0]}</td><td>${x[1]?'Không được':'Được'}</td><td>${x[2]}</td></tr>`).join('');

}
sanSang=true;tuHash();document.fonts.ready.then(()=>{nhoCo.clear();hien(true)});
