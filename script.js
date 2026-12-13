const $=id=>document.getElementById(id);let all=[];
const beats=[
["Scene 1 — Locate the place","Start with a wide view of Earth, then smoothly zoom toward the exact country or region. Establish where the featured place is located and identify surrounding landforms, seas, or neighboring countries."],
["Scene 2 — The defining feature","Move closer to the main geographical feature. Reveal its shape, scale, physical characteristics, and how it appears in the landscape. Use accurate terrain and geographic proportions."],
["Scene 3 — How it formed or became important","Show a clear visual explanation of the geological, physical, or historical process relevant to the topic. Use a simple map animation or terrain cutaway where suitable."],
["Scene 4 — The surprising fact","Highlight a surprising verified geographical detail. Use a focused zoom, comparison, route line, elevation profile, or map highlight that makes the fact easy to understand."],
["Scene 5 — Why it matters","Pull back to show the feature in its wider regional or global context. Finish with one memorable, accurate takeaway connected to the featured place."]
];
function narrations(topic,lang,did,count){
 const intro=lang==="Tagalog"?(did?"Alam mo ba? ":"")+`Tuklasin natin ang ${topic} at ang kahanga-hangang heograpiya nito.`:(did?"Did you know? ":"")+`Let's explore ${topic} and its fascinating geography.`;
 const tl=["Una, alamin natin kung saan ito matatagpuan at kung anong mga lugar ang nakapaligid dito.","Kapansin-pansin ang pangunahing anyong heograpikal nito. Tingnan natin ang hugis, lawak, at katangian ng lugar.","May mahalagang prosesong nagpapaliwanag kung paano nabuo o naging kilala ang lugar na ito.","Narito ang isang nakakagulat na detalye na nagpapakita kung paano ito naiiba sa ibang lugar.","Sa mas malawak na mapa, makikita kung bakit mahalaga ito sa heograpiya ng rehiyon at ng mundo.","At iyan ang dahilan kung bakit natatangi ang lugar na ito sa ating planeta."];
 const en=["First, let's locate it and see which places and physical features surround it.","Its defining geographical feature is remarkable. Look at its shape, scale, and physical characteristics.","A key natural process helps explain how this place formed or became well known.","Here is a surprising detail that sets its geography apart from many other places.","On the wider map, we can see why this place matters to its region and the world.","That is what makes this place unique on our planet."];
 return [intro,...(lang==="Tagalog"?tl:en)].slice(0,count);
}
function generate(){
 const topic=$("topic").value.trim()||"this fascinating geographical place",cat=$("category").value,lang=$("language").value,total=+$("duration").value,count=total/10,ratio=$("ratio").value,visual=$("visual").value;
 const speech=narrations(topic,lang,$("didyouknow").checked,count);all=[];$("results").innerHTML="";$("summary").textContent=`${total} seconds • ${count} scenes • ${lang} narration • ${ratio}`;
 for(let i=0;i<count;i++){
  const beat=beats[i]||["Scene "+(i+1),"Show the wider geographical context and a clear concluding visual."];
  const continuity=i===0?"Establish the visual geography and location clearly.":$("continuous").checked?"Continue seamlessly from the previous scene. Keep the same map style, orientation, lighting, and visual identity.":"Use a clear transition while keeping the same featured location.";
  const labels=$("labels").checked?"Add restrained, correctly spelled labels for relevant countries, regions, water bodies, and geographic features. Highlight only places being discussed.":"No on-screen text, labels, captions, or titles.";
  const prompt=`${beat[0]} — 10 seconds. ${visual}. Topic: ${topic}. Category: ${cat}. Format: ${ratio}. ${continuity} ${beat[1]} ${labels} Use smooth satellite-style zooms, precise coastlines and borders, realistic terrain, and polished cinematic motion. Do not invent geographic features or distort the real-world location. No watermark. ${$("nooutro").checked&&i===count-1?"End naturally on the final geographical fact, with no outro.":"No separate outro."}`;
  const content=`${beat[0]}\nNARRATION:\n${speech[i]}\n\nGOOGLE FLOW PROMPT:\n${prompt}`;all.push(content);
  const card=document.createElement("article");card.className="scene";
  const h=document.createElement("h3");h.textContent=beat[0];
  const h1=document.createElement("h4");h1.textContent="Narration";
  const p1=document.createElement("p");p1.textContent=speech[i];
  const h2=document.createElement("h4");h2.textContent="Google Flow prompt";
  const p2=document.createElement("p");p2.textContent=prompt;
  const b=document.createElement("button");b.className="secondary";b.textContent="Copy this scene";b.onclick=()=>navigator.clipboard.writeText(content).then(()=>b.textContent="Copied!");
  card.append(h,h1,p1,h2,p2,b);$("results").append(card);
 }
}
$("generate").onclick=generate;
$("copyAll").onclick=()=>{if(all.length)navigator.clipboard.writeText(all.join("\n\n")).then(()=>$("copyAll").textContent="Copied!")};
$("download").onclick=()=>{if(!all.length)return;const blob=new Blob([all.join("\n\n")],{type:"text/plain;charset=utf-8"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="geography-facts-episode.txt";a.click();URL.revokeObjectURL(url)};