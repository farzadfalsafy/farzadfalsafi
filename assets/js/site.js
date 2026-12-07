{
const $=id=>document.getElementById(id);
if($("pipe")){
const s=$("pipe");
const stations=[["Sources","Src"],["Ingest","In"],["Transform","Tx"],["Warehouse","DW"],["Insight","Out"]];
const subs=["APIs, events, apps","Batch and stream","Models and tests","Clean, owned tables","Dashboards and AI"];
const draw=()=>{
  const W=s.clientWidth,H=s.clientHeight,narrow=W<560,ink="#1a0a05",light="#fff";
  const padX=narrow?40:Math.max(70,W*.08),y=H*.5,n=stations.length;
  const xs=stations.map((_,i)=>padX+i*(W-2*padX)/(n-1));
  let g="";
  for(let i=0;i<9;i++){const yy=H*(.12+i*.1);g+=`<line x1="0" x2="${W}" y1="${yy}" y2="${yy}" stroke="${ink}" stroke-opacity=".07"/>`;}
  const srcY=[y-H*.26,y,y+H*.26];
  srcY.forEach((sy,i)=>{g+=`<path d="M-20 ${sy} C ${xs[0]*.5} ${sy}, ${xs[0]*.5} ${y}, ${xs[0]} ${y}" fill="none" stroke="${ink}" stroke-width="${narrow?6:10}" stroke-linecap="round" stroke-opacity="${.35+i*.2}"/>`;});
  g+=`<path id="rt" d="M${xs[0]} ${y} L ${W+20} ${y}" fill="none" stroke="${ink}" stroke-width="${narrow?10:16}" stroke-linecap="round"/>`;
  xs.forEach((x,i)=>{
    const r=narrow?13:22,big=i===n-1;
    g+=`<ellipse cx="${x+4}" cy="${y+r+10}" rx="${r*1.1}" ry="4" fill="${ink}" opacity=".18"/>`;
    g+=`<circle cx="${x}" cy="${y}" r="${big?r*1.5:r}" fill="${big?ink:light}" stroke="${ink}" stroke-width="${narrow?4:6}"/>`;
    if(big)g+=`<circle cx="${x}" cy="${y}" r="${r*.55}" fill="#ff4a1c"/>`;
    const up=i%2===0,ty=up?y-r*1.6-26:y+r*1.6+34;
    g+=`<text x="${x}" y="${ty}" text-anchor="middle" font-family="Sofia Sans Condensed,sans-serif" font-weight="800" font-size="${narrow?16:26}" fill="${ink}">${narrow?stations[i][1]:stations[i][0]}</text>`;
    if(!narrow)g+=`<text x="${x}" y="${ty+20}" text-anchor="middle" font-family="Instrument Sans,sans-serif" font-size="14" fill="${ink}" fill-opacity=".8">${subs[i]}</text>`;
  });
  for(let k=0;k<6;k++){const sz=narrow?7:11;g+=`<rect class="pk" x="${-sz/2}" y="${-sz/2}" width="${sz}" height="${sz}" rx="2" fill="${light}"><animateMotion dur="7s" begin="${-k*7/6}s" repeatCount="indefinite" path="M${xs[0]} ${y} L ${xs[n-1]} ${y}"/></rect>`;}
  s.innerHTML=g;
};
const ro=new ResizeObserver(draw);ro.observe(s);
}
for(const a of document.querySelectorAll("#nav a")){if(location.pathname!=="/"&&a.pathname!=="/"&&location.pathname.startsWith(a.pathname)&&!a.hash)a.classList.add("on");}
}
