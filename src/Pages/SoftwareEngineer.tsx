import GrasTech from "./GrasTech";
import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, RoundedBox, Html } from "@react-three/drei";
import { FaReact, FaNodeJs } from "react-icons/fa";
import { SiMongodb, SiExpress } from "react-icons/si";
import * as THREE from "three";
import "./SoftwareEngineer.css";
import "./LaptopExplorer.css";


function Laptop({
 opened=false,
 closing=false,
 children
}:{
 opened?:boolean;
 closing?:boolean;
 children?:React.ReactNode;
}){
 const laptop=useRef<THREE.Group>(null);
 const lid=useRef<THREE.Group>(null);
 const progress=useRef(0);
 const {viewport}=useThree();

 useFrame(({pointer},delta)=>{
  if(!laptop.current||!lid.current)return;

  const target=opened&&!closing?1:0;

  progress.current=THREE.MathUtils.damp(
   progress.current,target,
   closing?7:3.4,delta
  );

  const p=progress.current;

  lid.current.rotation.x=
   THREE.MathUtils.lerp(
    Math.PI/2,-0.07,p
   );

  laptop.current.rotation.y=
   THREE.MathUtils.damp(
    laptop.current.rotation.y,
    opened?(-0.55*(1-p)):
    -0.38+pointer.x*0.23,
    5,delta
   );

  laptop.current.rotation.x=
   THREE.MathUtils.lerp(
    0.60+pointer.y*0.04,
    0.10,p
   );

  const fit=Math.min(
   viewport.width/4.15,
   viewport.height/3.65
  );

  const scale=opened?
   fit*(0.72+p*0.28):
   Math.min(viewport.width/4.6,viewport.height/2.7);

  laptop.current.scale.setScalar(scale);

  laptop.current.position.y=
   opened?-0.86*p*scale:-0.12;

  laptop.current.position.z=
   opened?p*0.45:0;
 });

 return(
  <Float
   speed={opened?0:1.4}
   floatIntensity={opened?0:0.12}
   rotationIntensity={opened?0:0.04}>

   <group ref={laptop}>

    <RoundedBox
     args={[3.6,0.12,2.25]}
     radius={0.055}>
     <meshStandardMaterial
      color="#91a7c3"
      metalness={0.75}
      roughness={0.26}/>
    </RoundedBox>

    {Array.from({length:60},(_,i)=>(
     <mesh key={i}
      position={[
       (i%12-5.5)*0.255,
       0.085,
       Math.floor(i/12)*0.225-0.82
      ]}>
      <boxGeometry args={[0.215,0.045,0.175]}/>
      <meshStandardMaterial color="#081324"/>
     </mesh>
    ))}

    <RoundedBox
     args={[1.15,0.025,0.6]}
     radius={0.01}
     position={[0,0.072,0.62]}>
     <meshStandardMaterial color="#526b88"/>
    </RoundedBox>

    <group ref={lid}
     rotation={[Math.PI/2,0,0]}
     position={[0,0.17,-1.1]}>

     <RoundedBox
      args={[3.6,2.25,0.1]}
      radius={0.045}
      position={[0,1.125,0]}>
      <meshStandardMaterial
       color="#243b58"
       metalness={0.72}
       roughness={0.28}/>
     </RoundedBox>

     {!opened&&(
      <Html transform
       position={[0,1.125,-0.065]}
       rotation={[0,Math.PI,0]}
       distanceFactor={2.5}
       style={{pointerEvents:"none"}}>

       <div className="real-laptop-logo">
        <FaReact/>
        <strong>VK.</strong>
       </div>
      </Html>
     )}

     <mesh position={[0,1.125,0.056]}>
      <planeGeometry args={[3.4,2.05]}/>
      <meshBasicMaterial color="#020d1c"/>
     </mesh>

     {opened&&(
      <Html transform
       position={[-0.15,1.295,0.068]}
       distanceFactor={1.64}>
       <div className="real-laptop-screen">
        {children}
       </div>
      </Html>
     )}

    </group>
   </group>
  </Float>
 );
}

const source = `import React from 'react';

function App() {
  return (
    <main>
      <h1>My Portfolio</h1>
      <Developer />
    </main>
  );
}

export default App;`;


function LaptopExplorer({close}:{close:()=>void}){
 const [step,setStep]=useState(0);
 const [query,setQuery]=useState("");
 const [name,setName]=useState("");
 const [email,setEmail]=useState("");
 const [closing,setClosing]=useState(false);
 const [run,setRun]=useState(0);
 const [manual,setManual]=useState(false);
 const dialog=useRef<HTMLDialogElement>(null);

 const search="React Developer Jobs in Noida";

 useEffect(()=>{
  const el=dialog.current;
  if(el&&!el.open)el.showModal();
  const old=document.body.style.overflow;
  document.body.style.overflow="hidden";
  return ()=>{document.body.style.overflow=old};
 },[]);

 useEffect(()=>{
  if(manual||closing)return;

  const timers:number[]=[];

  function wait(fn:()=>void,ms:number){
   timers.push(window.setTimeout(fn,ms));
  }

  function type(
   value:string,
   setter:(s:string)=>void,
   delay:number,
   speed:number
  ){
   Array.from(value).forEach((_,i)=>{
    wait(()=>setter(value.slice(0,i+1)),delay+i*speed);
   });
  }


  type(search,setQuery,1800,95);

  wait(()=>setStep(1),5100);
  wait(()=>setStep(2),6300);
  wait(()=>setStep(3),8500);
  wait(()=>setStep(4),10000);
  wait(()=>setStep(5),12800);
  wait(()=>setStep(6),15000);

  type("Vipin Kumar Singh",setName,15800,100);
  type("vipin@example.com",setEmail,18100,90);

  wait(()=>setStep(7),20500);
  wait(()=>setStep(8),22500);
  wait(()=>setStep(9),24000);
  wait(()=>setStep(10),26800);
  wait(()=>setStep(11),29500);

  return ()=>timers.forEach(t=>clearTimeout(t));
 },[run,manual,closing]);

 useEffect(()=>{
  if(!closing)return;
  const t=setTimeout(close,850);
  return ()=>clearTimeout(t);
 },[closing,close]);

 function replay(){
  setStep(0);
  setQuery("");
  setName("");
  setEmail("");
  setManual(false);
  setRun(r=>r+1);
 }

 function go(next:number){
  setManual(true);
  setStep(next);
 }

 const captions=[
  "Searching for software engineering opportunities",
  "Submitting the search query",
  "Reviewing search results",
  "Opening the job portal",
  "Exploring the React Developer position",
  "Selecting Apply Now",
  "Completing the application form",
  "Attaching a sample resume",
  "Submitting the application",
  "Express API validates the application",
  "MongoDB stores the application",
  "Application submitted successfully"
 ];

 const cursor=[
  [62,52],[72,64],[35,43],[36,43],
  [50,52],[79,72],[37,44],[46,68],
  [76,82],[55,55],[60,50],[73,70]
 ];

 return(
  <dialog ref={dialog}
   className={`vk-explorer ${closing?"vk-closing":""}`}
   onCancel={e=>{
    e.preventDefault();
    setClosing(true);
   }}>

   <button className="vk-exit"
    aria-label="Close"
    onClick={()=>setClosing(true)}>×</button>

   <div className="vk-heading">
    <small>FULL STACK DEVELOPMENT</small>
    <h2>Job Portal Experience</h2>
   </div>

   
{window.matchMedia("(max-width: 900px)").matches ? (
 <div className="mobile-device">
  <div className="mobile-monitor">
   <div className="journey-screen real-browser">
    <div className="journey-browser">
      <span>● ● ●</span>
      <div>
       {step<2?"Search":
        step<4?"search.demo/results":
        step<6?"jobportal.demo/jobs":
        step<9?"jobportal.demo/apply":
        "jobportal.demo/application"}
      </div>
      <span>⋮</span>
     </div>

     <div className="journey-content">

      {step<=1&&(
       <div className="journey-google">
        <h1>
         <span style={{color:"#4285f4"}}>G</span>
         <span style={{color:"#ea4335"}}>o</span>
         <span style={{color:"#fbbc05"}}>o</span>
         <span style={{color:"#4285f4"}}>g</span>
         <span style={{color:"#34a853"}}>l</span>
         <span style={{color:"#ea4335"}}>e</span>
        </h1>

        <div className="journey-search">
         ⌕
         <input value={query}
          aria-label="Search jobs"
          onChange={e=>{
           setManual(true);
           setQuery(e.target.value);
          }}
          onKeyDown={e=>{
           if(e.key==="Enter")go(2);
          }}/>
        </div>

        <button onClick={()=>go(2)}
         className={step===1?"journey-click":""}>
         Google Search
        </button>
       </div>
      )}

      {(step===2||step===3)&&(
       <div className="journey-results">
        <div className="journey-search">
         {query||search}
        </div>

        <small>jobportal.demo / careers</small>
        <button onClick={()=>go(4)}>
         React Developer Jobs in Noida
        </button>
        <p>
         Find frontend development opportunities.
         React.js, JavaScript and REST APIs.
        </p>

        <small>jobportal.demo / internships</small>
        <button onClick={()=>go(4)}>
         Software Engineer Opportunities
        </button>
        <p>Explore full-stack development roles.</p>
       </div>
      )}

      {(step===4||step===5)&&(
       <div className="journey-jobs">
        <header>
         <b>JobPortal</b>
         <span>Find Jobs　 Applications</span>
        </header>

        <div className="journey-banner">
         <h2>Build your future.</h2>
         <p>Discover your next opportunity.</p>
        </div>

        <div className="journey-position">
         <div>
          <h3>React Developer</h3>
          <p>Noida · Full Time · Entry Level</p>
          <small>React　 JavaScript　 REST API</small>
         </div>

         <button onClick={()=>go(6)}
          className={step===5?"journey-click":""}>
          Apply Now →
         </button>
        </div>
       </div>
      )}

      {step>=6&&step<=8&&(
       <div className="journey-form">
        <h3>Apply for React Developer</h3>
        <p>Complete your application</p>

        <label>Full Name</label>
        <input value={name}
         onChange={e=>{
          setManual(true);
          setName(e.target.value);
         }}/>

        <label>Email Address</label>
        <input value={email}
         onChange={e=>{
          setManual(true);
          setEmail(e.target.value);
         }}/>

        <button className="journey-resume"
         onClick={()=>go(7)}>
         {step>=7?
          "✓ Vipin_Resume.pdf · Sample attached":
          "+ Attach sample resume"}
        </button>

        <button
         disabled={!name||!email||step<7}
         className={step===8?"journey-click":""}
         onClick={()=>go(9)}>
         Submit Application →
        </button>
       </div>
      )}

      {step===9&&(
       <div className="journey-server">
        <FaNodeJs/>
        <h2>Processing Application</h2>
        <p>Node.js & Express API</p>

        <div className="journey-line">
         <i/>
        </div>

        <pre>
         POST /api/applications
         {"\n"}✓ Request received
         {"\n"}✓ Application data validated
        </pre>

        {manual&&
         <button onClick={()=>go(10)}>
          Save to Database →
         </button>}
       </div>
      )}

      {step===10&&(
       <div className="journey-server">
        <SiMongodb/>
        <h2>Saving to MongoDB</h2>
        <p>Database · Applications</p>

        <pre>{JSON.stringify({
         name:name,
         role:"React Developer",
         location:"Noida",
         status:"Applied"
        },null,2)}</pre>

        {manual&&
         <button onClick={()=>go(11)}>
          View Confirmation →
         </button>}
       </div>
      )}

      {step===11&&(
       <div className="journey-success">
        <div>✓</div>
        <h2>Application Successful!</h2>
        <p>Thank you, {name}.</p>
        <p>React Developer · Noida</p>
        <small>Demo ID: JP-2024-001</small>
        <button onClick={replay}>
         ↻ Watch Again
        </button>
       </div>
      )}

      {!manual&&step<9&&(
       <div className="journey-cursor"
        style={{
         left:cursor[step][0]+"%",
         top:cursor[step][1]+"%"
        }}>
        <svg width="26" height="30"
         viewBox="0 0 26 30">
         <path
          d="M2 2L23 17L13 18L18 27L13 29L8 19L2 25Z"
          fill="#111827" stroke="white" strokeWidth="1.6"/>
        </svg>
       </div>
      )}

     </div>
    
   </div>
  
  </div>
  <div className="mobile-base">
   <div/>
  </div>
 </div>
) : (
 <div className="real-laptop-stage">
 <Canvas
  camera={{position:[0,0,6.5],fov:40}}
  dpr={[1,1.5]}>
  <ambientLight intensity={2}/>
  <directionalLight
   position={[3,5,4]}
   intensity={3}/>
  <pointLight
   position={[-3,2,3]}
   intensity={22}
   color="#00cfff"/>

  <Laptop opened closing={closing}>
   <div className="journey-screen real-browser">
    <div className="journey-browser">
      <span>● ● ●</span>
      <div>
       {step<2?"Search":
        step<4?"search.demo/results":
        step<6?"jobportal.demo/jobs":
        step<9?"jobportal.demo/apply":
        "jobportal.demo/application"}
      </div>
      <span>⋮</span>
     </div>

     <div className="journey-content">

      {step<=1&&(
       <div className="journey-google">
        <h1>
         <span style={{color:"#4285f4"}}>G</span>
         <span style={{color:"#ea4335"}}>o</span>
         <span style={{color:"#fbbc05"}}>o</span>
         <span style={{color:"#4285f4"}}>g</span>
         <span style={{color:"#34a853"}}>l</span>
         <span style={{color:"#ea4335"}}>e</span>
        </h1>

        <div className="journey-search">
         ⌕
         <input value={query}
          aria-label="Search jobs"
          onChange={e=>{
           setManual(true);
           setQuery(e.target.value);
          }}
          onKeyDown={e=>{
           if(e.key==="Enter")go(2);
          }}/>
        </div>

        <button onClick={()=>go(2)}
         className={step===1?"journey-click":""}>
         Google Search
        </button>
       </div>
      )}

      {(step===2||step===3)&&(
       <div className="journey-results">
        <div className="journey-search">
         {query||search}
        </div>

        <small>jobportal.demo / careers</small>
        <button onClick={()=>go(4)}>
         React Developer Jobs in Noida
        </button>
        <p>
         Find frontend development opportunities.
         React.js, JavaScript and REST APIs.
        </p>

        <small>jobportal.demo / internships</small>
        <button onClick={()=>go(4)}>
         Software Engineer Opportunities
        </button>
        <p>Explore full-stack development roles.</p>
       </div>
      )}

      {(step===4||step===5)&&(
       <div className="journey-jobs">
        <header>
         <b>JobPortal</b>
         <span>Find Jobs　 Applications</span>
        </header>

        <div className="journey-banner">
         <h2>Build your future.</h2>
         <p>Discover your next opportunity.</p>
        </div>

        <div className="journey-position">
         <div>
          <h3>React Developer</h3>
          <p>Noida · Full Time · Entry Level</p>
          <small>React　 JavaScript　 REST API</small>
         </div>

         <button onClick={()=>go(6)}
          className={step===5?"journey-click":""}>
          Apply Now →
         </button>
        </div>
       </div>
      )}

      {step>=6&&step<=8&&(
       <div className="journey-form">
        <h3>Apply for React Developer</h3>
        <p>Complete your application</p>

        <label>Full Name</label>
        <input value={name}
         onChange={e=>{
          setManual(true);
          setName(e.target.value);
         }}/>

        <label>Email Address</label>
        <input value={email}
         onChange={e=>{
          setManual(true);
          setEmail(e.target.value);
         }}/>

        <button className="journey-resume"
         onClick={()=>go(7)}>
         {step>=7?
          "✓ Vipin_Resume.pdf · Sample attached":
          "+ Attach sample resume"}
        </button>

        <button
         disabled={!name||!email||step<7}
         className={step===8?"journey-click":""}
         onClick={()=>go(9)}>
         Submit Application →
        </button>
       </div>
      )}

      {step===9&&(
       <div className="journey-server">
        <FaNodeJs/>
        <h2>Processing Application</h2>
        <p>Node.js & Express API</p>

        <div className="journey-line">
         <i/>
        </div>

        <pre>
         POST /api/applications
         {"\n"}✓ Request received
         {"\n"}✓ Application data validated
        </pre>

        {manual&&
         <button onClick={()=>go(10)}>
          Save to Database →
         </button>}
       </div>
      )}

      {step===10&&(
       <div className="journey-server">
        <SiMongodb/>
        <h2>Saving to MongoDB</h2>
        <p>Database · Applications</p>

        <pre>{JSON.stringify({
         name:name,
         role:"React Developer",
         location:"Noida",
         status:"Applied"
        },null,2)}</pre>

        {manual&&
         <button onClick={()=>go(11)}>
          View Confirmation →
         </button>}
       </div>
      )}

      {step===11&&(
       <div className="journey-success">
        <div>✓</div>
        <h2>Application Successful!</h2>
        <p>Thank you, {name}.</p>
        <p>React Developer · Noida</p>
        <small>Demo ID: JP-2024-001</small>
        <button onClick={replay}>
         ↻ Watch Again
        </button>
       </div>
      )}

      {!manual&&step<9&&(
       <div className="journey-cursor"
        style={{
         left:cursor[step][0]+"%",
         top:cursor[step][1]+"%"
        }}>
        <svg width="26" height="30"
         viewBox="0 0 26 30">
         <path
          d="M2 2L23 17L13 18L18 27L13 29L8 19L2 25Z"
          fill="#111827" stroke="white" strokeWidth="1.6"/>
        </svg>
       </div>
      )}

     </div>
    
   </div>
  </Laptop>
 </Canvas>
</div>


)}
<div className="journey-caption">
    <span>
     {step<9?"FRONTEND · REACT":
      step===9?"BACKEND · EXPRESS":
      step===10?"DATABASE · MONGODB":
      "WORKFLOW COMPLETE"}
    </span>
    <p>{captions[step]}</p>
   </div>

   <div className="vk-options">
    <button onClick={replay}>↻ Replay</button>

    <button onClick={()=>{
     setManual(true);
     setQuery(search);
     setName("");
     setEmail("");
     setStep(0);
    }}>
     Try Yourself
    </button>

    <button onClick={()=>setClosing(true)}>
     Back to Experience
    </button>
   </div>

   <small className="vk-hint">
    Interactive simulation · No real application is submitted
   </small>

  </dialog>
 );
}


const techDetails = [
 {
  name:"MongoDB",
  file:"database.js",
  color:"#42ef91",
  about:"A document database used to store and retrieve application data.",
  work:"I used MongoDB to manage jobs, users and application records.",
  code:`const jobs = await db
 .collection("jobs")
 .find({ city: "Noida" })
 .toArray();`,
  output:`{
  role: "React Developer",
  city: "Noida",
  status: "Open"
}`
 },
 {
  name:"Express.js",
  file:"routes.js",
  color:"#f1f5ff",
  about:"A Node.js framework for building REST APIs.",
  work:"I used Express to create API routes for jobs and applications.",
  code:`app.get("/api/jobs",
 async (req, res) => {
  const jobs = await Job.find();
  res.json(jobs);
 });`,
  output:`GET /api/jobs
200 OK
[
 { role: "React Developer" }
]`
 },
 {
  name:"React.js",
  file:"JobCard.jsx",
  color:"#00eaff",
  about:"A JavaScript library for building interactive user interfaces.",
  work:"I built reusable job cards, forms and search interfaces.",
  code:`function JobCard(){
 return (
  <button>
   Apply Now
  </button>
 );
}`,
  output:"React Developer"
 },
 {
  name:"Node.js",
  file:"server.js",
  color:"#93ed57",
  about:"A JavaScript runtime for server-side application development.",
  work:"I used Node.js to process requests and connect APIs with the database.",
  code:`import express from "express";

const app = express();

app.listen(5000, () => {
 console.log("Server ready");
});`,
  output:`Server ready
Port: 5000
Waiting for requests...`
 }
];

function TechnologyEditor({
 index,close
}:{
 index:number;
 close:()=>void;
}){
 const item=techDetails[index];
 const [text,setText]=useState("");
 const [applied,setApplied]=useState(false);

 useEffect(()=>{
  let i=0;
  const timer=setInterval(()=>{
   i++;
   setText(item.code.slice(0,i));
   if(i>=item.code.length)clearInterval(timer);
  },24);

  return ()=>clearInterval(timer);
 },[item]);

 return(
  <>
 <div className="mobile-tech-code"
  style={{borderColor:item.color}}>
  <div style={{color:item.color}}>
   ● {item.file}
  </div>
  <pre>{text}<i>▍</i></pre>
 </div>

 <div className="technology-editor"
   style={{borderColor:item.color}}>

   <div className="technology-header">
    <span style={{color:item.color}}>
     ● {item.file}
    </span>
    <button onClick={close}
     aria-label="Return to default editor">
     ×
    </button>
   </div>

   <div className="technology-content">

    <h3 style={{color:item.color}}>
     {item.name}
    </h3>

    <p>{item.about}</p>

    <strong style={{color:item.color}}>
     HOW I USED IT
    </strong>

    <p>{item.work}</p>

    <pre>{text}<i>▍</i></pre>

    <small>OUTPUT · DEMO</small>

    {index===2?(
     <div className="tech-react-preview">
      React Developer
      <button onClick={()=>setApplied(true)}>
       {applied?"Applied ✓":"Apply Now"}
      </button>
     </div>
    ):(
     <pre className="tech-output"
      style={{color:item.color}}>
      {item.output}
     </pre>
    )}

   </div>
  </div></>
 );
}

function SoftwareEngineer(){
 const [selectedTech,setSelectedTech]=useState<number|null>(null);
 const [explore,setExplore]=useState(false);
  const [code,setCode]=useState("");

  useEffect(()=>{
    let i=0;
    const timer=setInterval(()=>{
      i++;
      setCode(source.slice(0,i));
      if(i>=source.length) clearInterval(timer);
    },55);
    return ()=>clearInterval(timer);
  },[selectedTech]);

  return (
    <main className="se-page">
      <div className="se-rain" aria-hidden="true">
        {Array.from({length:35},(_,i)=>(
          <span key={i} style={{
            left:(i*2.9)+"%",
            animationDelay:-(i%9)+"s",
            animationDuration:(8+i%6)+"s"
          }}>
            0101{"{}"}1011010010
          </span>
        ))}
      </div>

      <header className="se-nav">
        <Link to="/" className="se-brand">
          VK. <small>VIPIN KUMAR SINGH</small>
        </Link>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "flex-end" }}>
          <a className="se-home" href="/resumes/index.html#software-engineer" style={{ padding: "9px 12px", fontSize: 14 }}>
            Resume
          </a>
          <Link to="/" className="se-home" style={{ padding: "9px 12px", fontSize: 14 }}>
            ← Home
          </Link>
        </div>
      </header>

      <section className="se-hero">
        <div className="se-floor"/>

        {selectedTech===null ? (
<div className="se-editor">
          <div className="se-editor-top">
            ◆ &nbsp; App.jsx
            <span>— □ ×</span>
          </div>
          <div className="se-editor-body">
            <div className="se-files">
              EXPLORER<br/><br/>
              ▾ portfolio<br/>
              &nbsp; ▾ src<br/>
              &nbsp; ⚛ App.jsx<br/>
              &nbsp; # index.css<br/>
              &nbsp; main.jsx<br/>
              package.json
            </div>
            <pre>{code}<i>▍</i></pre>
          </div>
        </div>

        
) : (
<TechnologyEditor
 key={selectedTech}
 index={selectedTech}
 close={()=>setSelectedTech(null)}
/>
)}
<div className="se-center">
          <p className="se-caption">MY PROFESSIONAL EXPERIENCE</p>
          <h1>SOFTWARE<br/><span>ENGINEER</span></h1>
          <p className="se-description">
            I build full-stack web apps with the MERN stack.
          </p>

          <div className="se-stack tech-stack">
 {[
  <SiMongodb key="mongodb" color="#38cd62"/>,
  <SiExpress key="express" color="#ffffff"/>,
  <FaReact key="react" color="#00ddff"/>,
  <FaNodeJs key="nodejs" color="#85db54"/>
 ].map((icon,i)=>(
  <button
   key={i}
   type="button"
   className={selectedTech===i?"tech-selected":""}
   aria-pressed={selectedTech===i}
   onClick={()=>{
    setSelectedTech(selectedTech===i?null:i);
   }}>
   {icon}
   <span>{techDetails[i].name}</span>
  </button>
 ))}
</div>

<p className="tech-hint">
 Click a technology to explore my code
</p>
        </div>

        <div className="se-laptop vk-click-laptop" onClick={()=>setExplore(true)}>
          <Canvas camera={{position:[0,1,6.5],fov:40}} dpr={[1,1.5]}>
            <ambientLight intensity={1.8}/>
            <directionalLight position={[3,5,4]} intensity={3}/>
            <pointLight position={[-3,2,3]} intensity={22} color="#00bfff"/>
            <Laptop/>
          </Canvas>
<span className="mobile-react-logo" aria-hidden="true">
   <FaReact/>
 </span>
 <button className="vk-open"
 onClick={()=>setExplore(true)}>
 Click to Open ↗
</button>
        </div>
      </section>

      <h2 className="se-experience">My Experience</h2><GrasTech />
{explore&&<LaptopExplorer close={()=>setExplore(false)}/>}
    </main>
  );
}

export default SoftwareEngineer;









