import {useState,useRef,useEffect} from "react";
import {Canvas,useFrame,useThree} from "@react-three/fiber";
import {RoundedBox,Html} from "@react-three/drei";
import {FaNodeJs} from "react-icons/fa";
import {SiMongodb} from "react-icons/si";
import * as THREE from "three";
import "./MernFlow.css";

type Job={
 id:number;
 title:string;
 city:string;
};



function Laptop({job,step,run}:{
 job:Job;
 step:number;
 run:()=>void;
}){
 return(
 <group position={[-3.65,-0.6,0]} rotation={[0,0.12,0]}>
  <RoundedBox args={[3.65,0.13,2]} radius={0.06}>
   <meshStandardMaterial color="#a7bdd5" metalness={0.6}/>
  </RoundedBox>

  {Array.from({length:60},(_,i)=>(
   <mesh key={i}
    position={[
     (i%12-5.5)*0.26,
     0.085,
     Math.floor(i/12)*0.21-0.75
    ]}>
    <boxGeometry args={[0.225,0.04,0.17]}/>
    <meshStandardMaterial color="#091725"/>
   </mesh>
  ))}

  <mesh position={[0,0.08,0.57]}>
   <boxGeometry args={[1.1,0.02,0.55]}/>
   <meshStandardMaterial color="#627995"/>
  </mesh>

  <group position={[0,1.14,-0.92]}>
   <RoundedBox args={[3.65,2.3,0.12]} radius={0.055}>
    <meshStandardMaterial color="#17263b" metalness={0.7}/>
   </RoundedBox>

   <mesh position={[0,0,0.065]}>
    <planeGeometry args={[3.45,2.1]}/>
    <meshBasicMaterial color="#07172b"/>
   </mesh>

   <Html transform position={[0,0,0.08]}
    distanceFactor={3.2}>
    <div className="mf-website">
     <div className="mf-browser">● ● ●　 jobportal.demo</div>
     <div className="mf-webnav">
      <b>JobPortal</b>
      <span>Find Jobs</span>
     </div>
     <h3>{job.title}</h3>
     <p>{job.city} · Full Time</p>
     <button onClick={run}
      disabled={step>0 && step<6}>
      {step===6?"Submitted ✓":step>0?"Processing...":"Apply Now"}
     </button>
    </div>
   </Html>
  </group>
 </group>
 );
}

function Server({step}:{step:number}){
 return(
 <group position={[0,-0.45,0]}>
  {[0,1,2].map(i=>(
   <group key={i} position={[0,i*0.45,0]}>
    <RoundedBox args={[1.65,0.38,1.1]} radius={0.055}>
     <meshStandardMaterial color="#17416a" metalness={0.6}/>
    </RoundedBox>

    <mesh position={[0,0,0.56]}>
     <boxGeometry args={[1.48,0.26,0.03]}/>
     <meshStandardMaterial color="#020c19"/>
    </mesh>

    {[0,1,2,3,4].map(j=>(
     <mesh key={j} position={[-0.57+j*0.19,0,0.59]}>
      <boxGeometry args={[0.105,0.065,0.025]}/>
      <meshBasicMaterial
       color={step===2||step===5?"#43ff98":"#00cfff"}/>
     </mesh>
    ))}

    <mesh position={[0.57,0,0.59]}>
     <sphereGeometry args={[0.055,12,12]}/>
     <meshBasicMaterial color="#36ff98"/>
    </mesh>
   </group>
  ))}

  <Html center position={[0,1.95,0]}>
   <div className="mf-label">
    <FaNodeJs color="#83e85b"/> Node.js
   </div>
  </Html>
 </group>
 );
}

function Database({step}:{step:number}){
 const db=useRef<THREE.Group>(null);

 useFrame(({clock})=>{
  if(db.current){
   db.current.position.y=
    -0.45+Math.sin(clock.elapsedTime*1.8)*0.06;
  }
 });

 return(
 <group ref={db} position={[3.7,-0.45,0]}>
  {[0,1,2].map(i=>(
   <group key={i} position={[0,i*0.51,0]}>
    <mesh>
     <cylinderGeometry args={[0.87,0.87,0.43,64]}/>
     <meshStandardMaterial
      color="#087a51"
      metalness={0.45}
      roughness={0.28}
      emissive="#00ff88"
      emissiveIntensity={step===4?0.65:0.08}/>
    </mesh>

    <mesh rotation={[Math.PI/2,0,0]} position={[0,0.215,0]}>
     <torusGeometry args={[0.87,0.024,12,64]}/>
     <meshBasicMaterial color="#50ffab"/>
    </mesh>
   </group>
  ))}

  <Html center position={[0,1.95,0]}>
   <div className="mf-label">
    <SiMongodb color="#40ff89"/> MongoDB
   </div>
  </Html>
 </group>
 );
}

function Packet({step}:{step:number}){
 const packet=useRef<THREE.Group>(null);
 const elapsed=useRef(0);

 useEffect(()=>{
  elapsed.current=0;
 },[step]);

 useFrame((_,delta)=>{
  if(!packet.current)return;

  elapsed.current+=delta;
  const t=Math.min(elapsed.current/1.35,1);

  const routes:Record<number,number[]>={
   1:[-1.85,-0.85],
   3:[0.85,2.8],
   5:[2.8,-1.85]
  };

  const route=routes[step];
  packet.current.visible=!!route;

  if(route){
   packet.current.position.set(
    THREE.MathUtils.lerp(route[0],route[1],t),
    step===5?0.65:0,
    step===5?0.95:0.35
   );
  }
 });

 const color=step===5?"#42ff91":"#00eaff";

 return(
 <group ref={packet} visible={false}>
  <mesh>
   <sphereGeometry args={[0.115,24,24]}/>
   <meshBasicMaterial color={color}/>
  </mesh>
  <mesh>
   <sphereGeometry args={[0.22,24,24]}/>
   <meshBasicMaterial color={color}
    transparent opacity={0.22}/>
  </mesh>
  <pointLight color={color} intensity={2} distance={2}/>
 </group>
 );
}


const tutorials=[
 [
 ["React Components","React builds the job portal using reusable components.","<JobCard />"],
 ["Job Search","The search input filters available jobs by location.","jobs.filter(job => job.city === 'Noida')"],
 ["User Interaction","The Apply button captures the selected job.","onClick={() => applyJob(job.id)}"],
 ["UI Update","React updates the application status.","setStatus('Applied')"]
 ],
 [
 ["API Request","The frontend sends application data to Express.","POST /api/applications"],
 ["Validation","The server checks the incoming job ID.","if (!jobId) return res.sendStatus(400)"],
 ["Business Logic","Node.js processes the application.","await Application.create({ jobId })"],
 ["API Response","The server returns a successful response.","res.status(201).json({ success: true })"]
 ],
 [
 ["Insert Document","A new application is stored in MongoDB.","db.jobs.insertOne({id:1})"],
 ["Find Document","MongoDB retrieves the matching record.","db.jobs.findOne({id:1})"],
 ["Update Document","The application status is updated.","db.jobs.updateOne({id:1},{$set:{status:'Reviewed'}})"],
 ["Delete Document","The temporary sample record is removed.","db.jobs.deleteOne({id:1})"]
 ]
];

function TourScene({mode,step,job}:{
 mode:number;step:number;job:Job
}){
 const group=useRef<THREE.Group>(null);
 const {viewport}=useThree();

 useFrame(({clock},delta)=>{
  if(!group.current)return;

  group.current.rotation.y=THREE.MathUtils.damp(
   group.current.rotation.y,
   Math.sin(clock.elapsedTime*0.65)*0.18,
   4,delta
  );

  group.current.position.y=
   Math.sin(clock.elapsedTime*1.3)*0.06;
 });

 const scale=Math.min(
  viewport.width/6,
  viewport.height/4.5
 );

 return <>
  <ambientLight intensity={2}/>
  <directionalLight position={[4,5,4]} intensity={3}/>
  <pointLight position={[-3,3,2]}
   intensity={22} color="#00dfff"/>

  <group ref={group} scale={scale}>
   {mode===1&&
    <group position={[3.65,0,0]}>
     <Laptop job={job}
      step={[0,0,2,6][step]}
      run={()=>{}}/>
    </group>
   }

   {mode===2&&<>
    <Server step={[1,2,3,5][step]}/>
    <group position={[0,0,0]}>
     <Packet step={[1,2,3,5][step]}/>
    </group>
    <Html center position={[0,-1.15,0]}>
     <div className="tour-token">
      {["POST REQUEST","VALIDATING","PROCESSING","201 CREATED"][step]}
     </div>
    </Html>
   </>}

   {mode===3&&<>
    <group position={[-3.7,0,0]}>
     <Database step={step===1?2:4}/>
    </group>
    <Html center position={[0,-1.15,0]}>
     <div key={step} className="tour-token">
      {["INSERT: New","FIND: 1 Record","UPDATE: Reviewed","DELETE: 0 Records"][step]}
     </div>
    </Html>
   </>}

   <gridHelper args={[15,25,"#126591","#092844"]}
    position={[0,-1.5,0]}/>
  </group>
 </>
}

export default function MernFlow({mode,jobs}:{
 mode:number;jobs:Job[]
}){
 const [step,setStep]=useState(0);
 const data=tutorials[mode-1];

 useEffect(()=>{
  if(step>=4)return;
  const timer=setTimeout(()=>{
   setStep(s=>Math.min(4,s+1));
  },4500);
  return ()=>clearTimeout(timer);
 },[step]);

 if(step>=4)return null;

 return (<section className="tour-box">
   <div className="tour-grid">
    <div className="tour-canvas">
     <Canvas camera={{position:[0,0.8,9],fov:38}}
      dpr={[1,1.5]}>
      <TourScene mode={mode} step={step}
       job={jobs[step===0?1:0]}/>
     </Canvas>
    </div>

    <div className="tour-info" key={step}>
     <small>
      {["REACT FRONTEND","NODE.JS API","MONGODB"][mode-1]}
       / STEP {step+1} OF 4
     </small>
     <h3>{data[step][0]}</h3>
     <p>{data[step][1]}</p>
     <code>{data[step][2]}</code>
    </div>
   </div>

   <div className="tour-controls">
 <button className="tour-next"
  onClick={()=>setStep(s=>Math.min(4,s+1))}>
  Next →
 </button>

 <button className="tour-next tour-practice"
  onClick={()=>setStep(4)}>
  Try It Yourself
 </button>
</div>
  </section>
 );
}


