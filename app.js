'use strict';
const $=id=>document.getElementById(id), c=$('map'),ctx=c.getContext('2d'),key='vl77.v1',modal=$('modal');
const esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const norm=v=>v.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('đ','d');
const fmt=v=>v==null?'Chưa có':v.toLocaleString('vi-VN'),idstr=r=>String(r.id).padStart(2,'0');
let edits={};try{edits=JSON.parse(localStorage.getItem(key)||'{}')}catch{}
let all,rows,selected,W,H,z,X,Y,hits=[],tiles=new Map(),timer;
function tell(s){$('message').textContent=s;$('message').hidden=false;clearTimeout(timer);timer=setTimeout(()=>$('message').hidden=true,3600)}
function options(id,arr){for(const x of new Set(arr))$(id).add(new Option(x,x))}

const sea=()=>$('dataset').value==='sea';
function merged(r){
 let local=edits[r.id];
 if(!local)return r;
 let result={...r,...local,province:'Vĩnh Long'};
 if(!local.province && (local.lat!==r.lat||local.lon!==r.lon)) result.crs_source='Bản sửa cũ, cần kiểm tra hệ tọa độ';
 return result
}
function init(){
 all=sea()?marine:inventory.map(merged);
 $('river').hidden=$('ward').hidden=sea();
 $('status').innerHTML=sea()?'<option value="">Tất cả địa danh biển</option><option value="con">Tên bắt đầu bằng Cồn</option><option value="linked">Liên quan hồ sơ cồn</option>':baseOptions;
 document.querySelector('h1').textContent=sea()?'Địa danh biển':'77 cồn tự nhiên';
 $('former').options[3].disabled=sea();
 $('ward').innerHTML='<option value="">Tất cả xã, phường</option>';
 options('ward',all.flatMap(r=>r.ward.split(' / ')).filter(Boolean).sort((a,b)=>a.localeCompare(b,'vi')));
 filter()
}
function filter(){
 let q=norm($('q').value.trim()),s=$('status').value;
 rows=all.filter(r=>r.former.includes($('former').value)&&(!$('river').value||r.river===$('river').value)&&(!$('ward').value||r.ward.split(' / ').includes($('ward').value))&&(/^#?\d+$/.test(q)?r.id===Number(q.replace('#','')):norm([idstr(r),r.name,r.ward,r.province,r.former,r.note,r.river,r.fish,r.tour].join(' ')).includes(q))&&(!s||({con:r.name.startsWith('Cồn '),linked:r.record,point:!r.area,area:r.area,missing:!r.ward,tour:r.tour,fish:r.fish,edit:edits[r.id]})[s]));
 $('count').textContent=rows.length+' / '+all.length+' hồ sơ';
 let n=rows.filter(r=>r.area).length;
 document.querySelector('.box').textContent=sea()?'◆':'■';
 $('totals').textContent=(rows.length-n)+' điểm địa danh · '+n+' mốc';
 $('list').innerHTML=rows.map(r=>'<button class="row" data-id="'+r.id+'"><span class="num '+(r.area?'approx':'')+'">'+idstr(r)+'</span><span>'+esc(r.name)+(edits[r.id]?' ✎':'')+'<small>'+esc(sea()?'Tỉnh cũ · '+r.former:r.ward||'Chưa rõ xã · '+r.river)+'</small></span><span class="push">'+(r.ha!=null?'≈ '+fmt(r.ha)+' ha':'›')+'</span></button>').join('')||'<p style="padding:18px">Không tìm thấy hồ sơ. Hãy thử xóa bộ lọc.</p>';
 closeCard();fit()
}
const baseOptions=$('status').innerHTML;
$('dataset').onchange=()=>{for(let id of ['q','ward','river','status','former'])$(id).value='';init()};
function reset(){for(let id of ['q','ward','river','status','former'])$(id).value='';filter()}
$('reset').onclick=reset;
for(let id of ['q','ward','river','status','former'])$(id).oninput=filter;
$('list').onclick=e=>{let el=e.target.closest('[data-id]');if(el)openCard(all.find(r=>r.id===+el.dataset.id))};
const merc=lat=>Math.asinh(Math.tan(lat*Math.PI/180))*180/Math.PI;
function fit(){
 let a=rows.length?rows:all,x=a.map(r=>r.lon),y=a.map(r=>merc(r.lat));
 X=(Math.max(...x)+Math.min(...x))/2;Y=(Math.max(...y)+Math.min(...y))/2;
 z=Math.min(12,Math.log2(Math.max(1,Math.min((W-85)/(Math.max(...x)-Math.min(...x)||.02),(H-115)/(Math.max(...y)-Math.min(...y)||.02)))*360/256));
 draw()
}
const scale=()=>256*2**z/360;
function zoom(delta,x=W/2,y=H/2){let before=1/scale();z=Math.max(7,Math.min(17,z+delta));X+=(x-W/2)*(before-1/scale());Y-=(y-H/2)*(before-1/scale());draw()}
$('plus').onclick=()=>zoom(1);$('minus').onclick=()=>zoom(-1);$('home').onclick=()=>{closeCard();fit()};
function resize(){let d=devicePixelRatio||1;W=c.clientWidth;H=c.clientHeight;c.width=W*d;c.height=H*d;ctx.setTransform(d,0,0,d,0,0);fit()}
function basemap(u){
 let level=Math.floor(z),n=2**level,size=u*360/n,ox=W/2-(180+X)*u,oy=H/2-(180-Y)*u;
 for(let i=Math.floor(-ox/size);i<(W-ox)/size;i++)for(let j=Math.floor(-oy/size);j<(H-oy)/size;j++){
 let url='https://tile.openstreetmap.org/'+level+'/'+i+'/'+j+'.png',img=tiles.get(url);
 if(!img){img=new Image();tiles.set(url,img);img.onload=()=>requestAnimationFrame(draw);img.onerror=()=>{if($('osm').checked){$('osm').checked=false;tell('Không tải được OSM. Đang dùng bản đồ địa giới.');draw()}};img.src=url;if(tiles.size>220)tiles.delete(tiles.keys().next().value)}
 if(img.naturalWidth)ctx.drawImage(img,ox+size*i,oy+size*j,size+.6,size+.6)
 }}
$('layers').ontoggle=()=>draw();
function draw(){
 if(!W||!rows)return;
 const u=scale(),px=x=>W/2+(x-X)*u,py=y=>H/2+(Y-merc(y))*u;
 ctx.clearRect(0,0,W,H);let osm=$('osm').checked;
 if(osm)basemap(u);
 ctx.lineWidth=.9;ctx.strokeStyle=osm?'#317a7266':'#afcaba';
 for(let [name,polys] of districts){
 let on=$('ward').value===name||selected?.ward.split(' / ').includes(name);
 ctx.fillStyle=on?'#eab54760':osm?'transparent':'#edf2df';
 for(let ring of polys){ctx.beginPath();for(let i=0;i<ring.length;i+=2)ctx.lineTo(px(105+ring[i]/10000),py(9+ring[i+1]/10000));ctx.closePath();ctx.fill();ctx.stroke()}
 }
 ctx.textAlign='center';ctx.textBaseline='middle';
 if(!osm){ctx.fillStyle='#618780';ctx.font='600 12px system-ui';
 for(let [s,x,y] of [['VĨNH LONG',105.976,10.22],['BẾN TRE',106.375,10.235],['TRÀ VINH',106.325,9.93],['B I Ể N   Đ Ô N G',106.78,9.65],['Ba Tri',106.59,10.04],['Duyên Hải',106.49,9.64]])if(z<10.5&&sea())ctx.fillText(s,px(x),py(y))}
 for(let [k,x,y] of sites)if($(k===344?'culture':'aqua').checked){ctx.fillStyle=k===344?'#a43882':'#3264ce';ctx.beginPath();ctx.arc(px(x),py(y),3,0,7);ctx.fill()}
 hits=[];
 // Keep the geographic anchor fixed. Offset only the numbered label.
 if(!sea()){
   const small=W<540, radius=small?10:12, gap=radius*2+3;
   const blocks=['.legend','.tools','#layers','#credit'].map(sel=>{
     const b=document.querySelector(sel).getBoundingClientRect(), m=c.getBoundingClientRect();
     return [b.left-m.left-radius,b.top-m.top-radius,b.right-m.left+radius,b.bottom-m.top+radius]
   });
   const anchors=rows.map(r=>({r,x:px(r.lon),y:py(r.lat)})).filter(p=>p.x>=0&&p.y>=0&&p.x<=W&&p.y<=H);
   for(const p of anchors){
     let pick=null,score=Infinity;
     for(let ring=0;ring<26;ring++){
       const dist=gap*ring*.55, count=ring?ring*8:1;
       if(dist>score)break;
       for(let i=0;i<count;i++){
         let angle=2*Math.PI*i/count,x=p.x+Math.cos(angle)*dist,y=p.y+Math.sin(angle)*dist;
         if(x<radius+2||y<radius+2||x>W-radius-2||y>H-radius-2)continue;
         if(blocks.some(([a,b,d,e])=>x>a&&x<d&&y>b&&y<e))continue;
         if(hits.some(t=>(x-t.x)**2+(y-t.y)**2<gap*gap-.01))continue;
         let cost=dist;
         if(ring&&anchors.some(q=>q!==p&&(q.x-x)**2+(q.y-y)**2<radius**2))cost+=gap;
         if(cost<score){pick={x,y};score=cost}
       }
     }
     hits.push({...pick||{x:p.x,y:p.y},a:[p.r],anchor:p});
   }
   for(const {x,y,anchor:p} of hits){
     if(Math.hypot(x-p.x,y-p.y)<1)continue;
     ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(x,y);
     ctx.lineWidth=2.6;ctx.strokeStyle='white';ctx.stroke();
     ctx.lineWidth=1.2;ctx.strokeStyle=p.r.area?'#a85508':'#00574c';ctx.stroke();
     ctx.fillStyle=ctx.strokeStyle;ctx.beginPath();ctx.arc(p.x,p.y,2.6,0,7);ctx.fill();
   }
 }
 if(sea())
 for(let r of rows){let x=px(r.lon),y=py(r.lat);if(x< -20||x>W+20||y< -20||y>H+20)continue;
 let h=hits.find(t=>Math.hypot(x-t.x,y-t.y)<(z<15?29:16)&&r!==selected&&!t.a.includes(selected));
 if(h){h.a.push(r)}else hits.push({x,y,a:[r]})}
 let taken=hits.map(({x,y})=>[x-15,y-15,x+15,y+15]);
 for(let {x,y,a} of hits){let r=a[0],group=a.length>1;
 ctx.beginPath();ctx.fillStyle=group?'#183d46':r.area?'#b6610e':'#007b64';
 if(!sea()){
   let radius=W<540?10:12;
   if(r.area)ctx.roundRect(x-radius,y-radius,2*radius,2*radius,4);
   else ctx.arc(x,y,radius,0,7);
 }else if(!group&&r.area){ctx.moveTo(x,y-10);ctx.lineTo(x+10,y);ctx.lineTo(x,y+10);ctx.lineTo(x-10,y);ctx.closePath()}else ctx.arc(x,y,group?14:r===selected?11:8,0,7);
 ctx.strokeStyle=r===selected?'#ffca59':'white';ctx.lineWidth=r===selected?4:2;ctx.fill();ctx.stroke();
 if(group){ctx.fillStyle='white';ctx.font='bold 12px system-ui';ctx.fillText(a.length,x,y);continue}
 if(!sea()){
   ctx.font=W<540?'bold 10px system-ui':'bold 12px system-ui';
   ctx.fillStyle='#fff';ctx.fillText(idstr(r),x,y+.5);
   if(z<10.7&&rows.length>12)continue;
 }
 if(!$('labels').checked)continue;
 ctx.font='600 12px system-ui';let w=ctx.measureText(r.name).width+7;
 for(let sign of [1,-1]){let tx=x+sign*(17+w/2),b=[tx-w/2,y-9,tx+w/2,y+9];if(b[0]<0||b[2]>W||taken.some(t=>t[0]<b[2]&&t[2]>b[0]&&t[1]<b[3]&&t[3]>b[1]))continue;
 taken.push(b);ctx.strokeStyle='white';ctx.lineWidth=3;ctx.strokeText(r.name,tx,y);ctx.fillStyle='#143f39';ctx.fillText(r.name,tx,y);break}
 }}
for(let id of ['aqua','culture','labels','osm'])$(id).onchange=draw;
let start;
c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);start=[e.offsetX,e.offsetY,X,Y]};
c.onpointermove=e=>{if(!start)return;X=start[2]-(e.offsetX-start[0])/scale();Y=start[3]+(e.offsetY-start[1])/scale();draw()};
c.onpointercancel=()=>start=null;
c.onpointerup=e=>{if(!start)return;let moved=Math.hypot(e.offsetX-start[0],e.offsetY-start[1]);start=null;if(moved>5)return;
 let hit,best=16;
 for(const t of hits){const d=Math.hypot(t.x-e.offsetX,t.y-e.offsetY);if(d<best){hit=t;best=d}}
 if(!hit){closeCard();draw()}else if(hit.a.length===1)openCard(hit.a[0]);else{X+=(hit.x-W/2)/scale();Y-=(hit.y-H/2)/scale();zoom(1.6)}};
c.onwheel=e=>{e.preventDefault();zoom(-Math.sign(e.deltaY)*.55,e.offsetX,e.offsetY)};
function closeCard(){selected=null;$('detail').hidden=true;document.querySelector('.active')?.classList.remove('active')}
function openCard(r){
 closeCard();selected=r;z=Math.max(z,11.2);X=r.lon+(W>740?165/scale():0);Y=merc(r.lat);draw();
 let el=document.querySelector('[data-id="'+r.id+'"]');el?.classList.add('active');el?.scrollIntoView({block:'nearest'});
 let d=$('detail');d.hidden=false;d.scrollTop=0;
 let near=sites.filter(([k,x,y])=>Math.hypot((x-r.lon)*109.6,(y-r.lat)*111.2)<=3),heritage=near.filter(t=>t[0]===344).length;
 d.innerHTML='<button id="close" aria-label="Đóng">×</button><span class="tag '+(r.area?'warn':'')+'">#'+idstr(r)+' · '+(r.area?'Mốc khu vực, chưa định vị cồn':'Tọa độ địa danh')+'</span><h2>'+esc(r.name)+'</h2>'+esc(r.ward?r.ward+' · ':'')+'Tỉnh Vĩnh Long<br><small>Trước sáp nhập · '+esc(r.former)+'</small><br>'+esc(r.river)+'<p class="muted">'+(r.area?'Mốc tham khảo':'Vĩ độ, kinh độ')+' · '+r.lat+', '+r.lon+'</p><div class="grid"><div>Diện tích (ha)<strong>'+fmt(r.ha)+'</strong></div><div>Dân số (người)<strong>'+fmt(r.pop)+'</strong></div></div><small>Số ước chừng theo từng nguồn, khác thời điểm.</small><p><b>Du lịch</b><br>'+esc(r.tour||'Chưa có dữ liệu')+'</p><p><b>Thủy sản</b><br>'+esc(r.fish||'Chưa có dữ liệu')+'</p><p>'+esc(r.note)+'</p>'+(r.area?'':'<p class="muted">Trong bán kính 3 km, lớp Template có '+heritage+' điểm di tích và '+(near.length-heritage)+' điểm thủy sản. Các điểm có thể ở ngoài cồn.</p>')+'<div class="flex">'+r.urls.map((url,i)=>'<a target="_blank" rel="noopener" href="'+esc(url)+'">'+(i+1)+'. '+esc(new URL(url).hostname)+'</a>').join(' ')+'</div><p><button class="gold" id="edit">Bổ sung hồ sơ</button></p>';
 let loc=d.querySelector('p.muted');
 loc.textContent=(r.area?'Mốc khu vực':'Vĩ độ, kinh độ')+' · '+(r.crs_source||'VN-2000')+' → WGS84 (tham khảo) · '+r.lat+', '+r.lon;
 if(r.crs_source==='Bản đồ tham khảo'||r.crs_source?.includes('sửa'))loc.textContent=(r.area?'Mốc khu vực':'Vĩ độ, kinh độ')+' · '+r.crs_source+' · '+r.lat+', '+r.lon;
 if(sea()){
   while(loc.nextSibling)loc.nextSibling.remove();
   loc.insertAdjacentHTML('afterend','<p><b>VN-2000</b><br>'+esc(r.dms)+'</p><p>'+esc(r.note)+'</p><a target="_blank" rel="noopener" href="'+esc(r.urls[0])+'">TT 33/2024 · Trang PDF '+r.page+' ↗</a><p>'+(r.record?'Liên quan hồ sơ #'+r.record:'Lớp đối chiếu riêng')+'</p>');
 }else if(r.pdf_id){
   let ref=marine.find(m=>m.id===r.pdf_id);
   loc.insertAdjacentHTML('afterend','<p class="muted">TT 33/2024 · Số '+ref.id+' · '+esc(ref.name)+'<br>VN-2000 · '+esc(ref.dms)+(r.alt_lat?'<br>Điểm đối chiếu WGS84 · '+r.alt_lat+', '+r.alt_lon:'')+'</p>')
 }else if(r.vn_lat)loc.insertAdjacentHTML('afterend','<small>VN-2000 gốc · '+r.vn_lat+', '+r.vn_lon+'</small>');
 let copy=document.createElement('button');copy.textContent='Sao chép tọa độ';copy.onclick=async()=>{try{await navigator.clipboard.writeText((r.area?'Mốc khu vực · ':'')+r.lat+', '+r.lon);tell('Đã sao chép')}catch{tell('Hãy chọn tọa độ để sao chép')}};loc.after(copy);
 $('close').onclick=()=>{closeCard();draw()};if(!sea())$('edit').onclick=()=>edit(r)
}
function dialog(title,body){modal.innerHTML='<button class="x" aria-label="Đóng">×</button><h2>'+title+'</h2>'+body;modal.querySelector('.x').onclick=()=>modal.close();modal.showModal()}
function edit(r){
 const fields={name:'Tên',ward:'Xã, phường (ngăn bằng dấu / có khoảng trắng hai bên)',river:'Sông hoặc vùng',lat:'Vĩ độ',lon:'Kinh độ',ha:'Diện tích (ha)',pop:'Dân số (người)',tour:'Du lịch',fish:'Thủy sản',note:'Ghi chú, thời điểm và căn cứ'};
 dialog('Hiệu chỉnh #'+idstr(r),'<p>Chỉ lưu trên trình duyệt này. Xuất dữ liệu để chuyển sang máy khác hoặc cập nhật GitHub.</p><form>'+Object.entries(fields).map(([k,v])=>'<label>'+v+'<input name="'+k+'" '+({lat:'required type=number step=any min=9 max=11',lon:'required type=number step=any min=105 max=107',ha:'type=number min=0 step=any',pop:'type=number min=0',name:'required',river:'required'}[k]||'')+' value="'+esc(r[k])+'"></label>').join('')+'<label><input type=checkbox name=area '+(r.area?'checked':'')+'> Chỉ là mốc khu vực</label><label>Liên kết nguồn, mỗi dòng một URL<textarea rows=4 name=urls>'+esc(r.urls.join('\n'))+'</textarea></label><button class="gold">Lưu trên máy</button></form>');
 modal.querySelector('form').onsubmit=e=>{
 e.preventDefault();let data=Object.fromEntries(new FormData(e.target));data.area=!!data.area;
 for(let k of ['lat','lon','ha','pop'])data[k]=data[k]===''?null:+data[k];
 data.urls=data.urls.split(/\s+/).filter(Boolean);
 if(data.urls.some(url=>!/^https?:\/\//i.test(url)||!URL.canParse(url)))return alert('Hãy kiểm tra liên kết nguồn.');
 edits[r.id]={...r,...data};
 if(data.lat!==r.lat||data.lon!==r.lon)edits[r.id].crs_source='Bản sửa WGS84';let saved=true;try{localStorage.setItem(key,JSON.stringify(edits))}catch{saved=false}
 modal.close();$('river').innerHTML='<option value="">Tất cả sông</option>';options('river',all.map(x=>(edits[x.id]||x).river));$('q').value=$('status').value='';init();reset();openCard(edits[r.id]);tell(saved?'Đã lưu trên trình duyệt':'Chỉ lưu trong phiên này. Hãy xuất ngay.')
 }}
$('info').onclick=()=>dialog('Phạm vi rà soát','<p><a href="'+inventory[0].urls[1]+'" target="_blank" rel="noopener">Báo Vĩnh Long</a> ghi nhận 77 cồn tự nhiên ở 33 xã, phường. Chưa có phụ lục để đối chiếu từng tên. Các mã trên bản đồ do dự án đặt. Một số tên có thể trùng, đã liền bờ hoặc nằm ngoài danh mục.</p><p>Điểm tròn lấy từ danh mục địa danh hoặc bản đồ tham khảo. Ký hiệu màu cam chỉ mốc lân cận. Trong lớp 77 cồn, số trên bản đồ trùng mã hồ sơ kể cả khi lọc. Đường nối chỉ vị trí gốc khi nhãn được dời để tránh chồng lấn. Trong lớp biển, vòng tròn đậm đếm số điểm trong cụm.</p><p>Đối chiếu tên xã theo địa giới 2025 của Template. Bản đồ đã giản lược. Ba tỉnh cũ Bến Tre, Trà Vinh và Vĩnh Long nay cùng thuộc tỉnh Vĩnh Long. Tọa độ VN-2000 được chuyển sang WGS84 theo EPSG:6960. Ngoài khơi chỉ dùng tham khảo. Lớp địa danh biển có 56 mục riêng từ Thông tư 33/2024, gồm cả Cửa Định An chung với Sóc Trăng cũ. Không dùng để dẫn đường hay xác định ranh đất.</p><p>Điểm thủy sản gồm nuôi lồng bè, nuôi cá tra và hợp tác xã. Lớp di tích và thủy sản chỉ bao phủ một phần tỉnh. Trường trống nghĩa là chưa rõ.</p><p>Long Ngo phát triển · <a href="https://github.com/netzerolabs/77con" target="_blank" rel="noopener">Mã nguồn và phương pháp</a> · <a href="https://netzerolabs.github.io/Template/gallery.html" target="_blank" rel="noopener">Bộ mẫu WebGIS</a></p>');
function download(name,content,type){
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([content],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}
$('output').onclick=()=>{
 dialog('Xuất dữ liệu','<p>Bộ lọc đang chọn '+rows.length+' hồ sơ. GeoJSON chỉ đặt hình học cho điểm địa danh. Mốc khu vực lưu ở thuộc tính riêng, với hình học trống.</p><div class="flex"><button id="geo">GeoJSON</button><button id="csv">CSV cho Excel</button></div><p>Để cập nhật kho mã, tải toàn bộ 77 hồ sơ và thay tệp data.js trên GitHub sau khi kiểm tra.</p><button id="js">Tải data.js · 77 hồ sơ</button>');
 if(sea()){ $('js').previousElementSibling.remove();$('js').hidden=true }
 let data=rows.map(({lat,lon,area,urls,...r})=>({...r,area,lat:area?null:lat,lon:area?null:lon,ref_lat:area?lat:null,ref_lon:area?lon:null,urls:urls.join(' ')}));
 $('geo').onclick=()=>download(sea()?'VinhLong-bien.geojson':'77con.geojson',JSON.stringify({type:'FeatureCollection',features:data.map(r=>({type:'Feature',properties:r,geometry:r.area?null:{type:'Point',coordinates:[r.lon,r.lat]}}))},null,2),'application/geo+json');
 $('csv').onclick=()=>{let cols=[...new Set(data.flatMap(Object.keys))];let quote=x=>'"'+String(x??'').replace(/^(\s*[=@+\-])/,"'$1").replaceAll('"','""')+'"';download(sea()?'VinhLong-bien.csv':'77con.csv','\ufeff'+[cols,...data.map(r=>cols.map(k=>r[k]))].map(row=>row.map(quote).join(',')).join('\r\n'),'text/csv;charset=utf-8')};
 $('js').onclick=()=>download('data.js','const inventory = '+JSON.stringify(all,null,2)+';\nconst marine = '+JSON.stringify(marine,null,2)+';\n','text/javascript')
};
$('river').innerHTML='<option value="">Tất cả sông</option>';options('river',inventory.map(r=>(edits[r.id]||r).river));
init();new ResizeObserver(resize).observe(c);
