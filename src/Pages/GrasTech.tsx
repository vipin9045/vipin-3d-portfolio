import MernFlow from "./MernFlow";
import { useState } from "react";
import { FaBuilding, FaCode, FaServer, FaDatabase } from "react-icons/fa";
import "./GrasTech.css";

const cards = [
  { title:"Office Experience", icon:<FaBuilding/>, action:"Explore workspace" },
  { title:"Frontend Development", icon:<FaCode/>, action:"Try React demo" },
  { title:"Backend Development", icon:<FaServer/>, action:"Explore API" },
  { title:"Database", icon:<FaDatabase/>, action:"View queries" }
];

export default function GrasTech(){
 const jobs = [
  {id:1,title:"React Developer",city:"Noida"},
  {id:2,title:"Backend Developer",city:"Delhi"},
  {id:3,title:"MERN Developer",city:"Remote"},
  {id:4,title:"Frontend Developer",city:"Noida"}
 ];

 const [search,setSearch]=useState("");
 const [city,setCity]=useState("All Locations");
 const [method,setMethod]=useState("GET");
 const [jobId,setJobId]=useState(1);
 const [apiResult,setApiResult]=useState("");
 const [dbSearch,setDbSearch]=useState("");
 const [records,setRecords]=useState<typeof jobs>([]);

 const filteredJobs=jobs.filter(j=>
  j.title.toLowerCase().includes(search.toLowerCase()) &&
  (city==="All Locations" || j.city===city)
 );

 const dbResults=records.filter(r=>
  r.title.toLowerCase().includes(dbSearch.toLowerCase())
 );

 function addJob(id:number){
  const job=jobs.find(j=>j.id===id);
  if(job){
   setRecords(prev=>
    prev.some(r=>r.id===id)?prev:[...prev,job]
   );
  }
 }

 function sendRequest(){
  if(method==="GET"){
   setApiResult(JSON.stringify({
    status:200,
    count:records.length,
    data:records
   },null,2));
  }else{
   const exists=records.some(r=>r.id===jobId);
   addJob(jobId);
   setApiResult(JSON.stringify({
    status:exists?409:201,
    message:exists?"Already applied":"Application created",
    jobId
   },null,2));
  }
 }
 const [active,setActive]=useState<number|null>(null);
 
 
 

 return (
  <section className="gt-section">
   <div className="gt-header">
    <img src="/grastech/logo.png" alt="GrasTech"/>
    <div>
     <h3>GrasTech <span>Internship</span></h3>
     <p>Software Engineer Intern · Noida</p>
    </div>
    <strong>Jun – Aug 2024</strong>
   </div>

   <div className="gt-grid">
    {cards.map((card,i)=>(
     <button key={card.title} onClick={()=>setActive(i)}>
      {card.icon}
      <h4>{card.title}</h4>
      <span>{card.action} →</span>
     </button>
    ))}
   </div>

   {active!==null && (
    <dialog className="gt-dialog"
     ref={el=>{if(el&&!el.open)el.showModal()}}
     onClose={()=>setActive(null)}
     aria-label={cards[active].title}>

     <button className="gt-close"
      aria-label="Close"
      onClick={()=>setActive(null)}>×</button>

     <h2>{cards[active].title}</h2>

     {active===0 && (
 <div className="gt-office">
  <div className="gt-portrait"
   onPointerMove={(e)=>{
    const el=e.currentTarget;
    const r=el.getBoundingClientRect();
    const x=(e.clientX-r.left)/r.width-.5;
    const y=(e.clientY-r.top)/r.height-.5;
    el.style.transform=`perspective(900px) rotateY(${x*16}deg) rotateX(${-y*12}deg)`;
   }}
   onPointerLeave={(e)=>{
    e.currentTarget.style.transform="none";
   }}>
   <img src="/grastech/office.jpeg"
    alt="Vipin at GrasTech"/>
  </div>

  <div className="gt-office-info">
   <small>GRASTECH • NOIDA</small>
   <h3>My Internship<br/>Journey</h3>
   <strong>Software Engineer Intern</strong>
   <p>June 2024 – August 2024</p>

   <p>I worked on full-stack web applications,
   building user interfaces, developing REST APIs
   and managing application data using the MERN stack.</p>

   <div className="gt-tech">
    <span>MongoDB</span>
    <span>Express</span>
    <span>React</span>
    <span>Node.js</span>
   </div>

   <h4>Explore my development workflow</h4>

   <div className="gt-workflow">
    <button onClick={()=>setActive(1)}>
     <FaCode/> Frontend →
    </button>
    <button onClick={()=>setActive(2)}>
     <FaServer/> Backend →
    </button>
    <button onClick={()=>setActive(3)}>
     <FaDatabase/> Database →
    </button>
   </div>
  </div>
 </div>
)}

{active!==0 && (
 <button className="gt-return"
 onClick={()=>setActive(0)}>
 ← Back to Office
 </button>
)}
{active!==0 && (
 <div className="dev-lab">
 <MernFlow key={active} mode={active} jobs={jobs}/>
  <div className="dev-tabs">
   {["Frontend","Backend","Database"].map((name,i)=>(
    <button key={name}
     className={active===i+1?"selected":""}
     onClick={()=>setActive(i+1)}>
     {name}
    </button>
   ))}
  </div>

  <small>INTERACTIVE MERN DEMO · SAMPLE DATA</small>

  {active===1 && (
   <div className="dev-split">
    <div className="dev-panel">
     <h3>React · App.jsx</h3>
     <pre>{`import { useState } from "react";

function JobPortal() {
 const [search, setSearch]
   = useState("${search}");

 const results = jobs.filter(job =>
   job.title.toLowerCase()
   .includes(search.toLowerCase())
 );

 return results.map(job =>
   <JobCard key={job.id}
    job={job} />
 );
}`}</pre>
     <p>Search for a job to see the React state change.</p>
    </div>

    <div className="dev-panel">
     <h3>Live Job Portal</h3>
     <input placeholder="Search jobs..."
      aria-label="Search jobs"
      value={search}
      onChange={e=>setSearch(e.target.value)}/>

     <select value={city} aria-label="Location"
      onChange={e=>setCity(e.target.value)}>
      <option>All Locations</option>
      <option>Noida</option>
      <option>Delhi</option>
      <option>Remote</option>
     </select>

     {filteredJobs.map(job=>(
      <div className="dev-job" key={job.id}>
       <div>
        <strong>{job.title}</strong>
        <p>{job.city} · Full Time</p>
       </div>
       <button
        disabled={records.some(r=>r.id===job.id)}
        onClick={()=>addJob(job.id)}>
        {records.some(r=>r.id===job.id)
         ?"Applied ✓":"Apply"}
       </button>
      </div>
     ))}

     {!filteredJobs.length && <p>No matching jobs</p>}
    </div>
   </div>
  )}

  {active===2 && (
   <div className="dev-split">
    <div className="dev-panel">
     <h3>Node.js & Express</h3>
     <select value={method} aria-label="HTTP method"
      onChange={e=>setMethod(e.target.value)}>
      <option>GET</option>
      <option>POST</option>
     </select>

     <pre>{`${method} /api/applications`}</pre>

     {method==="POST" && (
      <select value={jobId} aria-label="Job"
       onChange={e=>setJobId(Number(e.target.value))}>
       {jobs.map(j=>(
        <option key={j.id} value={j.id}>
         {j.title}
        </option>
       ))}
      </select>
     )}

     <button onClick={sendRequest}>
      Send Request →
     </button>

     <p>Explore how applications are submitted and retrieved.</p>
    </div>

    <div className="dev-panel">
     <h3>JSON Response</h3>
     <pre>{apiResult || "Waiting for request..."}</pre>
     <small>Simulated API · Browser only</small>
    </div>
   </div>
  )}

  {active===3 && (
   <div className="dev-split">
    <div className="dev-panel">
     <h3>MongoDB Playground</h3>
     <pre>{`db.applications.find({
  role: {
    $regex: ${JSON.stringify(dbSearch)},
    $options: "i"
  }
})`}</pre>

     <input placeholder="Search application..."
      aria-label="Search applications"
      value={dbSearch}
      onChange={e=>setDbSearch(e.target.value)}/>

     <select value={jobId} aria-label="Select record"
      onChange={e=>setJobId(Number(e.target.value))}>
      {jobs.map(j=>(
       <option key={j.id} value={j.id}>
        {j.title}
       </option>
      ))}
     </select>

     <button onClick={()=>addJob(jobId)}
      disabled={records.some(r=>r.id===jobId)}>
      Insert Document +
     </button>
    </div>

    <div className="dev-panel">
     <h3>Applications · {records.length}</h3>

     {dbResults.map(r=>(
      <div className="dev-job" key={r.id}>
       <div>
        <strong>{r.title}</strong>
        <p>ID: JOB00{r.id} · {r.city}</p>
       </div>

       <button className="dev-delete"
        onClick={()=>setRecords(
         prev=>prev.filter(x=>x.id!==r.id)
        )}>
        Delete
       </button>
      </div>
     ))}

     {!dbResults.length &&
      <p>No matching documents.</p>}

     <small>In-memory database simulation</small>
    </div>
   </div>
  )}

  <div className="dev-flow">
   <span>React</span> →
   <span>Express API</span> →
   <span>MongoDB</span>
  </div>
 </div>
)}
</dialog>
   )}
  </section>
 );
}



