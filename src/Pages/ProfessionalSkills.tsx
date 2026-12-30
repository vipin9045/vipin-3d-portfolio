import { useLayoutEffect, useRef } from "react";
import { FaFileExcel, FaDatabase, FaChartBar, FaPython, FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaGitAlt, FaGithub, FaChartLine, FaLightbulb, FaUsers, FaSitemap } from "react-icons/fa";
import { SiPandas, SiExpress, SiMongodb, SiMysql, SiPostman } from "react-icons/si";
import { VscVscode } from "react-icons/vsc";

const logos = {
  Excel: FaFileExcel, SQL: FaDatabase, "Power BI": FaChartBar, Python: FaPython,
  Pandas: SiPandas, Tableau: FaChartBar, HTML: FaHtml5, CSS: FaCss3Alt,
  JavaScript: FaJs, "React.js": FaReact, "Node.js": FaNodeJs, "Express.js": SiExpress,
  MongoDB: SiMongodb, MySQL: SiMysql, "Analytical Thinking": FaChartLine,
  "Problem Solving": FaLightbulb, "Team Management": FaUsers, "Root Cause Analysis": FaSitemap,
  Git: FaGitAlt, GitHub: FaGithub, "VS Code": VscVscode, Postman: SiPostman
};

export default function ProfessionalSkills() {
  const frame = useRef<HTMLIFrameElement>(null);
  const symbols = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const target = frame.current;
    if (!target || !symbols.current) return;
    const icons: Record<string, string> = {};
    for (const item of Array.from(symbols.current.children)) {
      icons[item.getAttribute("data-name") || ""] = item.innerHTML;
    }
    target.srcdoc = page.replace("/*ICON_DATA*/{}", () => JSON.stringify(icons));
  }, []);
  return <>
    <div hidden ref={symbols}>
      {Object.entries(logos).map(([name, Icon]) => (
        <span key={name} data-name={name}><Icon size={42} /></span>
      ))}
    </div>
    <iframe title="Professional skills and project demonstrations" ref={frame}
      style={{position:"fixed",inset:0,width:"100%",height:"100%",border:0,zIndex:100,background:"#030a12"}} />
  </>;
}

const page = String.raw`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Skills in action</title>
<style>
*{box-sizing:border-box}body{margin:0;color:#f1f8ff;background:radial-gradient(ellipse at 5% 45%,#05332c77,transparent 55%),radial-gradient(ellipse at 95% 50%,#052b5266,transparent 60%),#030a12;font:15px Arial,sans-serif;min-height:100vh}
main{max-width:1240px;margin:auto;padding:24px 4% 42px}nav,.row{display:flex;align-items:center;justify-content:space-between;gap:12px}a{color:white;text-decoration:none;border:1px solid #2c5867;border-radius:24px;padding:11px 18px;font-size:13px}nav b{color:#49f3cd;font-size:32px;letter-spacing:-3px}nav small{margin-right:auto;letter-spacing:3px;font-size:10px}
header{text-align:center;padding:32px 0 24px}small{font:11px monospace;color:var(--c);letter-spacing:1.6px}header small{letter-spacing:4px;color:#69ebd6}
h1{font:1000 clamp(36px,5.3vw,68px)/1 Arial,sans-serif;letter-spacing:-2px;margin:14px 0}h1 span{background:linear-gradient(90deg,#2ff5b3,#39a5ff);background-clip:text;color:transparent}
p{color:#acc1d3;line-height:1.55;margin:6px 0}button{font:600 13px Arial;color:#edf7ff;background:#091b2a;border:1px solid #224053;border-radius:12px;cursor:pointer;padding:12px;transition:.22s}button:hover,button[aria-pressed=true]{border-color:var(--c);color:var(--c);background:color-mix(in srgb,var(--c) 10%,#06131f);box-shadow:0 0 19px color-mix(in srgb,var(--c) 10%,transparent)}button:hover{transform:translateY(-2px)}
#tabs,.layout,#skills{display:grid;gap:12px}#tabs{grid-template-columns:repeat(4,1fr);margin-bottom:18px}#tabs button{min-height:56px}.layout{grid-template-columns:30% 1fr;gap:18px}aside,section{padding:20px;min-width:0;border:1px solid #204052;border-radius:20px;background:linear-gradient(145deg,#0c2030de,#050e1af5)}
#skills{grid-template-columns:1fr 1fr}#skills button{padding:10px 3px;min-height:105px;display:grid;justify-items:center;align-content:center;gap:12px;font-size:12px}
svg{display:block}#skills svg{animation:float 3.5s ease-in-out infinite;filter:drop-shadow(0 5px 8px #0008)}@keyframes float{50%{transform:translateY(-4px) rotateY(14deg)}}
h2,h3{margin:6px 0 14px}h2{font-size:24px;margin-bottom:5px}.tag{font:10px monospace;border:1px solid var(--c);color:var(--c);border-radius:22px;padding:7px 11px;white-space:nowrap}
#scene{overflow:hidden;position:relative;background:radial-gradient(ellipse,#163a52,#030c17 74%);height:clamp(245px,32vw,360px);border-radius:16px;border:1px solid #1b394d;perspective:950px;touch-action:pan-y;cursor:grab;margin:16px 0}
#scene:before{content:"";position:absolute;inset:10% -50% -80%;background:linear-gradient(#478ac62b 1px,transparent 1px),linear-gradient(90deg,#478ac62b 1px,transparent 1px);background-size:36px 36px;transform:rotateX(72deg);mask-image:linear-gradient(transparent,black,transparent)}
#world{position:absolute;width:500px;height:310px;top:50%;left:50%;margin:-162px -250px;transform:scale(var(--scale,1)) rotateX(-4deg) rotateY(var(--angle,-8deg));transform-style:preserve-3d;transition:transform .18s}
.monitor{position:absolute;inset:0 10px 48px;background:linear-gradient(135deg,#67879e,#102234 15%,#304960);border:1px solid #63829a;padding:9px;border-radius:13px;box-shadow:0 0 35px #009eff30,0 20px 34px #0008}
.monitor:before,.monitor:after{content:"";position:absolute;top:100%;left:44%;width:12%;height:32px;background:linear-gradient(90deg,#233f50,#7d9bb3,#20354a)}.monitor:after{top:calc(100% + 26px);left:33%;width:34%;height:17px;background:linear-gradient(#7b96ac,#29435b);border-radius:6px;transform:rotateX(60deg)}
#screen{background:#06121f;height:100%;border-radius:6px;overflow:hidden;font:14px Arial}#bar{background:#122b40;padding:8px 14px;color:#cce5f6;font:12px monospace}#bar:before{content:"●  ●  ●    ";color:var(--c);white-space:pre}#canvas{padding:16px;height:211px;animation:show .45s both}
@keyframes show{from{opacity:.1;transform:translateY(8px)}}.hint{position:absolute;bottom:6px;text-align:center;width:100%;font:11px Arial;color:#7a9aae}
table{border-collapse:collapse;width:100%;font-size:14px}th,td{padding:4px;border:1px solid #809faf66;text-align:left}th{background:#126849;color:white}tr{animation:show .45s both}
pre{font:15px/1.55 monospace;white-space:pre-wrap;color:#83dfff;margin:0}.result{padding:10px;background:#0b352f;color:#69edbe;border-radius:6px;margin-top:12px;font:14px monospace}#canvas.light{padding:10px}.light{background:#eff7ff;color:#152e48}.paper{background:white;border-radius:8px;padding:15px;margin-top:10px;box-shadow:0 5px 15px #1939511a}
.blue{display:inline-block;background:#2068ea;color:white;border-radius:5px;padding:8px 16px;margin-top:12px}
.flow{display:flex;align-items:center;justify-content:center;gap:10px;height:115px}.flow b{border:1px solid var(--c);border-radius:8px;padding:14px 7px;color:var(--c);text-align:center;animation:show .65s both}
#progress{display:flex;gap:6px;margin:18px 0}#progress div{flex:1;height:4px;background:#1c3446;border-radius:6px;overflow:hidden}#progress i{display:block;height:100%;background:var(--c)}.running{animation:fill 5s linear both}@keyframes fill{from{width:0}to{width:100%}}
#heading{margin:8px 0}#desc{font-size:14px;min-height:44px}#next{border-radius:50%;width:46px;height:46px;flex-shrink:0;color:var(--c);border-color:var(--c);font-size:24px;padding:0}
#try{width:100%;margin-top:14px;background:linear-gradient(95deg,#0c342e,#0e2a44);border-color:#346474;color:#abffef}.note{text-align:center;color:#7e9aac;font-size:11px;margin-top:16px}
#practice button{margin:8px 5px 0 0;padding:10px;font-size:12px}
@media(max-width:760px){main{padding:14px 12px}nav small{display:none}header{padding:23px 0 16px}header p{font-size:13px}header small{font-size:9px}.layout{grid-template-columns:1fr;gap:12px}#tabs{grid-template-columns:1fr 1fr;gap:8px}#tabs button{font-size:12px;min-height:46px;padding:7px}aside,section{padding:13px}#skills{grid-template-columns:repeat(3,1fr);gap:8px}#skills button{min-height:85px;gap:7px;font-size:11px}#skills svg{width:34px;height:34px}h2{font-size:19px}small{font-size:9px}#scene{height:clamp(218px,64vw,335px)}.tag{font-size:9px;padding:6px}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
/* Premium Category Navigation */
#tabs{
 display:grid;
 grid-template-columns:repeat(4,1fr);
 gap:16px;
 margin:12px auto 30px;
}

#tabs button{
 position:relative;
 display:flex;
 align-items:center;
 justify-content:center;
 gap:12px;
 min-height:72px;
 border-radius:16px;
 background:linear-gradient(135deg,#102334,#07121e);
 border:1px solid #284052;
 font-size:16px;
 font-weight:600;
 color:#c9d9e8;
 overflow:hidden;
 transition:all .35s ease;
}

#tabs button::before{
 content:"";
 width:9px;
 height:9px;
 border-radius:50%;
 background:var(--c);
 box-shadow:0 0 12px var(--c);
 flex-shrink:0;
}

#tabs button::after{
 content:"";
 position:absolute;
 bottom:0;
 width:0;
 height:3px;
 background:var(--c);
 box-shadow:0 0 18px var(--c);
 transition:width .35s ease;
}

#tabs button:hover,
#tabs button[aria-pressed="true"]{
 color:var(--c);
 border-color:var(--c);
 background:linear-gradient(
  135deg,
  color-mix(in srgb,var(--c) 16%,#071522),
  #07121e
 );
 box-shadow:0 0 24px
 color-mix(in srgb,var(--c) 15%,transparent);
 transform:translateY(-3px);
}

#tabs button[aria-pressed="true"]::after{
 width:65%;
}

@media(max-width:760px){
 #tabs{
  grid-template-columns:1fr 1fr;
  gap:10px;
  margin-bottom:20px;
 }

 #tabs button{
  min-height:58px;
  font-size:12px;
  border-radius:12px;
  gap:7px;
  padding:8px 4px;
 }

 #tabs button::before{
  width:6px;
  height:6px;
 }
}
/* VK Dynamic Background */
body{
 background:#030911!important;
}
main{
 position:relative;
 z-index:2;
}
#vkBackground{
 position:fixed;
 inset:0;
 width:100%;
 height:100%;
 pointer-events:none;
 z-index:0;
}
#vkGrid{
 position:fixed;
 bottom:-35%;
 left:-50%;
 width:200%;
 height:100%;
 background-image:
 linear-gradient(var(--c) 1px,transparent 1px),
 linear-gradient(90deg,var(--c) 1px,transparent 1px);
 background-size:65px 65px;
 transform:perspective(450px) rotateX(65deg);
 opacity:.09;
 pointer-events:none;
 z-index:1;
 animation:vkGridMove 12s linear infinite;
 mask-image:linear-gradient(transparent,black);
}
@keyframes vkGridMove{
 to{background-position:0 65px}
}
aside,section{
 backdrop-filter:blur(16px);
 background:linear-gradient(
 135deg,#0a1e30e8,#040d19e8
 )!important;
}
@media(max-width:760px){
 #vkGrid{opacity:.06}
}
@media(prefers-reduced-motion:reduce){
 #vkGrid{animation:none}
}
/* VK Motion Final */
body{
 background:#030911!important;
}
main{
 position:relative;
 z-index:2;
 background:transparent!important;
}
body::before{
 content:"";
 position:fixed;
 inset:0;
 pointer-events:none;
 background:
 radial-gradient(ellipse at 12% 35%,
 color-mix(in srgb,var(--c) 30%,transparent),
 transparent 55%),
 radial-gradient(ellipse at 90% 70%,
 color-mix(in srgb,var(--c) 22%,transparent),
 transparent 55%)!important;
}
body::after{
 content:"";
 position:fixed;
 inset:0;
 pointer-events:none;
 background-image:
 linear-gradient(var(--c) 1px,transparent 1px),
 linear-gradient(90deg,var(--c) 1px,transparent 1px);
 background-size:48px 48px;
 opacity:.12;
 animation:vkMovingGrid 10s linear infinite!important;
}
@keyframes vkMovingGrid{
 from{background-position:0 0}
 to{background-position:48px 48px}
}
#scene .floor{
 background-image:
 linear-gradient(var(--c) 1px,transparent 1px),
 linear-gradient(90deg,var(--c) 1px,transparent 1px)!important;
 background-size:48px 48px;
 opacity:.35;
 animation:vkMovingGrid 5s linear infinite!important;
}
</style>
<canvas id="vkBackground" aria-hidden="true"></canvas>
<div id="vkGrid" aria-hidden="true"></div>
<main>
<nav><b>VK.</b><small>VIPIN KUMAR SINGH</small><a href="/" target="_top">← Back to Home</a></nav>
<header><small>MY PROFESSIONAL TOOLKIT</small><h1>SKILLS <span>IN ACTION</span></h1><p>Choose a skill to see how it works in a project.</p></header>
<div id="tabs"></div><div class="layout"><aside><h3 id="category"></h3><div id="skills"></div><p class="note">Select a skill to explore ↗</p></aside>
<section id="demo"><div class="row"><div><small id="project"></small><h2 id="title"></h2></div><div class="tag">3D DEMO</div></div>
<div id="scene"><div id="world"><div class="monitor"><div id="screen"><div id="bar"></div><div id="canvas"></div></div></div></div><div class="hint">↔ Drag to rotate the monitor</div></div>
<div id="progress"></div><div class="row"><div aria-live="polite"><small id="step"></small><h3 id="heading"></h3><p id="desc"></p></div><button id="next">→</button></div>
<button id="try">Try It Yourself ↗</button><div id="practice"></div><p class="note">Interactive simulation · Sample data only</p></section></div></main>
<script>
const $=id=>document.getElementById(id)
const groups=[
['Data Analytics','#39ecb0','LOGISTICS PERFORMANCE DASHBOARD',[
['Excel','#21c780','Import records|Remove duplicates|Count deliveries|Calculate delivery rate','Check shipment IDs before calculating delivery performance.'],
['SQL','#42baff','Connect to logistics|Select records|Filter by status|Review pending IDs','Find shipments that need follow-up without scanning the full report.'],
['Power BI','#ffda24','Import shipment data|Relate hub records|Create a DAX measure|Compare hub KPIs','Compare the volume and delivery rate of two hubs.'],
['Python','#ffcf40','Read CSV|Validate rows|Calculate totals|Export report','Automate a daily shipment report with a Python script.'],
['Pandas','#ba92ff','Load dataframe|Drop duplicate IDs|Fill missing labels|Group by hub','Clean incomplete hub data before summarizing records.'],
['Tableau','#51b9ff','Connect data|Assign locations|Size by volume|Compare hubs','Use a schematic map to compare shipment volumes.']]],
['Software Development','#56baff','MERN JOB PORTAL',[
['HTML','#ff7345','Build page structure|Add headings|Show a job listing|Add a form','Structure a job listing with a clear application form.'],
['CSS','#4eb2ff','Start with HTML|Apply typography|Style the card|Adapt to mobile','Turn a plain job listing into a responsive card.'],
['JavaScript','#ffdf38','List vacancies|Read search text|Filter roles|Show matching jobs','Filter the available roles as a visitor enters a search.'],
['React.js','#55dfff','Render a component|Load a job card|Handle Apply|Update the interface','Reflect application status without reloading the job portal.'],
['Node.js','#95db61','Start the server|Receive a request|Validate the applicant|Return a response','Process a job application on the server.'],
['Express.js','#e1efff','Register a route|Accept POST|Validate input|Return JSON','Route application requests from the browser to the correct handler.'],
['MongoDB','#45df82','Select database|Prepare a document|Insert application|Retrieve status','Store and retrieve the application as a document.'],
['MySQL','#55cbef','Create job table|Link applicant ID|Join the tables|Read the result','Relational version of the job portal example.']]],
['Professional Skills','#bb95ff','LAST-MILE OPERATIONS',[
['Analytical Thinking','#44efb8','Review delivery rate|Check target|Measure the gap|Prioritize follow-up','Compare actual delivery performance with the daily target.'],
['Problem Solving','#ffd167','Identify breakdown|Locate backup|Reassign route|Resume delivery','Plan an alternative when a delivery vehicle breaks down.'],
['Team Management','#ae91ff','Review workload|Allocate routes|Brief associates|Monitor completion','Distribute shipments across the available delivery team.'],
['Root Cause Analysis','#5de5dc','Record the delay|Trace the timeline|Identify the cause|Prevent recurrence','Trace late dispatch back to its source and plan a corrective action.']]],
['Developer Tools','#ffad63','PORTFOLIO DEVELOPMENT',[
['Git','#ff7047','Review changes|Stage files|Commit changes|Check history','Track one portfolio update in a local branch.'],
['GitHub','#ecf5ff','Create branch|Push changes|Review pull request|Merge after review','Review a feature before integrating it into the main branch.'],
['VS Code','#3cafff','Open project|Write component|Start Vite|Preview the page','Edit and preview a React component while developing the portfolio.'],
['Postman','#ff8855','Choose endpoint|Set request headers|Send a sample request|Inspect JSON','Check the job search API response and its status code.']]]]
let g=0,s=0,k=0,timer,manual=false
const icons=/*ICON_DATA*/{}
const rows=[['FK101','Badaun','Delivered'],['FK102','Badaun','Pending'],['FK103','Ujhani','Delivered']]
const pick=(...items)=>items[k]
const table=(headers,data)=>'<table><tr>'+headers.map(h=>'<th>'+h+'</th>').join('')+'</tr>'+data.map(r=>'<tr>'+r.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')+'</table>'
const result=t=>'<div class="result">'+t+'</div>'
const code=(t,r)=>'<pre>'+t.replaceAll('<','&lt;')+'</pre>'+result(r)
const flow=(a,r)=>'<div class="flow">'+a.map((v,i)=>'<b style="animation-delay:'+i*.18+'s">'+v+'</b>').join(' → ')+'</div>'+result(r)
function visual(n){
const el=$('canvas')
el.className=''
switch(n){
case 'Excel':
el.className='light'
return '<div style="background:#10704b;color:white;padding:6px">Home　 Insert　 Formulas　 Data　 Review</div><div style="padding:5px;background:white">fx　'+pick('Daily shipments','Remove duplicates','=COUNTIF(C2:C4,"Delivered")','=2/3')+'</div>'+table(['ID','Hub','Status'],k?rows:[...rows,rows[1]])+pick('','1 duplicate removed','2 deliveries','66.67% delivered')
case 'SQL':return code(pick('USE logistics;','SELECT * FROM shipments;', "SELECT * FROM shipments\nWHERE status = 'Pending';","SELECT id, hub FROM shipments\nWHERE status = 'Pending';"),pick('Connected','3 records','1 matching shipment','FK102 | Badaun'))
case 'Power BI':
if(k===0)return table(['Hub','Total','Delivered'],[['Badaun',600,540],['Ujhani',400,380]])
if(k===1)return flow(['Hub ID','Shipments','Status'],'One hub → many shipments')
if(k===2)return code('Delivery Rate = DIVIDE(\n SUM(Shipments[Delivered]),\n SUM(Shipments[Total])\n)','920 / 1,000 = 92%')
return '<div class="kpis"><div>Total<strong>1,000</strong></div><div>Delivered<strong>920</strong></div><div>Pending<strong>80</strong></div></div>'+[90,95].map((v,i)=>'<div style="margin-top:16px">'+['Badaun','Ujhani'][i]+' · '+v+'%<div class="running" style="height:10px;background:#42d9b1;max-width:'+v+'%;animation-duration:.8s"></div></div>').join('')
case 'Python':return code(pick('import pandas as pd\ndf = pd.read_csv("shipments.csv")','df = df.drop_duplicates("id")','total = len(df)\nprint(total)','df.to_excel("daily_report.xlsx",\n            index=False)'),pick('1,002 rows loaded','2 duplicates removed','1000','Sample output · daily_report.xlsx'))
case 'Pandas':return '<pre>'+pick('df.head()','df.drop_duplicates("ID")','df.fillna("Unknown")','df.groupby("Hub").size()')+'</pre>'+ (k===3?table(['Hub','Count'],[['Badaun',2],['Unknown',1]]):table(['ID','Hub'],[[101,'Badaun'],[102,'Badaun'],[103,k<2?'NaN':'Unknown'],...(k?[]:[[102,'Badaun']])]))
case 'Tableau':return '<svg viewBox="0 0 420 130" width="100%" height="126"><path d="M20 60L140 5L210 25L310 10L400 67L320 117L180 98L70 122Z" fill="#153450" stroke="#4685ab"/>'+[[75,80,'Ujhani',210],[190,55,'Badaun',430],[320,48,'Bareilly',360]].map(([x,y,t,v])=>'<circle cx="'+x+'" cy="'+y+'" r="'+(k<2?5:v/20)+'" fill="#40dcbd88" stroke="#66f5c3"/><text x="'+(x-30)+'" y="'+(y+32)+'" fill="white" font-size="13">'+(k?t:'')+(k===3?' '+v:'')+'</text>').join('')+'</svg>'+result(pick('3 hub records','Schematic locations','Circle size = volume','Badaun leads with 430'))
case 'HTML':el.className='light';return '<div style="font:17px Georgia">Job Portal'+(k?'<h2>Open positions</h2>':'')+(k>1?'React Developer · Noida':'')+(k===3?'<br><br>Name <input readonly value="Demo User"> <input type="button" disabled value="Apply">':'')+'</div>'
case 'CSS':el.className='light';return '<div style="margin:auto;width:'+(k===3?'220px':'100%')+';color:'+(k?'#1560ba':'black')+'"><b style="font-size:'+(k?21:15)+'px">CareerSpace</b><div class="'+(k>1?'paper':'')+'">React Developer<br>Noida<br><span class="'+(k>1?'blue':'')+'">Apply now</span></div></div>'
case 'JavaScript':{el.className='light';let query=pick('','D','React','React Developer');return '<b>Find jobs</b><div class="paper">⌕ '+query+' ▏</div><div class="paper">'+['React Developer','Python Developer','Data Analyst','QA Engineer'].filter(x=>x.includes(query)).join('<br>')+'</div>'}
case 'React.js':el.className='light';return '<b style="font-size:20px;color:#2163ad">CareerSpace</b><div class="paper">'+(k?'<b>React Developer</b><br>Noida · Full-time<br><span class="blue" style="background:'+(k===3?'#008963':'#2563eb')+'">'+pick('','Apply now','Submitting…','✓ Applied')+'</span>':'Loading JobCard component…')+'</div>'
case 'Node.js':return code(pick('node server.js','POST /api/applications','if (!req.body.name) {\n  return res.sendStatus(400)\n}','res.status(201).json({success:true})'),pick('Listening on port 5000','Incoming request · JOB101','Demo User · Valid','201 Created'))
case 'Express.js':return flow(['Client',pick('POST','/apply','Validate','201'),'Express'],pick('app.post("/apply", validate, save)','POST /apply · JOB101','Validation passed','{"success":true}'))
case 'MongoDB':return code(pick('use jobportal','const doc = {\n jobId: "JOB101",\n status: "Applied"\n}','db.applications.insertOne(doc)','db.applications.findOne({\n jobId: "JOB101"\n})'),pick('Selected jobportal','Document prepared','acknowledged: true','JOB101 · Applied'))
case 'MySQL':return k<2?table(['Job ID','Role'],[[101,'React Developer']])+(k?'<br>'+table(['Applicant','Job ID'],[['Demo User',101]]):''):code('SELECT a.name, j.role\nFROM applicants a JOIN jobs j\nON a.job_id = j.id;',k===2?'Joining on job_id':'Demo User | React Developer')
case 'Analytical Thinking':return '<div class="kpis"><div>Delivered<strong>88 / 100</strong></div>'+(k?'<div>Target<strong>95%</strong></div>':'')+'</div><div style="margin:18px 0;background:#223954"><div style="background:#b399ff;height:15px;width:88%"></div></div>'+result(pick('88% delivered','Target is 95%','Gap: 7 percentage points','Review 12 pending shipments'))
case 'Problem Solving':return flow(['Vehicle '+(k===3?'B':'A'),pick('Stopped','Backup','Reassigned','En route'),'Route 4'],pick('Breakdown reported','Vehicle B is available','Transfer 25 parcels to B','25 parcels back on route'))
case 'Team Management':return '<center>SHIFT BRIEFING · 300 SHIPMENTS</center><div class="flow">'+['A','B','C'].map((a,i)=>'<div style="text-align:center"><div class="person"></div>'+a+' · '+(k===3?[98,94,97][i]+'/100':k?'100':'Free')+'</div>').join('')+'</div>'+result(pick('3 associates available','100 shipments each','Confirm routes and handover','289 delivered · 11 pending'))
case 'Root Cause Analysis':return ['Dispatch delayed by 30 minutes','Inbound truck arrived at 09:30','Scheduled arrival was 09:00','Add an early delay alert'].slice(0,k+1).map((t,i)=>'<div style="background:#1d2340;border-left:3px solid #af92ff;padding:10px;margin:5px">'+(i+1)+'　'+t+'</div>').join('')
case 'Git':return code(pick('$ git status','$ git add src/App.tsx','$ git commit -m "Update portfolio"','$ git log --oneline'),pick('Modified: src/App.tsx','Changes staged','Sample commit created','a12bc34 Update portfolio'))
case 'GitHub':return flow(['development',pick('Branch','Push','Review','Merge'),'main'],pick('Feature branch created','Changes pushed','Pull request approved','Merge simulated'))
case 'VS Code':return '<div style="display:grid;grid-template-columns:120px 1fr"><pre>EXPLORER\n▾ src\n  App.tsx\n  App.css\n  main.tsx</pre>'+code(pick('// App.tsx','function App() {\n return <Portfolio />\n}','npm run dev','VK. Portfolio'),pick('Workspace open','Component saved','Vite ready','Preview rendered'))+'</div>'
case 'Postman':return '<b style="color:#ff9467">POSTMAN</b><div style="padding:12px;background:#142e44;margin:12px 0">GET　/api/jobs　　Send ↗</div>'+code(pick('','Accept: application/json','Sending…','{"jobs":12,"success":true}'),pick('Select endpoint','Headers ready','Awaiting reply','200 OK · JSON'))
}}
function category(i){
g=i;document.body.style.setProperty('--c',groups[g][1])
$('tabs').innerHTML=groups.map((a,j)=>'<button style="--c:'+a[1]+'" aria-pressed="'+(j===g)+'" onclick="category('+j+')">'+a[0]+'</button>').join('')
$('category').textContent=groups[g][0]
$('skills').innerHTML=groups[g][3].map((a,j)=>'<button style="--c:'+a[1]+'" onclick="choose('+j+',true)"><div class="icon" style="color:'+a[1]+'">'+(icons[a[0]]||a[0][0])+'</div>'+a[0]+'</button>').join('')
choose(0)}
function choose(i,scroll){
s=i;k=0;manual=false
document.querySelectorAll('#skills button').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
render()
if(scroll&&innerWidth<=760)$('demo').scrollIntoView({block:'start'})}
// VK Practice 1
const tasks=[
['Count delivered shipments.','COUNT()','COUNTIF()',1,'COUNTIF counts matching shipment statuses.'],
['Show pending shipments only.',"WHERE status='Pending'",'ORDER BY status',0,'WHERE filters matching records.'],
['Calculate delivery rate.','Total / Delivered','Delivered / Total',1,'920 / 1000 = 92%.'],
['Export report to Excel.','df.to_excel()','df.read_excel()',0,'The export method creates an Excel workbook.'],
['Remove duplicate tracking IDs.','drop_duplicates()','fillna()',0,'Duplicate records are removed.'],
['Show shipment volume using circle size.','Hub → Size','Volume → Size',1,'Larger circles represent higher volumes.'],
['Create a name input field.','<input type="text">','<h2>Name</h2>',0,'Input allows users to enter text.'],
['Arrange flex items vertically.','flex-direction: row','flex-direction: column',1,'Column creates a vertical layout.'],
['Show only React developer jobs.','filter()','map()',0,'Filter returns matching jobs.'],
['Update application status in React.','setApplied(true)','applied === true',0,'State updates trigger a render.'],
['Reject an invalid application.','201 Created','400 Bad Request',1,'Invalid input requires correction.'],
['Submit a job application.','GET /apply','POST /apply',1,'POST sends application data.'],
['Save a new application.','insertOne(doc)','findOne(doc)',0,'A new document is created.'],
['Match applications with jobs.','CROSS JOIN','JOIN ON a.job_id = j.id',1,'Matching IDs connect both tables.'],
['Target 95%, actual 88%. Find the gap.','7 percentage points','12 percentage points',0,'95 minus 88 equals 7.'],
['Delivery vehicle breaks down.','Wait until tomorrow','Arrange backup vehicle',1,'A backup vehicle helps maintain delivery schedules.'],
['Distribute 300 parcels among 3 associates equally.','100 each','150 each',0,'Equal distribution balances workload.'],
['Dispatch is delayed. What should you check first?','Assume staff shortage','Compare planned and actual timings',1,'Timeline analysis helps identify the root cause.'],
['Stage the App.tsx file.','git add src/App.tsx','git status',0,'Git stages the selected file.'],
['Review changes before merging.','Create a release','Open a pull request',1,'Pull requests allow code review.'],
['Find a file quickly in VS Code on Windows.','Ctrl + P','Ctrl + S',0,'Quick Open searches for files.'],
['Fetch available jobs.','POST /api/jobs','GET /api/jobs',1,'GET retrieves the job list.']
];

const rounds=groups.map(()=>({wins:new Set(),miss:new Set()}))

function lab(){
 const box=$('practice'),back=$('try')
 box.replaceChildren()
 $('next').hidden=manual
 $('progress').style.display=manual?'none':'flex'
 back.style.width=manual?'auto':'100%'
 back.style.padding=manual?'7px 12px':''

 if(!manual)return

 const [title,,,list]=groups[g],N=list.length,name=list[s][0]
 const {wins,miss}=rounds[g],count=wins.size
 const score=[...wins].filter(i=>!miss.has(i)).length
 const n=groups.slice(0,g).reduce((v,x)=>v+x[3].length,0)+s

 const [q,a,b,ok,msg]=tasks[n]

 $('step').textContent=title+' · Completed '+count+'/'+N
 $('heading').textContent=q

 $('desc').innerHTML='First try: '+score+'/'+N+'<progress aria-label="Completed" style="width:100%;accent-color:var(--c)" max="'+N+'" value="'+count+'"></progress>'

 function btn(text,fn){
  const t=document.createElement('button')
  t.textContent=text
  t.style.cssText='min-height:44px;font-size:14px;max-width:100%;overflow-wrap:anywhere'
  t.onclick=fn
  box.append(t)
 }

 const out=document.createElement('p')
 out.setAttribute('role','status')

 if(!wins.has(s)){
  ;[a,b].forEach((label,i)=>btn(label,()=>{
   if(i!==ok){
    miss.add(s)
    out.style.color='#ffc16b'
    out.textContent='Try again'
    return
   }

   wins.add(s)
   lab()

   if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
    $('world').animate([
     {rotate:'y 14deg'},
     {rotate:'y 0deg'}
    ],550)
  }))

  box.append(out)
  return
 }

 const old=k
 k=[2,3,2,3,1,3,3,3,3,3,2,1,2,3,2,3,1,2,1,2,0,3][n]

 const screen=$('canvas')
 screen.innerHTML=visual(name)
 k=old

 if(n===7)
 screen.innerHTML='<b>flex-direction: column</b><div style="display:flex;flex-direction:column;gap:10px"><span>Search jobs</span><span>Select role</span><span>Apply</span></div>'

 if(n===10)
 screen.innerHTML=code('POST /apply {}','400 Bad Request · Name required')

 if(n===20)
 screen.innerHTML=code('Ctrl + P','Opened src/App.tsx')

 $('bar').textContent=name+' · Result'
 out.style.color='#60efbb'
 out.textContent='✓ '+[a,b][ok]+' — '+msg
 box.append(out)

 function go(j){
  choose(j)
  manual=true
  render()
 }

 if(count===N){
  // VK Celebration
 const percent=Math.round(score/N*100)
 const message=percent===100?'Outstanding Performance!':
 percent>=75?'Excellent Work!':
 percent>=50?'Great Effort!':'Keep Practicing!'

 $('bar').textContent=title+' · Challenge Complete'
 screen.className=''

 screen.innerHTML=
 '<div style="position:relative;overflow:hidden;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;background:radial-gradient(ellipse,#123954,#020916);border-radius:12px">'+
 '<div id="vkTrophy" style="font-size:38px">🏆</div>'+
 '<strong style="font-size:23px;color:#ffdb62;text-shadow:0 0 16px #ffae0066">Congratulations!</strong>'+
 '<div style="color:#b8d8ee;font-size:13px;margin:3px">'+title+'</div>'+
 '<strong id="vkScore" style="font-size:32px;color:var(--c)">0%</strong>'+
 '<div style="color:white;font-size:13px">'+score+' / '+N+' Correct on First Try</div>'+
 '<div style="color:#65ffc6;font-size:13px;margin-top:4px">'+message+'</div>'+
 '</div>'

 const panel=screen.firstElementChild
 const trophy=$('vkTrophy')
 const number=$('vkScore')
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches

 if(!reduce){

 trophy.animate([
 {transform:'scale(0) rotate(-30deg)'},
 {transform:'scale(1.35) rotate(12deg)'},
 {transform:'scale(1) rotate(0deg)'}
 ],{duration:900,easing:'ease-out'})

 const start=performance.now()

 function countScore(time){
  if(!number.isConnected)return
  const p=Math.min(1,(time-start)/1400)
  number.textContent=Math.round(percent*p)+'%'
  if(p<1)requestAnimationFrame(countScore)
 }
 requestAnimationFrame(countScore)

 const colors=['#00ffbb','#ffdb55','#ff5577',
 '#00ccff','#b685ff','#ffffff','#ff8a34']

 for(let i=0;i<85;i++){
  const bit=document.createElement('i')

  bit.style.cssText=
  'position:absolute;pointer-events:none;top:-12px;left:'+
  Math.random()*100+'%;width:5px;height:9px;background:'+
  colors[i%colors.length]+';border-radius:2px;'

  panel.append(bit)

  const anim=bit.animate([
   {transform:'translate(0,0) rotate(0deg)',opacity:1},
   {transform:'translate('+(Math.random()*140-70)+'px,250px) rotate(720deg)',opacity:0}
  ],{
   duration:1600+Math.random()*1800,
   delay:Math.random()*1600,
   easing:'ease-in'
  })

  anim.onfinish=()=>bit.remove()
 }

 }else{
 number.textContent=percent+'%'
 }

 $('heading').textContent='Challenge Completed!'
 $('step').textContent=title+' · All Skills Completed'
 out.textContent='✓ '+N+' skills completed · '+(N-score)+' solved after retry'

  // VK Premium Celebration
const medal=percent>=90?'🥇 Gold':percent>=70?'🥈 Silver':'🥉 Bronze'

panel.querySelector('div:last-of-type').textContent=medal+' · '+message
out.remove()

panel.insertAdjacentHTML('beforeend','<style>#demo:has(#vkTrophy) .row{display:none}#world:has(#vkTrophy){scale:1.025}#vkTrophy~i{opacity:.55}</style>')

if(!reduce){
 $('world').animate([
  {scale:'.9'},
  {scale:'1.025'}
 ],{duration:650,easing:'ease-out'})
}

if(!rounds[g].played){
 rounds[g].played=true
 try{
  const ctx=new (window.AudioContext||window.webkitAudioContext)()
  ctx.resume().catch(()=>{})

  ;[523,659,784,1047].forEach((hz,i)=>{
   const o=ctx.createOscillator()
   const v=ctx.createGain()
   const t=ctx.currentTime+i*.13
   o.frequency.value=hz
   o.connect(v).connect(ctx.destination)
   v.gain.setValueAtTime(.045,t)
   v.gain.exponentialRampToValueAtTime(.0001,t+.45)
   o.start(t)
   o.stop(t+.46)
  })
  setTimeout(()=>ctx.close(),1500)
 }catch{}
}
btn('Restart '+title,()=>{
   rounds[g].played=false;wins.clear()
   miss.clear()
   go(0)
  })

 }else btn('Next →',()=>{
  let j=(s+1)%N
  while(wins.has(j))j=(j+1)%N
  go(j)
 })

 box.lastElementChild.style.cssText+=';background:var(--c);color:#031522;font-weight:bold;width:100%'
}
function render(){
clearTimeout(timer)
let [name,color,steps,desc]=groups[g][3][s],labels=steps.split('|')
$('project').textContent=groups[g][2]
$('title').textContent=name+' in Action'
$('step').textContent='STEP 0'+(k+1)+' / 04'
$('heading').textContent=labels[k]
$('desc').textContent=desc
$('bar').textContent=name+' · '+labels[k]
$('canvas').innerHTML=visual(name)
$('progress').innerHTML=labels.map((t,i)=>'<div>'+(i<=k?'<i class="'+(k===i&&!manual&&k<3?'running':'')+'"></i>':'')+'</div>').join('')
$('next').textContent=k===3?'↻':'→'
$('next').setAttribute('aria-label',k===3?'Replay':'Next step')
$('try').textContent=manual?'Back to Demo':'Try It Yourself ↗'
$('practice').innerHTML=manual?labels.map((x,i)=>'<button aria-pressed="'+(i===k)+'" onclick="k='+i+';render()">'+(i+1)+'. '+x+'</button>').join(''):''
lab();if(!manual&&k<3)timer=setTimeout(()=>{k++;render()},5000)
}
$('next').onclick=()=>{k=(k+1)%4;render()}
$('try').onclick=()=>{manual=!manual;render()}
let start=null,angle=-8,scene=$('scene')
scene.onpointerdown=e=>{start=e.clientX;scene.setPointerCapture(e.pointerId)}
scene.onpointermove=e=>{if(start===null)return;angle=Math.max(-35,Math.min(35,angle+(e.clientX-start)*.4));start=e.clientX;$('world').style.setProperty('--angle',angle+'deg')}
scene.onpointerup=scene.onpointercancel=()=>start=null
new ResizeObserver(()=>$('world').style.setProperty('--scale',Math.min(1.04,scene.clientWidth/520,(scene.clientHeight-18)/310))).observe(scene)
category(0)
/* VK Background Engine */
(function(){
 const canvas=document.getElementById("vkBackground");
 const ctx=canvas.getContext("2d");
 if(!ctx)return;

 const colors=["#00ffad","#159cff","#b47aff","#ff9138"];

 const symbols=[
 ["SUM","AVG","COUNT","01","98%","SQL","XLOOKUP","MAX","MIN","DATA","∑","PIVOT"],
 ["React","</>","{}","const","npm","API","1010","Node.js","JS","=>","function"],
 ["RCA","TEAM","◎","PLAN","KPI","GOAL","LEAD","✓"],
 ["Git","commit","push","main","npm","VS Code","POST","GET","JSON","</>"]
 ];

 let w,h,particles=[],mx=0,my=0;
 let last=0;
 let active=-1;
 const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;

 function resize(){
  w=canvas.width=innerWidth;
  h=canvas.height=innerHeight;
  particles=Array.from(
   {length:w<760?22:58},
   ()=>({
    x:Math.random()*w,
    y:Math.random()*h,
    speed:.25+Math.random()*.65,
    size:10+Math.random()*8,
    alpha:.08+Math.random()*.15,
    index:Math.floor(Math.random()*100),
    depth:Math.random()*18
   })
  );
  active=-1;
 }

 resize();
 window.addEventListener("resize",resize);

 window.addEventListener("pointermove",e=>{
  mx=(e.clientX/w-.5)*2;
  my=(e.clientY/h-.5)*2;
 });

 function draw(time){
  requestAnimationFrame(draw);

  if(document.hidden)return;
  if(time-last<40)return;
  if(reduced&&active===g)return;

  last=time;
  active=g;

  const color=colors[g];
  const words=symbols[g];

  ctx.clearRect(0,0,w,h);

  const glow=ctx.createRadialGradient(
   w*.25+mx*35,h*.38,0,
   w*.25+mx*35,h*.38,w*.65
  );

  glow.addColorStop(0,color+"20");
  glow.addColorStop(1,"transparent");

  ctx.fillStyle=glow;
  ctx.fillRect(0,0,w,h);

  const glow2=ctx.createRadialGradient(
   w*.9,h*.7,0,w*.9,h*.7,w*.48
  );

  glow2.addColorStop(0,color+"12");
  glow2.addColorStop(1,"transparent");

  ctx.fillStyle=glow2;
  ctx.fillRect(0,0,w,h);

  particles.forEach((p,i)=>{
   if(!reduced){
    p.y+=p.speed;
    if(p.y>h+30){
     p.y=-30;
     p.x=Math.random()*w;
    }
   }

   const x=p.x+mx*p.depth;
   const y=p.y+my*p.depth;

   ctx.globalAlpha=p.alpha;
   ctx.fillStyle=color;

   if(g===2){
    ctx.beginPath();
    ctx.arc(x,y,2.5,0,Math.PI*2);
    ctx.fill();

    for(let j=i+1;j<particles.length;j++){
     const q=particles[j];
     const qx=q.x+mx*q.depth;
     const qy=q.y+my*q.depth;
     const distance=Math.hypot(x-qx,y-qy);

     if(distance<155){
      ctx.strokeStyle=color;
      ctx.globalAlpha=.14*(1-distance/155);
      ctx.beginPath();
      ctx.moveTo(x,y);
      ctx.lineTo(qx,qy);
      ctx.stroke();
     }
    }
   }else{
    ctx.font=p.size+"px monospace";
    ctx.fillText(
     words[p.index%words.length],x,y
    );
   }

   if(g===0&&i%7===0){
    ctx.globalAlpha=.09;
    ctx.beginPath();
    ctx.moveTo(x,y);
    ctx.lineTo(x+20,y-15);
    ctx.lineTo(x+40,y-8);
    ctx.lineTo(x+65,y-35);
    ctx.strokeStyle=color;
    ctx.lineWidth=2;
    ctx.stroke();
   }

   if(g===3&&i%6===0){
    ctx.globalAlpha=.14;
    ctx.strokeStyle=color;
    ctx.beginPath();
    ctx.moveTo(x,y+10);
    ctx.lineTo(x,y+52);
    ctx.lineTo(x+25,y+72);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(x+25,y+72,3,0,Math.PI*2);
    ctx.fill();
   }

   ctx.globalAlpha=1;
  });
 }

 requestAnimationFrame(draw);
})();
</script></html>
`;










