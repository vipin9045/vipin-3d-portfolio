import {useEffect as apUseEffect,useRef as apUseRef} from "react";
import {useRef as yrlRef,useEffect as yrlEffect} from "react";
import * as YrlThree from "three";
import {RoundedBoxGeometry as YrlRounded} from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import {useState as yrlState} from "react";
import {Truck as YrlVan} from "lucide-react";
import { normalizeCPD } from "./dateUtils";
import { analyzeShipments } from "./shipmentAnalytics";
import { cleanShipmentData } from "./dataCleaning";
import { importExcel } from "./excelImport";
import React, { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import gsap from "gsap";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  LayoutDashboard,
  Truck,
  PackageCheck,
  Clock3,
  RotateCcw,
  ChartNoAxesCombined,
  MapPin,
  CalendarDays,
  Search,
  Download,
  Filter,
  Activity,
  Boxes,
  Route,
  ChevronDown,
  ArrowUpRight,
  Menu,
  X,
} from "lucide-react";

const seed = [
  {
    id: "YRL-9001",
    hub: "Badaun",
    route: "Badaun → Delhi",
    date: "2026-12-01",
    shift: "Morning",
    status: "Delivered",
    reason: "—",
    revenue: 18500,
    cost: 12600,
    truck: "32 FT Container",
    driver: "Amit",
  },
  {
    id: "YRL-9002",
    hub: "Ujhani",
    route: "Ujhani → Lucknow",
    date: "2026-12-02",
    shift: "Evening",
    status: "In Transit",
    reason: "—",
    revenue: 14200,
    cost: 9900,
    truck: "20 FT Container",
    driver: "Rohit",
  },
  {
    id: "YRL-9003",
    hub: "Bareilly",
    route: "Bareilly → Noida",
    date: "2026-12-03",
    shift: "Morning",
    status: "Pending",
    reason: "Customer unavailable",
    revenue: 9800,
    cost: 7100,
    truck: "14 FT Truck",
    driver: "Sanjay",
  },
  {
    id: "YRL-9004",
    hub: "Badaun",
    route: "Badaun → Agra",
    date: "2026-12-04",
    shift: "Evening",
    status: "Delivered",
    reason: "—",
    revenue: 16400,
    cost: 11100,
    truck: "32 FT Container",
    driver: "Deepak",
  },
  {
    id: "YRL-9005",
    hub: "Ujhani",
    route: "Ujhani → Delhi",
    date: "2026-12-05",
    shift: "Morning",
    status: "Returned",
    reason: "Address issue",
    revenue: 11200,
    cost: 8700,
    truck: "Open Truck",
    driver: "Vikas",
  },
  {
    id: "YRL-9006",
    hub: "Bareilly",
    route: "Bareilly → Lucknow",
    date: "2026-12-06",
    shift: "Evening",
    status: "Delivered",
    reason: "—",
    revenue: 15300,
    cost: 10300,
    truck: "20 FT Container",
    driver: "Nitin",
  },
  {
    id: "YRL-9007",
    hub: "Badaun",
    route: "Badaun → Noida",
    date: "2026-12-07",
    shift: "Morning",
    status: "Pending",
    reason: "Vehicle delay",
    revenue: 13200,
    cost: 9200,
    truck: "17 FT Truck",
    driver: "Amit",
  },
  {
    id: "YRL-9008",
    hub: "Ujhani",
    route: "Ujhani → Agra",
    date: "2026-12-08",
    shift: "Evening",
    status: "Delivered",
    reason: "—",
    revenue: 12100,
    cost: 8300,
    truck: "14 FT Truck",
    driver: "Rohit",
  },
  {
    id: "YRL-9009",
    hub: "Bareilly",
    route: "Bareilly → Delhi",
    date: "2026-12-09",
    shift: "Morning",
    status: "In Transit",
    reason: "—",
    revenue: 19600,
    cost: 13200,
    truck: "32 FT Container",
    driver: "Sanjay",
  },
  {
    id: "YRL-9010",
    hub: "Badaun",
    route: "Badaun → Lucknow",
    date: "2026-12-10",
    shift: "Evening",
    status: "Delivered",
    reason: "—",
    revenue: 14700,
    cost: 9800,
    truck: "20 FT Container",
    driver: "Deepak",
  },
  {
    id: "YRL-9011",
    hub: "Ujhani",
    route: "Ujhani → Noida",
    date: "2026-12-11",
    shift: "Morning",
    status: "Pending",
    reason: "Documentation",
    revenue: 10500,
    cost: 7600,
    truck: "Open Truck",
    driver: "Vikas",
  },
  {
    id: "YRL-9012",
    hub: "Bareilly",
    route: "Bareilly → Agra",
    date: "2026-12-12",
    shift: "Evening",
    status: "Delivered",
    reason: "—",
    revenue: 13800,
    cost: 9400,
    truck: "17 FT Truck",
    driver: "Nitin",
  },
];
const trend = [
  { day: "Mon", shipments: 32, delivered: 28 },
  { day: "Tue", shipments: 38, delivered: 35 },
  { day: "Wed", shipments: 34, delivered: 30 },
  { day: "Thu", shipments: 46, delivered: 42 },
  { day: "Fri", shipments: 41, delivered: 37 },
  { day: "Sat", shipments: 53, delivered: 49 },
  { day: "Sun", shipments: 48, delivered: 44 },
];
const money = (n) => "₹" + (n / 100000).toFixed(2) + "L";
function ThreeBackdrop() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      55,
      el.clientWidth / el.clientHeight,
      0.1,
      100,
    );
    camera.position.set(0, 2.6, 8);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setSize(el.clientWidth, el.clientHeight);
    el.appendChild(renderer.domElement);
    scene.add(new THREE.AmbientLight(0x8bbcff, 1.7));
    const light = new THREE.PointLight(0x00d98a, 25);
    light.position.set(2, 4, 3);
    scene.add(light);
    const road = new THREE.Mesh(
      new THREE.PlaneGeometry(14, 5),
      new THREE.MeshStandardMaterial({
        color: 0x0b2037,
        roughness: 0.7,
        metalness: 0.2,
      }),
    );
    road.rotation.x = -Math.PI / 2;
    road.position.y = -1.1;
    scene.add(road);
    for (let i = 0; i < 13; i++) {
      const line = new THREE.Mesh(
        new THREE.BoxGeometry(0.55, 0.018, 0.045),
        new THREE.MeshBasicMaterial({ color: 0x18b9ff }),
      );
      line.position.set(-6 + i, -0.07, -0.1);
      scene.add(line);
    }
    const group = new THREE.Group();
    const body = new THREE.Mesh(
      new THREE.BoxGeometry(2.2, 0.72, 0.9),
      new THREE.MeshStandardMaterial({
        color: 0x087cbd,
        metalness: 0.55,
        roughness: 0.3,
      }),
    );
    body.position.set(0, -0.35, 0);
    group.add(body);
    const cabin = new THREE.Mesh(
      new THREE.BoxGeometry(0.7, 0.62, 0.86),
      new THREE.MeshStandardMaterial({
        color: 0x0ed28a,
        metalness: 0.4,
        roughness: 0.3,
      }),
    );
    cabin.position.set(1.25, -0.3, 0);
    group.add(cabin);
    for (const x of [-0.65, 0.95, 1.55]) {
      const wheel = new THREE.Mesh(
        new THREE.CylinderGeometry(0.22, 0.22, 0.13, 24),
        new THREE.MeshStandardMaterial({ color: 0x101722, roughness: 0.8 }),
      );
      wheel.rotation.z = Math.PI / 2;
      wheel.position.set(x, -0.83, 0.48);
      group.add(wheel);
      const w2 = wheel.clone();
      w2.position.z = -0.48;
      group.add(w2);
    }
    group.position.set(0.3, 0, 0);
    scene.add(group);
    const particles = new THREE.Group();
    for (let i = 0; i < 90; i++) {
      const p = new THREE.Mesh(
        new THREE.SphereGeometry(0.018, 8, 8),
        new THREE.MeshBasicMaterial({
          color: i % 2 ? 0x16aaff : 0x00e995,
          transparent: true,
          opacity: 0.7,
        }),
      );
      p.position.set(
        (Math.random() - 0.5) * 13,
        Math.random() * 3 - 1,
        (Math.random() - 0.5) * 4,
      );
      particles.add(p);
    }
    scene.add(particles);
    let frame;
    const animate = () => {
      frame = requestAnimationFrame(animate);
      group.position.x = Math.sin(Date.now() * 0.00045) * 0.35;
      group.rotation.y = Math.sin(Date.now() * 0.0003) * 0.04;
      particles.rotation.y += 0.0005;
      renderer.render(scene, camera);
    };
    animate();
    const resize = () => {
      camera.aspect = el.clientWidth / el.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(el.clientWidth, el.clientHeight);
    };
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      renderer.dispose();
      el.removeChild(renderer.domElement);
    };
  }, []);
  return <div className="three-bg" ref={ref} />;
}

import { Upload, Users, Box, AlertTriangle, Moon, Sun, X as CloseScene, Warehouse, CircleCheck, Package } from "lucide-react";
import "./ControlRoom.css";

// Synthetic records are only used in Demo mode.
function exampleWeek(){
 const records=[];
 const volumes=[1490,1660,1910,1800,1770,1830,1876];
 let id=0;
 volumes.forEach((volume,d)=>{
  for(let j=0;j<volume;j++,id++){
   const k=id*7919%12336;
   const number=k%64;
   const location=number<26?"Badaun":number<48?"Bareilly":"Ujhani";
   records.push({ShipmentId:"DEMO-"+(100001+id),HubName:location,AgentName:"Agent "+(number+1),
    ParentHub:location==="Bareilly"?"Bareilly":"Badaun",CustomerPromiseDate:"2026-12-"+(24+d),
    LatestShipmentStatus:k<792?"Out_For_Delivery":"Delivered"});
  }
 });
 for(let j=0;j<144;j++){
  for(const state of ["Delivered","Out_For_Delivery"]){
   records.push({...records[j*73],ShipmentId:"DEMO-C"+j,LatestShipmentStatus:state});
  }
 }
 return records;
}

function PromiseRange({from,to,changeFrom,changeTo,records}){
 const ref=useRef(null);
 const range=useMemo(()=>{
  let first="",last="";
  for(const row of records){
   const day=normalizeCPD(row.CustomerPromiseDate);
   if(!/^\d{4}-\d{2}-\d{2}$/.test(day)) continue;
   if(!first||day<first)first=day;
   if(day>last)last=day;
  }
  return [first,last];
 },[records]);
 const format=(day,year=true)=>day?new Date(day+"T00:00:00").toLocaleDateString("en-GB",{day:"numeric",month:"short",year:year?"numeric":undefined}):"";
 const [a,b]=from||to?[from,to]:range;
 const caption=a&&b?(a===b?format(a):(a.slice(0,7)===b.slice(0,7)?Number(a.slice(-2)):format(a))+" – "+format(b)):a?"From "+format(a):b?"Until "+format(b):"All dates";
 useEffect(()=>{
   const close=e=>{if(!ref.current?.contains(e.target)||e.key==="Escape")ref.current.open=false};
   document.addEventListener("pointerdown",close);
   document.addEventListener("keydown",close);
   return ()=>{document.removeEventListener("pointerdown",close);document.removeEventListener("keydown",close)};
 },[]);
 return <details className="cr-date" ref={ref}>
  <summary title="Customer promise date"><CalendarDays size={17}/>{caption}<ChevronDown size={14}/></summary>
  <div><label>CPD from<input type="date" value={from} max={to||undefined} onChange={e=>changeFrom(e.target.value)}/></label>
  <label>CPD to<input type="date" value={to} min={from||undefined} onChange={e=>changeTo(e.target.value)}/></label>
  {from&&to&&from>to&&<small>Choose an end date on or after the start date.</small>}
  <button onClick={()=>{changeFrom("");changeTo("")}}>All dates</button>
  <button onClick={()=>{ref.current.open=false}}>Done</button></div></details>
}
function ControlScene({total, delivered, onOpen, locations}){
 const [truck,show]=useState(false);
 const [night,setNight]=useState(true);
 useEffect(()=>{document.documentElement.dataset.yrlSky=night?"night":"day";window.dispatchEvent(new Event("yrl-sky"))},[night,truck]);
 const points=[[14,91],[66,84],[86,77]];
 return <section className={"cr-scene "+(truck?"is-truck ":"")+(night?"":"is-day")}>
   <div className="cr-modes">
     <button onClick={()=>setNight(!night)} aria-pressed={night}>{night?<Moon size={15}/>:<Sun size={15}/>}{night?"Night view":"Bright view"}</button>
     <button onClick={()=>show(!truck)} aria-pressed={truck}>{truck?<CloseScene size={16}/>:<Box size={16}/>}{truck?"Close 3D":"3D truck"}</button>
   </div>
   <div className="cr-rate">
     <span>Delivery rate</span>
     <strong title="Delivered / all filtered shipment IDs, including conflicts">{total?(100*delivered/total).toFixed(1)+"%":"—"}</strong>
     <button onClick={onOpen}>View shipments →</button>
   </div>
   {truck?<div className="cr-model"><YrlShowroom/></div>:
    <div className="cr-route" aria-label="Illustrative hub locations">
     <svg viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 97 L140 91 Q310 90 465 92 T660 84 L860 77 L1000 71" />
     </svg>
     {locations.slice(0,3).map(({hub},i)=><React.Fragment key={hub}><b style={{left:points[i][0]+"%",top:points[i][1]+"%"}}/><span title={hub} style={{left:points[i][0]+"%",top:points[i][1]+"%"}}>{hub}</span></React.Fragment>)}
    </div>}
  </section>
}

export default function App() {
  const [hub, setHub] = useState("All Hubs"),
    [shift, setShift] = useState("All Shifts"),
    [status, setStatus] = useState("All Status"),
    [range, setRange] = useState("7D"),
    [active, setActive] = useState("Overview"),
    [rows, setRows] = useState(seed),
    [search, setSearch] = useState(""),
    [mobile, setMobile] = useState(false),[yrlFiltersOpen,setYrlFiltersOpen]= useState(false);
  const [parentHub, setParentHub] = useState("All Parent Hubs");
  const [agent, setAgent] = useState("All Agents");
  const [cpdFrom, setCpdFrom] = useState("");
  const [cpdTo, setCpdTo] = useState("");
  const [sourceRows, setUploadedData] = useState([]);
  const [dataQuality, setDataQuality] = useState(null);
  const [fileName, setFileName] = useState("");
  const [uploadError, setUploadError] = useState("");
  const [demoMode, showDemo] = useState(false);
  const uploadedData = useMemo(()=>demoMode ? exampleWeek() : sourceRows,[sourceRows,demoMode]);
  function chooseData(demo) {
    if (demoMode === demo) return;
    showDemo(demo);
    setParentHub("All Parent Hubs"); setHub("All Hubs"); setAgent("All Agents");
    setCpdFrom(""); setCpdTo(""); setStatus("All Status"); setSearch("");
    setShipPage(1); setShift("All Shifts"); setRange("7D");
    setUploadError("");
  }
  const filterOptions = useMemo(() => {
    const getUnique = (records, column) =>
      [
        ...new Set(
          records
            .map((row) => String(row[column] ?? "").trim())
            .filter(Boolean),
        ),
      ].sort();

    const parentRows = uploadedData.filter(
      (row) =>
        parentHub === "All Parent Hubs" ||
        String(row.ParentHub ?? "").trim() === parentHub,
    );

    const hubRows = parentRows.filter(
      (row) => hub === "All Hubs" || String(row.HubName ?? "").trim() === hub,
    );

    return {
      parentHubs: getUnique(uploadedData, "ParentHub"),
      hubs: getUnique(parentRows, "HubName"),
      agents: getUnique(hubRows, "AgentName"),
      statuses: getUnique(uploadedData, "LatestShipmentStatus"),
    };
  }, [uploadedData, parentHub, hub]);
  const shipmentAnalysis = useMemo(() => {
    return analyzeShipments(uploadedData);
  }, [uploadedData]);
  const filteredShipments = useMemo(() => {
    return shipmentAnalysis.validShipments.filter((row) => {
      const cpd = normalizeCPD(row.CustomerPromiseDate);

      return (
        (parentHub === "All Parent Hubs" ||
          String(row.ParentHub ?? "").trim() === parentHub) &&
        (hub === "All Hubs" || String(row.HubName ?? "").trim() === hub) &&
        (agent === "All Agents" ||
          String(row.AgentName ?? "").trim() === agent) &&
        (status === "All Status" ||
          String(row.LatestShipmentStatus ?? "").trim() === status) &&
        (!cpdFrom || (cpd && cpd >= cpdFrom)) &&
        (!cpdTo || (cpd && cpd <= cpdTo)) &&
        [row.ShipmentId,row.ParentHub,row.HubName,row.AgentName,row.LatestShipmentStatus].some(v=>String(v??"").toLowerCase().includes(search.trim().toLowerCase()))
      );
    });
  }, [shipmentAnalysis, parentHub, hub, agent, status, search, cpdFrom, cpdTo]);

  useEffect(() => {
    console.log("Filtered Shipments:", filteredShipments.length);
  }, [filteredShipments]);
  const filtered = useMemo(() => {
    const latestDate = Math.max(...rows.map((r) => Date.parse(r.date)));

    const days = parseInt(range, 10);
    const cutoff = latestDate - (days - 1) * 86400000;

    return rows.filter(
      (r) =>
        Date.parse(r.date) >= cutoff &&
        (hub === "All Hubs" || r.hub === hub) &&
        (shift === "All Shifts" || r.shift === shift) &&
        (status === "All Status" || r.status === status) &&
        `${r.id} ${r.route} ${r.driver}`
          .toLowerCase()
          .includes(search.toLowerCase()),
    );
  }, [rows, hub, shift, status, search, range]);
  const trend = useMemo(() => {
    const map = new Map();

    filteredShipments.forEach((row) => {
      const day = normalizeCPD(row.CustomerPromiseDate);
      if (!day) return;

      if (!map.has(day)) {
        map.set(day, {
          day,
          shipments: 0,
          delivered: 0,
        });
      }

      const item = map.get(day);
      item.shipments++;

      if (String(row.LatestShipmentStatus).trim() === "Delivered") {
        item.delivered++;
      }
    });

    return [...map.values()].sort((a, b) => a.day.localeCompare(b.day));
  }, [filteredShipments]);
  const total = filtered.length,
    del = filtered.filter((x) => x.status === "Delivered").length,
    pending = filtered.filter((x) => x.status === "Pending").length,
    returns = filtered.filter((x) => x.status === "Returned").length,
    transit = filtered.filter((x) => x.status === "In Transit").length,
    rev = filtered.reduce((a, b) => a + b.revenue, 0),
    cost = filtered.reduce((a, b) => a + b.cost, 0);
  const filteredConflicts = shipmentAnalysis.conflictingShipments.filter(
    (group) =>
      group.some((row) => {
        const cpd = normalizeCPD(row.CustomerPromiseDate);

        return (
          (parentHub === "All Parent Hubs" ||
            String(row.ParentHub ?? "").trim() === parentHub) &&
          (hub === "All Hubs" || String(row.HubName ?? "").trim() === hub) &&
          (agent === "All Agents" ||
            String(row.AgentName ?? "").trim() === agent) &&
          (status === "All Status" ||
            String(row.LatestShipmentStatus ?? "").trim() === status) &&
          (!cpdFrom || (cpd && cpd >= cpdFrom)) &&
          (!cpdTo || (cpd && cpd <= cpdTo)) &&
          [row.ShipmentId,row.ParentHub,row.HubName,row.AgentName,row.LatestShipmentStatus].some(v=>String(v??"").toLowerCase().includes(search.trim().toLowerCase()))
        );
      }),
  );

  const kpis = [
    [
      "Total Shipments",
      filteredShipments.length + filteredConflicts.length,
      Package,
      "blue",
    ],
    [
      "Delivered",
      filteredShipments.filter(
        (row) => row.LatestShipmentStatus === "Delivered",
      ).length,
      CircleCheck,
      "green",
    ],
    [
      "Out for Delivery",
      filteredShipments.filter(
        (row) => row.LatestShipmentStatus === "Out_For_Delivery",
      ).length,
      Truck,
      "yellow",
    ],
    ["Conflicts", filteredConflicts.length, AlertTriangle, "purple"],
  ];
  const hubData = useMemo(() => {
    const map = new Map();

    filteredShipments.forEach((row) => {
      const hub = String(row.HubName ?? "").trim();
      if (!hub) return;

      if (!map.has(hub)) {
        map.set(hub, {
          hub,
          shipments: 0,
          delivered: 0,
        });
      }

      const item = map.get(hub);
      item.shipments++;

      if (String(row.LatestShipmentStatus).trim() === "Delivered") {
        item.delivered++;
      }
    });

    return [...map.values()]
      .sort((a, b) => b.shipments - a.shipments)
      .slice(0, 10);
  }, [filteredShipments]);

  const causes = Object.entries(
    filtered
      .filter((x) => x.status === "Pending" || x.status === "Returned")
      .reduce((a, x) => ((a[x.reason] = (a[x.reason] || 0) + 1), a), {}),
  ).map(([name, value]) => ({ name, value }));
    const liveAnalytics = useMemo(() => {
    const agents = new Map();
    const statuses = new Map();

    let missingAgent = 0;
    let missingHub = 0;
    let missingCPD = 0;

    for (const row of filteredShipments) {
      const name = String(row.AgentName ?? "").trim();
      const hubName = String(row.HubName ?? "").trim();
      const state = String(
        row.LatestShipmentStatus ?? ""
      ).trim() || "Unknown";

      if (!name) missingAgent++;
      if (!hubName) missingHub++;
      if (!String(row.CustomerPromiseDate ?? "").trim())
        missingCPD++;

      if (name) {
        const item = agents.get(name) || {
          name,
          total: 0,
          delivered: 0,
          ofd: 0
        };

        item.total++;
        if (state === "Delivered") item.delivered++;
        if (state === "Out_For_Delivery") item.ofd++;

        agents.set(name, item);
      }

      statuses.set(state, (statuses.get(state) || 0) + 1);
    }

    const colors = [
      "#00dda1", "#17a8ff", "#ffbf47",
      "#a879ff", "#ff6384", "#00ced1",
      "#fb923c", "#818cf8", "#a3e635",
      "#f472b6", "#38bdf8", "#94a3b8"
    ];

    const topAgents = [...agents.values()]
      .sort((a,b) => b.total - a.total ||
        a.name.localeCompare(b.name))
      .slice(0,10);

    const statusData = [...statuses.entries()]
      .sort((a,b) => b[1] - a[1])
      .map(([name,value],i) => ({
        name: name.replaceAll("_"," "),
        value,
        color: colors[i % colors.length]
      }));

    const valid = filteredShipments.length;
    const conflicts = filteredConflicts.length;
    const count = valid + conflicts;

    return {
      topAgents,
      statusData,
      valid,
      conflicts,
      count,
      missingAgent,
      missingHub,
      missingCPD,
      quality: count ? (valid/count*100).toFixed(2) : null
    };
  }, [filteredShipments, filteredConflicts]);

  const [shipPage, setShipPage] = useState(1);
  const [shipLimit, setShipLimit] = useState(25);

  useEffect(() => {
    setShipPage(1);
  }, [filteredShipments, shipLimit]);

  const shipCount = filteredShipments.length;

  const shipPages = Math.max(
    1, Math.ceil(shipCount / shipLimit)
  );

  const currentShipPage = Math.min(shipPage, shipPages);
  const shipStart = (currentShipPage - 1) * shipLimit;

  const visibleShipments = filteredShipments.slice(
    shipStart, shipStart + shipLimit
  );

  function shipmentDate(value) {
    if (!value) return "";
    if (value instanceof Date) {
      return Number.isNaN(value.getTime())
        ? ""
        : value.toISOString().slice(0,10);
    }
    return String(value).trim().slice(0,10);
  }

  function shipmentColor(value) {
    const s = String(value ?? "")
      .toLowerCase()
      .replaceAll("_"," ");

    if (s === "delivered") return "#00dda1";
    if (s === "out for delivery") return "#ffbf47";
    if (s.includes("return")) return "#c084fc";
    if (s.includes("cancel")) return "#fb7185";
    if (s.includes("pending")) return "#fb923c";
    if (s.includes("transit")) return "#38bdf8";

    return "#a5b4fc";
  }

  function exportCsv() {
    if (!filteredShipments.length) {
      alert("No valid shipments to export.");
      return;
    }

    const headers = [
      "ShipmentId",
      "ParentHub",
      "HubName",
      "AgentName",
      "CustomerPromiseDate",
      "LatestShipmentStatus"
    ];

    const escapeCsv = (value) => {
      let text = String(value ?? "");

      if (/^\s*[=+@-]/.test(text)) {
        text = "'" + text;
      }

      return '"' + text.replaceAll('"','""') + '"';
    };

    const csv = [
      headers.join(","),
      ...filteredShipments.map(r => [
        r.ShipmentId,
        r.ParentHub,
        r.HubName,
        r.AgentName,
        shipmentDate(r.CustomerPromiseDate),
        r.LatestShipmentStatus
      ].map(escapeCsv).join(","))
    ].join("\r\n");

    const blob = new Blob(
      ["\uFEFF", csv],
      {type:"text/csv;charset=utf-8;"}
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download =
      `YRL_${demoMode?"DEMO_":""}Shipments_${new Date().toISOString().slice(0,10)}.csv`;

    document.body.appendChild(link);
    link.click();
    link.remove();

    setTimeout(() => URL.revokeObjectURL(url),1000);
  }
  async function handleExcelUpload(event) {
    const file = event.target.files?.[0];

    if (!file) return;

    try {
      setUploadError("");

      const records = await importExcel(file);
      const result = cleanShipmentData(records);

      setUploadedData(result.cleanedRows);
      setDataQuality(result);
      setFileName(file.name); showDemo(false); setShipPage(1);
      setParentHub("All Parent Hubs"); setHub("All Hubs"); setAgent("All Agents");
      setCpdFrom("");setCpdTo("");setStatus("All Status");setSearch("");

      console.table({
        "Raw Records": result.totalRecords,
        "Duplicates Removed": result.duplicatesRemoved,
        "Cleaned Records": result.cleanedRows.length,
        "Unique Shipments": result.uniqueShipments,
        "Conflicting Groups": result.conflictingGroups,
      });
    } catch (error) {
      setUploadError(error.message);
    } finally {
      event.target.value = "";
    }
  }
  function addDemo() {
    const id = "YRL-" + (9020 + rows.length);
    setRows([
      {
        id,
        hub: hub === "All Hubs" ? "Badaun" : hub,
        route: "Badaun → Delhi",
        date: "2026-12-25",
        shift: "Morning",
        status: "Delivered",
        reason: "—",
        revenue: 15000,
        cost: 10000,
        truck: "20 FT Container",
        driver: "Demo Driver",
      },
      ...rows,
    ]);
    gsap.fromTo(
      ".kpi",
      { scale: 0.98 },
      { scale: 1, duration: 0.35, stagger: 0.06 },
    );
  }
  const nav = [
    ["Overview", LayoutDashboard],
    ["Shipments", Truck],
["Agent Performance", ChartNoAxesCombined],
    ["Fleet & Routes", Route],
    ["Hub Performance", MapPin],
    ["Root Cause Analysis", Search],
    ["Reports", ChartNoAxesCombined],
  ];
  return (
    <div className="shell yrl-control">
      <aside data-yrl-drawer="" className={`sidebar ${mobile ? "open" : ""}`}>
        <div className="brand">
          <div className="brand-logo">
            YRL<span>.</span>
          </div>
          <div>
            <b>YADAV ROAD LINES</b>
            <small>LOGISTICS INTELLIGENCE</small>
          </div>
          <button className="close" onClick={() => setMobile(false)}>
            <X />
          </button>
        </div>
        <a href="/projects" className="back-portfolio">
          ← Back to Portfolio
        </a>
        <div className="side-label">WORKSPACE</div>
        {nav.map(([n, I]) => (
          <button
            key={n}
            className={"nav " + (active === n ? "selected" : "")}
            onClick={() => {
              setActive(n);
              setMobile(false);
            }}
          >
            <I size={18} />
            {n}
          </button>
        ))}
        <div className="side-bottom">
          <div className="live-dot" /> Logistics Intelligence{" "}
          <small>Operational Analytics</small>
        </div>
      </aside>
      <main data-yrl-phone="" className="yvmain main"><style>{"\n[data-yrl-phone] .yrl-filter-toggle{display:none!important}\n@media(max-width:850px){\n:has(>main[data-yrl-phone]):has(>aside.sidebar){display:block!important;width:100%!important;min-width:0!important}\nbody aside.sidebar[data-yrl-drawer]{position:fixed!important;inset:0 auto 0 0!important;z-index:9999!important;display:none!important;flex-direction:column!important;width:min(88vw,320px)!important;max-width:100%!important;height:100dvh!important;overflow:auto!important;transform:none!important;box-sizing:border-box;padding:16px!important;background:#081b31!important}\nbody aside.sidebar[data-yrl-drawer].open{display:flex!important;box-shadow:0 0 0 100vmax #020b18ab}\naside.sidebar[data-yrl-drawer] .brand{display:flex;flex-wrap:wrap;margin-bottom:12px;padding:4px 0 12px}\naside.sidebar[data-yrl-drawer] :is(.close,.nav,a){min-height:44px!important;white-space:normal!important;flex-shrink:0!important}\naside.sidebar[data-yrl-drawer] .close{display:grid!important;place-items:center;width:44px}\naside.sidebar[data-yrl-drawer] :has(>.nav){display:flex!important;flex-direction:column!important;overflow:visible!important}\nmain[data-yrl-phone]{margin:0!important;width:100%!important;min-width:0!important;padding:12px!important;box-sizing:border-box}\nmain[data-yrl-phone] header.top{display:grid!important;grid-template-columns:44px minmax(0,1fr)!important;gap:12px!important;align-items:center}\nmain[data-yrl-phone] .hamb{display:grid!important;width:44px;height:44px;place-items:center}\nmain[data-yrl-phone] header.top>div:first-of-type{display:block!important;min-width:0}\nmain[data-yrl-phone] .crumb{font-size:12px;margin-bottom:4px}\nmain[data-yrl-phone] header.top h1{font-size:clamp(18px,5vw,23px)!important;line-height:1.2;overflow-wrap:normal}\nmain[data-yrl-phone] .top-right{grid-column:1/-1;margin:0!important;flex-wrap:wrap!important;gap:8px!important}\nmain[data-yrl-phone] .top-right button{font-size:13px!important;min-height:44px}\nmain[data-yrl-phone] [data-yrl-filters]{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;padding:8px 12px!important;gap:10px!important}\nmain[data-yrl-phone] [data-yrl-filters]>.yrl-filter-toggle{display:flex!important;grid-column:1/-1;align-items:center;justify-content:space-between;min-height:44px;background:transparent;color:#eef7ff;border:0;font:inherit;font-weight:600;padding:0 4px}\nmain[data-yrl-phone] .yrl-filter-toggle span{color:#50e5bb;font-size:13px}\nmain[data-yrl-phone] [data-yrl-filters] :is(.filter-title,.filter-spacer),main[data-yrl-phone] [data-yrl-filters]:has(>.yrl-filter-toggle[aria-expanded=false])>:not(.yrl-filter-toggle){display:none!important}\nmain[data-yrl-phone] [data-yrl-filters] label{font-size:13px!important;min-width:0;display:grid;gap:5px}\nmain[data-yrl-phone] [data-yrl-filters] :is(input,select){width:100%;min-width:0;box-sizing:border-box;font-size:16px;min-height:44px}\nmain[data-yrl-phone] .hero{height:auto!important;display:flex;flex-direction:column;padding:16px!important;gap:10px}\nmain[data-yrl-phone] .hero :is(.hero-content,.hero-foot,.hero-image){position:relative!important;inset:auto!important;width:100%!important;max-width:100%!important}\nmain[data-yrl-phone] :has(>.hero-image)>.hero-content,main[data-yrl-phone] :has(>.hero-image)>:has(h2):not(.hero-image){position:relative!important;inset:auto!important;transform:none!important;flex:none!important;order:0}\nmain[data-yrl-phone] .hero-image:has(canvas,.yrl-showroom){flex:none!important;position:relative!important;inset:auto!important;width:100%!important;height:clamp(220px,60vw,310px)!important;order:1}\nmain[data-yrl-phone] .hero-foot{order:2}\nmain[data-yrl-phone] .hero p{font-size:14px;line-height:1.5}\nmain[data-yrl-phone] .hero-actions{flex-wrap:wrap;gap:10px}\nmain[data-yrl-phone] .hero-actions :is(button,span){font-size:13px}\nmain[data-yrl-phone] .hero-actions button{min-height:44px}\nmain[data-yrl-phone] .kpis{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:10px!important}\nmain[data-yrl-phone] .kpi{min-width:0;overflow-wrap:anywhere}\nmain[data-yrl-phone] .kpi :is(span,small){font-size:12px}\nmain[data-yrl-phone] :is(.grid-two,.grid-three){grid-template-columns:minmax(0,1fr)!important}\nmain[data-yrl-phone] :is(.panel,.recharts-responsive-container,.table-wrap){min-width:0!important;max-width:100%!important;box-sizing:border-box}\nmain[data-yrl-phone] .table-wrap{overflow-x:auto}\n}\n@media(max-width:380px){main[data-yrl-phone] [data-yrl-filters]{grid-template-columns:minmax(0,1fr)!important}}\n"}</style><style>{"main.yvmain{min-width:0}\n.yvmain input[type=date]{color-scheme:dark;background:#10283f;color:#eef8ff;border:1px solid #31526b;border-radius:8px;padding:8px}\n@media(max-width:850px){\n:has(>main.yvmain){display:block!important;max-width:100%!important;width:100%!important;height:auto!important;overflow:visible!important}\n:has(>main.yvmain)>:is(aside,.sidebar,:has(.nav)){display:block!important;position:relative!important;inset:auto!important;transform:none!important;width:100%!important;height:auto!important;box-sizing:border-box;padding:12px!important}\n:has(>main.yvmain)>:is(aside,.sidebar) :is(.sidebar-footer,.side-footer,.side-bottom,.nav-label){display:none!important}\n:has(>main.yvmain) :has(>.nav){display:flex!important;flex-flow:row nowrap!important;gap:6px!important;overflow-x:auto!important;max-width:100%;scrollbar-width:thin}\n:has(>main.yvmain) .nav{display:flex!important;flex:0 0 auto!important;align-items:center;width:auto!important;padding:12px!important;font-size:13px!important;white-space:nowrap}\nmain.yvmain{margin:0!important;padding:12px!important;width:100%!important;max-width:100%!important;box-sizing:border-box;overflow:visible!important;height:auto!important}\n.yvmain *{box-sizing:border-box}\n.yvmain :is(header,.topbar,.actions,.top-actions,.panel-head,.header-actions,.table-wrap>div){flex-wrap:wrap!important;gap:9px!important;max-width:100%}\n.yvmain :is(header,.topbar,.top-actions,header>div,.topbar>div){display:flex!important;flex-wrap:wrap!important;min-width:0;overflow-wrap:anywhere;gap:10px}\n.yvmain h1{font-size:clamp(21px,5vw,30px)!important}\n.yvmain :is(.filters,.filter-bar,:has(>label input[type=date])){display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:10px!important}\n.yvmain label:has(select,input[type=date]){display:grid!important;gap:6px;min-width:0!important;width:100%!important}\n.yvmain :is(select,input:not([type=file])){min-width:0!important;max-width:100%!important;width:100%!important;min-height:42px;font-size:16px!important}\n.yvmain :is(.kpis,:has(>.kpi),.ytcards){display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:10px!important}\n.yvmain :is(.grid-two,.grid-three,:has(>article.panel)){grid-template-columns:minmax(0,1fr)!important}\n.yvmain :is(.panel,.kpi,.ytabs,.table-wrap,.search){min-width:0!important;max-width:100%!important}\n.yvmain :is(.panel,.kpi){padding:13px!important;height:auto!important}\n.yvmain .kpi strong{font-size:24px!important}\n.yvmain :is(.table-wrap,.ytscroll,:has(>table)){overflow-x:auto!important;max-width:100%;min-width:0}\n.yvmain table{width:max-content!important;min-width:100%!important}\n.yvmain button{min-height:40px;white-space:normal}\n}\n@media(max-width:800px){\n}\n@media(max-width:370px){.yvmain :is(.filters,.filter-bar,:has(>label input[type=date]),.ytcards){grid-template-columns:minmax(0,1fr)!important}}\n.yv{min-width:0;padding:clamp(14px,2vw,28px);background:linear-gradient(115deg,#102c46,#091c33);border:1px solid #294962;border-radius:18px;color:#e9f6ff;font-size:14px}\n.yv h2{margin:7px 0;color:#fff;font-size:clamp(20px,3vw,27px)}.yv p,.yv span{color:#b3cce1;line-height:1.65}\n.yv small{letter-spacing:2px;font-weight:bold;color:#17dcab}.yv b{color:#35eab9;overflow-wrap:anywhere}\n.yvtools{display:flex;align-items:center;flex-wrap:wrap;gap:10px;margin:12px 0}.yvtools span{margin-left:auto}\n.yv input,.yv button{border:1px solid #345771;border-radius:10px;background:#0b233b;color:#c5e9ff;padding:11px 14px;font:inherit;max-width:100%}\n.yv button{cursor:pointer}.yv button:hover,.yv button[aria-pressed=true]{background:#083f41;border-color:#05b590;color:#3bf1b9}\n.yvscroll{max-height:390px;overflow:auto;scrollbar-width:thin;scrollbar-color:#1dbbad #081b30}\n.yvlink{display:grid;align-items:center;text-align:center;grid-template-columns:1fr 1.3fr 1fr;gap:15px;background:#061b2e;margin:8px 4px;padding:15px;border:1px solid #21435b;border-radius:12px;font-size:13px}\n.yvlink b{background:#11d8af19;border-radius:9px;padding:14px 6px}.yvlink b:last-child{color:#55c5ff;background:#1b9dff1c}\n.yvroad{height:3px;margin:17px 0;background:linear-gradient(90deg,#09dca6,#26a6ff);position:relative}\n.yvroad svg,.yvroad i{position:absolute;top:50%;transform:translateY(-50%);left:calc(50% - 12px);background:#061b2e;color:#32e8bf}\n.yvroad i{width:10px;height:10px;background:#44efd0;left:calc(50% - 5px);border-radius:50%}\n@media(prefers-reduced-motion:no-preference){.yvroad svg{animation:yrlGo 5s linear infinite}}\n@keyframes yrlGo{from{left:0}to{left:calc(100% - 24px)}}\n.yvitem{border-top:1px solid #25405a;padding:7px 0}.yvtrack,.yvtrack div{border-radius:7px;height:9px;background:#1b3952}.yvtrack>div{background:#1e9ff3}.yvtrack>div>div{background:#13d797}\n.yvgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,190px),1fr));gap:12px}.yvgrid button{text-align:left;padding:18px}.yvgrid strong{display:block;color:#43c5ff;font-size:22px;margin:14px 0}\n@media(max-width:700px){.yvlink{grid-template-columns:1fr}.yvtools span{margin-left:0}.yvmain .yvwrap,.yvmain .yvwrap>article{min-width:0;max-width:100%}.yvwrap>article>div:has(table){overflow-x:auto!important}}\n"}</style>
        <header className="top">
          <button className="hamb" aria-label="Menu" aria-expanded={mobile} onClick={() => setMobile(!mobile)}>
            <Menu />
          </button>
          <div>
            <div className="crumb">
              YRL / <b>{active}</b>
            </div>
            <h1>
              {active === "Overview"
                ? "Logistics Control Room"
                : active}
            </h1>
          </div>
          <div className="top-right">
            <style>{`
              .yrl-control .yrl-data-mode{display:flex;align-items:center;padding:3px;gap:3px;border:1px solid #31516d;background:#05101f;border-radius:11px}
              .yrl-control .yrl-data-mode button{border:none;border-radius:8px;min-height:34px;font-size:13px;font-weight:700;padding:6px 14px;color:#b8cce1;cursor:pointer;background:transparent}
              .yrl-control .yrl-data-mode button[aria-pressed=true]{color:#49ffcc;background:#103b38;box-shadow:inset 0 0 0 1px #25977a}
              .yrl-control .yrl-data-mode button:first-child[aria-pressed=true]{color:#ffd584;background:#3d301c;box-shadow:inset 0 0 0 1px #a88339}
              .yrl-control .yrl-data-mode button:focus-visible{outline:2px solid white}
              .yrl-control .yrl-data-mode button:hover{color:white}
              .yrl-control .cr-source-hint{font-size:13px;color:#b0cde1;margin:0 0 12px}
              .yrl-control .cr-source-hint[data-demo=true]{color:#ffcf7b}
              .yrl-control .top .export:disabled{opacity:.55;cursor:default}
              @media(max-width:850px){.yrl-control .yrl-data-mode{flex:1 0 100%;box-sizing:border-box}.yrl-control .yrl-data-mode button{flex:1;min-height:42px}}
            `}</style>
            <div className="yrl-data-mode" role="group" aria-label="Data source">
              <button type="button" aria-pressed={demoMode} onClick={()=>chooseData(true)}>Demo</button>
              <button type="button" aria-pressed={!demoMode} onClick={()=>chooseData(false)}>Real Data</button>
            </div>
            <button className="export" disabled={!filteredShipments.length} onClick={exportCsv}>
              <Download size={16} /> Export CSV
            </button>
            <label className="upload-excel" tabIndex={0} onKeyDown={e=>{if(["Enter"," "].includes(e.key)){e.preventDefault();e.currentTarget.querySelector("input").click()}}}>
              <Upload size={16}/> Import Excel
              <input
                type="file"
                accept=".xlsx"
                onChange={handleExcelUpload}
                hidden
              />
            </label>

            {!demoMode && fileName && (
              <span>
                {fileName} | {uploadedData.length} records
              </span>
            )}

            {uploadError && (
              <span style={{ color: "#ff5252" }}>{uploadError}</span>
            )}
            <div className="user">VS</div>
          </div>
        </header>
        {(demoMode || !fileName) && <div className="cr-source-hint" data-demo={demoMode} role="status">
          {demoMode ? "Demo · Sample shipments only" : "No workbook loaded. Select Import Excel to view your shipments."}
        </div>}
        <div hidden={demoMode}><YrlLocalControls rows={sourceRows} name={fileName} loadRows={setUploadedData} loadName={setFileName}/></div>
        <div data-yrl-filters="" className="filters"><button type="button" className="yrl-filter-toggle" aria-expanded={yrlFiltersOpen} onClick={()=>setYrlFiltersOpen(v=>!v)}>Filters <span>{yrlFiltersOpen?"Hide −":"Show +"}</span></button>
          <div className="filter-title">
            <Filter size={15} /> Filters
          </div>
          <label>
            Parent Hub
            <select
              value={parentHub}
              onChange={(e) => {
                setParentHub(e.target.value);
                setHub("All Hubs");
                setAgent("All Agents");
              }}
            >
              <option>All Parent Hubs</option>
              {filterOptions.parentHubs.map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </label>

          <label>
            Hub
            <select
              value={hub}
              onChange={(e) => {
                setHub(e.target.value);
                setAgent("All Agents");
              }}
            >
              <option>All Hubs</option>
              {filterOptions.hubs.map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </label>

          <label>
            Agent
            <select value={agent} onChange={(e) => setAgent(e.target.value)}>
              <option>All Agents</option>
              {filterOptions.agents.map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </label>

          <label>
            Status
            <select value={status} onChange={(e) => setStatus(e.target.value)}>
              <option>All Status</option>
              {filterOptions.statuses.map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </label>

          <PromiseRange from={cpdFrom} to={cpdTo} changeFrom={setCpdFrom} changeTo={setCpdTo} records={uploadedData}/>
          <div className="filter-spacer" />
          <button
            className="reset"
            onClick={() => {
              setParentHub("All Parent Hubs");
              setHub("All Hubs");
              setAgent("All Agents");
              setStatus("All Status");
              setCpdFrom("");
              setCpdTo("");
              setSearch("");
              setShift("All Shifts");
              setRange("7D");
            }}
          >
            Reset
          </button>
        </div>
        
{active==="Agent Performance" ? (
 <YRLAgentDashboard key={String(demoMode)} rows={filteredShipments} dateFn={normalizeCPD}/>
) : active==="Overview" ? (

          <>
            <ControlScene total={kpis[0][1]} delivered={kpis[1][1]} locations={!demoMode?hubData:[...hubData].sort((a,b)=>["Badaun","Ujhani","Bareilly"].indexOf(a.hub)-["Badaun","Ujhani","Bareilly"].indexOf(b.hub))} onOpen={()=>setActive("Shipments")}/>
            <section className="kpis">
              {kpis.map(([name, value, I, color]) => (
                <button
                  className={`kpi ${color}`}
                  key={name}
                  onClick={() => {
                    if(name==="Conflicts"){setActive("Root Cause Analysis");return}
                    setStatus(name==="Delivered"?"Delivered":name==="Out for Delivery"?"Out_For_Delivery":"All Status");
                    setActive("Shipments");
                  }}
                >
                  <div className="kpi-top">
                    <span>{name}</span>
                    <I size={19} />
                  </div>
                  <strong>{value.toLocaleString("en-US")}</strong>
                  <small>
                    {name === "Total Shipments"
                      ? "Across selected filters"
                      : `${filteredShipments.length + filteredConflicts.length ? ((value / (filteredShipments.length + filteredConflicts.length)) * 100).toFixed(2) : "0.00"}% of filtered shipments`}
                  </small>
                </button>
              ))}
              <div className="kpi revenue">
                <div className="kpi-top">
                  <span>Total Hubs</span>
                  <Warehouse size={19} />
                </div>
                <strong>
                  {
                    new Set(
                      filteredShipments
                        .map((r) => String(r.HubName ?? "").trim())
                        .filter(Boolean),
                    ).size
                  }
                </strong>
                <small>Unique non-conflicting hubs</small>
              </div>

              <div className="kpi success">
                <div className="kpi-top">
                  <span>Total Agents</span>
                  <Users size={19} />
                </div>
                <strong>
                  {
                    new Set(
                      filteredShipments
                        .map((r) => String(r.AgentName ?? "").trim())
                        .filter(Boolean),
                    ).size
                  }
                </strong>
                <small>Unique agents in valid shipments</small>
              </div>
            </section>
            <section className="grid-two">
              <article className="panel chart-panel">
                <div className="panel-head">
                  <div>
                    <h3>Shipment trends</h3>
                    <p>Shipments by Customer Promise Date</p>
                  </div>
                  <span className="legend">
                    <i /> Shipments <i className="lg-green" /> Delivered
                  </span>
                </div>
                <ResponsiveContainer width="100%" height={166}>
                  <AreaChart data={trend}>
                    <defs>
                      <linearGradient id="blueArea" x1="0" y1="0" x2="0" y2="1">
                        <stop
                          offset="0%"
                          stopColor="#1a9fff"
                          stopOpacity={0.3}
                        />
                        <stop
                          offset="100%"
                          stopColor="#1a9fff"
                          stopOpacity={0}
                        />
                      </linearGradient>
                    </defs>
                    <CartesianGrid stroke="#1b3552" strokeDasharray="3 3" />
                    <XAxis dataKey="day" stroke="#9ab6cd" tickLine={false} minTickGap={14} tickFormatter={day=>/^\d{4}-\d{2}-\d{2}$/.test(day)?new Date(day+"T00:00:00").toLocaleDateString("en-GB",{day:"numeric",month:"short"}):day} />
                    <YAxis width={46} allowDecimals={false} stroke="#9ab6cd" tickLine={false} />
                    <Tooltip
                      contentStyle={{
                        background: "#0b1d34",
                        border: "1px solid #315273",
                        borderRadius: 10,
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="shipments" dot={trend.length<=12} name="Shipments"
                      stroke="#52adff"
                      fill="url(#blueArea)"
                      strokeWidth={2.5}
                    />
                    <Area
                      type="monotone"
                      dataKey="delivered" dot={trend.length<=12} name="Delivered"
                      stroke="#36efbc"
                      fill="#16dca4" fillOpacity={0.08}
                      strokeWidth={2.5}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </article>
              <article className="panel cr-hubs">
                <div className="panel-head"><div><h3>Hub performance</h3><p>Delivery rate · top 10 hubs by valid shipment volume</p></div><MapPin size={18}/></div>
                <div className="cr-list">
                {hubData.length===0&&<p>No hubs match these filters.</p>}
                {hubData.map(({hub,shipments,delivered})=>{
                  const score=100*delivered/shipments;
                  return <button key={hub} title={hub+" · "+delivered+" of "+shipments+" delivered"} onClick={()=>{setHub(hub); setAgent("All Agents");setActive("Hub Performance")}}>
                    <span>{hub}</span><i><em style={{width:score+"%"}}/></i><strong>{score.toFixed(1)}%</strong>
                  </button>
                })}
                </div>
              </article>
            </section>
            <section className="grid-three">

  <article className="panel compact"
    style={{minHeight:320,minWidth:0}}>

    <div className="panel-head">
      <div>
        <h3>Top 10 Agent Performance</h3>
        <p>Ranked by valid shipment volume</p>
      </div>
      <Activity size={18} color="#00dda1"/>
    </div>

    <div style={{
      maxHeight:245,
      overflowY:"auto",
      paddingRight:8,
      scrollbarWidth:"thin",
      scrollbarColor:"#245275 transparent"
    }}>

      {liveAnalytics.topAgents.length === 0 &&
        <p style={{color:"#94a3b8"}}>No agent data</p>
      }

      {liveAnalytics.topAgents.map((a,i)=>(
        <div key={a.name} style={{marginBottom:15}}>
          <div style={{
            display:"flex",
            justifyContent:"space-between",
            gap:8,
            fontSize:12
          }}>
            <span style={{
              color:"#dbeafe",
              overflowWrap:"anywhere"
            }}>
              {i+1}. {a.name}
            </span>
            <b style={{color:"#38bdf8"}}>
              {a.total.toLocaleString("en-IN")}
            </b>
          </div>

          <div style={{
            height:6,
            background:"#19344e",
            borderRadius:10,
            margin:"7px 0",
            overflow:"hidden"
          }}>
            <div style={{
              height:"100%",
              width:`${a.total/liveAnalytics.topAgents[0].total*100}%`,
              background:"linear-gradient(90deg,#168fff,#00dda1)",
              borderRadius:10,
              transition:"width .5s ease"
            }}/>
          </div>

          <div style={{
            display:"flex",
            justifyContent:"space-between",
            fontSize:10
          }}>
            <span style={{color:"#00dda1"}}>
              Delivered {a.delivered}
            </span>
            <span style={{color:"#ffbf47"}}>
              OFD {a.ofd}
            </span>
          </div>
        </div>
      ))}
    </div>
  </article>

  <article className="panel compact"
    style={{minHeight:320,minWidth:0}}>

    <div className="panel-head">
      <div>
        <h3>Data Quality Analysis</h3>
        <p>Shipment ID consistency</p>
      </div>
      <PackageCheck size={18} color="#00dda1"/>
    </div>

    <div style={{
      fontSize:32,
      fontWeight:800,
      color:"#00dda1",
      marginTop:12
    }}>
      {liveAnalytics.quality === null
        ? "—" : `${liveAnalytics.quality}%`}
    </div>

    <small style={{color:"#94a3b8"}}>
      Non-conflicting shipment IDs
    </small>

    <div style={{
      height:7,
      background:"#19344e",
      borderRadius:10,
      overflow:"hidden",
      margin:"12px 0 18px"
    }}>
      <div style={{
        height:"100%",
        width:`${liveAnalytics.quality ?? 0}%`,
        background:"linear-gradient(90deg,#159cff,#00dda1)",
        transition:"width .5s"
      }}/>
    </div>

    {[
      ["Valid Shipments",liveAnalytics.valid,"#00dda1"],
      ["Conflicting IDs",liveAnalytics.conflicts,"#ff6384"],
      ["Missing Agent",liveAnalytics.missingAgent,"#ffbf47"],
      ["Missing Hub",liveAnalytics.missingHub,"#ffbf47"],
      ["Missing CPD",liveAnalytics.missingCPD,"#ffbf47"]
    ].map(([label,value,color])=>(
      <div key={label} style={{
        display:"flex",
        justifyContent:"space-between",
        marginBottom:11,
        fontSize:12,
        color:"#aec5dc"
      }}>
        <span>{label}</span>
        <b style={{color}}>
          {value.toLocaleString("en-IN")}
        </b>
      </div>
    ))}

    <small style={{color:"#829bb5",fontSize:10}}>
      Missing fields counted in valid shipments.
    </small>
  </article>

  <article className="panel compact"
    style={{minHeight:320,minWidth:0}}>

    <div className="panel-head">
      <div>
        <h3>Shipment Status</h3>
        <p>All filtered non-conflicting shipments</p>
      </div>
      <PackageCheck size={18} color="#38bdf8"/>
    </div>

    {liveAnalytics.valid > 0 ? (
      <>
        <div style={{position:"relative",height:145}}>
          <ResponsiveContainer width="100%" height={145}>
            <PieChart>
              <Pie
                data={liveAnalytics.statusData}
                dataKey="value"
                nameKey="name"
                innerRadius={47}
                outerRadius={67}
                stroke="none"
                paddingAngle={0}
              >
                {liveAnalytics.statusData.map((s,i)=>(
                  <Cell key={i} fill={s.color}/>
                ))}
              </Pie>

              <Tooltip
                wrapperStyle={{zIndex:5}}
                contentStyle={{
                  background:"#0b1d34",
                  border:"1px solid #315273",
                  borderRadius:10
                }}
                itemStyle={{color:"#fff"}}
              />
            </PieChart>
          </ResponsiveContainer>

          <div style={{
            position:"absolute",
            inset:0,
            display:"flex",
            flexDirection:"column",
            alignItems:"center",
            justifyContent:"center",
            pointerEvents:"none"
          }}>
            <b style={{fontSize:18,color:"#fff"}}>
              {liveAnalytics.valid.toLocaleString("en-IN")}
            </b>
            <small style={{fontSize:10,color:"#94a3b8"}}>
              Shipments
            </small>
          </div>
        </div>

        <div style={{
          maxHeight:105,
          overflowY:"auto",
          paddingRight:6,
          scrollbarWidth:"thin",
          scrollbarColor:"#245275 transparent"
        }}>
          {liveAnalytics.statusData.map((s,i)=>(
            <div key={i} style={{
              display:"flex",
              alignItems:"center",
              gap:7,
              marginBottom:9,
              fontSize:11
            }}>
              <div style={{
                width:8,
                height:8,
                background:s.color,
                borderRadius:"50%",
                flexShrink:0
              }}/>
              <span style={{
                flex:1,
                color:"#c6d8ee",
                overflowWrap:"anywhere"
              }}>
                {s.name}
              </span>
              <b>{s.value.toLocaleString("en-IN")}</b>
              <span style={{
                color:s.color,
                minWidth:49,
                textAlign:"right"
              }}>
                {(s.value/liveAnalytics.valid*100).toFixed(2)}%
              </span>
            </div>
          ))}
        </div>
      </>
    ) : (
      <p style={{color:"#94a3b8"}}>No shipment data</p>
    )}
  </article>

</section>
          </>
        ) : (
          (
active === "Shipments" ? (
<section className="panel table-panel">
            <div className="panel-head">
              <div>
                <h3>{active}</h3>
                <p>Filtered shipment records</p>
              </div>
              <button className="export" onClick={()=>setSearch("")}>Clear Search</button>
            </div>
            <div className="search">
              <Search size={16} />
              <input
                placeholder="Search Shipment ID, Hub or Agent"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="table-wrap">
              <div style={{
  display:"flex",
  justifyContent:"space-between",
  alignItems:"center",
  flexWrap:"wrap",
  gap:12,
  padding:"16px 12px"
}}>
  <div>
    <strong style={{
      color:"#00dda1",
      fontSize:19
    }}>
      {shipCount.toLocaleString("en-IN")}
    </strong>

    <span style={{
      color:"#9cb5cf",
      marginLeft:8,
      fontSize:13
    }}>
      Valid Shipments
    </span>
  </div>

  <label style={{
    display:"flex",
    alignItems:"center",
    gap:10,
    color:"#aec5dc",
    fontSize:12
  }}>
    Rows per page

    <select
      value={shipLimit}
      onChange={e=>setShipLimit(Number(e.target.value))}
      style={{
        background:"#102b45",
        color:"#fff",
        border:"1px solid #285072",
        borderRadius:8,
        padding:"8px 14px"
      }}
    >
      {[25,50,100].map(n=>(
        <option key={n} value={n}>{n}</option>
      ))}
    </select>
  </label>
</div>

<div style={{
  overflowX:"auto",
  maxHeight:580,
  scrollbarWidth:"thin",
  scrollbarColor:"#285072 transparent"
}}>
  <table style={{
    width:"100%",
    minWidth:850,
    borderCollapse:"collapse"
  }}>
    <thead style={{
      position:"sticky",
      top:0,
      zIndex:2,
      background:"#102b45"
    }}>
      <tr>
        <th>Sr. No.</th>
        <th>Shipment ID</th>
        <th>Parent Hub</th>
        <th>Hub Name</th>
        <th>Agent Name</th>
        <th>CPD</th>
        <th>Shipment Status</th>
      </tr>
    </thead>

    <tbody>
      {visibleShipments.map((r,i)=>(
        <tr key={r.ShipmentId ?? shipStart+i}>
          <td style={{color:"#7895b3"}}>
            {shipStart+i+1}
          </td>

          <td className="id" style={{color:"#38bdf8"}}>
            {r.ShipmentId || "—"}
          </td>

          <td>{r.ParentHub || "—"}</td>
          <td>{r.HubName || "—"}</td>
          <td>{r.AgentName || "Unassigned"}</td>
          <td>{shipmentDate(r.CustomerPromiseDate) || "—"}</td>

          <td>
            <span style={{
              display:"inline-block",
              padding:"6px 12px",
              borderRadius:20,
              fontSize:11,
              fontWeight:600,
              whiteSpace:"nowrap",
              color:shipmentColor(r.LatestShipmentStatus),
              background:shipmentColor(r.LatestShipmentStatus)+"16",
              border:"1px solid "+
                shipmentColor(r.LatestShipmentStatus)+"45"
            }}>
              {String(r.LatestShipmentStatus || "Unknown")
                .replaceAll("_"," ")}
            </span>
          </td>
        </tr>
      ))}

      {!shipCount && (
        <tr>
          <td colSpan={7} style={{
            padding:45,
            textAlign:"center",
            color:"#94a3b8"
          }}>
            No matching shipments found
          </td>
        </tr>
      )}
    </tbody>
  </table>
</div>

<div style={{
  display:"flex",
  justifyContent:"space-between",
  alignItems:"center",
  padding:"18px 12px",
  flexWrap:"wrap",
  gap:12
}}>
  <span style={{color:"#91abc5",fontSize:12}}>
    Showing {shipCount ? shipStart+1 : 0} – {
      Math.min(shipStart+shipLimit,shipCount)
    } of {shipCount.toLocaleString("en-IN")}
  </span>

  <div style={{
    display:"flex",
    gap:8,
    alignItems:"center",
    flexWrap:"wrap"
  }}>
    {[
      ["First",1,currentShipPage===1],
      ["← Previous",currentShipPage-1,currentShipPage===1],
      ["Next →",currentShipPage+1,currentShipPage===shipPages],
      ["Last",shipPages,currentShipPage===shipPages]
    ].map(([label,target,disabled])=>(
      <button
        key={label}
        disabled={disabled}
        onClick={e=>{
          setShipPage(target);
          const box=e.currentTarget.parentElement
            ?.parentElement?.previousElementSibling;
          if(box) box.scrollTop=0;
        }}
        style={{
          padding:"8px 13px",
          borderRadius:8,
          background:"#102b45",
          border:"1px solid #285072",
          color:"#38d9ff",
          opacity:disabled ? 0.35 : 1,
          cursor:disabled ? "default" : "pointer",
          fontSize:12
        }}
      >
        {label}
      </button>
    ))}

    <span style={{
      fontSize:12,
      color:"#00dda1",
      marginLeft:6
    }}>
      Page {currentShipPage} / {shipPages}
    </span>
  </div>
</div>
              {!filteredShipments.length && (
                <div className="empty">
                  No records match the selected filters.
                </div>
              )}
            </div>
            <div className="table-foot">
              {shipCount} valid shipments{" "}
              <button onClick={exportCsv}>
                <Download size={14} /> Export filtered data
              </button>
            </div>
          </section>
) : (
<YRLModules isDemo={demoMode} key={String(demoMode)}
 view={active}
 data={filteredShipments}
 conflicts={filteredConflicts}
 dateFn={normalizeCPD}
/>
)
)
        )}
        <footer>
          YRL YADAV ROAD LINES <span>•</span> DATA ANALYTICS PORTFOLIO PROJECT{" "}
          <span>•</span> SHIPMENT PERFORMANCE ANALYTICS
        </footer>
      </main>
    </div>
  );
}



function YRLModules({view,data,conflicts,dateFn,isDemo}){

 const summary=useMemo(()=>{
  const hubs=new Map();
  const routes=new Map();
  const dates=new Map();
  const states=new Map();

  for(const r of data){
   const h=String(r.HubName??"").trim()||"Unknown";
   const p=String(r.ParentHub??"").trim()||"Unknown";
   const a=String(r.AgentName??"").trim();
   const d=dateFn(r.CustomerPromiseDate)||"Unknown";
   const s=String(r.LatestShipmentStatus??"Unknown")
    .replaceAll("_"," ").trim();

   states.set(s,(states.get(s)||0)+1);

   for(const [map,key] of [
    [hubs,h],
    [routes,p+" → "+h],
    [dates,d]
   ]){
    if(!map.has(key)){
     map.set(key,{
      name:key,total:0,del:0,ofd:0,
      agents:new Set()
     });
    }

    const x=map.get(key);
    x.total++;
    if(a)x.agents.add(a);
    if(s==="Delivered")x.del++;
    if(s==="Out For Delivery")x.ofd++;
   }
  }

  const convert=m=>[...m.values()]
   .sort((a,b)=>b.total-a.total)
   .map(x=>[
    x.name,x.total,x.ofd,x.del,
    x.agents.size,
    (x.del/x.total*100).toFixed(2)+"%"
   ]);

  return{
   hubs:convert(hubs),
   routes:convert(routes),
   dates:convert(dates).sort((a,b)=>
    a[0].localeCompare(b[0])),
   states:[...states.entries()]
    .sort((a,b)=>b[1]-a[1])
    .map(([s,n])=>[
     s,n,(n/data.length*100).toFixed(2)+"%"
    ])
  };
 },[data,dateFn]);

 const columns=[
  "Shipments","OFD","Delivered","Agents","Delivery %"
 ];

 const hubs=[
  "Hub Performance",
  ["Hub Name",...columns],
  summary.hubs
 ];

 const routes=[
  "Parent Hub Mapping",
  ["Parent Hub → Hub",...columns],
  summary.routes
 ];

 const dates=[
  "CPD-wise Report",
  ["CPD",...columns],
  summary.dates
 ];

 const status=[
  "Shipment Status",
  ["Status","Count","Percentage"],
  summary.states
 ];

 const rca=[
  "Delivery Exceptions",
  ["Recorded Status","Count","Share of Shipments"],
  summary.states.filter(x=>
   /undeliver|reject|return|pending|cancel|fail|rto/i
   .test(x[0]))
 ];

 const conflict=[
  "Conflicting Shipments",
  ["Shipment ID","Variants","Statuses"],
  conflicts.map(g=>[
   g[0]?.ShipmentId,
   g.length,
   [...new Set(g.map(r=>r.LatestShipmentStatus))].join(" / ")
  ])
 ];

 const panels=
 view==="Fleet & Routes"?[routes]:
 view==="Hub Performance"?[hubs]:
 view==="Root Cause Analysis"?[rca,conflict,status]:
 [dates,hubs,status,conflict];

 function download([title,headers,body]){
  const quote=v=>{
   let s=String(v??"");
   if(/^\s*[=+@-]/.test(s))s="'"+s;
   return '"'+s.replaceAll('"','""')+'"';
  };

  const csv=[headers,...body]
   .map(r=>r.map(quote).join(","))
   .join("\r\n");

  const url=URL.createObjectURL(
   new Blob(["\uFEFF",csv],{
    type:"text/csv;charset=utf-8"
   })
  );

  const link=document.createElement("a");
  link.href=url;
  link.download=(isDemo?"YRL_DEMO_":"YRL_")+title+".csv";
  link.click();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
 }

 const [yvIndex,yvChoose]=yrlState(0);
return (<div className="yvwrap" style={{
   display:"grid",gap:18,minWidth:0
  }}>
   <div style={{
    display:"grid",
    gridTemplateColumns:"repeat(auto-fit,minmax(150px,1fr))",
    gap:14
   }}>
    {[
     ["Valid Shipments",data.length,"#38bdf8"],
     ["Hub Groups",summary.hubs.length,"#00dda1"],
     ["Status Types",summary.states.length,"#ffbf47"],
     ["Conflicting IDs",conflicts.length,"#b18aff"]
    ].map(([name,value,color])=>(
     <article className="panel" key={name}
      style={{
       padding:22,
       borderBottom:"3px solid "+color
      }}>
      <small style={{color:"#a6bed7"}}>{name}</small>
      <strong style={{
       display:"block",
       fontSize:29,
       marginTop:12,
       color
      }}>
       {value.toLocaleString("en-IN")}
      </strong>
     </article>
    ))}
   </div>

   {view==="Fleet & Routes"&&
    <p>Hub mapping based on imported shipment records.</p>
   }

   {view==="Root Cause Analysis"&&
    <p>Exceptions grouped by recorded status.
    Separate root cause data is unavailable.</p>
   }

   
 <YrlVisuals download={download} key={view} view={view} panels={panels} states={summary.states} selected={yvIndex} choose={yvChoose}/>
 {panels.map(panel=>{
    const [title,headers,body]=panel;

    return(
     <article className="panel" key={title}
      style={{padding:22,minWidth:0}}>

      <div className="panel-head">
       <div>
        <h3>{title}</h3>
        <p>{body.length} results</p>
       </div>

       <button className="export"
        disabled={!body.length}
        onClick={()=>download(panel)}>
        Download CSV
       </button>
      </div>

      <div style={{
       overflow:"auto",
       maxHeight:500,
       scrollbarWidth:"thin"
      }}>
       <table style={{
        width:"100%",
        minWidth:550
       }}>
        <thead>
         <tr>
          {headers.map(h=>
           <th key={h}>{h}</th>
          )}
         </tr>
        </thead>

        <tbody>
         {body.map((row,i)=>(
          <tr key={i}>
           {row.map((v,j)=>(
            <td key={j} style={{
             color:j===0?"#38bdf8":
             j===row.length-1?"#00dda1":"#dcecff"
            }}>
             {typeof v==="number"
              ?v.toLocaleString("en-IN"):v}
            </td>
           ))}
          </tr>
         ))}
        </tbody>
       </table>

       {!body.length&&
        <p style={{padding:20}}>No matching records</p>
       }
      </div>
     </article>
    );
   })}
  </div>
 );
}
function YrlVisuals({view,panels,states,selected,choose,download}){
 const [mode,setMode]=yrlState("All");
 const [paused,pause]=yrlState(false);
 const [query,setQuery]=yrlState("");
 const fmt=n=>Number(n).toLocaleString("en-IN");
 const rows=panels[0]?.[2]||[];
 const exceptions=states.filter(([s,n])=>n>0&&/undeliver|reject|return|pending|cancel|fail|rto/i.test(s)).sort((a,b)=>b[1]-a[1]);
 const total=exceptions.reduce((s,r)=>s+Number(r[1]),0);
 let acc=0;
 const ranked=exceptions.map(([label,n])=>({label,n:Number(n),cum:(acc+=Number(n))*100/total}));
 const links=rows.map(([label,n])=>{
  const [a,b]=String(label).split(/\s*(?:→|->)\s*/);
  const type=!a||!b||[a,b].some(s=>/^(unknown|unassigned|n\/a)$/i.test(s))?"Unknown":a.toLowerCase()===b.toLowerCase()?"Same hub":"Cross-hub";
  return {a,b,n,label,type}
 }).filter(r=>(mode==="All"||mode===r.type)&&String(r.label).toLowerCase().includes(query.trim().toLowerCase()));
 function printAll(){
  const win=window.open("","_blank");
  if(!win){window.alert("Allow pop-ups for this dashboard to print reports.");return}
  const d=win.document;
  function add(parent,tag,value){const e=d.createElement(tag);e.textContent=String(value??"");parent.appendChild(e);return e}
  d.title="YRL Operational Reports";
  add(d.head,"style","@page{size:A4 landscape;margin:12mm}body{font:12px Arial;color:#10283e}table{border-collapse:collapse;width:100%;table-layout:fixed}th,td{padding:6px;text-align:left;overflow-wrap:anywhere;border-bottom:1px solid #bbb}tr{break-inside:avoid}section+section{break-before:page}");
  for(const [title,headers,body] of panels){
   const section=add(d.body,"section");
   add(section,"h2","YRL / "+title+" · "+body.length+" filtered rows");
   const t=add(section,"table"),head=t.createTHead().insertRow();
   headers.forEach(h=>add(head,"th",h));
   const tb=t.createTBody();
   body.forEach(row=>{const tr=tb.insertRow();row.forEach(v=>add(tr,"td",v))});
  }
  win.focus();win.print()
 }
 return <div className="yv">
 {view==="Fleet & Routes"&&<>
  <small>NETWORK INTELLIGENCE</small><h2>Hub Connectivity Network</h2>
  <p>Parent hub to operating hub · Illustrative movement only</p>
  <div className="yvtools"><input type="search" placeholder="Search either hub" aria-label="Search either hub" value={query} onChange={e=>setQuery(e.target.value)}/>
  {["All","Same hub","Cross-hub","Unknown"].map(m=><button key={m} aria-pressed={mode===m} onClick={()=>setMode(m)}>{m}</button>)}
  <button onClick={()=>pause(!paused)}>{paused?"Play":"Pause"}</button><span>{links.length} connections</span></div>
  <div className="yvscroll" key={mode+query}>{!links.length&&<p>No matching hubs</p>}
  {links.map(r=><div className="yvlink" key={r.label}><b>{r.a}</b><div>{fmt(r.n)} shipments
   <div className="yvroad">{r.type==="Cross-hub"?<YrlVan size={24} style={{animationPlayState:paused?"paused":"running"}}/>:<i/>}</div>{r.type}</div><b>{r.b||"—"}</b></div>)}</div>
 </>}
 {view==="Hub Performance"&&<>
  <small>HUB PERFORMANCE</small><h2>Top 10 hubs by volume</h2><p>Blue shows volume. Green shows delivered shipments within that volume.</p>
  {!rows.length&&<p>No matching hubs</p>}
  {[...rows].sort((a,b)=>b[1]-a[1]).slice(0,10).map(([name,n,ofd,d],i,all)=><div className="yvitem" key={name}><div className="yvtools"><b>{i+1}. {name}</b><span>{fmt(n)} shipments · {fmt(ofd)} OFD · {fmt(d)} delivered ({n?(100*d/n).toFixed(2):0}%)</span></div>
  <div className="yvtrack"><div style={{width:100*n/(all[0][1]||1)+"%"}}><div style={{width:100*d/(n||1)+"%"}}/></div></div></div>)}
 </>}
 {view==="Root Cause Analysis"&&<>
  <small>EXCEPTION ANALYSIS</small><h2>Exception Pareto</h2>
  {!total?<p>No matching exceptions</p>:<>
  <p>{fmt(total)} exceptions grouped by status · Top {Math.min(3,ranked.length)} account for {ranked[Math.min(3,ranked.length)-1].cum.toFixed(2)}%</p>
  <div className="yvtools"><b style={{color:"#ffb450"}}>Bars · shipment count</b><b>Line · cumulative %</b></div>
  <div className="yvscroll"><svg role="img" aria-label="Pareto chart, details listed below" viewBox="0 0 700 240" style={{width:"100%",minWidth:Math.max(480,ranked.length*45),display:"block"}}>
   {[0,20,40,60,80,100].map(k=><g key={k}><path d={"M55 "+(210-1.9*k)+"h590"} stroke={k===80?"#8caed0":"#254562"} strokeDasharray="4 4"/><text x="48" y={215-1.9*k} textAnchor="end" fill="#ffc16c">{Math.round(k*ranked[0].n/100)}</text><text x="650" y={215-1.9*k} fill="#29e4b0">{k}%</text></g>)}
   {ranked.map((r,i)=>{const w=590/ranked.length,x=55+w*(i+.5),h=190*r.n/ranked[0].n;return <g key={i}><title>{r.label} · {r.n}</title><rect x={x-Math.min(30,w*.33)} y={210-h} width={Math.min(60,w*.66)} height={h} rx="4" fill="#ff9c49"/><text x={x} y="231" textAnchor="middle" fill="#c8e7ff">#{i+1}</text></g>})}
   <polyline points={ranked.map((r,i)=>[55+590*(i+.5)/ranked.length,210-1.9*r.cum].join(",")).join(" ")} fill="none" stroke="#22e9b4" strokeWidth="3"/>
   {ranked.map((r,i)=><circle key={i} cx={55+590*(i+.5)/ranked.length} cy={210-1.9*r.cum} r="5" fill="#22e9b4" stroke="#062337"/>)}
  </svg></div>
  {ranked.map((r,i)=><div className="yvtools yvitem" key={i}><b>#{i+1} {r.label}</b><span>{fmt(r.n)} · {(100*r.n/total).toFixed(2)}% share · {r.cum.toFixed(2)}% cumulative</span></div>)}</>}
 </>}
 
{view==="Reports"&&<>
<style>{`
.premium-report-head{
 display:flex;
 justify-content:space-between;
 align-items:center;
 flex-wrap:wrap;
 gap:16px;
 margin-bottom:24px;
}
.premium-report-head h2{
 font-size:24px;
 margin:6px 0;
}
.premium-report-grid{
 display:grid;
 grid-template-columns:repeat(4,minmax(0,1fr));
 gap:18px;
}
.premium-report-card{
 background:#0a2037;
 border:1px solid #294962;
 border-radius:18px;
 padding:24px;
 transition:.3s;
}
.premium-report-card:hover{
 transform:translateY(-4px);
 border-color:#00dba5;
 box-shadow:0 8px 28px #00dba515;
}
.premium-report-card h3{
 color:#f1f7ff;
 font-size:17px;
 margin:22px 0;
}
.premium-report-card strong{
 display:block;
 color:#42c5ff;
 font-size:34px;
 font-weight:750;
}
.premium-report-card p{
 color:#91aac3;
 margin:14px 0 22px;
}
.yv .premium-green{
 background:#073e3d;
 color:#20efb5;
 border:1px solid #087261;
 padding:13px 18px;
 border-radius:10px;
 font-size:13px;
 font-weight:700;
 cursor:pointer;
}
.yv .premium-green:hover{
 background:#00dda1;
 color:#062432;
}
@media(max-width:1100px){
 .premium-report-grid{
 grid-template-columns:repeat(2,minmax(0,1fr));
 }
}
@media(max-width:550px){
 .premium-report-grid{
 grid-template-columns:1fr;
 }
}
`}</style>

<div className="premium-report-head">
 <div>
  <small>REPORT CENTER</small>
  <h2>Operational Reports</h2>
 </div>
 <button className="premium-green"
 onClick={printAll}>
 Print / Save PDF
 </button>
</div>

<div className="premium-report-grid">
 {panels.map((panel,i)=>(
  <div className="premium-report-card" key={i}>
   <small>REPORT 0{i+1}</small>
   <h3>{panel[0]}</h3>
   <strong>
    {panel[2].length.toLocaleString("en-IN")}
   </strong>
   <p>Report rows</p>
   <button
    className="premium-green"
    disabled={!panel[2].length}
    onClick={()=>download(panel)}>
    Download CSV &#8595;
   </button>
  </div>
 ))}
</div>
</>}
 </div>
}

function YrlShowroom(){
 const mount=yrlRef(null);
 yrlEffect(()=>{
  const el=mount.current,T=YrlThree;
  let renderer;
  try{renderer=new T.WebGLRenderer({alpha:true,antialias:true})}catch{ return }
  const scene=new T.Scene(),camera=new T.OrthographicCamera(-6,6,3,-3,.1,100);
  camera.position.set(-6,3.25,12);camera.lookAt(0,1.56,0);
  renderer.setPixelRatio(Math.min(1.65,window.devicePixelRatio||1));
  el.appendChild(renderer.domElement);
  const rig=new T.Group();scene.add(rig);rig.rotation.y=-.13;
  const mat=(color,metalness=.3,roughness=.38)=>new T.MeshStandardMaterial({color,metalness,roughness});
  const navy=mat(0x07152e),paint=mat(0x0877dd,.42),cargo=mat(0x074b9c),silver=mat(0x96acbd,.62),glass=mat(0x092b46,.55,.14),rubber=mat(0x111823,0,.9),white=new T.MeshBasicMaterial({color:0xe4fbff}),mint=new T.MeshBasicMaterial({color:0x15ecc3}),amber=new T.MeshBasicMaterial({color:0xffb238});
  function mesh(g,m,x,y,z){const o=new T.Mesh(g,m);o.position.set(x,y,z);rig.add(o);return o}
  function box(m,x,y,z,w,h,d,r=.035){return mesh(r?new YrlRounded(w,h,d,2,r):new T.BoxGeometry(w,h,d),m,x,y,z)}
  function disc(m,x,y,z,r,d){const o=mesh(new T.CylinderGeometry(r,r,d,36),m,x,y,z);o.rotation.x=Math.PI/2;return o}
  box(navy,0,.77,0,8.5,.42,1.65);
  box(cargo,1.1,2.04,0,6.6,2.14,2,.08);
  box(paint,-3.35,1.59,0,1.94,1.88,1.98,.18);
  box(paint,-3.21,2.58,0,1.64,.68,1.91,.26);
  box(glass,-4.27,2.03,0,.14,.72,1.8,.06).rotation.z=-.09;
  box(navy,-4.33,1.21,0,.09,.77,1.23);
  for(let i=0;i<6;i++)box(silver,-4.383,.93+i*.105,0,.025,.026,1.12,0);
  box(silver,-4.34,.71,0,.23,.18,1.96);
  const cv=document.createElement("canvas");cv.width=1024;cv.height=256;
  const ctx=cv.getContext("2d");ctx.fillStyle="#fff";ctx.font="italic 900 164px Arial";ctx.fillText("YRL",30,184);ctx.fillStyle="#38f5ba";ctx.fillRect(405,50,10,155);ctx.font="bold 68px Arial";ctx.fillText("YADAV ROAD",452,116);ctx.fillStyle="#fff";ctx.fillText("LINES",452,193);
  const texture=new T.CanvasTexture(cv);texture.colorSpace=T.SRGBColorSpace;
  const brand=new T.MeshBasicMaterial({map:texture,transparent:true});
  for(const s of [-1,1]){
   box(glass,-3.55,2.04,s*.992,1.14,.65,.04,.02);
   box(silver,-2.99,1.56,s, .21,.046,.04,0);
   box(navy,-4.05,2.01,1.12*s,.18,.36,.18);
   box(silver,-4.05,2.17,s*1.04,.07,.06,.28);
   box(white,-4.33,1.05,.79*s,.1,.21,.31);
   box(amber,-4.33,1.24,.79*s,.07,.07,.29);
   box(silver,1.1,3.11,s,6.6,.06,.07,0);
   box(mint,1.1,1.04,s,6.6,.044,.065,0);
   for(let i=0;i<47;i++)box(cargo,-2.1+i*.139,2.09,s, .038,1.95,.05,0);
   mesh(new T.PlaneGeometry(5.45,1.36),brand,1.1,2.12,1.04*s).rotation.y=s<0?Math.PI:0;
   box(silver,-.51,.62,.73*s,2.07,.58,.55,.11);
   for(const x of [-3.42,-1.98,2.65,3.7]){
    disc(rubber,x,.51,s*.87,.5,.39);disc(navy,x,.51,s*1.07,.343,.04);
    disc(silver,x,.51,s*1.1,.295,.04);disc(navy,x,.51,s*1.13,.133,.04);
    for(let j=0;j<8;j++)disc(navy,x+.216*Math.cos(j*Math.PI/4),.51+.216*Math.sin(j*Math.PI/4),1.125*s,.035,.011)
   }
  }
  const shadow=new T.Mesh(new T.PlaneGeometry(11,4.9),new T.ShaderMaterial({transparent:true,depthWrite:false,vertexShader:"varying vec2 v; void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v; void main(){gl_FragColor=vec4(0.,.02,.06,.84*(1.-smoothstep(.18,.5,length(v-.5))));}"}));
  shadow.rotation.x=-Math.PI/2;
rig.add(shadow);

const driveWheels=[],marks=[];

for(const x of [-3.42,-1.98,2.65,3.7]){
 const hub=new T.Group();
 hub.position.set(x,.51,0);

 for(const o of [...rig.children]){
  if(o.geometry?.type==="CylinderGeometry" &&
     Math.abs(o.position.x-x)<.35){
   o.position.sub(hub.position);
   hub.add(o);
  }
 }

 rig.add(hub);
 driveWheels.push(hub);
}

box(mat(0x172433,0,.95),0,-.08,0,36,.12,5.8,0);

for(const sign of [-1,1]){
 box(silver,0,-.014,sign*2.74,36,.01,.045,0);

 for(let i=0;i<14;i++){
  marks.push(
   box(white,i*2-14,-.01,sign*1.85,.95,.01,.065,0)
  );
 }

 const lamp=new T.SpotLight(
  0xfff3cc,13,6,.38,.7
 );

 lamp.position.set(-4.45,1.05,sign*.79);
 lamp.target.position.set(-7,0,sign*.8);

 rig.add(lamp,lamp.target);

 box(white,-4.39,1.05,sign*.79,.04,.16,.25,0);
}

const rim=new T.DirectionalLight(0x9eeaff,1.5);
rim.position.set(-2,6,-6);
scene.add(rim);

let prev=0;

const motion=matchMedia(
 "(prefers-reduced-motion: reduce)"
);

const observer=new IntersectionObserver(([entry])=>{
 prev=0;

 renderer.setAnimationLoop(
 entry.isIntersecting&&!motion.matches?t=>{

  if(prev&&t-prev<32)return;

  const d=prev?Math.min(t-prev,60)*.003:0;
  prev=t;

  for(const {p} of drivePosts)p.position.x=(p.position.x+14+d)%28-14;
  for(const wheel of driveWheels){
   wheel.rotation.z+=d*2;
  }

  for(const m of marks){
   m.position.x=(m.position.x+14+d)%28-14;
  }

  draw();

 }:null);
});

observer.observe(el);

  scene.add(new T.HemisphereLight(0xe7f6ff,0x879caf,1.75));
  for(const [color,x,y,z,i] of [[0xffffff,-5,8,5,2.7],[0x44fadd,3,4,-4,3],[0x589dff,6,2,5,1.5]]){
   const light=new T.DirectionalLight(color,i);light.position.set(x,y,z);scene.add(light)
  }
  const drivePosts=[]
const lightsOn=new T.MeshBasicMaterial({color:0xffce78})
const asphalt=mat(0x171d28,0,.93)
box(asphalt,0,-.009,0,36,.001,3.35,0)
for(const side of [-1,1]){
 box(silver,0,.22,side*2.86,36,.065,.06,0)
 for(let x=-15;x<=15;x+=2)box(navy,x,.11,side*2.86,.04,.22,.04,0)
}
for(let j=0;j<4;j++){
 const p=new T.Group();rig.add(p);p.position.x=j*7-10.5
 function part(m,y,z,w,h,d){p.add(box(m,0,y,z,w,h,d,0))}
 part(silver,1.78,0,.055,3.56,.055)
 part(silver,3.54,.33,.055,.055,.7)
 part(lightsOn,3.48,.64,.33,.07,.3)
 const glow=new T.PointLight(0xffbe66,0,5,1.6)
 glow.position.set(0,3.32,.6);p.add(glow)
 drivePosts.push({p,glow})
}
const sceneLights=[]
scene.traverse(o=>{if(o.isLight&&!o.isPointLight)sceneLights.push([o,o.intensity])})
function syncSky(){
 const night=document.documentElement.dataset.yrlSky==="night"
 for(const [light,base] of sceneLights)light.intensity=base*(night?(light.isSpotLight?3:.38):1)
 for(const {glow} of drivePosts)glow.intensity=night?9:0
 lightsOn.color.set(night?0xffdf89:0xb7c6da)
 draw()
}
window.addEventListener("yrl-sky",syncSky)
syncSky()
function draw(){
 const far=Math.cos(rig.rotation.y)*12-Math.sin(rig.rotation.y)*6
 for(const {p} of drivePosts){p.position.z=far>0?-2.75:2.75;p.scale.z=far>0?1:-1}
 renderer.render(scene,camera)
}

  function size(){const w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;
   const a=w/h,t=Math.max(2.77,5.18/a);camera.left=-t*a;camera.right=t*a;camera.top=t;camera.bottom=-t;camera.updateProjectionMatrix();renderer.setSize(w,h,false);draw()}
  const ro=new ResizeObserver(size);ro.observe(el);size();
  let last=null;
  el.onpointerdown=e=>{last=e.clientX;el.setPointerCapture(e.pointerId)};
  el.onpointermove=e=>{if(last!==null){rig.rotation.y+=(e.clientX-last)*.012;last=e.clientX;draw()}};
  el.onlostpointercapture=()=>last=null;
  el.onkeydown=e=>{if(["ArrowLeft","ArrowRight","Home"].includes(e.key)){e.preventDefault();rig.rotation.y=e.key==="Home"?-.13:rig.rotation.y+(e.key==="ArrowLeft"?-.21:.21);draw()}};
  el.ondblclick=()=>{rig.rotation.y=-.13;draw()};
  el.dataset.ready="yes";
  return ()=>{window.removeEventListener("yrl-sky",syncSky);observer.disconnect();renderer.setAnimationLoop(null);ro.disconnect();el.onpointerdown=el.onpointermove=el.onlostpointercapture=el.onkeydown=el.ondblclick=null;
   scene.traverse(o=>{o.geometry?.dispose();o.material?.dispose()});texture.dispose();renderer.dispose();renderer.domElement.remove();delete el.dataset.ready}
 },[]);
 return <div className="yrl-showroom" ref={mount} tabIndex={0} role="group" aria-label="YRL 3D truck. Drag or use arrow keys to rotate. Home to reset."><span>3D requires WebGL. Close 3D to return to the warehouse.</span></div>
}

function yrlLocalRows(op,value){
 return new Promise((resolve,reject)=>{
  const req=indexedDB.open("YRL-Portfolio-Local-v1",1)
  req.onupgradeneeded=()=>req.result.createObjectStore("snapshots")
  req.onerror=()=>reject(req.error)
  req.onsuccess=()=>{
   const db=req.result
   try{
    const tx=db.transaction("snapshots",op==="read"?"readonly":"readwrite")
    const store=tx.objectStore("snapshots")
    const job=op==="read"?store.get("excel"):op==="clear"?store.delete("excel"):store.put(value,"excel")
    tx.oncomplete=()=>resolve(job.result)
    tx.onabort=()=>reject(tx.error)
   }catch(err){reject(err)}finally{db.close()}
  }
 })
}
function YrlLocalControls({rows,name,loadRows,loadName}){
 const [msg,note]=yrlState("Checking browser storage")
 const [busy,wait]=yrlState(true)
 const [saved,remember]=yrlState("")

 const latest=yrlRef(null)
 latest.current={rows,name}
 yrlEffect(()=>{
  let live=true
  const cancel=()=>{live=false;wait(false);note("")}
  const file=document.querySelector("main.yvmain input[type=file]")
  file?.addEventListener("change",cancel,{once:true})
  yrlLocalRows("read").then(v=>{
   if(!live)return
   if(v?.rows?.length&&Array.isArray(v.rows)&&typeof v.name==="string"){
    remember(v.name)
    if(!latest.current.name&&!latest.current.rows?.length){
     loadRows(v.rows);loadName(v.name);note("Restored saved data")
    }else note("")
   }else note("")
  }).catch(()=>{if(live)note("Local storage unavailable")}).finally(()=>{if(live)wait(false)})
  return ()=>{live=false;file?.removeEventListener("change",cancel)}
 },[])
 async function save(clear){
  if(!clear&&!window.confirm("Save all imported rows, including IDs and names, on this browser? Use a private device only. This replaces any previously saved snapshot."))return
  wait(true);note(clear?"Removing saved copy":"Saving rows")
  try{
   await yrlLocalRows(clear?"clear":"write",clear?undefined:{name,rows})
   remember(clear?"":name);note(clear?"Saved copy removed. Current rows stay open.":"Saved for next visit")
  }catch{note("Browser storage operation failed")}finally{wait(false)}
 }
 return <div className="yrlExtras">
 <style>{`
 .yrlExtras{display:flex;flex-wrap:wrap;align-items:center;gap:9px;margin:4px 0 15px;color:#a9c2dc;font-size:12px;overflow-wrap:anywhere}
 .yrlExtras button{background:#102c44;border:1px solid #305570;border-radius:10px;color:#d5edff;font:inherit;padding:10px 14px;cursor:pointer}
 .yrlExtras button:first-child{color:#33e8bc;border-color:#137a73}
 .yrlExtras button:disabled{opacity:.55;cursor:default}
 .yrlExtras button:hover{border-color:#2ac5ad}
 .yrlExtras span{max-width:100%}
 .yrlExtras [role=status][aria-busy=true]:before{content:"";display:inline-block;width:11px;height:11px;border-radius:50%;border:2px solid #23526b;border-top-color:#0de4ac;margin-right:8px;animation:yrlSpin .8s linear infinite}
 @keyframes yrlSpin{to{transform:rotate(360deg)}}
 main.yvmain .hero-image:has(.yrl-showroom){background:radial-gradient(ellipse at 50% 40%,#22648e99,transparent 72%)!important}
 html[data-yrl-sky=night] main.yvmain .hero-image:has(.yrl-showroom){background:radial-gradient(ellipse at center,#132d51,#050f21 74%)!important;mask-image:linear-gradient(90deg,transparent,#000 13%)}
 @media(prefers-reduced-motion:reduce){.yrlExtras [role=status]:before{animation:none!important}}
 @media print{.yrlExtras{display:none}}
 `}</style>
 {name&&<button type="button" disabled={busy||!rows?.length} onClick={()=>save(false)}>Save data on this device</button>}
 {saved&&<><button type="button" disabled={busy} onClick={()=>save(true)}>Forget saved data</button><span>Saved copy · {saved}</span></>}
 <span role="status" aria-busy={busy}>{msg}</span>
 </div>
}



function yrlAgentModel(rows){
 const map=new Map(),clean=x=>String(x??"").trim().replace(/\s+/g," ");
 for(const row of rows){
  const name=clean(row.AgentName),hub=clean(row.HubName),key=JSON.stringify([name,hub]);
  if(!map.has(key))map.set(key,{key,name,hub,n:0,d:0,o:0,p:0,r:0,x:0,items:[]});
  const a=map.get(key),label=clean(row.LatestShipmentStatus)||"(Missing status)";
  const s=label.toLowerCase().replace(/[_ -]+/g," ");
  const kind=s==="delivered"?"d":/^(ofd|out for delivery)$/.test(s)?"o":/reject/.test(s)?"r":/\bpending\b/.test(s)?"p":"x";
  a.n++;a[kind]++;a.items.push({row,label,kind});
 }
 return [...map.values()].map(a=>({...a,rate:a.d*100/a.n}));
}
function yrlAgentCsv(name,rows){
 const quote=v=>{let s=String(v??"");if(/^\s*[=+@-]|^[\t\r\n]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"'};
 const blob=new Blob(["\uFEFF"+rows.map(r=>r.map(quote).join(",")).join("\r\n")],{type:"text/csv;charset=utf-8"});
 const link=document.createElement("a");link.href=URL.createObjectURL(blob);link.download=name+".csv";link.click();setTimeout(()=>URL.revokeObjectURL(link.href),2000)
}
function YRLAgentDashboard({rows,dateFn}){
 const agents=useMemo(()=>yrlAgentModel(rows),[rows]);
 const [query,search]=useState(""),[sort,order]=useState("n"),[min,setMin]=useState(1),[selected,pick]=useState(""),[kind,group]=useState(""),[status,select]=useState(""),[term,find]=useState(""),[page,go]=useState(0),[offset,move]=useState(0);
 const ref=apUseRef(null),detail=apUseRef(null);
 const filtered=useMemo(()=>agents.filter(a=>((a.name||"Unassigned")+" "+a.hub).toLowerCase().includes(query.trim().toLowerCase())).sort((a,b)=>Number(!!b.name)-Number(!!a.name)||b[sort]-a[sort]||b.n-a.n||a.key.localeCompare(b.key)),[agents,query,sort]);
 const active=filtered.find(a=>a.key===selected);
 const scope=active?[active]:filtered;
 const items=useMemo(()=>active?active.items:filtered.flatMap(a=>a.items),[active,filtered]);
 const labels={n:"Shipments",d:"Delivered",o:"Out for delivery",p:"Pending",r:"Rejected",x:"Other statuses",rate:"Delivery %"};
 const fmt=n=>n.toLocaleString("en-IN"),pct=(n,d)=>d?(100*n/d).toFixed(2)+"%":"—";
 const sum=k=>scope.reduce((s,a)=>s+a[k],0);
 const columns=["Rank","Agent","Hub",...Object.values(labels)];
 const info=(a,i)=>[a.name?i+1:"—",a.name||"Unassigned",a.hub||"Unknown",a.n,a.d,a.o,a.p,a.r,a.x,a.rate.toFixed(2)+"%"];
 const eligible=filtered.filter(a=>a.name&&a.n>=min);
 const ranked=[...eligible].sort((a,b)=>b.rate-a.rate||b.n-a.n||a.key.localeCompare(b.key));
 const series=useMemo(()=>{
  const counts=new Map();
  for(const x of items)if(!kind||x.kind===kind)counts.set(x.label,(counts.get(x.label)||0)+1);
  const n=[...counts.values()].reduce((s,v)=>s+v,0);let pos=0;
  return [...counts].sort((a,b)=>b[1]-a[1]).map(([label,v],i)=>{
   const start=pos,share=100*v/n;pos+=share;
   return {label,v,start,share,color:["#29baff","#17dfac","#ffc35b","#aa90ff","#ff768b","#54dce6","#88db66","#e69eff","#ff9766","#a1b6ff","#e5d560","#58b0ab"][i%12]}
  })
 },[items,kind]);
 const shown=useMemo(()=>items.filter(x=>(!kind||x.kind===kind)&&(!status||x.label===status)&&String(x.row.ShipmentId??"").toLowerCase().includes(term.trim().toLowerCase())),[items,kind,status,term]);
 const header=["Shipment ID","Parent hub","Hub","Agent","CPD","Status"];
 const values=({row:r,label})=>[r.ShipmentId,r.ParentHub,r.HubName,r.AgentName,dateFn(r.CustomerPromiseDate)||"—",label].map(v=>String(v??""));
 const palette=["#3bbcff","#30dec2","#21df9d","#ffbe54","#ff728b","#bc9aff"];
 const clear=()=>{group("");select("");go(0);find("")};
 const open=a=>{pick(a?.key||"");clear();requestAnimationFrame(()=>ref.current?.scrollIntoView({block:"start"}))};
 const drill=k=>{group(k);select("");go(0);find("");detail.current?.scrollIntoView({block:"start"})};
 const reset=()=>{search("");pick("");clear();order("n");setMin(1);move(0)};
 apUseEffect(()=>{pick("");clear();move(0)},[rows]);
 function printOne(){
  if(!active)return;
  const w=window.open("","_blank");if(!w){alert("Allow pop-ups to print this report.");return}
  const d=w.document;
  function add(parent,t,v){const el=d.createElement(t);el.textContent=String(v??"");parent.appendChild(el);return el}
  function table(head,body){const t=add(d.body,"table"),h=t.createTHead().insertRow();head.forEach(x=>add(h,"th",x));const b=t.createTBody();for(const r of body){const tr=b.insertRow();for(const v of r)add(tr,"td",v)}}
  d.title="YRL Agent Performance";
  add(d.head,"style","@page{size:A4 landscape;margin:13mm}body{color:#10273e;font:12px Arial}h2{color:#007766}table{border-collapse:collapse;width:100%;margin:14px 0}td,th{border-bottom:1px solid #ccdbe6;padding:7px;text-align:left;overflow-wrap:anywhere;max-width:190px}tr{break-inside:avoid}th{color:#115578}");
  add(d.body,"h2","YADAV ROAD LINES / AGENT PERFORMANCE");
  add(d.body,"h1",(active.name||"Unassigned")+" · "+(active.hub||"Unknown"));
  add(d.body,"p","Current dashboard filters · Valid shipments only · "+new Date().toLocaleString("en-IN"));
  table(columns.slice(3),[info(active,0).slice(3)]);
  const counts=new Map();active.items.forEach(x=>counts.set(x.label,(counts.get(x.label)||0)+1));
  table(["Shipment status","Count","Share"],[...counts].sort((a,b)=>b[1]-a[1]).map(([s,n])=>[s,n,pct(n,active.n)]));
  add(d.body,"h3","All "+active.n+" shipments for this agent and hub within dashboard filters");
  table(header,active.items.map(values));w.focus();w.print()
 }
 const pager=(i,set,n,size)=><div className="apBtns"><button disabled={!i} onClick={()=>set(i-1)}>Previous</button><span>{n?i*size+1:0}–{Math.min((i+1)*size,n)} of {fmt(n)}</span><button disabled={(i+1)*size>=n} onClick={()=>set(i+1)}>Next</button></div>;
 function ranking(title,list,field){
  return <section className="ag-panel"><small>{field==="rate"?"DELIVERY RATE":"RANKING"}</small><h2>{title}</h2>
  {!list.length&&<p>No eligible agents</p>}
  {list.map((a,i)=><button className="apRank" key={a.key} onClick={()=>open(a)}><span>{i+1}. {a.name} · {a.hub||"Unknown"}</span><b>{field==="rate"?a.rate.toFixed(2)+"%":fmt(a[field])}</b>
  <em><i style={{width:(100*a[field]/(field==="rate"?100:list[0][field]||1))+"%"}}/></em><span>{fmt(a.d)} delivered / {fmt(a.n)} shipments</span></button>)}</section>
 }
 return <div className="yrlagent ap" ref={ref}>
 <style>{YRL_AGENT_CSS+YRL_AP_CSS}</style>
 <section className="ag-panel"><div className="ag-head"><div><small>LAST MILE INTELLIGENCE</small><h2>{active?(active.name||"Unassigned")+" · "+(active.hub||"Unknown"):"Agent Performance"}</h2></div>
 <div className="apBtns">{active&&<><button onClick={()=>open(null)}>All agents</button><button onClick={printOne}>Print agent / Save PDF</button></>}
 <button disabled={!scope.length} onClick={()=>yrlAgentCsv("YRL-Agents",[columns,...scope.map((a,i)=>info(a,active?filtered.indexOf(a):i))])}>Agent CSV</button></div></div>
 <div className="ag-tools"><input type="search" aria-label="Find agent or hub" placeholder="Search agent or hub" value={query} onChange={e=>{search(e.target.value);pick("");clear();move(0)}}/>
 <button onClick={reset}>Reset agent view</button></div>
 <p>Delivery success <b>{pct(sum("d"),items.length)}</b> · Rejection rate <b>{pct(sum("r"),items.length)}</b> · Valid shipments only. Select a card for its status breakdown.</p></section>
 <div className="ag-cards">{[["Agents",new Set(scope.map(a=>a.name).filter(Boolean)).size,""],...["n","d","o","r","p","x"].map(k=>[labels[k],sum(k),k])].map(([label,n,k],i)=><button key={label} className="apKpi" style={{"--ink":palette[i%6]}} onClick={()=>k?drill(k==="n"?"":k):open(null)}>{label}<strong>{fmt(n)}</strong></button>)}</div>
 <section className="ag-panel" ref={detail}><div className="ag-head"><div><small>STATUS BREAKDOWN</small><h2>{kind?labels[kind]:"All statuses"} · {series.length}</h2></div><button onClick={clear}>Show all statuses</button></div>
 <div className="apSplit"><svg viewBox="0 0 220 220" aria-label="Shipment status shares">
 <circle cx="110" cy="110" r="84" stroke="#17344e" fill="none" strokeWidth="24"/>
 {series.map(x=><circle key={x.label} cx="110" cy="110" r="84" fill="none" stroke={x.color} pathLength="100" strokeWidth={status===x.label?32:24} strokeDasharray={x.share+" "+(100-x.share)} strokeDashoffset={-x.start} transform="rotate(-90 110 110)" opacity={status&&status!==x.label?0.35:1} onClick={()=>{select(x.label===status?"":x.label);go(0);find("")}}><title>{x.label+": "+x.v}</title></circle>)}
 <text x="110" y="110" fontSize="26" textAnchor="middle" fill="white">{fmt(shown.length)}</text><text x="110" y="132" fontSize="11" textAnchor="middle" fill="#97bfdc">MATCHING ROWS</text></svg>
 <div className="apLegend">{!series.length&&<p>No records for this selection.</p>}{series.map(x=><button key={x.label} aria-pressed={x.label===status} onClick={()=>{select(x.label===status?"":x.label);go(0);find("")}}><i style={{background:x.color}}/>{x.label}<b>{fmt(x.v)} · {x.share.toFixed(2)}%</b></button>)}</div></div>
 <div className="ag-tools"><input aria-label="Shipment ID" placeholder="Search shipment ID" value={term} onChange={e=>{find(e.target.value);go(0)}}/><button disabled={!shown.length} onClick={()=>yrlAgentCsv("YRL-Shipments",[header,...shown.map(values)])}>Shipment CSV · {fmt(shown.length)}</button></div>
 <div className="ag-table"><table><thead><tr>{header.map(h=><th key={h}>{h}</th>)}</tr></thead><tbody>{shown.slice(page*20,page*20+20).map((x,i)=><tr key={i}>{values(x).map((v,j)=><td key={j}>{v}</td>)}</tr>)}</tbody></table></div>
 {pager(page,go,shown.length,20)}
 <p>Status filters and ID search narrow this table and Shipment CSV. Agent CSV and PDF cover the full agent selection.</p></section>
 {!active&&<>
 <section className="ag-panel"><small>AGENT LEADERBOARD</small><h2>Compare agents</h2>
 <div className="ag-tools"><label>Rank by <select value={sort} onChange={e=>{order(e.target.value);move(0)}}>{Object.entries(labels).map(([k,v])=><option key={k} value={k}>{v}</option>)}</select></label>
 <label>Chart minimum <select value={min} onChange={e=>setMin(Number(e.target.value))}>{[1,10,25,50,100].map(n=><option key={n} value={n}>{n} shipments</option>)}</select></label></div>
 <p>Choose a name for the individual report. Rankings use name + hub. Equal rates are ordered by shipment volume and then name. Unassigned rows are unranked.</p>
 <div className="ag-table"><table><thead><tr>{columns.map(h=><th key={h}>{h}</th>)}</tr></thead><tbody>
 {filtered.slice(offset*25,offset*25+25).map((a,i)=><tr key={a.key}>{info(a,offset*25+i).map((v,j)=><td key={j}>{j===1?<button onClick={()=>open(a)}>{v}</button>:v}</td>)}</tr>)}</tbody></table></div>
 {pager(offset,move,filtered.length,25)}</section>
 {ranking("Top 10 · "+labels[sort],eligible.slice(0,10),sort)}
 <p>Delivery rate reflects the current shipment status. Open deliveries can lower it. Equal rates do not establish a performance difference.</p>
 <div className="apPair">{ranking("Highest delivery rates",ranked.slice(0,5),"rate")}{ranking("Lowest delivery rates",[...eligible].sort((a,b)=>a.rate-b.rate||b.n-a.n||a.key.localeCompare(b.key)).slice(0,5),"rate")}</div>
 </>}
 </div>
}

const YRL_AP_CSS=".ap{display:grid;gap:16px;min-width:0;grid-template-columns:minmax(0,1fr);color:#eaf7ff;scroll-margin-top:20px}\n.ap *{box-sizing:border-box;scrollbar-color:#17c7ad #0b2137;scrollbar-width:thin}\n.ap .ag-cards,.apPair,.apSplit{display:grid;gap:14px;grid-template-columns:repeat(auto-fit,minmax(min(150px,100%),1fr))}\n.ap .ag-panel,.ap button.apKpi{background:linear-gradient(125deg,#102b46,#091a31);border:1px solid #294965;border-radius:17px;padding:20px;min-width:0;overflow-wrap:anywhere}\n.ap button.apKpi{border-bottom:3px solid var(--ink);text-align:left;font-size:14px;color:#acc5db}\n.apKpi strong{display:block;color:var(--ink);font-size:26px;margin-top:10px}\n.ap .ag-head,.ap .ag-tools,.apBtns{display:flex;align-items:center;flex-wrap:wrap;gap:12px;min-width:0}\n.ap .ag-head{justify-content:space-between}\n.ap .ag-tools,.ap .ag-table{margin:16px 0}\n.ap .ag-panel small{letter-spacing:2px;color:#21e5b5}\n.ap h2{margin:9px 0;font-size:22px}\n.ap p,.apBtns{font-size:14px;line-height:1.6;color:#adc7db}\n.ap p b{color:#35e6bd}\n.ap button,.ap input,.ap select{background:#0b2035;color:#d9efff;border:1px solid #33526b;border-radius:10px;font:inherit;padding:10px 14px;max-width:100%;min-width:0}\n.ap button{cursor:pointer;color:#42e7bf;background:#073d40}\n.ap button:hover,.ap button[aria-pressed=true]{border-color:#13dca7;background:#0d4148}\n.ap button:disabled{opacity:.45;cursor:default}\n.ap input{width:min(390px,100%)}\n.apSplit{grid-template-columns:minmax(155px,30%) minmax(0,1fr);align-items:center;margin:14px 0}\n.apSplit svg{width:100%;max-width:270px;justify-self:center}\n.apSplit circle[pathLength]{cursor:pointer}\n.apLegend{display:grid;gap:6px;max-height:295px;overflow:auto;padding:4px}\n.ap .apLegend button,.ap button.apRank{display:grid;background:#091f35;color:#cae0f2;align-items:center;text-align:left;gap:10px;width:100%;font-size:14px;grid-template-columns:10px minmax(0,1fr) auto}\n.apLegend i{width:10px;height:10px;border-radius:50%}\n.apLegend b,.apRank b{color:#48c7ff}\n.ap .ag-table{overflow:auto;max-height:465px}\n.ap .ag-table table{min-width:920px;width:100%;border-collapse:collapse}\n.ap .ag-table :is(td,th){padding:12px;text-align:left;font-size:13px;border-bottom:1px solid #233c52;color:#c8deef}\n.ap .ag-table th{position:sticky;top:0;background:#12304b;z-index:1}\n.apPair{grid-template-columns:repeat(2,minmax(0,1fr))}\n.ap button.apRank{grid-template-columns:minmax(0,1fr) auto;margin-top:9px}\n.apRank em,.apRank span:last-child{grid-column:1/-1;font-size:12px;color:#a4c3dc}\n.apRank em,.apRank i{display:block;height:5px;background:#1a394f;border-radius:7px}\n.apRank i{background:linear-gradient(90deg,#18baff,#18e6a5)}\n@media(max-width:760px){.apPair,.apSplit{grid-template-columns:minmax(0,1fr)}.ap .ag-panel,.ap button.apKpi{padding:13px}.ap .ag-cards{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.ap .apLegend button{grid-template-columns:10px minmax(0,1fr)}.apLegend b{grid-column:2}.apSplit svg{max-width:200px}.apBtns{gap:7px;font-size:12px}.apBtns button{padding:10px}.ap .ag-tools label{width:100%}}\n";
const YRL_AGENT_CSS=
".yrlagent{display:grid;gap:20px;min-width:0;grid-template-columns:minmax(0,1fr);color:#edf7ff}"+
".ag-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:14px}"+
".ag-cards article,.ag-panel{background:linear-gradient(135deg,#102b46,#091a31);border:1px solid #294965;border-radius:18px;padding:22px;min-width:0}"+
".ag-cards article{transition:.3s}"+
".ag-cards article:hover{transform:translateY(-4px)}"+
".ag-cards span,.ag-summary span{color:#a9bed5;font-size:13px}"+
".ag-cards strong,.ag-summary strong{display:block;font-size:30px;margin-top:15px}"+
".ag-panel small{color:#00dfab;letter-spacing:2px;font-weight:700;font-size:11px}"+
".ag-panel h2{font-size:23px;margin:10px 0;color:white}"+
".ag-panel p{color:#9ab4cc;font-size:13px;line-height:1.7}"+
".ag-head,.ag-tools,.ag-rank-head{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px}"+
".ag-tools{justify-content:flex-start;margin:22px 0}"+
".ag-tools input,.ag-tools select{background:#081c30;border:1px solid #305371;border-radius:10px;padding:13px;color:white;max-width:100%}"+
".ag-tools input{width:350px}"+
".ag-panel button{background:#063e3b;border:1px solid #087b65;color:#2cecb7;padding:13px 22px;border-radius:10px;cursor:pointer;font-weight:700}"+
".ag-panel button:hover{background:#00dda1;color:#051c28}"+
".ag-panel button:disabled{opacity:.45}"+
".ag-summary{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}"+
".ag-summary>div{background:#071c31;padding:18px;border-radius:15px;border:1px solid #203f5b}"+
".ag-summary strong{color:#00dda1;font-size:25px}"+
".ag-rank{padding:14px 0;border-bottom:1px solid #203950}"+
".ag-rank-head b{font-size:14px;color:#e5f4ff}"+
".ag-rank-head span{color:#91adc6;font-size:12px;overflow-wrap:anywhere}"+
".ag-rank-head strong{color:#35eabd}"+
".ag-track{height:9px;background:#18354d;border-radius:10px;margin-top:12px;overflow:hidden}"+
".ag-track>div{height:100%;background:linear-gradient(90deg,#199dff,#00e2a0);border-radius:10px;transition:width .6s}"+
".ag-table{overflow:auto;max-height:520px;margin-top:20px;scrollbar-width:thin;scrollbar-color:#12cfa3 #0a2137}"+
".ag-table table{width:100%;border-collapse:collapse;min-width:940px}"+
".ag-table th,.ag-table td{padding:15px;text-align:left;font-size:13px;border-bottom:1px solid #203b54;white-space:nowrap}"+
".ag-table th{position:sticky;top:0;background:#12304a;color:#a8c1db;z-index:2}"+
".ag-table tr:hover{background:#11354e}"+
"@media(max-width:700px){.ag-cards{grid-template-columns:repeat(2,minmax(0,1fr))}.ag-cards article,.ag-panel{padding:14px}.ag-summary{grid-template-columns:1fr}.ag-tools>*{width:100%}.ag-cards strong{font-size:24px}.ag-panel h2{font-size:20px}}";


