import Image from "next/image";
import type { ReactNode } from "react";

// Illustrative chapter covers, not quantitative teaching diagrams.
// Each chapter gets its own concept, palette and visual composition.
type Cover = { topic: string; bg: string; ink: string; accent: string; secondary: string; art: string; layout?: "side" | "center" | "top" };
const cover = (topic:string,bg:string,ink:string,accent:string,secondary:string,art:string,layout:Cover["layout"]="top"):Cover => ({topic,bg,ink,accent,secondary,art,layout});
const C:Record<string,Cover> = {
  "atomic-structure": cover("Quantum mechanics · orbitals","#101c3b","#f3f7ff","#72d9ff","#bd9cff","atomic","side"),
  "mole-concept": cover("Chemical quantities · stoichiometry","#f3ead9","#352c1e","#a36124","#476e75","balance"),
  "redox-reactions": cover("Oxidation states · electron transfer","#30202c","#fff5f1","#ff946c","#78d8ed","redox","center"),
  "chemical-equilibrium": cover("Mass action · equilibrium constants","#123c34","#f0fff8","#87e8af","#f3d17d","equilibrium"),
  "thermodynamics": cover("Energy · entropy · spontaneity","#431d17","#fff4e5","#ffae63","#ff6b54","thermal","side"),
  "electrochemistry": cover("Galvanic cells · electrolysis","#102c3b","#f0fcff","#6fdbe9","#ffba76","cell"),
  "chemical-kinetics": cover("Rate laws · reaction mechanisms","#efe7f8","#2d2345","#7950b2","#ba5275","kinetics"),
  "solutions": cover("Vapour pressure · colligative properties","#dcecf6","#183c57","#287eaa","#d47145","solution","side"),
  "states-of-matter": cover("Ideal and real gases · molecular motion","#1e2945","#f4f7ff","#e2b8ff","#72d8fb","gas"),
  "solid-state": cover("Crystal lattices · unit cells","#242b36","#f8f7f2","#f3c775","#93bccb","lattice","side"),
  "surface-chemistry": cover("Adsorption · catalysis · colloids","#e0eee0","#244335","#45866a","#c46b35","surface"),
  "haloalkanes-haloarenes": cover("Substitution · elimination","#19483e","#f4fff7","#9fe5b0","#f4c77c","halo","center"),
  "elimination-reactions": cover("E1 · E2 · regioselectivity","#fbebd5","#4e2a20","#bf6831","#5e827f","elimination"),
  "goc": cover("Electronic effects · resonance","#25213f","#f5f0ff","#b6a4ff","#ffc18c","goc","side"),
  "general-organic-chemistry": cover("Electronic effects · resonance","#25213f","#f5f0ff","#b6a4ff","#ffc18c","goc","side"),
  "organic-complete-course": cover("Foundations · synthesis · mechanisms","#22323e","#f7fbff","#f2c779","#7ccedb","goc"),
  "isomerism": cover("Structure · configuration · stereochemistry","#eaddeb","#422847","#965a9b","#287f83","mirror"),
  "aldehydes-ketones": cover("Carbonyl reactions · carboxylic acids","#4a2028","#fff1e9","#ffad94","#f8d48f","carbonyl","side"),
  "alcohols-phenols-ethers": cover("Hydroxyl chemistry · ether cleavage","#f2e8d6","#423728","#a86835","#337e77","alcohol"),
  "amines": cover("Basicity · diazotisation","#252947","#f3f1ff","#aebeff","#ffb9dc","amine","side"),
  "hydrocarbons": cover("Conformations · radical chemistry","#2b3823","#f8f9e7","#d7e897","#e9b875","alkane"),
  "hydrocarbons-alkanes": cover("Conformations · radical chemistry","#2b3823","#f8f9e7","#d7e897","#e9b875","alkane"),
  "hydrocarbons-alkenes": cover("Addition · stereoselectivity","#ddf1ea","#18473a","#267f69","#c2783a","alkene","side"),
  "hydrocarbons-alkynes": cover("Triple bonds · acidity · reduction","#28213f","#f7f1ff","#d1a9ff","#88d9e7","alkyne","center"),
  "hydrocarbons-aromatic": cover("Electrophilic · nucleophilic substitution","#41212e","#fff2ed","#ef9b95","#f2cc83","aromatic"),
  "biomolecules": cover("Proteins · carbohydrates · nucleic acids","#143b4c","#efffff","#7ce1d9","#eaa5e3","dna","side"),
  "purification-characterisation": cover("Distillation · chromatography","#edf0e5","#303e36","#4d8267","#c16c4b","chromatography"),
  "polymers": cover("Chain growth · step growth","#293b3d","#f5fff9","#a0e6cf","#f0b4ad","polymer"),
  "chemistry-in-everyday-life": cover("Therapeutics · cleansing agents","#f7e3e4","#512b3c","#bc5777","#277c8a","capsule","side"),
  "periodic-table": cover("Periodic law · chemical trends","#1c2b43","#f5f9ff","#8ac7ff","#ffc884","periodic"),
  "chemical-bonding": cover("Molecular geometry · orbital theory","#e6eaf7","#282e57","#5d6eba","#bc6c89","bonding","side"),
  "general-inorganic-chemistry": cover("Structure · reactivity · periodicity","#263c3c","#f3fffc","#b7ddc8","#e8c77b","hydrolysis"),
  "hydrolysis": cover("Aqueous cleavage · salt equilibria","#dceef4","#214254","#317fa4","#d08752","hydrolysis"),
  "coordination-compounds": cover("Ligands · crystal fields · isomerism","#352146","#fff2ff","#d7aaff","#75e4c8","coordination","side"),
  "p-block-elements": cover("Main-group structures · reactivity","#f2e7d8","#4b3325","#b77735","#5b777c","pblock"),
  "d-and-f-block-elements": cover("Transition metals · oxidation states","#3d2527","#fff2df","#f6ba78","#bd9eff","dblock"),
  "d-block-elements": cover("Transition metals · oxidation states","#3d2527","#fff2df","#f6ba78","#bd9eff","dblock"),
  "hydrogen": cover("Hydrides · water · hydrogen bonding","#e2f2fb","#1c4566","#347fbb","#c87d47","hydrogen","center"),
  "s-block-elements": cover("Alkali and alkaline-earth metals","#37291a","#fff2d7","#f8ce6e","#a0ded0","flame"),
  "f-block-elements": cover("Lanthanoids · actinoids","#203148","#eff7ff","#86bcff","#d7adff","fblock"),
  "metallurgy": cover("Ore enrichment · extraction · refining","#3c2920","#fff0da","#ffb568","#a6c6d2","metallurgy","side"),
  "qualitative-analysis": cover("Cation groups · anion tests","#e4eee8","#263e3c","#377d80","#b45e76","tubes"),
  "environmental-chemistry": cover("Atmosphere · water · green chemistry","#143b30","#f0fff3","#9de8a1","#89d4ef","earth","side"),
};
C["carbonyls"]=C["aldehydes-ketones"];
const list = (n:number) => Array.from({length:n},(_,i)=>i);
function hex(x:number,y:number,r:number) {return list(6).map(i=>{const a=Math.PI*i/3;return [x+r*Math.cos(a),y+r*Math.sin(a)].join(",");}).join(" ");}
function Art({c}:{c:Cover}) {
  const a=c.accent,b=c.secondary,ink=c.ink;
  const atom=(x:number,y:number,r:number,col=a)=><circle cx={x} cy={y} r={r} fill={col} stroke={ink} strokeWidth=".7"/>;
  const txt=(x:number,y:number,t:string,col=ink,size=18)=><text x={x} y={y} fill={col} stroke="none" textAnchor="middle" fontSize={size} fontFamily="system-ui, sans-serif" fontWeight="600">{t}</text>;
  const ring=(x:number,y:number,r:number,col=a)=><g stroke={col}><polygon points={hex(x,y,r)} fill="none"/><circle cx={x} cy={y} r={r*.53} strokeWidth="1.5"/></g>;
  const arrow=(x:number,y:number,x2:number,y2:number,col=a)=>{const angle=Math.atan2(y2-y,x2-x);return <g stroke={col}><path d={"M"+x+" "+y+"L"+x2+" "+y2}/><path d={"M"+(x2-10*Math.cos(angle-.55))+" "+(y2-10*Math.sin(angle-.55))+"L"+x2+" "+y2+"L"+(x2-10*Math.cos(angle+.55))+" "+(y2-10*Math.sin(angle+.55))}/></g>;};
  let art:ReactNode;
  switch(c.art){
    case "atomic": art=<><circle cx="180" cy="95" r="75" fill={a} opacity=".08"/>{[0,60,120].map(t=><ellipse key={t} cx="180" cy="95" rx="132" ry="37" transform={"rotate("+t+" 180 95)"} stroke={t===60?b:a} opacity=".85" strokeWidth="1.6"/>)}{atom(180,95,13,b)}{atom(294,113,5,a)}{atom(127,29,5,b)}{atom(128,158,5,a)}{txt(180,100,"+",c.bg,15)}</>;break;
    case "balance": art=<><path d="M180 28v123m-49 0h98M65 55h230M65 55l-42 75h84zM295 55l-42 75h84z" stroke={a} strokeWidth="3"/>{atom(180,55,7,b)}<rect x="43" y="91" width="44" height="34" rx="4" fill={b} opacity=".22"/>{txt(65,114,"g",b,22)}{[276,295,314].map((x,i)=><circle key={x} cx={x} cy={113-i%2*12} r="8" fill={a} opacity=".8"/>)}{txt(180,177,"n = m / M",ink,18)}</>;break;
    case "redox": art=<>{[80,280].map((x,i)=><g key={x}><circle cx={x} cy="92" r="49" fill={i?b:a} opacity=".16"/><circle cx={x} cy="92" r="40" stroke={i?b:a} strokeWidth="2"/>{txt(x,100,i?"Red":"Ox",i?b:a,24)}</g>)}{arrow(126,80,231,80,a)}{arrow(231,109,126,109,b)}{txt(180,67,"e⁻",ink,23)}{txt(180,162,"electron transfer",ink,13)}</>;break;
    case "equilibrium": art=<><path d="M47 155V32m0 123h271" stroke={ink} opacity=".6"/><path d="M55 45C104 50 115 112 174 114S258 114 310 114" stroke={a} strokeWidth="4"/><path d="M55 145C106 140 117 71 174 70S258 70 310 70" stroke={b} strokeWidth="4"/><path d="M175 39v116" stroke={ink} opacity=".3" strokeDasharray="4 5"/>{txt(248,43,"equilibrium",ink,13)}{txt(179,183,"A ⇌ B",ink,22)}</>;break;
    case "thermal": art=<><path d="M58 145V32m0 113h242" stroke={ink} opacity=".6"/><path d="M65 125h48L164 50h46l65 53h30" stroke={a} strokeWidth="4"/><path d="M164 50v75M210 50v53" stroke={b} strokeDasharray="3 5"/>{arrow(149,121,149,53,b)}{txt(229,41,"energy",a,14)}{txt(180,175,"ΔG = ΔH − TΔS",ink,19)}</>;break;
    case "cell": art=<>{[91,269].map((x,i)=><g key={x}><path d={"M"+(x-50)+" 55v88q50 19 100 0V55"} stroke={ink} opacity=".8"/><path d={"M"+(x-48)+" 98h96v44q-48 17-96 0z"} fill={i?b:a} opacity=".3" stroke="none"/><rect x={x-8} y="37" width="16" height="96" rx="2" fill={i?b:a}/>{txt(x,174,i?"Cu":"Zn",ink,18)}</g>)}<path d="M91 37V20H269v17" stroke={a}/><circle cx="180" cy="20" r="15" fill={c.bg}/>{txt(180,25,"V",ink,14)}<path d="M140 111V75q40-32 80 0v36" stroke={b} strokeWidth="5"/>{arrow(120,20,155,20,b)}</>;break;
    case "kinetics": art=<><path d="M39 157V27m0 130h278" stroke={ink} opacity=".55"/>{[0,1,2].map(i=><path key={i} d={list(40).map(j=>{const t=j/39;return (j?"L":"M")+(43+265*t).toFixed(1)+" "+(153-115*Math.exp(-(1.6+i*1.5)*t)).toFixed(1);}).join(" ")} stroke={i===1?b:a} opacity={i===2?.48:1} strokeWidth="3"/>)}{txt(180,182,"rate = k[A]ⁿ",ink,18)}{txt(270,36,"[A] vs t",ink,12)}</>;break;
    case "solution": art=<><rect x="64" y="43" width="232" height="111" rx="12" stroke={a} strokeWidth="2"/><rect x="66" y="83" width="228" height="69" rx="8" fill={a} opacity=".12" stroke="none"/><path d="M180 43v111" stroke={b} strokeWidth="3" strokeDasharray="3 5"/>{list(16).map(i=><circle key={i} cx={80+(i*53)%203} cy={94+(i*29)%45} r={i%4===0?5:2.7} fill={i%4===0?b:a} opacity=".7" stroke="none"/>)}{arrow(138,65,219,65,a)}{txt(180,181,"π = iCRT",ink,19)}</>;break;
    case "gas": art=<><rect x="44" y="24" width="272" height="143" rx="9" stroke={a} opacity=".6"/>{list(18).map(i=>{const x=61+(i*73)%237,y=40+(i*43)%113;return <g key={i}><circle cx={x} cy={y} r={5+i%3} fill={i%3?b:a} opacity=".8" stroke="none"/><path d={"M"+(x-12)+" "+(y+8)+"l-8 5"} stroke={i%3?b:a} opacity=".45"/></g>;})}{txt(180,187,"PV = nRT",ink,17)}</>;break;
    case "lattice": art=<><path d="M180 19 292 62 292 143 180 185 68 143 68 62Z M180 19v81m112-38-112 38-112-38m112 38v85m-112-42 112-43 112 43" stroke={a} strokeWidth="2"/><path d="M68 62l112 42 112-42m-224 81 112-43 112 43" stroke={b} strokeDasharray="4 5" opacity=".7"/>{[[180,19],[292,62],[292,143],[180,185],[68,143],[68,62],[180,100]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r={i===6?11:7} fill={i===6?b:a} stroke="none"/>)}</>;break;
    case "surface": art=<><g stroke={a}>{list(5).flatMap(i=>list(8).map(j=><circle key={i+"-"+j} cx={38+j*40+(i%2)*12} cy={115+i*13} r="9" fill={a} opacity={.16+i*.1}/>))}</g>{[70,151,236,292].map((x,i)=><g key={x}>{atom(x,83-i%2*14,8,b)}<path d={"M"+x+" "+(53-i%2*14)+"v18"} stroke={b} strokeDasharray="3 4"/></g>)}{txt(180,29,"adsorption",ink,18)}</>;break;
    case "halo": art=<>{ring(80,92,43)}<path d="M123 92h49" stroke={a}/>{txt(190,99,"Cl",b,26)}{arrow(215,92,273,92,b)}{txt(300,99,"Nu",a,24)}{txt(180,157,"C–X  →  C–Nu",ink,18)}</>;break;
    case "elimination": art=<><path d="M42 100l55-32 56 32M97 68v-28m56 60v38" stroke={a} strokeWidth="3"/>{txt(97,31,"H",b,18)}{txt(153,158,"X",a,20)}{arrow(178,93,231,93,b)}<path d="M241 105l37-30 42 30m-40-23 39 30" stroke={a} strokeWidth="3"/>{txt(180,185,"− HX",ink,18)}</>;break;
    case "goc": art=<>{ring(89,92,47)}<path d="M136 92h37" stroke={a} strokeWidth="2"/>{txt(191,99,"O⁻",b,24)}{arrow(218,72,300,72,b)}{arrow(300,112,218,112,a)}{txt(180,170,"−I   +M   π",ink,23)}</>;break;
    case "mirror": art=<><path d="M180 20v147" stroke={b} strokeDasharray="4 5"/>{[100,260].map((x,i)=><g key={x}><path d={"M"+x+" 85l"+(i?-43:43)+" -42m"+(i?43:-43)+" 42l"+(i?43:-43)+" -42"} stroke={a}/><path d={"M"+x+" 85l"+(i?-35:35)+" 62 "+(i?-16:16)+" -12Z"} fill={a} stroke="none"/><path d={"M"+x+" 85l"+(i?45:-45)+" 45"} stroke={b} strokeDasharray="4 5"/>{txt(x,78,"C*",ink,17)}</g>)}{txt(100,175,"isomer A",a,15)}{txt(260,175,"mirror image",b,15)}</>;break;
    case "carbonyl": art=<><path d="M179 73l-60 65m60-65 60 65M172 66V26m14 40V26" stroke={a} strokeWidth="3"/>{txt(180,18,"O",b,24)}{txt(180,90,"C",ink,24)}{txt(102,158,"R",ink,22)}{txt(258,158,"R′",ink,22)}{txt(209,78,"δ+",b,15)}</>;break;
    case "alcohol": art=<>{ring(102,88,47)}<path d="M149 88h47" stroke={a}/>{txt(225,95,"OH",b,26)}<path d="M200 145h30m30 0h30" stroke={a}/>{txt(186,151,"R",ink,18)}{txt(245,151,"O",b,20)}{txt(303,151,"R′",ink,18)}</>;break;
    case "amine": art=<><path d="M180 83 110 137m70-54 70 54M180 83v63" stroke={a} strokeWidth="3"/>{txt(180,78,"N",b,32)}{atom(168,30,4,a)}{atom(192,30,4,a)}{txt(95,157,"R",ink,20)}{txt(180,172,"H",ink,20)}{txt(265,157,"H",ink,20)}</>;break;
    case "alkane": art=<>{[90,270].map((x,i)=><g key={x}><circle cx={x} cy="92" r="28" stroke={a} strokeWidth="2"/>{list(3).map(j=>{const t=j*2*Math.PI/3-Math.PI/2;return <path key={j} d={"M"+x+" 92l"+(52*Math.cos(t))+" "+(52*Math.sin(t))} stroke={a} strokeWidth="2.5"/>;})}{list(3).map(j=>{const t=j*2*Math.PI/3-Math.PI/2+(i?0:Math.PI/3);return <path key={j} d={"M"+(x+28*Math.cos(t))+" "+(92+28*Math.sin(t))+"l"+(25*Math.cos(t))+" "+(25*Math.sin(t))} stroke={b} strokeWidth="2.5"/>;})}{atom(x,92,3,a)}</g>)}{txt(90,172,"staggered",ink,14)}{txt(270,172,"eclipsed",ink,14)}</>;break;
    case "alkene": art=<><path d="M115 87h130m-130 11h130M115 92l-53-48m53 48-53 48m183-48 53-48m-53 48 53 48" stroke={a} strokeWidth="3"/>{[115,245].map(x=><g key={x}><ellipse cx={x} cy="53" rx="25" ry="29" fill={b} opacity=".22"/><ellipse cx={x} cy="135" rx="25" ry="29" fill={b} opacity=".22"/>{txt(x,98,"C",ink,19)}</g>)}{txt(180,180,"σ + π",ink,20)}</>;break;
    case "alkyne": art=<><path d="M45 94h75m120 0h75M120 85h120m-120 9h120m-120 9h120" stroke={a} strokeWidth="3"/>{[120,240].map(x=><g key={x}>{txt(x,78,"C",ink,19)}<ellipse cx={x} cy="94" rx="31" ry="58" fill={b} opacity=".18" stroke={b}/></g>)}{txt(180,180,"σ + 2π",ink,20)}</>;break;
    case "aromatic": art=<>{ring(168,96,62)}<path d="M230 96h37" stroke={a}/>{txt(288,102,"E",b,25)}{arrow(288,55,225,62,b)}{txt(60,48,"E⁺",b,24)}{txt(180,186,"aromatic substitution",ink,14)}</>;break;
    case "dna": art=<>{[0,1].map(k=><path key={k} d={list(80).map(i=>{const t=i/79;return(i?"L":"M")+(32+296*t).toFixed(1)+" "+(95+(k?1:-1)*54*Math.sin(t*Math.PI*3)).toFixed(1);}).join(" ")} stroke={k?a:b} strokeWidth="5"/>)}{list(17).map(i=>{const t=i/16,x=32+296*t,y=54*Math.sin(t*Math.PI*3);return <line key={i} x1={x} x2={x} y1={95-y} y2={95+y} stroke={ink} opacity=".55" strokeWidth="2.5"/>;})}</>;break;
    case "chromatography": art=<><rect x="48" y="29" width="117" height="130" rx="5" stroke={a}/><path d="M58 139h97M58 51h97" stroke={ink} strokeDasharray="3 4" opacity=".7"/>{[[76,115],[105,86],[138,63],[105,123]].map(([x,y],i)=><ellipse key={i} cx={x} cy={y} rx="8" ry="5" fill={i%2?a:b}/>)}<path d="M192 154V35m0 119h140M195 151l30-5 12-85 10 86 22-5 13-64 11 67 36 6" stroke={b} strokeWidth="2.5"/>{txt(106,180,"TLC",ink,14)}{txt(262,180,"chromatogram",ink,13)}</>;break;
    case "polymer": art=<>{list(9).map(i=>{const x=30+i*37,y=90+(i%2?28:-28);return <g key={i}>{i<8&&<line x1={x} y1={y} x2={x+37} y2={90+(i%2?-28:28)} stroke={a} strokeWidth="3"/>}{atom(x,y,11,i%3===0?b:a)}{i%2===0&&<path d={"M"+x+" "+(y-12)+"v-25"} stroke={b}/>}</g>;})}{txt(180,168,"[ –CH₂–CH₂– ]ₙ",ink,21)}</>;break;
    case "capsule": art=<><g transform="rotate(-30 180 95)"><rect x="72" y="53" width="216" height="84" rx="42" fill={a} opacity=".85" stroke="none"/><path d="M180 53h66a42 42 0 0 1 0 84h-66z" fill={b} stroke="none"/><path d="M93 77h65" stroke="#fff" opacity=".65" strokeWidth="4"/></g>{[47,302,323].map((x,i)=><circle key={x} cx={x} cy={132-i*42} r={8+i*3} stroke={b} opacity=".65"/>)}</>;break;
    case "periodic": art=<>{list(18).flatMap(col=>list(7).filter(row=>row===0?col===0||col===17:row<3?col<2||col>11:true).map(row=><rect key={col+"-"+row} x={24+col*17.5} y={21+row*18} width="14" height="15" rx="2" fill={col<2?b:col>11?a:ink} opacity={col<2||col>11?.8:.32} stroke="none"/>))}{arrow(37,165,310,165,b)}</>;break;
    case "bonding": art=<><path d="M180 88 90 34m90 54 90-54" stroke={a} strokeWidth="3"/><path d="M180 88l76 60-19 13z" fill={b} stroke="none"/><path d="M180 88l-76 60" stroke={b} strokeDasharray="4 4" strokeWidth="3"/>{atom(180,88,15,b)}{[[90,34],[270,34],[256,148],[104,148]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r="11" fill={a} opacity=".8"/> )}</>;break;
    case "hydrolysis": art=<><path d="M87 22C62 58 34 83 34 116a53 53 0 0 0 106 0c0-33-28-58-53-94z" fill={a} opacity=".21" stroke={a} strokeWidth="2"/>{txt(87,122,"H₂O",a,21)}{arrow(153,92,213,92,b)}{txt(270,77,"H₃O⁺",ink,21)}{txt(270,122,"OH⁻",b,21)}</>;break;
    case "coordination": art=<><path d="M180 93 180 18m0 75v75m0-75-102-37m102 37 102 37m-102-37 102-37m-102 37-102 37" stroke={a} strokeWidth="2.5"/><path d="M180 18 282 56 282 130 180 168 78 130 78 56z" stroke={b} opacity=".5" strokeDasharray="4 5"/>{atom(180,93,23,b)}{txt(180,100,"M",c.bg,19)}{[[180,18],[180,168],[78,56],[282,56],[78,130],[282,130]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r="11" fill={a} stroke="none"/>)}</>;break;
    case "pblock": art=<>{["B","C","N","O","F","Ne"].map((s,i)=><g key={s}><rect x={27+i*52} y={40+i%2*18} width="44" height="51" rx="5" fill={i%2?b:a} opacity=".23"/>{txt(49+i*52,72+i%2*18,s,ink,21)}{txt(49+i*52,122,String(i+13),a,13)}</g>)}{txt(180,174,"groups 13–18",ink,18)}</>;break;
    case "dblock": art=<>{["Mn","Fe","Co","Ni","Cu"].map((s,i)=><g key={s}><rect x={26+i*65} y="43" width="54" height="76" rx="5" fill={i%2?a:b} opacity=".18"/>{txt(53+i*65,80,s,i%2?a:b,22)}{txt(53+i*65,103,String(25+i),ink,12)}</g>)}<path d="M30 145h300" stroke={a}/>{txt(180,173,"3d transition series",ink,16)}</>;break;
    case "hydrogen": art=<><circle cx="111" cy="86" r="58" fill={a} opacity=".16" stroke={a}/><circle cx="249" cy="86" r="58" fill={a} opacity=".16" stroke={a}/><ellipse cx="180" cy="86" rx="77" ry="25" fill={b} opacity=".19" stroke={b}/>{atom(111,86,14,a)}{atom(249,86,14,a)}{txt(111,92,"H",c.bg,15)}{txt(249,92,"H",c.bg,15)}{txt(180,174,"H–H",ink,25)}</>;break;
    case "flame": art=<>{[a,b,"#ec9870","#ce9bf6"].map((col,i)=><g key={i} transform={"translate("+(50+i*85)+" 0)"}><path d="M0 140C-34 107 15 93 -6 32C32 78 42 123 0 140z" fill={col} opacity=".72" stroke="none"/><path d="M0 136q-17-15 2-52 20 36-2 52z" fill="#fff5db" opacity=".62" stroke="none"/>{txt(0,171,["Li","Na","K","Ca"][i],ink,15)}</g>)}</>;break;
    case "fblock": art=<>{list(7).map(i=><g key={i} transform={"rotate("+(i*360/7)+" 180 94)"}><ellipse cx="180" cy="52" rx="16" ry="42" fill={i%2?a:b} opacity=".32" stroke={i%2?a:b}/></g>)}<circle cx="180" cy="94" r="14" fill={a}/>{txt(180,101,"f",c.bg,18)}{txt(180,185,"4f · 5f",ink,18)}</>;break;
    case "metallurgy": art=<><path d="M68 28h98l-13 43 33 63-22 23H70l-22-23 33-63z" fill={a} opacity=".16" stroke={a} strokeWidth="2"/><path d="M77 115q38-20 80 0l12 29H62z" fill={a} opacity=".72"/>{arrow(191,101,243,101,b)}<path d="M246 112l21-35h62l16 35-20 26h-64z" fill={b} opacity=".65" stroke={b}/>{txt(116,181,"ore",ink,16)}{txt(292,181,"metal",ink,16)}</>;break;
    case "tubes": art=<>{[58,139,220,301].map((x,i)=><g key={x}><path d={"M"+(x-21)+" 25v113a21 21 0 0 0 42 0V25"} stroke={ink} strokeWidth="2"/><path d={"M"+(x-19)+" 86h38v52a19 19 0 0 1-38 0z"} fill={[a,b,"#c39a40","#577fbd"][i]} opacity=".58" stroke="none"/><ellipse cx={x} cy="25" rx="24" ry="5" stroke={ink}/>{list(5).map(j=><circle key={j} cx={x-12+j*6} cy={140+j%2*6} r="3" fill={ink} opacity=".6"/> )}</g>)}</>;break;
    case "earth": art=<><circle cx="180" cy="99" r="71" fill={b} opacity=".16" stroke={b} strokeWidth="2"/><ellipse cx="180" cy="99" rx="31" ry="71" stroke={b} opacity=".6"/><path d="M112 82h136m-136 35h136m-68-89v142" stroke={b} opacity=".5"/><path d="M157 49q43 3 46 23l-26 20 7 31-24 17-17-35-28-12 13-27zM215 114l30 8-8 26-25 11z" fill={a} stroke="none"/><path d="M91 78q-21-21 3-46m175 69q26 24 5 53" stroke={a} strokeWidth="2"/>{txt(180,190,"atmosphere · biosphere",ink,13)}</>;break;
    default: art=<>{ring(133,96,45)}{ring(227,96,45,b)}{txt(180,176,"chemical principles",ink,15)}</>;
  }
  return <svg viewBox="0 0 360 198" fill="none" stroke={a} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{width:"100%",height:"100%",display:"block"}}>{art}</svg>;
}
export default function ChapterPosterArt({id,title}:{id:string;title:string}) {
  const c=C[id]??cover("Concepts · principles · applications","#233344","#f5f8ff","#92d9ee","#f2cd86","fallback");
  const side=c.layout==="side", center=c.layout==="center";
  const heading=side?"clamp(11px, 5.1cqw, 24px)":title.length>45?"clamp(12px, 4.2cqw, 21px)":"clamp(14px, 5.5cqw, 27px)";
  return <div className="relative flex h-full w-full overflow-hidden" style={{containerType:"inline-size",background:c.bg,color:c.ink}}>
    <div aria-hidden className="absolute inset-0 pointer-events-none" style={{background:"radial-gradient(ellipse at 76% 15%, "+c.accent+"25, transparent 70%)"}}/>
    <div aria-hidden className="absolute left-0 top-0 h-full w-[3px]" style={{background:c.accent}}/>
    <div className={"relative flex h-full w-full min-w-0 "+(side?"flex-row items-center":"flex-col")} style={{padding:side?"6% 5%":"4% 5% 5%",gap:side?"2%":"0"}}>
      <div className={"min-h-0 flex items-center justify-center "+(side?"w-[47%] shrink-0 h-full order-2":"flex-1 w-full")} style={center?{margin:"0 auto",width:"84%"}:{}}>
        <Art c={c}/>
      </div>
      <div className={"relative min-w-0 "+(side?"flex-1 order-1":"w-full shrink-0")} style={{textAlign:center?"center":"left",paddingBottom:"1%"}}>
        <div style={{fontFamily:'Georgia, "Times New Roman", serif',fontSize:heading,fontWeight:600,lineHeight:1.08,overflowWrap:"anywhere",textWrap:"balance"}}>{title}</div>
        <div className="mt-1.5" style={{fontFamily:"system-ui, sans-serif",color:c.ink,opacity:.82,fontSize:"clamp(9px, 2.9cqw, 13px)",lineHeight:1.18,textWrap:"pretty"}}>{c.topic}</div>
      </div>
    </div>
  </div>;
}

/** Owner-supplied museum artwork. Only image assets are imported, not demo data. */
const MUSEUM_ART: Record<string,string> = {
  "periodic-table": "ic-01",
  "chemical-bonding": "ic-02",
  "hydrolysis": "ic-03",
  "coordination-compounds": "ic-04",
  "p-block-elements": "ic-05",
  "d-and-f-block-elements": "ic-06",
  "hydrogen": "ic-07",
  "s-block-elements": "ic-08",
  "f-block-elements": "ic-09",
  "metallurgy": "ic-10",
  "qualitative-analysis": "ic-11",
  "environmental-chemistry": "ic-12",
  "haloalkanes-haloarenes": "oc-01",
  "elimination-reactions": "oc-02",
  "general-organic-chemistry": "oc-03",
  "isomerism": "oc-04",
  "aldehydes-ketones": "oc-05",
  "alcohols-phenols-ethers": "oc-06",
  "amines": "oc-07",
  "hydrocarbons-alkanes": "oc-08",
  "hydrocarbons-alkenes": "oc-09",
  "hydrocarbons-alkynes": "oc-10",
  "hydrocarbons-aromatic": "oc-11",
  "biomolecules": "oc-12",
  "purification-characterisation": "oc-13",
  "polymers": "oc-14",
  "chemistry-in-everyday-life": "oc-15",
  "atomic-structure": "pc-01",
  "mole-concept": "pc-02",
  "redox-reactions": "pc-03",
  "chemical-equilibrium": "pc-04",
  "thermodynamics": "pc-05",
  "electrochemistry": "pc-06",
  "chemical-kinetics": "pc-07",
  "solutions": "pc-08",
  "states-of-matter": "pc-09",
  "solid-state": "pc-10",
  "surface-chemistry": "pc-11",
  "goc": "oc-03",
  "carbonyls": "oc-05",
  "hydrocarbons": "oc-08",
  "d-block-elements": "ic-06",
  "general-inorganic-chemistry": "ic-03",
  "mole-concept-course": "pc-02"
};
export function MuseumChapterPoster({id,syllabusId,title}:{id:string;syllabusId:string;title:string}) {
  const plate = MUSEUM_ART[id] ?? MUSEUM_ART[syllabusId];
  const fallback = C[id] ?? C[syllabusId] ?? cover("", "#000000", "#f4f1ea", "#b5b4af", "#799d9b", "fallback");
  return <div className="flex h-full w-full flex-col bg-black text-[#f4f1ea]">
    <div className="relative aspect-video w-full overflow-hidden bg-black">
      {plate ? <Image src={`/images/chapter-museum/${plate}.jpg`} alt="" fill unoptimized sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw" className="object-contain transition-transform duration-500 motion-safe:group-hover:scale-[1.035] motion-reduce:transition-none" /> :
        <div className="absolute inset-[12%]" aria-hidden="true"><Art c={{...fallback,bg:"#000000",ink:"#f4f1ea"}} /></div>}
    </div>
    <div className="flex min-h-[68px] flex-1 items-center justify-center px-4 py-3 text-center sm:min-h-[76px]" style={{background:"linear-gradient(180deg,#000,#060607)"}}>
      <span className="font-display text-[19px] font-medium leading-tight sm:text-[22px]" style={{textWrap:"balance",overflowWrap:"anywhere"}}>{title}</span>
    </div>
  </div>;
}
