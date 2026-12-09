let tehatView='requests';
const sampleLocal=Array.from({length:9},(_,i)=>'Demo tashkilot '+(i+1));
const sampleForeign=['Demo hamkor A','Demo hamkor B'];
const example={
 LocalUsers:43,ForeignUsers:10,LocalList:sampleLocal,ForeignList:sampleForeign,
 Trend:[8,15,12,29,35,49,43].map((n,i)=>({Label:(i+1)+'-h',Local:n,Foreign:[2,5,9,15,19,25,30][i]})),
 Requests:sampleLocal.slice(0,7).map((User,i)=>({User,Partner:sampleForeign[i%2],Documents:i+1,Status:'Faol'})),
 Description:'Bu yerga TEHAT loyihasi haqida ma’lumot kiritiladi.'
};
tehat.innerHTML='<div class="t-kpis"></div><div class="t-grid"><div><section class="t-line"><h2>Foydalanuvchilar dinamikasi</h2><svg viewBox="0 0 320 110" role="img" aria-label="Mahalliy va chet el foydalanuvchilari dinamikasi"></svg></section><section class="t-donut"><h2>Foydalanuvchilar tarkibi</h2><div class="t-composition"><div class="t-wheel"><b></b></div><div class="t-legend"></div></div></section></div><div class="t-center"><strong>TEHAT</strong><div class="t-tabs"><button data-view="all">Barchasi</button><button data-view="requests">So‘rov yuborganlar</button></div><div class="t-table"><table><thead></thead><tbody></tbody></table></div></div><div class="t-about"><header><h2>TEHAT haqida</h2><small>Axborot va izohlar maydoni</small></header><details open><summary>Qisqacha ma’lumot</summary><p></p></details></div></div><div class="t-demo"></div>';
const findTehat=selector=>tehat.querySelector(selector);
for(const button of tehat.querySelectorAll('[data-view]'))button.onclick=()=>{tehatView=button.dataset.view;render()};
function drawTrend(points){
 const svg=findTehat('svg');svg.replaceChildren();
 function shape(name,attrs){const item=document.createElementNS('http://www.w3.org/2000/svg',name);for(const [key,value] of Object.entries(attrs))item.setAttribute(key,value);svg.append(item);return item}
 for(let y=5;y<=85;y+=20)shape('line',{x1:4,x2:316,y1:y,y2:y,stroke:'#e9ebf3'});
 const peak=points.reduce((a,p)=>Math.max(a,p.Local,p.Foreign),1);
 const x=i=>7+304*i/Math.max(1,points.length-1);
 for(const [field,color,width] of [['Foreign','#08a769',2.6],['Local','#444889',3.6]]){
 const xy=points.map((p,i)=>[x(i),85-78*p[field]/peak]);shape('polyline',{points:xy.join(' '),stroke:color,'stroke-width':width,fill:'none'});
 if(field==='Local')for(const [cx,cy] of xy)shape('circle',{cx,cy,r:2.4,fill:color})
 }
 points.forEach((p,i)=>{if(i%Math.max(1,Math.ceil(points.length/8))===0)shape('text',{x:x(i),y:103,'text-anchor':'middle','font-size':8,fill:'#778199'}).textContent=p.Label});
}
function renderTehat(entries,connected){
 const demo=!connected,d=demo?example:(data.tehat.Tehat||{}),total=demo?54:data.tehat.Users;
 const requests=(d.Requests||[]).filter(r=>!r.Date||(r.Date>=from&&r.Date<=to));
 const percent=n=>n==null||!total?'—':(100*n/total).toFixed(1)+'%';
 const values=[['Foydalanuvchilar',total,'● Jami ro‘yxatdan o‘tgan'],['O‘zbek foydalanuvchilari',d.LocalUsers,percent(d.LocalUsers)+' umumiy ulush'],['Chet el foydalanuvchilar',d.ForeignUsers,percent(d.ForeignUsers)+' umumiy ulush'],['So‘rovlar',demo?10:(d.Requests?requests.length:null),'● Faol murojaatlar']];
 findTehat('.t-kpis').innerHTML=values.map(([label,n,note])=>'<article>'+label+'<p><b>'+format(n)+'</b> ta</p><small>'+note+'</small></article>').join('');
 drawTrend(d.Trend||[]);findTehat('.t-wheel b').textContent=format(total);const count=(d.LocalUsers||0)+(d.ForeignUsers||0);findTehat('.t-wheel').style.setProperty('--share',(count?100*d.LocalUsers/count:0)+'%');
 findTehat('.t-legend').innerHTML='<p><i></i>O‘zbek foydalanuvchilar · '+format(d.LocalUsers)+' ta</p><p><i></i>Chet ellik · '+format(d.ForeignUsers)+' ta</p>';
 for(const b of tehat.querySelectorAll('[data-view]'))b.setAttribute('aria-pressed',b.dataset.view===tehatView);
 const all=tehatView==='all',headers=all?['№','Foydalanuvchi','№','Foydalanuvchi']:['№','Foydalanuvchi','Hamkorlar','Almashgan hujjatlar soni','So‘rov holati'];
 findTehat('thead').innerHTML='<tr>'+headers.map(h=>'<th>'+h+'</th>').join('')+'</tr>';const body=findTehat('tbody');body.replaceChildren();
 if(all){const local=d.LocalList||[],foreign=d.ForeignList||[];for(let i=0;i<Math.max(local.length,foreign.length);i++)row(body,[local[i]?i+1:'',local[i]||'',foreign[i]?i+1:'',foreign[i]||''])}
 else requests.forEach((r,i)=>row(body,[i+1,r.User,r.Partner,r.Documents??'',r.Status]));
 if(!body.rows.length)row(body,['—','Ma’lumot yo‘q']);
 findTehat('.t-about p').textContent=d.Description||'Ma’lumot kiritilmagan.';
 findTehat('.t-demo').textContent=demo?'Maket namunasi · TEHAT API ma’lumotlari kutilmoqda.':'';
}
