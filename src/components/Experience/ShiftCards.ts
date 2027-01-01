import "./ShiftCards.css"
const labels = ["Hub Operations","Delivery Analysis","Root Cause Analysis","Daily MIS Reporting"]
const icons = ["M2 17V5h12v12H8M14 9h4l4 5v3h-2M14 17h2M2 17h2M8 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0M20 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0","M3 3v18h18M7 15l4-5 4 3 6-8m-5 0h5v5","M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6","M5 3h14v18H5zM9 8h6M9 12h6M9 16h4"]
function displayShift(index:number, origin:HTMLButtonElement){
 if(document.getElementById("shift-view"))return
 const panel=document.createElement("dialog"), back=document.createElement("button"), frame=document.createElement("iframe")
 const y=window.scrollY,x=window.scrollX,root=document.documentElement,overflow=root.style.overflow
 panel.id="shift-view"
 panel.setAttribute("aria-label","Flipkart experience")
 back.textContent="← Back to Experience"
 back.type="button"
 frame.title=labels[index]
 frame.src="/Flipkart-Cards.html?v=8&scene="+index
 panel.append(back,frame)
 document.body.append(panel)
 root.style.overflow="hidden"
 panel.showModal()

 function closeShift(){
  if(!panel.isConnected)return
  cleanup()
  if(history.state?.flipkartScene===index)
   history.back()
 }

 function signal(e:MessageEvent){
  if(e.origin!==location.origin||
  e.source!==frame.contentWindow)return

  if(e.data==="complete"||
  e.data==="finish-now")closeShift()
 }

 function cleanup(){
  window.removeEventListener("message",signal)
  window.removeEventListener("popstate",cleanup)
  window.speechSynthesis?.cancel()
  panel.close()
  panel.remove()
  root.style.overflow=overflow
  origin.focus({preventScroll:true})
  requestAnimationFrame(()=>window.scrollTo(x,y))
 }

 back.onclick=closeShift

 panel.oncancel=e=>{
  e.preventDefault()
  closeShift()
 }

 window.addEventListener("message",signal)
 window.addEventListener("popstate",cleanup)
}

export function shiftCards(el:HTMLDivElement|null){
 if(!el||el.children.length)return
 const info=["I manage daily hub operations, shipment processing and team coordination.","I analyze delivery performance, pending shipments and route efficiency.","I investigate failed deliveries and identify corrective actions.","I prepare daily MIS reports and track operational performance."]
 const actions=["Explore workflow","View dashboard","Explore analysis","View reports"]
 labels.forEach((name,index)=>{
  const b=document.createElement("button")
  b.type="button"
  b.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+icons[index]+'"/></svg><span>'+name+'</span><span class="intro">'+info[index]+'</span><span class="cta">'+actions[index]+' <span>→</span></span>'
  b.onclick=()=>{
   history.pushState({...history.state,flipkartScene:index},"",location.href)
   displayShift(index,b)
  }
  el.append(b)
 })
}
