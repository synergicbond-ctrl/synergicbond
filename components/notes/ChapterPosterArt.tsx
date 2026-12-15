import type { CSSProperties, ReactNode } from "react";

type Motif = "atom" | "balance" | "exchange" | "equilibrium" | "energy" | "cell" | "kinetics" | "solution" | "gas" | "lattice" | "surface" | "ring" | "orbital" | "mirror" | "carbonyl" | "chain" | "helix" | "spectrum" | "capsule" | "periodic" | "coordination" | "furnace" | "flask" | "leaf" | "triple" | "double" | "newman" | "amine" | "elimination" | "halogen" | "wave";
type Poster = [subtitle: string, tone: string, motif: Motif];
const teal = "#10312d", blue = "#102633", violet = "#282039", red = "#381a24", amber = "#30271b", olive = "#292e1b", ink = "#181b28";
const POSTERS: Record<string, Poster> = {
  "atomic-structure": ["Orbitals, quantum numbers & electronic structure", blue, "atom"],
  "mole-concept": ["Stoichiometry, chemical quantities & conservation", amber, "balance"],
  "redox-reactions": ["Oxidation states & electron transfer", red, "exchange"],
  "chemical-equilibrium": ["Mass action, equilibrium constants & perturbations", teal, "equilibrium"],
  "thermodynamics": ["Energy, entropy & spontaneity", red, "energy"],
  "electrochemistry": ["Electrodes, cell potentials & electrolysis", blue, "cell"],
  "chemical-kinetics": ["Rate laws, mechanisms & activation energy", violet, "kinetics"],
  "solutions": ["Concentration, vapour pressure & colligative properties", teal, "solution"],
  "states-of-matter": ["Gases, intermolecular forces & phase behaviour", blue, "gas"],
  "solid-state": ["Crystal lattices, packing & defects", violet, "lattice"],
  "surface-chemistry": ["Adsorption, catalysis & colloids", olive, "surface"],
  "haloalkanes-haloarenes": ["Nucleophilic substitution, elimination & organohalides", teal, "halogen"],
  "elimination-reactions": ["E1, E2, regioselectivity & stereochemistry", teal, "elimination"],
  "goc": ["Electronic effects, resonance & reaction mechanisms", ink, "ring"],
  "general-organic-chemistry": ["Electronic effects, resonance & reaction mechanisms", ink, "ring"],
  "isomerism": ["From fundamental concepts to advanced stereochemistry", ink, "mirror"],
  "aldehydes-ketones": ["Carbonyl chemistry, nucleophilic addition & condensation", red, "carbonyl"],
  "alcohols-phenols-ethers": ["Hydroxyl reactivity, acidity & ether cleavage", amber, "ring"],
  "amines": ["Basicity, diazotisation & nitrogen chemistry", violet, "amine"],
  "hydrocarbons": ["Conformations, radical halogenation & combustion", amber, "newman"],
  "hydrocarbons-alkanes": ["Conformations, radical halogenation & combustion", amber, "newman"],
  "hydrocarbons-alkenes": ["Electrophilic addition, stereoselectivity & ozonolysis", teal, "double"],
  "hydrocarbons-alkynes": ["Triple-bond reactivity, acidity & stereoselective reduction", violet, "triple"],
  "hydrocarbons-aromatic": ["Electrophilic & nucleophilic pathways, directing effects", red, "ring"],
  "biomolecules": ["Carbohydrates, amino acids, proteins & nucleic acids", blue, "helix"],
  "purification-characterisation": ["Distillation, chromatography & quantitative analysis", blue, "spectrum"],
  "polymers": ["Chain growth, step growth & macromolecular architecture", olive, "chain"],
  "chemistry-in-everyday-life": ["Therapeutics, drug targets & cleansing agents", violet, "capsule"],
  "periodic-table": ["Periodic law, electronic configurations & trends", blue, "periodic"],
  "chemical-bonding": ["Molecular geometry, orbitals & bonding theories", violet, "orbital"],
  "general-inorganic-chemistry": ["Structure, periodicity & reactivity", teal, "coordination"],
  "coordination-compounds": ["Ligands, crystal fields, isomerism & stability", violet, "coordination"],
  "p-block-elements": ["Main-group trends, structures & reactions", teal, "periodic"],
  "d-and-f-block-elements": ["Transition metals, oxidation states & complexes", red, "coordination"],
  "hydrogen": ["Hydrides, water & hydrogen bonding", blue, "double"],
  "s-block-elements": ["Alkali and alkaline-earth metals", amber, "periodic"],
  "f-block-elements": ["Lanthanoids, actinoids & electronic structure", violet, "atom"],
  "metallurgy": ["Ore enrichment, extraction & refining", amber, "furnace"],
  "qualitative-analysis": ["Ionic equilibria, group separation & identification", teal, "flask"],
  "environmental-chemistry": ["Air, water, pollutants & sustainable chemistry", olive, "leaf"],
};

const gold = "#d9bd7c";
const seq = (n: number) => Array.from({ length: n }, (_, i) => i);
const point = (cx: number, cy: number, r: number, a: number) => [cx+r*Math.cos(a), cy+r*Math.sin(a)];
const polygon = (cx: number, cy: number, r: number, sides: number, angle=0) =>
  seq(sides).map(i => point(cx,cy,r,angle+i*2*Math.PI/sides).join(",")).join(" ");

function Ring({x=320,y=118,r=93,flip=false}: {x?:number;y?:number;r?:number;flip?:boolean}) {
  return <>{seq(22).map(i => <polygon key={i} points={polygon(x,y,r-i*r/31,6,(flip?-1:1)*i*.046+Math.PI/6)} opacity={.42+i*.017}/>)}</>;
}
function Wave({phase=0,amp=55,opacity=.48}: {phase?:number;amp?:number;opacity?:number}) {
  return <g opacity={opacity}>{seq(19).map(i => <path key={i} d={seq(81).map(j => {
    const x=35+j*570/80; const y=122+amp*Math.sin(j*.125+phase+i*.047)*Math.sin(Math.PI*j/80)+(i-9)*4.0*Math.cos(j*.075+phase);
    return (j===0?"M":"L")+x.toFixed(1)+" "+y.toFixed(1);
  }).join(" ")}/>)}</g>;
}
function Orbit({x=320,y=120,rx=126,ry=44,rotate=0}: {x?:number;y?:number;rx?:number;ry?:number;rotate?:number}) {
  return <g transform={"rotate("+rotate+" "+x+" "+y+")"}>{seq(10).map(i => <ellipse key={i} cx={x} cy={y} rx={rx-i*4} ry={ry+i*2.2} opacity={.38+i*.045}/>)}</g>;
}
function Nodes({points,edges}: {points:number[][];edges:number[][]}) {
  return <>{edges.map(([a,b],i)=><line key={i} x1={points[a][0]} y1={points[a][1]} x2={points[b][0]} y2={points[b][1]} opacity=".85"/>)}{points.map(([x,y],i)=><g key={i}><circle cx={x} cy={y} r="9" fill="#14181c" strokeWidth="1.5"/><circle cx={x} cy={y} r="2.5" fill={gold}/></g>)}</>;
}
function Plot({kind}: {kind:"energy"|"kinetics"|"spectrum"|"surface"}) {
  return <><path d="M105 30v168h430" opacity=".38"/>{seq(17).map(i=>{
    const d=seq(100).map(j=>{const t=j/99,x=110+420*t;
      let z=0;
      if(kind==="energy") z=.18+.69*Math.exp(-Math.pow((t-.48)*4.5,2))+.17*t;
      if(kind==="kinetics") z=.87*Math.exp(-3.3*t);
      if(kind==="surface") z=.82*(1-Math.exp(-4.6*t));
      if(kind==="spectrum") z=.06+.32*Math.exp(-Math.pow((t-.28)*18,2))+.85*Math.exp(-Math.pow((t-.53)*22,2))+.52*Math.exp(-Math.pow((t-.76)*15,2));
      const y=190-z*(140-i*3.9)+(i-8)*1.35;
      return (j===0?"M":"L")+x.toFixed(1)+" "+y.toFixed(1);
    }).join(" ");return <path key={i} d={d} opacity={.39+i*.025}/>;
  })}</>;
}
function Artwork({motif}: {motif:Motif}) {
  let art:ReactNode;
  switch(motif){
    case "atom": art=<><Orbit/><Orbit rotate={60}/><Orbit rotate={120}/>{seq(7).map(i=><circle key={i} cx="320" cy="120" r={6+i*3} opacity=".65"/>)}<circle cx="443" cy="120" r="4" fill={gold}/></>;break;
    case "orbital": art=<><Orbit x={259} rx={91} ry={49} rotate={-32}/><Orbit x={381} rx={91} ry={49} rotate={32}/><Orbit rx={54} ry={105}/><path d="M195 120H445" opacity=".55"/></>;break;
    case "mirror": art=<><Ring x={205} r={97}/><Ring x={435} r={97} flip/><path d="M320 18v204" strokeDasharray="3 5" opacity=".65"/></>;break;
    case "ring": art=<><Wave amp={47}/><Ring r={92}/><Ring r={45} flip/></>;break;
    case "halogen": art=<><Wave phase={.8}/><Ring x={238} r={71}/><Nodes points={[[310,118],[378,118],[431,58],[431,178],[504,118]]} edges={[[0,1],[1,2],[1,3],[1,4]]}/></>;break;
    case "elimination": art=<><Wave phase={1.2} amp={70}/><path d="M140 178L250 62l140 116 110-116M250 62h140m-140 8h140" strokeWidth="1.8"/></>;break;
    case "double": case "triple": art=<><Orbit x={220} rx={62} ry={90}/><Orbit x={420} rx={62} ry={90}/><Wave amp={39} opacity={.37}/>{seq(motif==="triple"?3:2).map(i=><line key={i} x1="220" x2="420" y1={114+i*6} y2={114+i*6} strokeWidth="1.7"/>)}</>;break;
    case "carbonyl": case "amine": art=<><Wave phase={1.3} amp={50}/><Orbit x={320} y={68} rx={42} ry={53}/><Nodes points={[[320,120],[220,190],[420,190],[320,30]]} edges={[[0,1],[0,2],[0,3]]}/>{motif==="carbonyl"&&<path d="M328 115V39" strokeWidth="1.5"/>}</>;break;
    case "newman": art=<><Wave phase={.6} amp={42}/><Ring x={200} r={73}/>{seq(12).map(i=><circle key={i} cx="420" cy="120" r={35+i*3.4} opacity=".5"/>)}{seq(6).map(i=>{const p=point(420,120,96,i*Math.PI/3-Math.PI/2);return <path key={i} d={"M420 120L"+p.join(" ")} strokeWidth="1.7"/>;})}</>;break;
    case "chain": art=<><Wave phase={.5} amp={65}/>{seq(7).map(i=><polygon key={i} points={polygon(110+i*70,120+39*Math.sin(i*1.1),33,6,Math.PI/6)} strokeWidth="1.5"/> )}</>;break;
    case "helix": art=<>{seq(16).map(i=><g key={i} opacity=".6"><path d={seq(100).map(j=>(j===0?"M":"L")+(35+j*570/99).toFixed(1)+" "+(120+59*Math.sin(j*.115+i*.032)).toFixed(1)).join(" ")}/><path d={seq(100).map(j=>(j===0?"M":"L")+(35+j*570/99).toFixed(1)+" "+(120-59*Math.sin(j*.115+i*.032)).toFixed(1)).join(" ")}/></g>)}{seq(24).map(i=>{const x=45+i*24, y=59*Math.sin((x-35)/570*99*.115);return <path key={i} d={"M"+x+" "+(120-y)+"V"+(120+y)} opacity=".78" strokeWidth="1.7"/>;})}</>;break;
    case "energy":case "kinetics":case "spectrum":case "surface":art=<Plot kind={motif}/>;break;
    case "periodic":art=<>{seq(18).flatMap(col=>seq(7).filter(row=>(row===0?col===0||col===17:row<3?col<2||col>11:true)).map(row=><rect key={col+"-"+row} x={98+col*25} y={24+row*24} width="21" height="20" rx="1.5" opacity={.45+row*.07}/>))}<Wave amp={24} opacity={.24}/></>;break;
    case "coordination": art=<><Ring r={101}/><Nodes points={[[320,120],[320,25],[420,67],[420,173],[320,215],[220,173],[220,67]]} edges={seq(6).map(i=>[0,i+1])}/><Orbit rx={130} ry={49} rotate={25}/></>;break;
    case "lattice":art=<>{seq(4).flatMap(i=>seq(4).map(j=><g key={i+"-"+j} transform={"translate("+(135+i*95+j*23)+" "+(35+j*52)+")"}><path d="M0 0h95m-95 0 23 52m-23-52 50-32" opacity=".58"/><circle r="7" fill="#1a2025" strokeWidth="1.5"/><circle r="2" fill={gold}/></g>))}</>;break;
    case "balance":art=<><Wave amp={32} opacity={.3}/><path d="M320 23v175m-55 0h110M156 58h328M156 58l-53 91h106zM484 58l-53 91h106z" strokeWidth="2"/><circle cx="320" cy="58" r="9"/><Orbit x={156} y={150} rx={66} ry={12}/><Orbit x={484} y={150} rx={66} ry={12}/></>;break;
    case "exchange":case "equilibrium":art=<><Orbit x={205} rx={68} ry={68}/><Orbit x={435} rx={68} ry={68}/><Wave amp={28}/><path d="M264 100h111l-12-9m12 9-12 9M376 142H265l12-9m-12 9 12 9" strokeWidth="2"/></>;break;
    case "cell":case "solution":art=<><Wave amp={25} opacity={.25}/>{[210,430].map(x=><g key={x}><path d={"M"+(x-70)+" 52v134q70 32 140 0V52"} strokeWidth="2"/>{seq(12).map(j=><ellipse key={j} cx={x} cy={112+j*5} rx="67" ry="10" opacity=".36"/>)}{motif==="cell"&&<path d={"M"+x+" 18v125"} strokeWidth="3"/>}</g>)}{motif==="cell"&&<path d="M210 18Q320 -7 430 18M280 144h80" strokeWidth="2"/>}</>;break;
    case "gas":art=<><Wave amp={43} opacity={.35}/>{seq(21).map(i=>{const x=96+(i*137)%450,y=32+(i*71)%172;return <g key={i}><circle cx={x} cy={y} r={5+i%4} opacity=".8"/><path d={"M"+(x-16)+" "+(y+8)+"l-12 5"} opacity=".3"/></g>;})}</>;break;
    case "capsule":art=<><Wave amp={38}/>{[[-28,235],[28,405]].map(([a,x])=><g key={x} transform={"rotate("+a+" "+x+" 92)"}>{seq(16).map(i=><rect key={i} x={x-84+i*2} y={47+i*1.8} width={168-i*4} height={90-i*3.6} rx={45-i*1.8} opacity=".55"/>)}</g>)}<Nodes points={[[275,160],[320,183],[365,160],[400,198]]} edges={[[0,1],[1,2],[2,3]]}/></>;break;
    case "furnace":art=<><Wave amp={48}/><path d="M220 40h200l-23 44 42 113H201l42-113zM258 80h124" strokeWidth="2"/>{seq(13).map(i=><path key={i} d={"M"+(257+i*9)+" 181Q"+(255+i*11)+" 119 320 "+(30+i*6)+"Q"+(397-i*7)+" 132 "+(380-i*8)+" 181"} opacity=".6"/>)}</>;break;
    case "flask":art=<><Wave amp={28}/><path d="M290 24h60m-45 0v70L225 190q95 39 190 0L335 94V24" strokeWidth="2"/>{seq(12).map(i=><ellipse key={i} cx="320" cy={150+i*3.4} rx={51+i*3.7} ry="9" opacity=".5"/>)}</>;break;
    case "leaf":art=<><Wave phase={1.9} amp={43} opacity={.35}/>{seq(20).map(i=><path key={i} d={"M320 207Q"+(130+i*8)+" "+(40+i*3)+" 440 25Q"+(480-i*5)+" "+(155-i*2)+" 320 207"} opacity=".57"/>)}<path d="M320 207 440 25" strokeWidth="1.5"/></>;break;
    default:art=<Wave amp={65}/>;
  }
  return <svg viewBox="0 0 640 240" fill="none" stroke={gold} strokeWidth=".9" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true" style={{width:"100%",height:"100%",minHeight:0,display:"block"}}>{art}</svg>;
}

export default function ChapterPosterArt({id,title}: {id:string;title:string}) {
  const [subtitle,tone,motif]:Poster=POSTERS[id]??["Concepts, principles & applications",ink,"wave"];
  const heading=title.length>48?"clamp(11px, 3.6cqw, 18px)":title.length>30?"clamp(12px, 4.3cqw, 21px)":"clamp(14px, 5.4cqw, 27px)";
  const style:CSSProperties={containerType:"inline-size",background:"radial-gradient(ellipse at 50% 55%, "+tone+" 0%, #101117 72%, #0b0d11 100%)",color:"#f6efdf"};
  return <div className="relative flex h-full w-full flex-col overflow-hidden px-[5%] pt-[5%] pb-[3%] text-center" style={style}>
    <div aria-hidden className="pointer-events-none absolute inset-[6px] rounded-[3px]" style={{border:"1px solid rgba(217,189,124,.18)"}}/>
    <div className="relative shrink-0" style={{fontFamily:'Georgia, "Times New Roman", serif'}}>
      <div className="uppercase" style={{fontSize:heading,lineHeight:1.13,letterSpacing:".018em",fontWeight:500,textWrap:"balance"}}>{title}</div>
      <div className="mt-[2%]" style={{color:"#d5b576",fontSize:"clamp(9px, 2.8cqw, 14px)",fontStyle:"italic",lineHeight:1.18,textWrap:"balance"}}>{subtitle}</div>
    </div>
    <div className="relative flex min-h-0 flex-1 items-center justify-center" style={{paddingTop:"1%",paddingBottom:"3%"}}><Artwork motif={motif}/></div>
  </div>;
}
