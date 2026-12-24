const html = "<!doctype html>\n<html lang=\"en\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><title>Universal Codex Pi | 13th Chamber</title>\n<style>\n:root{color-scheme:dark;--bg:#080611;--gold:#e4c47e;--muted:#c7bdd4;--line:#3b2b4b}*{box-sizing:border-box}body{margin:0;background:radial-gradient(ellipse at 50% -10%,#39204e,transparent 48%),var(--bg);color:#f8f4ff;font:16px/1.6 Inter,system-ui,sans-serif}header{border-bottom:1px solid var(--line);padding:18px max(22px,calc((100% - 1160px)/2));display:flex;justify-content:space-between;gap:18px;flex-wrap:wrap}.brand{color:var(--gold);font-weight:800;letter-spacing:.15em;font-size:13px}a{color:var(--gold)}main{max-width:1160px;margin:auto;padding:38px 22px 80px}.eyebrow{color:var(--gold);font-size:11px;letter-spacing:.22em;text-transform:uppercase;font-weight:700}h1{font-size:clamp(38px,6vw,68px);line-height:1.02;margin:12px 0 16px}h2{font-size:24px;margin:0 0 12px}p{color:var(--muted)}.lead{font-size:18px;max-width:780px}.panel{background:linear-gradient(145deg,#1b1428,#100c18);border:1px solid var(--line);border-radius:12px;padding:22px;margin:22px 0}.grid{display:grid;grid-template-columns:1.05fr .95fr;gap:18px}.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}.stat{padding:13px;border:1px solid var(--line);border-radius:8px;background:#0d0a15}.stat strong{display:block;color:var(--gold);font-size:22px}small{color:var(--muted)}textarea{width:100%;min-height:200px;background:#090711;color:#eae2f7;border:1px solid #59446b;border-radius:8px;padding:14px;font:13px/1.5 monospace}button{background:linear-gradient(120deg,#c59b50,#f0d99c);color:#170f1e;border:0;border-radius:6px;padding:12px 18px;font-weight:800;cursor:pointer;margin:8px 8px 0 0}button.secondary{background:transparent;border:1px solid var(--gold);color:var(--gold)}canvas{width:100%;height:300px;background:#090711;border:1px solid var(--line);border-radius:8px}.small{font-size:12px;color:#a99db8}.result{white-space:pre-wrap;overflow-wrap:anywhere;font:12px/1.5 monospace;color:#ded3ec;max-height:250px;overflow:auto}.chatlog{min-height:90px;max-height:320px;overflow:auto;border:1px solid var(--line);border-radius:8px;padding:12px;background:#090711;margin:12px 0}.chatmsg{white-space:pre-wrap;overflow-wrap:anywhere;margin:8px 0;padding:10px;border-radius:8px;background:#171021}.chatmsg.user{border-left:3px solid var(--gold)}.chatmsg.assistant{border-left:3px solid #8c70b6}.chatrow{display:flex;gap:8px;flex-wrap:wrap}.chatrow textarea{flex:1;min-width:220px;min-height:74px}.pill{display:inline-block;border:1px solid #655079;border-radius:99px;padding:4px 10px;color:#b99af0;font-size:12px;margin:3px}@media(max-width:760px){.grid{grid-template-columns:1fr}.stats{grid-template-columns:repeat(2,1fr)}}\n</style></head><body><header><div class=\"brand\">13TH CHAMBER · UNIVERSAL CODEX PI</div><nav><a href=\"https://13thchamberllc.com/\">Company</a> · <a href=\"https://nexus-platform-nexus-1b3b.vercel.app/\">Existing Nexus AI</a></nav></header>\n<main><div class=\"eyebrow\">Independent research application · v1.2</div><h1>Universal <span style=\"color:var(--gold)\">Codex Pi</span></h1><p class=\"lead\">A separate computational workspace for exploring time-series motion, Pi phase, Fibonacci weighting and eight-sector topology descriptors. This application does not replace or modify Nexus AI/QAI2.</p><div><span class=\"pill\">Classical computation</span><span class=\"pill\">Pi phase analysis</span><span class=\"pill\">Fibonacci weighting</span><span class=\"pill\">Knot-8-inspired sectors</span><span class=\"pill\">Evidence-first experiments</span></div>\n<div class=\"stats\"><div class=\"stat\"><strong id=\"count\">0</strong><small>Observations</small></div><div class=\"stat\"><strong id=\"duration\">—</strong><small>Time span</small></div><div class=\"stat\"><strong id=\"peak\">—</strong><small>Peak speed</small></div><div class=\"stat\"><strong id=\"mode\">Idle</strong><small>Execution mode</small></div></div>\n<div class=\"grid\"><section class=\"panel\"><h2>1 · Observation input</h2><p>Enter ordered observations with finite time and x/y/z coordinates. The built-in example is synthetic and demonstrates the pipeline only.</p><textarea id=\"data\" spellcheck=\"false\"></textarea><div><button id=\"run\">Run mapping</button><button class=\"secondary\" id=\"demo\">Load demo data</button><button class=\"secondary\" id=\"clear\">Clear</button></div><p class=\"small\">JSON format: {\"observations\":[{\"t\":0,\"x\":0,\"y\":0,\"z\":0}]}. Time must increase strictly; units are supplied by the user.</p></section>\n<section class=\"panel\"><h2>2 · Motion view</h2><canvas id=\"plot\" width=\"900\" height=\"420\"></canvas><p class=\"small\">X/Y projection of supplied observations; not a physical space-time reconstruction unless the source coordinates and units justify it.</p></section></div>\n<section class=\"panel\"><h2>3 · Computed descriptors</h2><div id=\"summary\"><p>Run a mapping to calculate finite-difference velocity and acceleration, normalized Pi phase, Fibonacci-derived weights and an eight-sector cyclic descriptor.</p></div><pre class=\"result\" id=\"json\"></pre></section>\n<section class=\"panel\"><h2>4 · Codex Pi assistant</h2><p>Ask the cloud model to interpret your Codex Pi observations, explain computed descriptors, or help design validation experiments. This panel calls the model from the server; the API key is never sent to the browser.</p><div class=\"chatlog\" id=\"chatLog\" aria-live=\"polite\"><p class=\"small\">Ready. Codex Pi assistant.</p></div><div class=\"chatrow\"><textarea id=\"chatInput\" placeholder=\"Ask Codex Pi about your data, Pi phase, Fibonacci weighting, Knot-8 descriptors, or validation...\"></textarea><button id=\"sendChat\">Send to model</button></div><p class=\"small\" id=\"chatStatus\">Requires the assistant API key in the server variables.</p></section><section class=\"panel\"><h2>5 · Scientific validation protocol</h2><p>Compare these candidate features against a conventional baseline and ablations on held-out observations. Use repeated trials, uncertainty estimates, shuffled controls and preregistered metrics.</p><ul><li>Baseline: raw coordinates and standard kinematic features.</li><li>Pi-only, Fibonacci-only and eight-sector-only ablations.</li><li>Combined model versus baseline on held-out data.</li><li>Record data source, units, preprocessing, sample rate, timestamps and uncertainty.</li></ul><p><b>Evidence boundary:</b> this version runs classical JavaScript calculations. It does not execute quantum circuits, access live LIGO/Voyager feeds, establish a physical figure-eight knot invariant, or demonstrate quantum advantage.</p></section><section class=\"panel\" id=\"benchPanel\"><h2>6 &middot; Codex Pi benchmark: &pi; digits, Fibonacci and figure-eight knot vs chance<\/h2><p>Each ordered catalog entry (Sun, Mercury, Venus, ...; isotopes by atomic number; GWOSC merger events by time) is assigned the next digit of &pi; (3, 1, 4, 1, 5, 9, 2, 6, 5, 3, 5, ...). The &pi;-digit, Fibonacci and figure-eight 4_1 / trefoil 3_1 Alexander-polynomial features are correlated with real physical quantities and compared with 10,000 random digit sequences or target permutations, plus standard physics baselines (Kepler's third law, mean log half-life, chirp mass from component masses). Exploratory association tests only; a small p-value would not imply a physical mechanism.<\/p>\n<div class=\"chatrow\" style=\"align-items:center\"><label>Dataset <select id=\"bDataset\"><option value=\"all\">All three<\/option><option value=\"planets\">NASA planets<\/option><option value=\"isotopes\">Radioisotopes<\/option><option value=\"ligo\">GWOSC LIGO/Virgo/KAGRA mergers<\/option><\/select><\/label><\/div>\n<div><button data-mode=\"all\">All modes<\/button><button class=\"secondary\" data-mode=\"pi\">&pi;-digit mode<\/button><button class=\"secondary\" data-mode=\"fibonacci\">Fibonacci mode<\/button><button class=\"secondary\" data-mode=\"figure8\">Figure-8 knot mode<\/button><\/div>\n<p class=\"small\" id=\"bStatus\">Choose a dataset and mode. The first full run takes about 10&ndash;15 seconds; later runs are cached.<\/p>\n<div id=\"bOut\"><\/div>\n<p class=\"small\">JSON: <a href=\"/api/codex-benchmark\">/api/codex-benchmark<\/a> &middot; <a href=\"/api/codex-benchmark/mapping\">/api/codex-benchmark/mapping<\/a> &middot; query <code>?dataset=planets|isotopes|ligo|all&amp;mode=pi|fibonacci|figure8|all<\/code> &middot; POST <code>/api/codex-benchmark/run<\/code><\/p><\/section><section class=\"panel\" id=\"muonPanel\"><h2>7 &middot; Muon g-2 Standard Model &amp; Codex Audit<\/h2><p>Reproducible classical comparison of Fermilab E989 final + BNL E821 World Average (116,592,071.5 &plusmn; 14.5 &times; 10<sup>-11<\/sup>) against Theory Initiative WP20 (data-driven e<sup>+<\/sup>e<sup>-<\/sup> HVP) and WP25 (2025 Lattice QCD HVP), 5-loop perturbative QED from CODATA &alpha;<sup>-1<\/sup>, and honest mathematical audits + Monte Carlo null baselines of Universal Codex scaling claims.<\/p><div class=\"actions\"><button id=\"runMuonBtn\" type=\"button\">Run Muon g-2 benchmark (10,000 null trials)<\/button><\/div><pre id=\"muonOut\" class=\"small\">Click to run the Muon g-2 benchmark and formula audit.<\/pre><\/section><footer class=\"small\">13th Chamber LLC · Independent Universal Codex application (v1.2.0) · <a href=\"https://13thchamberllc.com/\">Return to company homepage</a></footer></main>\n<script>\nconst el=id=>document.getElementById(id);\nfunction demo(){const observations=[];for(let i=0;i<160;i++){const t=i*.05,a=i*.055;observations.push({t,x:Math.sin(a)+.22*Math.sin(3*a),y:Math.sin(2*a)*.7,z:.15*Math.cos(a)});}el(\"data\").value=JSON.stringify({observations},null,2);}\nfunction draw(obs){const c=el(\"plot\"),ctx=c.getContext(\"2d\"),w=c.width,h=c.height;ctx.clearRect(0,0,w,h);ctx.strokeStyle=\"#2c2238\";for(let i=1;i<10;i++){ctx.beginPath();ctx.moveTo(i*w/10,0);ctx.lineTo(i*w/10,h);ctx.stroke();ctx.beginPath();ctx.moveTo(0,i*h/10);ctx.lineTo(w,i*h/10);ctx.stroke();}if(!obs||!obs.length)return;const xs=obs.map(o=>o.x),ys=obs.map(o=>o.y),xmin=Math.min(...xs),xmax=Math.max(...xs),ymin=Math.min(...ys),ymax=Math.max(...ys),dx=xmax-xmin||1,dy=ymax-ymin||1;ctx.strokeStyle=\"#e4c47e\";ctx.lineWidth=3;ctx.beginPath();obs.forEach((o,i)=>{const x=35+(o.x-xmin)/dx*(w-70),y=h-35-(o.y-ymin)/dy*(h-70);if(i)ctx.lineTo(x,y);else ctx.moveTo(x,y);});ctx.stroke();}\nel(\"demo\").onclick=demo;el(\"clear\").onclick=()=>{el(\"data\").value=\"\";el(\"json\").textContent=\"\";el(\"summary\").textContent=\"Cleared.\";draw([]);};demo();\nel(\"run\").onclick=async()=>{try{const payload=JSON.parse(el(\"data\").value),res=await fetch(\"/api/map\",{method:\"POST\",headers:{\"content-type\":\"application/json\"},body:JSON.stringify(payload)}),data=await res.json();if(!res.ok)throw Error(data.error||\"Mapping failed\");el(\"count\").textContent=data.observations.length;el(\"duration\").textContent=data.timeSpan.toFixed(3);el(\"peak\").textContent=data.peakSpeed.toFixed(4);el(\"mode\").textContent=\"Classical\";draw(data.observations);el(\"summary\").innerHTML=\"<p>Schema: <b>\"+data.schema+\"</b><br>Time span: \"+data.timeSpan.toFixed(4)+\" input time units<br>Peak speed: \"+data.peakSpeed.toFixed(6)+\" coordinate units per time unit<br>Feature generation: \"+data.features.length+\" samples</p><p class='small'>Centered finite differences are used for interior samples; endpoints are null. Pi/Fibonacci/eight-sector terms are exploratory descriptors.</p>\";el(\"json\").textContent=JSON.stringify(data,null,2);}catch(e){el(\"summary\").textContent=\"Input error: \"+e.message;}};\n\nconst chatMessages=[];\nconst chatLog=el(\"chatLog\");\nfunction addChat(role,content){const item=document.createElement(\"div\");item.className=\"chatmsg \"+role;item.textContent=(role===\"user\"?\"You: \":\"Codex: \")+content;chatLog.appendChild(item);chatLog.scrollTop=chatLog.scrollHeight;}\nel(\"sendChat\").onclick=async()=>{const content=el(\"chatInput\").value.trim();if(!content)return;chatMessages.push({role:\"user\",content});addChat(\"user\",content);el(\"chatInput\").value=\"\";el(\"sendChat\").disabled=true;el(\"chatStatus\").textContent=\"Waiting for Codex Pi assistant...\";try{const res=await fetch(\"/api/chat\",{method:\"POST\",headers:{\"content-type\":\"application/json\"},body:JSON.stringify({messages:chatMessages.slice(-20)})});const data=await res.json();if(!res.ok)throw new Error(data.error||\"Assistant request failed\");chatMessages.push({role:\"assistant\",content:data.reply});addChat(\"assistant\",data.reply);el(\"chatStatus\").textContent=\"Reply received from \"+\"Codex Pi assistant.\";}catch(e){el(\"chatStatus\").textContent=\"Request failed: \"+e.message;}finally{el(\"sendChat\").disabled=false;}};\nel(\"chatInput\").addEventListener(\"keydown\",e=>{if(e.key===\"Enter\"&&!e.shiftKey){e.preventDefault();el(\"sendChat\").click();}});\n(function(){\nconst bd=el(\"bDataset\"),bo=el(\"bOut\"),bs=el(\"bStatus\");\nconst esc=s=>String(s===null||s===undefined?\"\u2014\":s).replace(/[&<>\"]/g,c=>({\"&\":\"&amp;\",\"<\":\"&lt;\",\">\":\"&gt;\",\"\\\"\":\"&quot;\"}[c]));\nconst fm=v=>(v===null||v===undefined)?\"\u2014\":(typeof v===\"number\"?Number(v.toPrecision(4)).toString():esc(v));\nlet bMode=\"all\";\nconst css=document.createElement(\"style\");css.textContent=\"#bOut table{border-collapse:collapse;width:100%;font-size:12px;margin:8px 0 16px}#bOut th,#bOut td{border:1px solid #3b2b4b;padding:4px 6px;text-align:right}#bOut th:first-child,#bOut td:first-child,#bOut td.l{text-align:left}#bOut th{color:#e4c47e;background:#0d0a15}#bOut .sig{color:#f0d99c;font-weight:700}#bOut h3{color:#e4c47e;margin:18px 0 6px}#bOut h4{margin:12px 0 4px}#bOut .wrap{overflow-x:auto}#benchPanel select{background:#090711;color:#eae2f7;border:1px solid #59446b;border-radius:6px;padding:6px}\";document.head.appendChild(css);\nfunction mappingTable(ds){const data=ds.data||[];const keys=data.length?Object.keys(data[0]).filter(k=>![\"piDigit\"].includes(k)):[];let h=\"<div class='wrap'><table><tr>\"+keys.map(k=>\"<th>\"+esc(k)+\"<\/th>\").join(\"\")+\"<th>&pi; digit<\/th><\/tr>\";for(const r of data){h+=\"<tr>\"+keys.map(k=>\"<td>\"+(typeof r[k]===\"number\"?fm(r[k]):esc(r[k]))+\"<\/td>\").join(\"\")+\"<td class='sig'>\"+esc(r.piDigit)+\"<\/td><\/tr>\";}return h+\"<\/table><\/div>\";}\nfunction resultsTable(t,thr){let h=\"<h4>Target: \"+esc(t.label)+\" (\"+esc(t.unit)+\"), n = \"+t.n+\"<\/h4><div class='wrap'><table><tr><th>Feature<\/th><th>Family<\/th><th>Pearson r<\/th><th>Spearman &rho;<\/th><th>Null model<\/th><th>p (Pearson)<\/th><th>p (Spearman)<\/th><th>LOO skill vs mean<\/th><\/tr>\";for(const m of t.models){if(m.status===\"undefined\"){h+=\"<tr><td>\"+esc(m.feature)+\"<\/td><td colspan='7'>undefined: \"+esc(m.reason)+\"<\/td><\/tr>\";continue;}const best=Math.min(m.pValuePearsonTwoSided,m.pValueSpearmanTwoSided);const cls=best<=thr?\" class='sig'\":\"\";h+=\"<tr><td class='l' title='\"+esc(m.formula)+\"'>\"+esc(m.label)+\"<\/td><td>\"+esc(m.family)+\"<\/td><td>\"+fm(m.pearson)+\"<\/td><td>\"+fm(m.spearman)+\"<\/td><td>\"+esc(m.nullModel)+\"<\/td><td\"+cls+\">\"+fm(m.pValuePearsonTwoSided)+\"<\/td><td\"+cls+\">\"+fm(m.pValueSpearmanTwoSided)+\"<\/td><td>\"+fm(m.looSkillVsMeanBaseline)+\"<\/td><\/tr>\";}return h+\"<\/table><\/div>\";}\nfunction render(d){const thr=d.multipleTesting.bonferroniThreshold;let h=\"<p class='small'>&pi; digits used: \"+esc(d.piDigits.first60)+\"&hellip; &middot; permutation trials: \"+d.permutationTrials+\" &middot; seed \"+d.randomSeed+\" &middot; tests: \"+d.multipleTesting.testsComputed+\" &middot; uncorrected p &lt; 0.05: \"+d.multipleTesting.uncorrectedPBelow0_05+\" &middot; Bonferroni threshold: \"+fm(thr)+\" (highlighted cells pass it)<\/p>\";\nfor(const k of Object.keys(d.datasets)){const ds=d.datasets[k];h+=\"<h3>\"+esc(ds.title)+\" &middot; \"+ds.count+\" entries<\/h3><p class='small'>Source: \"+esc(ds.source.name)+(ds.source.url?\" &middot; <a href='\"+esc(ds.source.url)+\"'>\"+esc(ds.source.url)+\"<\/a>\":\"\")+(ds.source.selection?\"<br>\"+esc(ds.source.selection):\"\")+(ds.source.note?\"<br>\"+esc(ds.source.note):\"\")+\"<\/p>\";\nh+=\"<details\"+(ds.count<=21?\" open\":\"\")+\"><summary>&pi;-digit mapping table<\/summary>\"+mappingTable(ds)+\"<\/details>\";\nfor(const t of ds.targets)h+=resultsTable(t,thr);\nconst pb=ds.physicsBaseline;h+=\"<h4>Physics baseline: \"+esc(pb.name)+\"<\/h4><p class='small'>\"+Object.keys(pb).filter(x=>![\"name\",\"note\",\"perPlanet\"].includes(x)).map(x=>esc(x)+\": <b>\"+fm(pb[x])+\"<\/b>\").join(\" &middot; \")+\"<br>\"+esc(pb.note)+\"<\/p>\";\nif(ds.fibonacciRatioAnalysis){h+=\"<h4>Fibonacci / golden-ratio successive-ratio comparison<\/h4><div class='wrap'><table><tr><th>Quantity<\/th><th>Pairs<\/th><th>Median |log err| Fibonacci ratios<\/th><th>Median |log err| constant &phi;<\/th><th>Median |log err| constant geometric-mean ratio<\/th><\/tr>\";for(const rk of Object.keys(ds.fibonacciRatioAnalysis)){const r=ds.fibonacciRatioAnalysis[rk];if(!r)continue;h+=\"<tr><td>\"+esc(r.quantity)+\"<\/td><td>\"+r.pairs+\"<\/td><td>\"+fm(r.medianAbsLogError.fibonacciSuccessiveRatios)+\"<\/td><td>\"+fm(r.medianAbsLogError.goldenRatioConstant)+\"<\/td><td>\"+fm(r.medianAbsLogError.constantGeometricMeanRatioBaseline)+\"<\/td><\/tr>\";}h+=\"<\/table><\/div>\";}}\nh+=\"<p class='small'>\"+esc(d.redundancyNote)+\"<br>\"+esc(d.multipleTesting.note)+\"<br>\"+esc(d.interpretation)+\"<\/p>\";bo.innerHTML=h;}\nasync function loadBench(){bs.textContent=\"Running benchmark (\"+bd.value+\", mode \"+bMode+\")...\";try{const res=await fetch(\"/api/codex-benchmark?dataset=\"+encodeURIComponent(bd.value)+\"&mode=\"+encodeURIComponent(bMode));const d=await res.json();if(!res.ok)throw new Error(d.error||\"Benchmark failed\");render(d);bs.textContent=\"Benchmark complete: dataset \"+d.dataset+\", mode \"+d.mode+\", computed in \"+d.computeMs+\" ms on the server.\";}catch(e){bs.textContent=\"Benchmark error: \"+e.message;}}\ndocument.querySelectorAll(\"#benchPanel button[data-mode]\").forEach(b=>{b.onclick=()=>{bMode=b.dataset.mode;document.querySelectorAll(\"#benchPanel button[data-mode]\").forEach(x=>x.classList.toggle(\"secondary\",x!==b));loadBench();};});\nbd.onchange=loadBench;\n})();\n\nconst runMuonBtn=document.getElementById(\"runMuonBtn\");\nconst muonOut=document.getElementById(\"muonOut\");\nif(runMuonBtn&&muonOut){\n runMuonBtn.addEventListener(\"click\",async()=>{\n  muonOut.textContent=\"Running Muon g-2 benchmark...\";\n  try{\n   const res=await fetch(\"/api/muon-g2/benchmark?trials=10000\");\n   const d=await res.json();\n   const lines=[\n    \"Fermilab+BNL World Average: \"+d.baselines.experiment.worldAverage.value+\" +/- \"+d.baselines.experiment.worldAverage.uncertainty+\" (x 10^-11, 124 ppb)\",\n    \"5-Loop QED (computed): \"+d.qedPerturbativeCheck.computedTotal_1e11+\" (residual vs WP25: \"+d.qedPerturbativeCheck.residualVsWp25_1e11+\")\",\n    \"WP20 (Data-Driven e+e-): \"+d.baselines.standardModel.wp20.total+\" +/- \"+d.baselines.standardModel.wp20.uncertainty+\" -> Tension: \"+d.standardModelTensions.wp20VsExp.sigma+\" sigma\",\n    \"WP25 (Lattice QCD 2025): \"+d.baselines.standardModel.wp25.total+\" +/- \"+d.baselines.standardModel.wp25.uncertainty+\" -> Tension: \"+d.standardModelTensions.wp25VsExp.sigma+\" sigma (Compatible)\",\n    \"\",\n    \"Formula Audits:\",\n    ...d.formulaAudits.map(a=>\" - [\"+a.verdict+\"] \"+a.draftClaim+\" -> exact=\"+a.exactValue+\" (intended: \"+a.likelyIntendedExpression+\" = \"+a.likelyIntendedValue+\")\"),\n    \"\",\n    \"Monte Carlo Null Baseline (\"+d.nullBaseline.trials+\" trials):\",\n    \" - Random constant + decade multiplier <= 1.8 sigma: p = \"+d.nullBaseline.empiricalPValueWithin1_8Sigma+\" (\"+(d.nullBaseline.empiricalPValueWithin1_8Sigma*100).toFixed(1)+\"%)\",\n    \" - Random constant + decade multiplier <= 1.0 sigma: p = \"+d.nullBaseline.empiricalPValueWithin1_0Sigma+\" (\"+(d.nullBaseline.empiricalPValueWithin1_0Sigma*100).toFixed(1)+\"%)\",\n    \"\",\n    \"Claim Ceiling: \"+d.claim_ceiling\n   ];\n   muonOut.textContent=lines.join(\"\\n\");\n  }catch(err){muonOut.textContent=\"Error: \"+err.message;}\n });\n}\n\n</script></body></html>";
function fib(n){let a=0,b=1;for(let i=0;i<n;i++){[a,b]=[b,a+b];}return a;}
function mapSpacetime(input){
 const obs=input?.observations;if(!Array.isArray(obs)||obs.length<3||obs.length>10000)throw new Error("observations must contain 3 to 10000 samples");
 let prev=-Infinity;for(const o of obs){for(const k of ["t","x","y","z"])if(typeof o?.[k]!=="number"||!Number.isFinite(o[k]))throw new Error("Each observation needs finite numeric t, x, y and z");if(o.t<=prev)throw new Error("Observation timestamps must be strictly increasing");prev=o.t;}
 const t0=obs[0].t,t1=obs[obs.length-1].t,span=t1-t0,features=[],mapped=[];let peakSpeed=0;
 for(let i=0;i<obs.length;i++){let velocity=null,acceleration=null;if(i>0&&i<obs.length-1){const a=obs[i-1],b=obs[i],c=obs[i+1],dt=c.t-a.t,d1=b.t-a.t,d2=c.t-b.t;velocity={x:(c.x-a.x)/dt,y:(c.y-a.y)/dt,z:(c.z-a.z)/dt};acceleration={x:2*((c.x-b.x)/d2-(b.x-a.x)/d1)/(d1+d2),y:2*((c.y-b.y)/d2-(b.y-a.y)/d1)/(d1+d2),z:2*((c.z-b.z)/d2-(b.z-a.z)/d1)/(d1+d2)};peakSpeed=Math.max(peakSpeed,Math.hypot(velocity.x,velocity.y,velocity.z));}
 const u=span===0?0:(obs[i].t-t0)/span,piPhase=2*Math.PI*u,fibIndex=Math.min(78,i+1),fibWeight=1/(1+fib(fibIndex)%1000),sector=Math.floor((u*8)%8),knotPhase=2*Math.PI*sector/8;mapped.push({...obs[i],velocity,acceleration});features.push({t:obs[i].t,piSin:Math.sin(piPhase),piCos:Math.cos(piPhase),fibonacciWeight:fibWeight,knot8Sector:sector,knot8Sin:Math.sin(knotPhase),knot8Cos:Math.cos(knotPhase),combinedPhase:Math.sin(piPhase+knotPhase)*fibWeight});}
 return {schema:"universal-codex.spacetime.v1",execution:"classical",units:input.units||{time:"unspecified",position:"unspecified"},timeSpan:span,peakSpeed,observations:mapped,features,validation:{timestampOrder:"strictly_increasing",finiteCoordinates:true,featureStatus:"candidate_descriptors_not_validated",knot8:"eight-sector cyclic phase; not a certified figure-eight knot embedding or invariant"},limitations:["Classical finite-difference analysis only; no quantum execution.","Pi, Fibonacci and eight-sector descriptors are exploratory features, not established universal physical laws.","No external scientific data source is connected in this deployment."]};
}

function mapSpacetimeV2(input){
 const base=mapSpacetime(input),obs=base.observations,n=obs.length;
 const fibWeights=obs.map((_,i)=>1-(i+1)/n*0.4472);
 const fibSequence=obs.map((_,i)=>fib(Math.min(78,i+1)));
 const features=base.features.map((f,i)=>{
   const o=obs[i],r=Math.hypot(o.x,o.y,o.z);
   const phase=Math.atan2(o.y,o.x);
   const piOrbitalPhase=((phase%(2*Math.PI))+2*Math.PI)%(2*Math.PI);
   const sector=Math.floor(piOrbitalPhase/(2*Math.PI/8))%8;
   return {...f,
     fibonacciIndex:i+1,
     fibonacciNumber:fibSequence[i],
     fibonacciDamping:fibWeights[i],
     piPositionPhase:piOrbitalPhase,
     knot8Sector:sector,
     knot8SectorSin:Math.sin(2*Math.PI*sector/8),
     knot8SectorCos:Math.cos(2*Math.PI*sector/8),
     radialMagnitude:r,
     fibWeightedPiPhase:Math.sin(piOrbitalPhase)*fibWeights[i]
   };
 });
 const closedDistance=Math.hypot(obs[0].x-obs[n-1].x,obs[0].y-obs[n-1].y,obs[0].z-obs[n-1].z);
 const scale=Math.max(1,...obs.map(o=>Math.hypot(o.x,o.y,o.z)));
 return {...base,schema:"universal-codex.spacetime.v2",features,
   topology:{
     descriptor:"Knot-8 / figure-eight reference descriptor",
     name:"figure-eight knot 4_1",
     determinant:5,
     alexanderPolynomial:"t^-1 - 3 + t",
     hyperbolicVolume:2.0298832128,
     eightSectorEncoding:"cyclic phase bins; descriptor only, not a computed knot invariant",
     trajectoryClosureRatio:closedDistance/scale,
     closureThreshold:1e-3,
     appearsClosed:closedDistance/scale<=1e-3,
     knotIdentityVerified:false,
     note:"A closed trajectory is not sufficient to prove it is the figure-eight knot. A certified knot type requires a valid embedding and topology calculation."
   },
   fibonacci:{
     recurrence:"F(n+1)=F(n)+F(n-1), F0=0, F1=1",
     damping:"D(i,N)=1-0.4472*i/N",
     coefficient:0.4472,
     coefficientInterpretation:"approximate inverse golden ratio; retained as the recovered framework coefficient",
     weights:fibWeights,
     status:"exploratory feature; physical predictive value not established"
   },
   validation:{...base.validation,featureStatus:"versioned exploratory features; require held-out ablation testing"}
 };
}
function runCodexSelfTests(){
 const checks=[];
 const check=(name,ok,detail)=>checks.push({name,status:ok?"PASS":"FAIL",detail});
 const seq=[0,1];for(let i=2;i<12;i++)seq.push(seq[i-1]+seq[i-2]);
 check("Fibonacci recurrence",seq.slice(2).every((v,i)=>v===seq[i]+seq[i+1]),seq.join(","));
 const weights=Array.from({length:20},(_,i)=>1-(i+1)/20*0.4472);
 check("Fibonacci damping positive and monotonic",weights.every(v=>v>0)&&weights.every((v,i)=>i===0||v<weights[i-1]),"D(i,N)=1-0.4472*i/N");
 check("Figure-eight determinant",Math.abs((-1)-3+(-1))===5,"|Delta(-1)| = 5 for Delta(t)=t^-1-3+t");
 const sectors=Array.from({length:8},(_,i)=>Math.floor(i*2*Math.PI/8/(2*Math.PI/8))%8);
 check("Knot-8 eight-sector cycle",sectors.join(",")==="0,1,2,3,4,5,6,7",sectors.join(","));
 const demo={observations:Array.from({length:17},(_,i)=>({t:i,x:Math.cos(i*2*Math.PI/16),y:Math.sin(i*2*Math.PI/16),z:0}))};
 const mapped=mapSpacetimeV2(demo);
 check("v2 feature count",mapped.features.length===demo.observations.length,String(mapped.features.length));
 check("closed-loop diagnostic",mapped.topology.appearsClosed===true,"closure ratio="+mapped.topology.trajectoryClosureRatio);
 check("topology does not overclaim",mapped.topology.knotIdentityVerified===false,"figure-eight identity remains unverified");
 const eventTimes=[0];for(let i=0;i<15;i++)eventTimes.push(eventTimes[eventTimes.length-1]+(600+((i*37)%41))*86400000);
 const backtest=runHistoricalBacktest({events:eventTimes});
 check("historical backtest returns baseline and Fibonacci metrics",Number.isFinite(backtest.results.mean_interval_baseline.maeDays)&&Number.isFinite(backtest.results.fibonacci_weighted_prior3.maeDays),"held-out samples="+backtest.heldOutSamples);
 check("historical backtest is chronological",backtest.trainingSamples>=3&&backtest.heldOutSamples>=2,"train="+backtest.trainingSamples+", holdout="+backtest.heldOutSamples);
 check("Pi and Knot-8 remain separately identified",backtest.piOnly.status==="not_scored"&&backtest.knot8Only.status==="not_scored","no unsupported predictive correction is fabricated");
 let rejectsUnordered=false;try{runHistoricalBacktest({events:[...eventTimes].reverse()});}catch{rejectsUnordered=true;}
 check("historical backtest rejects unordered events",rejectsUnordered,"strict chronological input required");
 benchmarkSelfTests(check);
 muonSelfTests(check);
 return {schema:"universal-codex.self-test.v1",passed:checks.filter(c=>c.status==="PASS").length,total:checks.length,checks};
}


function runHistoricalBacktest(input){
 const events=input?.events;
 if(!Array.isArray(events)||events.length<10||events.length>5000)throw new Error("events must contain 10 to 5000 chronological timestamps");
 const times=events.map(e=>{const raw=(typeof e==="string"||typeof e==="number")?e:e?.timestamp;const v=typeof raw==="string"?Date.parse(raw):Number(raw);if(!Number.isFinite(v))throw new Error("Each event needs an ISO date string or numeric millisecond timestamp");return v;});
 for(let i=1;i<times.length;i++)if(times[i]<=times[i-1])throw new Error("Event timestamps must be strictly increasing");
 const clusterWindowDays=365,cycles=[];
 for(const t of times){if(!cycles.length||t-cycles[cycles.length-1][0]>clusterWindowDays*86400000)cycles.push([t]);else cycles[cycles.length-1].push(t);}
 const cycleTimes=cycles.map(c=>c[0]),gaps=cycleTimes.slice(1).map((v,i)=>(v-cycleTimes[i])/86400000);
 if(cycleTimes.length<10)throw new Error("At least 10 distinct conjunction cycles are required after grouping repeated passes within 365 days");
 const samples=[];
 for(let i=3;i<gaps.length;i++)samples.push({target:gaps[i],prior:[gaps[i-3],gaps[i-2],gaps[i-1]],eventTime:cycleTimes[i]});
 const split=Math.max(3,Math.min(samples.length-2,Math.floor(samples.length*.7))),train=samples.slice(0,split),test=samples.slice(split);
 const baseline=train.reduce((s,x)=>s+x.target,0)/train.length;
 const fibWeights=[1,1,2],fibPredict=test.map(s=>Math.max(0,s.prior.reduce((sum,v,i)=>sum+v*fibWeights[i],0)/4));
 function metrics(pred){const errs=pred.map((v,i)=>v-test[i].target),mae=errs.reduce((s,e)=>s+Math.abs(e),0)/errs.length,rmse=Math.sqrt(errs.reduce((s,e)=>s+e*e,0)/errs.length);return {maeDays:mae,rmseDays:rmse,meanSignedErrorDays:errs.reduce((s,e)=>s+e,0)/errs.length};}
 const results={mean_interval_baseline:metrics(test.map(()=>baseline)),fibonacci_weighted_prior3:metrics(fibPredict)};
 const piDiagnostics=test.map(s=>{const phase=2*Math.PI*(((s.eventTime-cycleTimes[0])/(7253.46319*86400000))%1);return {phaseRadians:phase,phaseDegrees:phase*180/Math.PI,knot8Sector:Math.floor(((phase%(2*Math.PI))/(2*Math.PI))*8)%8};});
 return {schema:"universal-codex.historical-backtest.v2",eventCount:times.length,cycleCount:cycleTimes.length,groupedPasses:cycles.filter(c=>c.length>1).map(c=>({passCount:c.length,firstDate:new Date(c[0]).toISOString(),lastDate:new Date(c[c.length-1]).toISOString()})),intervalCount:gaps.length,trainingSamples:train.length,heldOutSamples:test.length,split:"chronological 70/30; walk-forward held-out intervals",units:{interval:"days",error:"days"},results,improvementVsBaselinePercent:{fibonacciWeighted:100*(results.mean_interval_baseline.maeDays-results.fibonacci_weighted_prior3.maeDays)/results.mean_interval_baseline.maeDays},piOnly:{status:"not_scored",reason:"No independently specified physical mapping from Pi phase to a time correction has been validated."},knot8Only:{status:"not_scored",reason:"Knot-8 sector is a quantization of the same Pi phase here; it is not an independent predictive variable."},combined:{status:"not_scored",reason:"A combined score would conceal the missing, independently defined Pi and Knot-8 prediction rules."},phaseDiagnostics:piDiagnostics,heldOutPredictions:test.map((s,i)=>({actualIntervalDays:s.target,baselinePredictedDays:baseline,fibonacciWeightedPredictedDays:fibPredict[i]})),interpretation:"Exploratory interval forecast. Repeated conjunction passes are grouped into cycles to avoid treating triple passes as separate ~20-year cycles. Fibonacci uses fixed 1:1:2 weights on the three prior intervals. Pi and Knot-8 are reported as diagnostics only until their independent predictive mappings are specified. This is not a precision ephemeris."};
}


// ===== Universal Codex Pi benchmark suite (v1.1.0) =====
const BENCH_SEED=314159, BENCH_TRIALS=10000;
function codexPiDigits(count){ // count digits starting with the integer digit 3
 const one=10n**BigInt(count+20);
 const atanInv=x=>{let t=one/x,s=t,k=1n;const x2=x*x;let sign=-1n;while(t!==0n){t=t/x2;s+=sign*(t/(2n*k+1n));sign=-sign;k++;}return s;};
 const pi=4n*(4n*atanInv(5n)-atanInv(239n));
 return (pi/10n**20n).toString().slice(0,count);
}
let CODEX_PI_CACHE=null;
function codexPi(){if(!CODEX_PI_CACHE)CODEX_PI_CACHE=codexPiDigits(701);return CODEX_PI_CACHE;}
function benchRng(seed){let a=seed>>>0;return function(){a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296;};}
const PHI=(1+Math.sqrt(5))/2;
const AU_KM=149597870.7;
function alexanderFigureEight(t){return -t+3-1/t;}
function alexanderTrefoil(t){return t-1+1/t;}
function mean(a){return a.reduce((s,v)=>s+v,0)/a.length;}
function pearson(x,y){const n=x.length;if(n<3)return null;const mx=mean(x),my=mean(y);let sxy=0,sxx=0,syy=0;for(let i=0;i<n;i++){const a=x[i]-mx,b=y[i]-my;sxy+=a*b;sxx+=a*a;syy+=b*b;}if(sxx===0||syy===0)return null;return sxy/Math.sqrt(sxx*syy);}
function rankAvg(a){const idx=a.map((v,i)=>i).sort((i,j)=>a[i]-a[j]);const r=new Array(a.length);let i=0;while(i<idx.length){let j=i;while(j+1<idx.length&&a[idx[j+1]]===a[idx[i]])j++;const avg=(i+j)/2+1;for(let k=i;k<=j;k++)r[idx[k]]=avg;i=j+1;}return r;}
function spearman(x,y){return pearson(rankAvg(x),rankAvg(y));}
const r6=v=>(v===null||v===undefined||!Number.isFinite(v))?null:Number(v.toPrecision(6));
// snapshot of GWOSC confident-catalog events (public API https://gwosc.org/eventapi/json/allevents/, retrieved 2026-12-24)
// row: [name, GPS, catalog (GWTC-x), mass_1_source, mass_2_source, chi_eff, luminosity_distance Mpc, redshift]
const LIGO_ROWS=[["GW150914",1126259462.4,"2.1",34.6,30,-0.04,470,0.1],["GW151012",1128678900.4,"2.1",24.8,13.6,0.12,1000,0.2],["GW151226",1135136350.6,"2.1",14.2,7.5,0.2,460,0.1],["GW170104",1167559936.6,"2.1",28.7,20.8,-0.04,1110,0.22],["GW170608",1180922494.5,"2.1",10.6,7.8,0.05,340,0.07],["GW170729",1185389807.3,"2.1",54.7,30.2,0.29,2490,0.44],["GW170809",1186302519.8,"2.1",34.1,24.2,0.07,1070,0.21],["GW170814",1186741861.5,"2.1",30.9,24.9,0.08,610,0.13],["GW170817",1187008882.4,"1",1.46,1.27,0,40,0.01],["GW170818",1187058327.1,"2.1",34.8,27.6,-0.06,1080,0.21],["GW170823",1187529256.5,"2.1",38.3,29,0.05,1970,0.36],["GW190403_051519",1238303737.2,"2.1",85,20,0.68,8280,1.18],["GW190408_181802",1238782700.2,"2.1",24.8,18.5,-0.03,1540,0.29],["GW190412",1239082262.1,"2.1",27.7,9,0.21,720,0.15],["GW190413_052954",1239168612.5,"2.1",33.7,24.2,-0.04,3320,0.56],["GW190413_134308",1239198206.7,"2.1",51.3,30.4,-0.01,3800,0.62],["GW190421_213856",1239917954.2,"2.1",42,32,-0.1,2590,0.45],["GW190425",1240215503,"2.1",2.1,1.3,0.07,150,0.03],["GW190426_190642",1240340820.6,"2.1",105.5,76,0.23,4580,0.73],["GW190503_185404",1240944862.2,"2.1",41.3,28.3,-0.05,1520,0.29],["GW190512_180714",1241719652.4,"2.1",23.2,12.5,0.02,1460,0.28],["GW190513_205428",1241816086.7,"2.1",36,18.3,0.16,2210,0.4],["GW190514_065416",1241852074.8,"2.1",40.9,28.4,-0.08,3890,0.64],["GW190517_055101",1242107479.8,"2.1",39.2,24,0.49,1790,0.33],["GW190519_153544",1242315362.3,"2.1",65.1,40.8,0.33,2600,0.45],["GW190521",1242442967.4,"2.1",98.4,57.2,-0.14,3310,0.56],["GW190521_074359",1242459857.4,"2.1",43.4,33.4,0.1,1080,0.21],["GW190527_092055",1242984073.7,"2.1",35.6,22.2,0.1,2520,0.44],["GW190602_175927",1243533585,"2.1",71.8,44.8,0.12,2840,0.49],["GW190620_030421",1245035079.3,"2.1",58,35,0.34,2910,0.5],["GW190630_185205",1245955943.1,"2.1",35.1,24,0.1,870,0.18],["GW190701_203306",1246048404.5,"2.1",54.1,40.5,-0.08,2090,0.38],["GW190706_222641",1246487219.3,"2.1",74,39.4,0.28,3630,0.6],["GW190707_093326",1246527224.1,"2.1",12.1,7.9,-0.04,850,0.17],["GW190708_232457",1246663515.3,"2.1",19.8,11.6,0.05,930,0.19],["GW190719_215514",1247608532.9,"2.1",36.6,19.9,0.25,3730,0.61],["GW190720_000836",1247616534.7,"2.1",14.2,7.5,0.19,770,0.16],["GW190725_174728",1248112066.4,"2.1",11.8,6.3,-0.04,1030,0.2],["GW190727_060333",1248242631.9,"2.1",38.9,30.2,0.09,3070,0.52],["GW190728_064510",1248331528.5,"2.1",12.5,8,0.13,880,0.18],["GW190731_140936",1248617394.6,"2.1",41.8,29,0.07,3330,0.56],["GW190803_022701",1248834439.8,"2.1",37.7,27.6,-0.01,3190,0.54],["GW190805_211137",1249074715.3,"2.1",46.2,30.6,0.37,6130,0.92],["GW190814",1249852257,"2.1",23.3,2.6,0,230,0.05],["GW190828_063405",1251009263.7,"2.1",31.9,25.8,0.15,2070,0.38],["GW190828_065509",1251010527.8,"2.1",23.7,10.4,0.05,1540,0.29],["GW190910_112807",1252150105.3,"2.1",43.8,34.2,0,1520,0.29],["GW190915_235702",1252627040.6,"2.1",32.6,24.5,-0.03,1750,0.32],["GW190916_200658",1252699636.9,"2.1",43.8,23.3,0.2,4940,0.77],["GW190917_114630",1252756008,"2.1",9.7,2.1,-0.08,720,0.15],["GW190924_021846",1253326744.8,"2.1",8.8,5.1,0.03,550,0.11],["GW190925_232845",1253489343.1,"2.1",20.8,15.5,0.09,930,0.19],["GW190926_050336",1253509434,"2.1",41.1,20.4,-0.02,3280,0.55],["GW190929_012149",1253755327.4,"2.1",66.3,26.8,-0.03,3130,0.53],["GW190930_133541",1253885759.2,"2.1",14.2,6.9,0.19,770,0.16],["GW191103_012549",1256779567.5,"3",11.8,7.9,0.21,990,0.2],["GW191105_143521",1256999739.9,"3",10.7,7.7,-0.02,1150,0.23],["GW191109_010717",1257296855.2,"3",65,47,-0.29,1290,0.25],["GW191113_071753",1257664691.8,"3",29,5.9,0,1370,0.26],["GW191126_115259",1258804397.6,"3",12.1,8.3,0.21,1620,0.3],["GW191127_050227",1258866165.5,"3",53,24,0.18,3400,0.57],["GW191129_134029",1259070047.1,"3",10.7,6.7,0.06,790,0.16],["GW191204_110529",1259492747.5,"3",27.3,19.2,0.05,1900,0.34],["GW191204_171526",1259514944,"3",11.7,8.4,0.16,640,0.13],["GW191215_223052",1260484270.3,"3",24.9,18.1,-0.04,1930,0.35],["GW191216_213338",1260567236.4,"3",12.1,7.7,0.11,340,0.07],["GW191219_163120",1260808298.4,"3",31.1,1.17,0,550,0.11],["GW191222_033537",1261020955.1,"3",45.1,34.7,-0.04,3000,0.51],["GW191230_180458",1261764316.4,"3",49.4,37,-0.05,4300,0.69],["GW200112_155838",1262879936,"3",35.6,28.3,0.06,1250,0.24],["GW200115_042309",1263097407.7,"3",5.9,1.44,-0.15,290,0.06],["GW200128_022011",1264213229.9,"3",42.2,32.6,0.12,3400,0.56],["GW200129_065458",1264316116.4,"3",34.5,29,0.11,890,0.18],["GW200202_154313",1264693411.5,"3",10.1,7.3,0.04,410,0.09],["GW200208_130117",1265202095.9,"3",37.7,27.4,-0.07,2230,0.4],["GW200208_222617",1265235995.9,"3",51,12.3,0.45,4100,0.66],["GW200209_085452",1265273710.1,"3",35.6,27.1,-0.12,3400,0.57],["GW200210_092254",1265361792.9,"3",24.1,2.83,0.02,940,0.19],["GW200216_220804",1265926102.8,"3",51,30,0.1,3800,0.63],["GW200219_094415",1266140673.1,"3",37.5,27.9,-0.08,3400,0.57],["GW200220_061928",1266214786.7,"3",87,61,0.06,6000,0.9],["GW200220_124850",1266238148.1,"3",38.9,27.9,-0.07,4000,0.66],["GW200224_222234",1266618172.4,"3",40,32.7,0.1,1710,0.32],["GW200225_060421",1266645879.3,"3",19.3,14,-0.12,1150,0.22],["GW200302_015811",1267149509.5,"3",37.8,20,0.01,1480,0.28],["GW200306_093714",1267522652.1,"3",28.3,14.8,0.32,2100,0.38],["GW200308_173609",1267724187.7,"3",60,24,0.16,7100,1.04],["GW200311_115853",1267963151.3,"3",34.2,27.7,-0.02,1170,0.23],["GW200316_215756",1268431094.1,"3",13.1,7.8,0.13,1120,0.22],["GW200322_091133",1268903511.3,"3",38,11.3,0.27,3500,0.59],["GW230518_125908",1368449966.2,"4.1",8.17,1.45,-0.01,236,0.05],["GW230529_181500",1369419318.7,"4.1",3.66,1.42,-0.1,203,0.04],["GW230601_224134",1369694512.1,"4.1",64,44,-0.03,3700,0.6],["GW230605_065343",1369983241.5,"4.1",17.4,11,0.06,1060,0.21],["GW230606_004305",1370047403.8,"4.1",37.6,25.7,-0.11,2800,0.48],["GW230608_205047",1370292665.2,"4.1",48,31,0.04,3500,0.58],["GW230609_064958",1370328616.3,"4.1",35.4,25.2,-0.14,3400,0.56],["GW230624_113103",1371641481.7,"4.1",27.1,16.1,0.17,1930,0.35],["GW230627_015337",1371866035.8,"4.1",8.4,5.74,0.02,305,0.07],["GW230628_231200",1372029138.4,"4.1",32.5,27,-0.01,2260,0.4],["GW230630_125806",1372165104.9,"4.1",51,33,0.18,5400,0.83],["GW230630_234532",1372203950.4,"4.1",10,6.6,-0.04,1090,0.21],["GW230702_185453",1372359311.7,"4.1",40,18,0.05,2500,0.44],["GW230704_021211",1372471949.2,"4.1",32.6,20,-0.01,2700,0.47],["GW230704_212616",1372541194.7,"4.1",89,50,0.27,7300,1.06],["GW230706_104333",1372675431.2,"4.1",16.3,11.5,0.19,1910,0.35],["GW230707_124047",1372768865.3,"4.1",46.1,36.3,-0.05,4400,0.71],["GW230708_053705",1372829843.1,"4.1",29.1,22.7,0.06,3300,0.55],["GW230708_230935",1372892993.5,"4.1",64,40,0.01,3500,0.59],["GW230709_122727",1372940865.2,"4.1",45,30,0.08,4700,0.74],["GW230712_090405",1373187863.9,"4.1",32,12.5,-0.02,2000,0.37],["GW230723_101834",1374142732.4,"4.1",16.6,10.6,-0.18,1610,0.3],["GW230726_002940",1374366598.1,"4.1",35.6,27.9,-0.02,2100,0.37],["GW230729_082317",1374654215.2,"4.1",12.3,7.6,0.12,1640,0.31],["GW230731_215307",1374875605.9,"4.1",10.3,7.9,-0.05,1100,0.22],["GW230803_033412",1375068870.4,"4.1",44,29,0.07,5000,0.78],["GW230805_034249",1375242188,"4.1",32.2,22.6,0.06,3500,0.58],["GW230806_204041",1375389659.9,"4.1",51,35,0.08,5500,0.84],["GW230811_032116",1375759294.3,"4.1",35.4,22.3,0.03,2100,0.38],["GW230814_061920",1376029178.5,"4.1",69,42,0.07,4000,0.64],["GW230814_230901",1376089759.8,"4.1",33.7,28.2,-0.01,290,0.06],["GW230819_171910",1376500768.4,"4.1",70,35,-0.04,4100,0.66],["GW230820_212515",1376601934,"4.1",62,34,0.21,4000,0.65],["GW230824_033047",1376883065.7,"4.1",53,36,-0.01,4700,0.74],["GW230825_041334",1376972032.5,"4.1",44,27.2,0.29,4900,0.76],["GW230831_015414",1377482072.1,"4.1",42,30,0.04,4900,0.77],["GW230904_051013",1377839431.1,"4.1",10.6,7.1,0.05,1030,0.2],["GW230911_195324",1378497222.2,"4.1",33.9,21.6,-0.02,1350,0.26],["GW230914_111401",1378725259.7,"4.1",60,37,0.12,2700,0.47],["GW230919_215712",1379195850,"4.1",27.3,21.4,0.18,1330,0.25],["GW230920_071124",1379229102.7,"4.1",32.4,23.8,null,2900,0.49],["GW230922_020344",1379383442.9,"4.1",39.3,29.2,0.03,1640,0.31],["GW230922_040658",1379390836.1,"4.1",76,51,0.31,6500,0.96],["GW230924_124453",1379594711.8,"4.1",28.8,23.2,0.02,2400,0.42],["GW230927_043729",1379824667.1,"4.1",35,27.1,0.01,3200,0.55],["GW230927_153832",1379864330.9,"4.1",21.7,16.6,0.03,1190,0.23],["GW230928_215827",1379973525.1,"4.1",54,29,0.4,4900,0.77],["GW230930_110730",1380107268.4,"4.1",34.5,24.4,0.02,4900,0.76],["GW231001_140220",1380204158.7,"4.1",76,41,-0.04,4400,0.7],["GW231004_232346",1380497044.3,"4.1",64,35,-0.04,4400,0.7],["GW231005_021030",1380507049,"4.1",84,50,0.1,6300,0.93],["GW231005_091549",1380532567.5,"4.1",28.8,21.2,-0.03,3800,0.62],["GW231008_142521",1380810339.8,"4.1",45,25.6,-0.01,3000,0.51],["GW231014_040532",1381291551,"4.1",20.6,14.7,0.18,2300,0.42],["GW231018_233037",1381707055,"4.1",11.6,7.3,0.01,1540,0.29],["GW231020_142947",1381847405.6,"4.1",12,7.4,0.14,1230,0.24],["GW231026_130704",1382360842.2,"4.1",34,20.8,0.03,4400,0.71],["GW231028_153006",1382542224.3,"4.1",94,59,0.45,4200,0.68],["GW231029_111508",1382613326.8,"4.1",65,42,0.14,3100,0.53],["GW231102_071736",1382944674.4,"4.1",61,42,0.06,3800,0.63],["GW231104_133418",1383140076.9,"4.1",12.2,8.6,0.14,1470,0.28],["GW231108_125142",1383483120.5,"4.1",23.2,17.4,-0.08,2050,0.37],["GW231110_040320",1383624218.2,"4.1",19.4,12.6,0.17,1890,0.35],["GW231113_122623",1383913601.9,"4.1",39.8,26.4,0.33,3400,0.56],["GW231113_150041",1383922859.4,"4.1",56,29,0.04,5200,0.8],["GW231113_200417",1383941075.9,"4.1",11.6,7.4,0.13,1160,0.23],["GW231114_043211",1383971549.2,"4.1",22.8,8.2,0.08,1390,0.26],["GW231118_005626",1384304204.8,"4.1",20,10.8,0.38,2190,0.39],["GW231118_071402",1384326860.2,"4.1",43,29,0.12,4300,0.69],["GW231118_090602",1384333580,"4.1",12.9,7.4,0.08,1360,0.26],["GW231119_075248",1384415586.1,"4.1",49,33,null,6700,0.99],["GW231123_135430",1384782888.7,"4.1",137,101,0.32,2200,0.4],["GW231127_165300",1385139198.9,"4.1",45,28,0.05,4500,0.71],["GW231129_081745",1385281083.6,"4.1",45,23.8,0.03,3800,0.62],["GW231206_233134",1385940712.5,"4.1",35.6,28.2,-0.08,3200,0.54],["GW231206_233901",1385941159.5,"4.1",37.6,28.5,-0.05,1490,0.28],["GW231213_111417",1386501275.9,"4.1",35.6,27.2,0.06,4000,0.65],["GW231221_135041",1387201859.3,"4.1",47,29,0.01,4600,0.72],["GW231223_032836",1387337334.1,"4.1",46,31,-0.16,4200,0.67],["GW231223_075055",1387353073.3,"4.1",11.9,6.8,0.07,970,0.19],["GW231223_202619",1387398397,"4.1",11.1,8.3,0.1,890,0.18],["GW231224_024321",1387421020,"4.1",9.3,7.31,-0.01,950,0.19],["GW231226_101520",1387620938.3,"4.1",40.2,35.1,-0.08,1180,0.23],["GW231230_170116",1387990895,"4.1",53,35,-0.18,5700,0.87],["GW231231_154016",1388072434.7,"4.1",22.5,17.2,-0.03,1070,0.21],["GW240104_164932",1388422190.6,"4.1",42.3,32.2,0.09,1910,0.35],["GW240107_013215",1388626353.7,"4.1",59,33,0.32,5800,0.88],["GW240109_050431",1388811889.8,"4.1",28.7,18.1,-0.07,1500,0.28],["GW240413_022019",1397010037.8,"5.0",7.9,5.57,0.07,570,0.12],["GW240414_054515",1397108733.2,"5.0",38.8,25.9,0.03,1530,0.29],["GW240420_175625",1397671003.5,"5.0",34.6,23.8,null,2000,0.37],["GW240426_031451",1398136510,"5.0",52,36,-0.05,4000,0.65],["GW240428_225440",1398380098.1,"5.0",19.8,14.7,0.03,840,0.17],["GW240501_033534",1398569752.9,"5.0",38.6,27.7,0.04,4700,0.74],["GW240505_133552",1398951370.6,"5.0",31,23.1,-0.13,4700,0.74],["GW240507_041632",1399090610.4,"5.0",31.3,8.5,0.01,1450,0.28],["GW240511_031507",1399432526,"5.0",40.5,32.2,0.05,1990,0.36],["GW240512_024139",1399516917.1,"5.0",12.6,8,0.14,1170,0.23],["GW240513_183302",1399660400.9,"5.0",24.4,16.9,0.14,2250,0.4],["GW240514_121713",1399724251.7,"5.0",46.8,36.7,0.01,2590,0.45],["GW240515_005301",1399769599.1,"5.0",37.1,18.5,0.47,3800,0.63],["GW240519_012815",1400117314,"5.0",65,39,-0.04,1740,0.32],["GW240520_213616",1400276195,"5.0",11.4,8,null,1400,0.27],["GW240525_031210",1400641948.6,"5.0",31.1,21.4,0.17,4500,0.72],["GW240526_093944",1400751602.7,"5.0",14.5,8.4,0.22,1940,0.35],["GW240527_183429",1400870087.1,"5.0",52,33,0.31,6400,0.96],["GW240527_230910",1400886568.4,"5.0",27.6,10,-0.03,1190,0.23],["GW240530_012417",1401067476,"5.0",14.1,8.3,0.04,1010,0.2],["GW240531_040326",1401163424.6,"5.0",19.5,14.3,0.14,3000,0.52],["GW240531_075248",1401177186.5,"5.0",33,22.6,0.04,4100,0.67],["GW240601_061200",1401257538.3,"5.0",52,32,-0.08,5100,0.79],["GW240601_231004",1401318622,"5.0",10.6,7.7,0.09,1270,0.25],["GW240612_081540",1402215358.7,"5.0",55,38,0.07,6200,0.93],["GW240615_113620",1402486598.7,"5.0",34,26.4,-0.07,1560,0.29],["GW240615_160735",1402502873.4,"5.0",28.5,20,0.28,4000,0.65],["GW240618_071627",1402730205.2,"5.0",65,40,null,5500,0.84],["GW240621_195059",1403034677.4,"5.0",36.8,29.7,null,1210,0.23],["GW240621_200935",1403035793.5,"5.0",41.6,31.6,-0.09,4800,0.75],["GW240621_214041",1403041259.7,"5.0",45,32,null,6800,1],["GW240622_004008",1403052026.4,"5.0",18.6,11.3,0.25,1470,0.28],["GW240627_131622",1403529400.2,"5.0",13.2,6.7,null,1350,0.26],["GW240629_145256",1403707994.8,"5.0",11.1,7.8,0.04,1280,0.25],["GW240630_101703",1403777841.4,"5.0",28.6,21.6,-0.04,3200,0.54],["GW240703_191355",1404069253.3,"5.0",34.4,26.4,0.05,1880,0.34],["GW240705_053215",1404192753.9,"5.0",47.1,35.3,-0.03,3700,0.61],["GW240716_034900",1405136958.5,"5.0",40.3,26.5,-0.02,1860,0.34],["GW240824_205609",1408568187.3,"5.0",70,37,0.08,5300,0.81],["GW240825_055146",1408600325,"5.0",13.2,7.9,0.07,1250,0.24],["GW240830_211120",1409087498.4,"5.0",11.9,7.8,0.07,1140,0.22],["GW240902_143306",1409322804.8,"5.0",24.4,18.3,-0.03,2900,0.49],["GW240907_153833",1409758731.8,"5.0",38,28.3,0.04,4500,0.71],["GW240908_082628",1409819206.4,"5.0",39.8,27.7,0.14,3100,0.53],["GW240908_125134",1409835112.3,"5.0",45,32,-0.09,4700,0.74],["GW240910_103535",1409999753.5,"5.0",10.9,6.3,0.12,740,0.15],["GW240915_001357",1410394455.7,"5.0",10.9,7.7,0.13,920,0.18],["GW240915_105151",1410432729.1,"5.0",11.6,7.5,0.07,630,0.13],["GW240916_184352",1410547450.3,"5.0",10.7,7.8,0.05,1280,0.25],["GW240919_061559",1410761777.2,"5.0",38.3,29.6,-0.02,1870,0.34],["GW240920_073424",1410852882.5,"5.0",24.7,13.4,-0.09,1440,0.27],["GW240920_124024",1410871242.9,"5.0",37.1,31.9,-0.04,1090,0.21],["GW240921_201835",1410985133.8,"5.0",34.9,9.8,null,920,0.18],["GW240922_142106",1411050084.4,"5.0",11.5,7.8,0.07,1230,0.24],["GW240923_204006",1411159224.1,"5.0",46.1,34.9,0.01,4000,0.65],["GW240924_000316",1411171414.5,"5.0",46,34,0.1,3700,0.61],["GW240925_005809",1411261108,"5.0",9.02,6.99,0.02,356,0.08],["GW240930_035959",1411704018,"5.0",25.5,11.2,-0.05,950,0.19],["GW240930_234614",1411775192.9,"5.0",35.8,21.9,0.04,3600,0.6],["GW241002_030559",1411873577.7,"5.0",37.3,29.9,-0.1,1460,0.28],["GW241006_015333",1412214831.5,"5.0",24.6,20.3,0.07,1850,0.34],["GW241007_082943",1412325001.2,"5.0",36.6,26.6,0.11,4000,0.65],["GW241009_022835",1412476133.7,"5.0",37.1,26.8,0.09,5600,0.85],["GW241009_084816",1412498914.8,"5.0",12.7,8.1,-0.05,1130,0.22],["GW241009_220455",1412546713.5,"5.0",33.2,25.5,0.11,2900,0.5],["GW241011_233834",1412725133,"5.0",19.5,5.96,0.5,212,0.05],["GW241101_220523",1414533941.1,"5.0",41,19.3,0.15,2200,0.39],["GW241102_124058",1414586476.8,"5.0",10.9,8,0.06,390,0.08],["GW241102_144729",1414594067.7,"5.0",44.4,31,-0.09,3400,0.57],["GW241109_033317",1415158416,"5.0",42.4,31.7,0.01,2700,0.46],["GW241109_115924",1415188782.9,"5.0",7.3,5.14,0.01,600,0.12],["GW241110_124123",1415277701.7,"5.0",16.4,8,-0.31,740,0.15],["GW241111_111552",1415358970.6,"5.0",25.3,20.5,0.1,1550,0.29],["GW241113_163507",1415550925.5,"5.0",19.3,14.4,0.5,1360,0.26],["GW241114_024711",1415587649.8,"5.0",47,25,0.12,2600,0.45],["GW241114_235258",1415663596.1,"5.0",11.3,7.7,0.06,790,0.16],["GW241116_151753",1415805491.7,"5.0",70,24,0.28,5700,0.87],["GW241124_024914",1416451772.3,"5.0",42,26,0.04,4500,0.72],["GW241125_010116",1416531694.8,"5.0",60,47,0.09,4700,0.74],["GW241127_061008",1416723026.2,"5.0",63.8,20.8,-0.16,1080,0.21],["GW241129_021832",1416881930.6,"5.0",30.4,23,0.17,2550,0.45],["GW241130_034908",1416973766.6,"5.0",29.9,24.3,0.05,1990,0.36],["GW241130_110422",1416999880.1,"5.0",11.1,6.5,0.04,1320,0.25],["GW241201_055758",1417067896.6,"5.0",47,33,0.13,7100,1.03],["GW241210_060606",1417845984.8,"5.0",29,21.4,0.04,2600,0.45],["GW241210_120900",1417867758.6,"5.0",40,23.6,-0.07,3600,0.59],["GW241225_042553",1419135971.2,"5.0",12.4,8.1,0.12,660,0.14],["GW241225_082815",1419150513.7,"5.0",55.7,42.2,-0.17,1880,0.34],["GW241229_155844",1419523142.7,"5.0",52,33,0.05,6800,1],["GW241230_084504",1419583522.5,"5.0",42.4,33.5,-0.14,2900,0.5],["GW241230_233618",1419636996.1,"5.0",68,49,-0.14,2700,0.47],["GW241231_054133",1419658911.6,"5.0",12.4,7.1,0.08,910,0.18],["GW250101_011205",1419729143,"5.0",30,21.1,-0.05,3200,0.54],["GW250104_015122",1419990700.3,"5.0",45.8,34.5,0.11,4800,0.76],["GW250108_152221",1420384959.7,"5.0",54,36,0.05,3800,0.63],["GW250109_010541",1420419959.5,"5.0",37.5,27.4,-0.11,3400,0.56],["GW250109_074552",1420443970.4,"5.0",39,30.2,0.07,2300,0.41],["GW250114_082203",1420878141.2,"5.0",33.76,32.26,-0.03,405,0.09],["GW250116_015318",1421027616.4,"5.0",34.2,21.3,0.15,5200,0.8],["GW250118_023225",1421202763.9,"5.0",44,31,0.04,5800,0.88],["GW250118_055802",1421215100.5,"5.0",10.3,6.9,0.11,940,0.19],["GW250118_170523",1421255141.2,"5.0",38.1,29.6,0.12,1910,0.35],["GW250119_025138",1421290316.8,"5.0",33.8,26.7,0.06,3100,0.52],["GW250119_190238",1421348576.3,"5.0",11.54,9.95,0.09,311,0.07],["GW250202_184902",1422557360.5,"6.0",53,27,0.1,5500,0.84],["GW250204_055259",1422683597,"6.0",24.2,17.7,-0.02,2600,0.45],["GW250205_103541",1422786959.6,"6.0",11.9,8.4,0.06,790,0.16],["GW250205_215215",1422827553.9,"6.0",31.3,22.1,-0.14,2500,0.45],["GW250206_212530",1422912348.4,"6.0",3.06,1.5,-0.09,390,0.08],["GW250207_115645",1422964623.3,"6.0",35.3,30.6,0.01,200,0.04],["GW250208_035106",1423021884.8,"6.0",44,30,-0.04,5000,0.78],["GW250208_112702",1423049240.2,"6.0",77,52,null,8700,1.22],["GW250211_022546",1423275964.6,"6.0",13.3,8.4,0.23,1110,0.22],["GW250211_043543",1423283761.1,"6.0",44,26,0.12,5400,0.83],["GW250213_151127",1423494705.8,"6.0",10.6,7.9,0.1,1270,0.25],["GW250226_224838",1424645336.7,"6.0",38.2,29.1,0.03,3500,0.58],["GW250227_001245",1424650383.5,"6.0",40,24.5,0.11,2050,0.37],["GW250304_014131",1425087709.7,"6.0",20.4,10.5,0.06,3000,0.51],["GW250304_062245",1425104583.6,"6.0",25.8,8.2,0.06,2100,0.38],["GW250319_062536",1426400754.5,"6.0",62,29,0.26,6200,0.93],["GW250326_015406",1426989264.2,"6.0",37.4,27.6,0.17,5500,0.85],["GW250327_015331",1427075629.2,"6.0",13,8.3,0.21,2010,0.37],["GW250328_054027",1427175645.4,"6.0",10.4,8.21,0.06,561,0.12],["GW250331_013448",1427420106.4,"6.0",25.8,18.2,0.05,650,0.13],["GW250628_182319",1435170217.8,"6.0",11.1,9,0.05,1080,0.21],["GW250629_055036",1435211454.9,"6.0",72,46,0.07,7200,1.05],["GW250629_121304",1435234402.4,"6.0",72,45,-0.09,4900,0.76],["GW250701_203440",1435437298.9,"6.0",38.7,26.6,0.03,980,0.19],["GW250701_231746",1435447084.9,"6.0",52.8,13.1,0.34,480,0.1],["GW250702_133200",1435498338.4,"6.0",43,27,-0.08,2200,0.39],["GW250704_043048",1435638666.1,"6.0",10.7,8.1,0.01,590,0.12],["GW250705_162956",1435768214.9,"6.0",13.8,10.8,0.21,1120,0.22],["GW250711_032725",1436239663.1,"6.0",81,27,0.13,4600,0.72],["GW250712_142532",1436365550.3,"6.0",41.5,29.6,0.12,2600,0.45],["GW250717_090104",1436778082,"6.0",42.8,31,-0.03,5200,0.8],["GW250725_040944",1437451802.2,"6.0",28.7,9,-0.07,410,0.09],["GW250725_042050",1437452468.9,"6.0",42,10.9,0.23,2700,0.47],["GW250726_082815",1437553713.4,"6.0",54,39,0.04,3100,0.53],["GW250727_180329",1437674627.7,"6.0",36.1,20.5,0.09,2250,0.4],["GW250727_200148",1437681726.5,"6.0",43.8,33.7,0.08,1480,0.28],["GW250810_142357",1438871055.3,"6.0",10.1,7.6,0.05,660,0.13],["GW250813_021200",1439086338.4,"6.0",34.2,28.8,-0.17,680,0.14],["GW250818_020858",1439518156.4,"6.0",18.6,9.1,-0.17,1260,0.24],["GW250827_012757",1440293295.5,"6.0",36.7,26.6,-0.11,2800,0.49],["GW250827_224940",1440370198.3,"6.0",17.1,8.8,-0.01,970,0.19],["GW250830_032709",1440559647,"6.0",67,29,0.19,3600,0.59],["GW250830_102418",1440584676.8,"6.0",10.3,8.26,-0.02,452,0.1],["GW250901_185941",1440788400,"6.0",23,15.6,0.05,1970,0.36],["GW250904_033307",1440992005.7,"6.0",29.1,20.7,0.13,3600,0.59],["GW250904_102208",1441016546,"6.0",42.3,28.2,0.09,2570,0.45],["GW250904_134952",1441029010.5,"6.0",26,17.8,0.17,2200,0.39],["GW250906_122359",1441196657.1,"6.0",10.3,7.6,0.04,1190,0.23],["GW250908_143428",1441377287,"6.0",16.4,9.4,0.32,1090,0.21],["GW250911_074639",1441612017.3,"6.0",11.8,7.2,0.06,1200,0.23],["GW250912_064008",1441694426.9,"6.0",73,49,0.41,2800,0.48],["GW250917_132154",1442150532.4,"6.0",11.4,8,0.09,690,0.14],["GW250927_152448",1443021906.9,"6.0",70,47,0.29,3400,0.57],["GW250927_173041",1443029459.7,"6.0",39.2,27,-0.15,4800,0.75],["GW250929_002732",1443140870.4,"6.0",37.6,24.7,-0.01,4200,0.67],["GW251006_233717",1443829056,"6.0",14,7.6,0.06,650,0.13],["GW251013_024414",1444358672.3,"6.0",63,41,0.01,3800,0.62],["GW251014_113323",1444476821.4,"6.0",15.7,11,null,660,0.14],["GW251018_152547",1444836365,"6.0",68,34,0.31,4800,0.76],["GW251021_032215",1445052153.2,"6.0",68,44,0.15,5500,0.85],["GW251026_211605",1445548583.3,"6.0",12.1,7.9,0.1,1330,0.26],["GW251031_185915",1445972373.9,"6.0",74,35,-0.05,2300,0.41],["GW251103_220526",1446242744.5,"6.0",30.8,11.6,null,2370,0.42],["GW251105_125919",1446382778,"6.0",40.6,25,0.03,2500,0.44],["GW251108_103243",1446633181.6,"6.0",13.6,7.2,0.06,1120,0.22],["GW251108_191328",1446664426.5,"6.0",34,23.2,0.08,3400,0.56],["GW251116_232221",1447370559.8,"6.0",33.9,27.5,0.01,2050,0.37],["GW251117_213833",1447450731.1,"6.0",40,29.6,null,2800,0.48]];

const PLANET_SOURCE={name:"NASA NSSDCA Planetary Fact Sheet (metric) and Sun Fact Sheet",urls:["https://nssdc.gsfc.nasa.gov/planetary/factsheet/","https://nssdc.gsfc.nasa.gov/planetary/factsheet/sunfact.html"],note:"Semi-major axis (AU) = fact-sheet mean distance from Sun (10^6 km) / 149.5978707. The Sun has no heliocentric orbit, so its orbital fields are null and it is excluded from orbital tests and from the Kepler baseline."};
const PLANETS=[
 {body:"Sun",mass1e24kg:1988400,distanceMkm:null,orbitalPeriodDays:null,eccentricity:null},
 {body:"Mercury",mass1e24kg:0.330,distanceMkm:57.9,orbitalPeriodDays:88.0,eccentricity:0.206},
 {body:"Venus",mass1e24kg:4.87,distanceMkm:108.2,orbitalPeriodDays:224.7,eccentricity:0.007},
 {body:"Earth",mass1e24kg:5.97,distanceMkm:149.6,orbitalPeriodDays:365.2,eccentricity:0.017},
 {body:"Mars",mass1e24kg:0.642,distanceMkm:228.0,orbitalPeriodDays:687.0,eccentricity:0.094},
 {body:"Jupiter",mass1e24kg:1898,distanceMkm:778.5,orbitalPeriodDays:4331,eccentricity:0.049},
 {body:"Saturn",mass1e24kg:568,distanceMkm:1432.0,orbitalPeriodDays:10747,eccentricity:0.052},
 {body:"Uranus",mass1e24kg:86.8,distanceMkm:2867.0,orbitalPeriodDays:30589,eccentricity:0.047},
 {body:"Neptune",mass1e24kg:102,distanceMkm:4515.0,orbitalPeriodDays:59800,eccentricity:0.010}
].map(p=>({...p,semiMajorAxisAU:p.distanceMkm===null?null:p.distanceMkm*1e6/AU_KM}));
const ISOTOPE_SOURCE={name:"IAEA Nuclear Data Section, LiveChart of Nuclides ground-state data (ENSDF/AME evaluation)",url:"https://www-nds.iaea.org/relnsd/v1/data?fields=ground_states&nuclides=<nuclide>",retrieved:"2026-12-24",note:"halfLifeSeconds is the LiveChart half_life_sec field; bindingEnergyPerNucleonKeV is the LiveChart 'binding' field. Ordered by atomic number Z, then mass number A."};
// [nuclide,Z,A,half-life (as published),unit,half-life seconds,binding energy per nucleon keV,decay]
const ISOTOPES=[
 ["H-3",1,3,"12.32","y",388781328.00697345,2827.2654,"B-"],
 ["Be-7",4,7,"53.22","d",4598208,5371.5487,"EC"],
 ["C-14",6,14,"5700","y",179874478055.1744,7520.3198,"B-"],
 ["Na-22",11,22,"2.6018","y",82104810.00069347,7915.6624,"EC+B+"],
 ["P-32",15,32,"14.266","d",1232582.4,8464.1203,"B-"],
 ["K-40",19,40,"1.248E+9","y",3.938304361629082e16,8538.0907,"B-"],
 ["Co-60",27,60,"1925.28","d",166344192,8746.7692,"B-"],
 ["Ni-63",28,63,"100.8","y",3180938138.2388735,8763.4955,"B-"],
 ["Sr-90",38,90,"28.91","y",912310729.9254547,8696.0043,"B-"],
 ["Tc-99",43,99,"2.111E+5","y",6661667073236.371,8613.6105,"B-"],
 ["I-129",53,129,"1.57E+7","y",495443737801094.4,8435.9908,"B-"],
 ["I-131",53,131,"8.0252","d",693377.28,8422.2977,"B-"],
 ["Cs-137",55,137,"30.08","y",949232333.3157274,8388.9581,"B-"],
 ["Po-210",84,210,"138.376","d",11955686.4,7834.3462,"A"],
 ["Rn-222",86,222,"3.8222","d",330238.08,7694.4991,"A"],
 ["Ra-226",88,226,"1600","y",50491081559.3472,7661.9636,"A"],
 ["Th-232",90,232,"1.40E10","y",4.41796963644288e17,7615.0338,"A"],
 ["U-235",92,235,"7.04E+8","y",2.221607588611277e16,7590.9151,"A"],
 ["U-238",92,238,"4.468E9","y",1.4099634525447706e17,7570.1262,"A"],
 ["Pu-239",94,239,"24110","y",760837485247.4131,7560.3187,"A"],
 ["Am-241",95,241,"432.6","y",13651526176.6085,7543.2795,"A"]
].map(([nuclide,Z,A,halfLifePublished,halfLifeUnit,halfLifeSeconds,bindingEnergyPerNucleonKeV,decay])=>({nuclide,Z,A,halfLifePublished,halfLifeUnit,halfLifeSeconds,bindingEnergyPerNucleonKeV,decay}));

function ligoEvents(){return LIGO_ROWS.map(([name,gps,catalog,m1,m2,chiEff,distanceMpc,redshift])=>{const hi=Math.max(m1,m2),lo=Math.min(m1,m2);return {name,gps,catalog:"GWTC-"+catalog,mass1:m1,mass2:m2,chiEff,distanceMpc,redshift,totalMass:m1+m2,massRatio:lo/hi,chirpMass:Math.pow(m1*m2,0.6)/Math.pow(m1+m2,0.2)};}).sort((a,b)=>a.gps-b.gps);}

function buildDatasets(){
 const pi=codexPi();
 const planets=PLANETS.map((p,i)=>({index:i+1,piPosition:i+1,piDigit:Number(pi[i]),name:p.body,...p}));
 const isotopes=ISOTOPES.map((s,i)=>({index:i+1,piPosition:i+1,piDigit:Number(pi[i]),name:s.nuclide,...s}));
 const ligo=ligoEvents().map((e,i)=>({index:i+1,piPosition:i+1,piDigit:Number(pi[i]),...e}));
 return {
  planets:{key:"planets",title:"Solar System bodies (Sun + 8 planets)",source:PLANET_SOURCE,rows:planets,targets:[
    {key:"log10_mass",label:"log10 mass (10^24 kg)",unit:"log10(10^24 kg)",get:r=>Math.log10(r.mass1e24kg)},
    {key:"log10_semi_major_axis",label:"log10 semi-major axis",unit:"log10(AU)",get:r=>r.semiMajorAxisAU===null?null:Math.log10(r.semiMajorAxisAU)},
    {key:"log10_orbital_period",label:"log10 orbital period",unit:"log10(days)",get:r=>r.orbitalPeriodDays===null?null:Math.log10(r.orbitalPeriodDays)},
    {key:"eccentricity",label:"orbital eccentricity",unit:"dimensionless",get:r=>r.eccentricity}]},
  isotopes:{key:"isotopes",title:"Radioisotopes ordered by Z then A",source:ISOTOPE_SOURCE,rows:isotopes,targets:[
    {key:"log10_half_life",label:"log10 half-life",unit:"log10(seconds)",get:r=>Math.log10(r.halfLifeSeconds)},
    {key:"binding_energy_per_nucleon",label:"binding energy per nucleon",unit:"keV",get:r=>r.bindingEnergyPerNucleonKeV}]},
  ligo:{key:"ligo",title:"GWOSC LIGO/Virgo/KAGRA confident merger events, chronological by GPS time",source:{name:"Gravitational Wave Open Science Center (GWOSC) event API, cumulative catalog listing",url:"https://gwosc.org/eventapi/json/allevents/",retrieved:"2026-12-24",selection:"One entry per event from confident GWTC catalogs (GWTC-1/2.1/3 confident, GWTC-4.1, 5.0, 6.0), latest catalog preferred; marginal, auxiliary, IAS-only and initial-detector entries excluded. Events kept only when published mass_1_source and mass_2_source exist. 492 confident catalog events found; 350 have published source masses. chi_eff missing for 13 of those 350 (excluded pairwise from chi_eff tests only). Ordered chronologically by GPS merger time.",fields:"mass_1_source, mass_2_source (M_sun), chi_eff, luminosity_distance (Mpc), redshift"},rows:ligo,targets:[
    {key:"log10_chirp_mass",label:"log10 source-frame chirp mass",unit:"log10(M_sun)",get:r=>Math.log10(r.chirpMass)},
    {key:"mass_ratio",label:"mass ratio q = m2/m1",unit:"dimensionless",get:r=>r.massRatio},
    {key:"chi_eff",label:"effective inspiral spin chi_eff",unit:"dimensionless",get:r=>r.chiEff},
    {key:"log10_luminosity_distance",label:"log10 luminosity distance",unit:"log10(Mpc)",get:r=>Math.log10(r.distanceMpc)},
    {key:"redshift",label:"redshift",unit:"dimensionless",get:r=>r.redshift}]}
 };
}

function featureDefs(n,digits){
 const fibSeq=[];for(let i=1;i<=n;i++)fibSeq.push(fib(i));
 return {
  pi:[
   {key:"pi_digit",label:"pi digit d_i (sequential index)",family:"pi",kind:"digit",values:digits,formula:"d_i = i-th decimal digit of pi, counting the leading 3 as position 1"}],
  fibonacci:[
   {key:"fibonacci_index",label:"position index i",family:"fibonacci",kind:"index",values:Array.from({length:n},(_,i)=>i+1),formula:"i = 1..N (catalog order)"},
   {key:"fibonacci_ratio",label:"Fibonacci ratio F(i+1)/F(i)",family:"fibonacci",kind:"index",values:Array.from({length:n},(_,i)=>fib(i+2)/fib(i+1)),formula:"F(i+1)/F(i) -> golden ratio phi = 1.618034"},
   {key:"fibonacci_mod10",label:"Fibonacci number mod 10 (Pisano)",family:"fibonacci",kind:"index",values:Array.from({length:n},(_,i)=>fib(i+1)%10),formula:"F(i) mod 10, Pisano period 60"}],
  figure8:[
   {key:"figure8_alexander_index_phase",label:"figure-eight 4_1 Alexander at index phase",family:"figure8",kind:"index",values:Array.from({length:n},(_,i)=>{const th=2*Math.PI*(i+1)/8;return 3-2*Math.cos(th);}),formula:"Delta_41(t) = -t + 3 - t^-1 on the unit circle t = exp(i*2*pi*i/8): 3 - 2cos(2*pi*i/8)"},
   {key:"figure8_alexander_pi_phase",label:"figure-eight 4_1 Alexander at pi-digit phase",family:"figure8",kind:"digit",values:digits.map(d=>3-2*Math.cos(2*Math.PI*d/10)),formula:"3 - 2cos(2*pi*d_i/10)"},
   {key:"trefoil_alexander_index_phase",label:"trefoil 3_1 Alexander at index phase (comparison)",family:"figure8",kind:"index",values:Array.from({length:n},(_,i)=>2*Math.cos(2*Math.PI*(i+1)/8)-1),formula:"Delta_31(t) = t - 1 + t^-1 on t = exp(i*2*pi*i/8): 2cos(2*pi*i/8) - 1"},
   {key:"trefoil_alexander_pi_phase",label:"trefoil 3_1 Alexander at pi-digit phase (comparison)",family:"figure8",kind:"digit",values:digits.map(d=>2*Math.cos(2*Math.PI*d/10)-1),formula:"2cos(2*pi*d_i/10) - 1"}]
 };
}

function pearsonArr(x,y){const n=x.length;if(n<3)return null;let sx=0,sy=0;for(let i=0;i<n;i++){sx+=x[i];sy+=y[i];}const mx=sx/n,my=sy/n;let sxy=0,sxx=0,syy=0;for(let i=0;i<n;i++){const a=x[i]-mx,b=y[i]-my;sxy+=a*b;sxx+=a*a;syy+=b*b;}if(sxx===0||syy===0)return null;return sxy/Math.sqrt(sxx*syy);}
function permStats(feat,y,kind,trials,rng){
 const obsP=pearson(feat,y),obsS=spearman(feat,y);
 if(obsP===null)return null;
 const n=y.length;
 let geP=0,geS=0,valid=0;
 const f=Float64Array.from(feat),yy=Float64Array.from(y);
 const ry=Float64Array.from(rankAvg(y));      // target ranks (fixed)
 const rf=new Float64Array(n);                 // feature ranks (recomputed for digit nulls)
 const py=Float64Array.from(ry);               // permuted target ranks (index nulls)
 const fy=Float64Array.from(y);
 if(kind!=="digit")rf.set(rankAvg(feat));
 for(let t=0;t<trials;t++){
  let p,s;
  if(kind==="digit"){
   for(let i=0;i<n;i++)f[i]=Math.floor(rng()*10);
   p=pearsonArr(f,yy);
   rf.set(rankAvg(Array.from(f)));
   s=pearsonArr(rf,ry);
  }else{
   fy.set(y);py.set(ry);
   for(let i=n-1;i>0;i--){const j=Math.floor(rng()*(i+1));let tmp=fy[i];fy[i]=fy[j];fy[j]=tmp;tmp=py[i];py[i]=py[j];py[j]=tmp;}
   p=pearsonArr(f,fy);
   s=pearsonArr(rf,py);
  }
  if(p===null)continue;valid++;
  if(Math.abs(p)>=Math.abs(obsP)-1e-12)geP++;
  if(s!==null&&obsS!==null&&Math.abs(s)>=Math.abs(obsS)-1e-12)geS++;
 }
 return {pearson:obsP,spearman:obsS,pPearson:(1+geP)/(1+valid),pSpearman:(1+geS)/(1+valid),validTrials:valid};
}

function looLinear(x,y){ // leave-one-out linear fit y = a + b x ; returns RMSE
 const n=x.length;let se=0;
 for(let k=0;k<n;k++){
  let sx=0,sy=0,sxx=0,sxy=0,m=0;for(let i=0;i<n;i++){if(i===k)continue;sx+=x[i];sy+=y[i];sxx+=x[i]*x[i];sxy+=x[i]*y[i];m++;}
  const den=m*sxx-sx*sx;let pred;if(Math.abs(den)<1e-12)pred=sy/m;else{const b=(m*sxy-sx*sy)/den;const a=(sy-b*sx)/m;pred=a+b*x[k];}
  se+=(pred-y[k])**2;
 }
 return Math.sqrt(se/n);
}
function looMean(y){const n=y.length,s=y.reduce((a,b)=>a+b,0);let se=0;for(let k=0;k<n;k++){const p=(s-y[k])/(n-1);se+=(p-y[k])**2;}return Math.sqrt(se/n);}

function ratioAnalysis(rows,getValue,label){
 const seq=rows.map(r=>({name:r.name,v:getValue(r)})).filter(o=>o.v!==null&&Number.isFinite(o.v)&&o.v>0);
 if(seq.length<4)return null;
 const ratios=[];for(let i=1;i<seq.length;i++)ratios.push({from:seq[i-1].name,to:seq[i].name,ratio:seq[i].v/seq[i-1].v});
 const logs=ratios.map(r=>Math.log(r.ratio));
 const fibErr=ratios.map((r,i)=>Math.abs(Math.log(r.ratio/(fib(i+2)/fib(i+1)))));
 const phiErr=ratios.map(r=>Math.abs(Math.log(r.ratio/PHI)));
 const med=a=>{const b=a.slice().sort((x,y)=>x-y);const m=Math.floor(b.length/2);return b.length%2?b[m]:(b[m-1]+b[m])/2;};
 const gm=Math.exp(mean(logs));
 const constErr=ratios.map(r=>Math.abs(Math.log(r.ratio/gm)));
 return {quantity:label,pairs:ratios.length,ratios:ratios.map(r=>({...r,ratio:r6(r.ratio)})),medianAbsLogError:{fibonacciSuccessiveRatios:r6(med(fibErr)),goldenRatioConstant:r6(med(phiErr)),constantGeometricMeanRatioBaseline:r6(med(constErr))},geometricMeanRatio:r6(gm),note:"Each successive ratio is compared in log space with the Fibonacci ratio F(k+1)/F(k), with the constant golden ratio, and with a constant ratio equal to the geometric mean of the observed ratios (descriptive baseline, in-sample). Lower median |log error| is better."};
}

function physicsBaseline(dsKey,ds){
 const rows=ds.rows;
 if(dsKey==="planets"){
  const pl=rows.filter(r=>r.semiMajorAxisAU!==null);
  const lhs=pl.map(r=>(r.orbitalPeriodDays/365.2)**2),rhs=pl.map(r=>r.semiMajorAxisAU**3);
  const resid=pl.map((r,i)=>Math.abs(lhs[i]/rhs[i]-1));
  const predDays=pl.map(r=>365.2*Math.pow(r.semiMajorAxisAU,1.5));
  const errs=predDays.map((p,i)=>Math.abs(Math.log10(p)-Math.log10(pl[i].orbitalPeriodDays)));
  return {name:"Kepler's third law P^2 = a^3 (P in Earth years, a in AU)",planets:pl.length,pearsonP2vsA3:r6(pearson(lhs,rhs)),maxRelativeDeviationP2overA3:r6(Math.max(...resid)),medianAbsLog10PeriodError:r6(errs.slice().sort((a,b)=>a-b)[Math.floor(errs.length/2)]),perPlanet:pl.map((r,i)=>({body:r.body,aAU:r6(r.semiMajorAxisAU),periodDays:r.orbitalPeriodDays,keplerPredictedDays:r6(predDays[i]),P2overA3:r6(lhs[i]/rhs[i])})),note:"Physics baseline for the planets: the orbital period is fixed by the semi-major axis through Kepler's third law, with no free parameters."};
 }
 if(dsKey==="isotopes"){
  const y=rows.map(r=>Math.log10(r.halfLifeSeconds));
  return {name:"Mean log10 half-life baseline (leave-one-out)",looRmseLog10:r6(looMean(y)),meanLog10HalfLife:r6(mean(y)),note:"Radioactive decay of one isotope is exponential in time, but no physical law links an isotope's position in a Z/A ordering to its half-life; the standard no-skill baseline for predicting log10 half-life is the mean. Exponential-decay law itself is not under test here."};
 }
 const y=rows.map(r=>Math.log10(r.chirpMass));
 const tot=rows.map(r=>Math.log10(r.totalMass)),q=rows.map(r=>r.massRatio);
 // LOO multiple regression chirp ~ log10 total + q
 const n=rows.length;let se=0;
 for(let k=0;k<n;k++){
  const X=[],Y=[];for(let i=0;i<n;i++){if(i===k)continue;X.push([1,tot[i],q[i]]);Y.push(y[i]);}
  const m=3,A=Array.from({length:m},()=>new Array(m+1).fill(0));
  for(let r=0;r<X.length;r++)for(let a=0;a<m;a++){for(let b=0;b<m;b++)A[a][b]+=X[r][a]*X[r][b];A[a][m]+=X[r][a]*Y[r];}
  for(let c=0;c<m;c++){let piv=c;for(let r=c+1;r<m;r++)if(Math.abs(A[r][c])>Math.abs(A[piv][c]))piv=r;[A[c],A[piv]]=[A[piv],A[c]];for(let r=0;r<m;r++){if(r===c)continue;const f=A[r][c]/A[c][c];for(let cc=c;cc<=m;cc++)A[r][cc]-=f*A[c][cc];}}
  const beta=A.map((row,i)=>row[m]/row[i]);const pred=beta[0]+beta[1]*tot[k]+beta[2]*q[k];se+=(pred-y[k])**2;
 }
 return {name:"Chirp-mass baseline from component masses, and mean baseline",pearsonLogChirpVsLogTotalMass:r6(pearson(y,tot)),looRmseLog10ChirpFromTotalMassAndMassRatio:r6(Math.sqrt(se/n)),looRmseLog10ChirpMeanBaseline:r6(looMean(y)),note:"Chirp mass M = (m1*m2)^(3/5)/(m1+m2)^(1/5) is determined by the component masses, so a regression on total mass and mass ratio is the physics reference; index-based features have no physical link to merger parameters."};
}

const BENCH_CACHE=new Map();
function runCodexBenchmark(opts={}){
 const datasetSel=opts.dataset||"all",modeSel=opts.mode||"all";
 let trials=Number(opts.trials??BENCH_TRIALS);if(!Number.isFinite(trials))trials=BENCH_TRIALS;trials=Math.max(100,Math.min(BENCH_TRIALS,Math.floor(trials)));
 if(!["planets","isotopes","ligo","all"].includes(datasetSel))throw new Error("dataset must be planets, isotopes, ligo or all");
 if(!["pi","fibonacci","figure8","all"].includes(modeSel))throw new Error("mode must be pi, fibonacci, figure8 or all");
 const ck=datasetSel+"|"+modeSel+"|"+trials;if(BENCH_CACHE.has(ck))return BENCH_CACHE.get(ck);
 const t0=Date.now();
 const all=buildDatasets();const pi=codexPi();
 const keys=datasetSel==="all"?["planets","isotopes","ligo"]:[datasetSel];
 const fams=modeSel==="all"?["pi","fibonacci","figure8"]:[modeSel];
 const out={};
 for(const k of keys){
  const ds=all[k];const rows=ds.rows;const n=rows.length;const digits=rows.map(r=>r.piDigit);
  const feats=featureDefs(n,digits);
  const targets=[];
  for(const tg of ds.targets){
   const idx=rows.map((r,i)=>i).filter(i=>{const v=tg.get(rows[i]);return v!==null&&v!==undefined&&Number.isFinite(v);});
   const y=idx.map(i=>tg.get(rows[i]));
   const models=[];
   for(const fam of fams)for(const fd of feats[fam]){
    const x=idx.map(i=>fd.values[i]);
    const rng=benchRng(BENCH_SEED+k.length*1000+tg.key.length*17+fd.key.length*31+n);
    const st=permStats(x,y,fd.kind,trials,rng);
    if(!st){models.push({feature:fd.key,family:fd.family,status:"undefined",reason:"feature or target is constant"});continue;}
    const base=looMean(y),rmse=looLinear(x,y);
    models.push({feature:fd.key,label:fd.label,family:fd.family,formula:fd.formula,n:y.length,pearson:r6(st.pearson),spearman:r6(st.spearman),nullModel:fd.kind==="digit"?"random digit sequences 0-9":"random permutation of target values across catalog positions",permutationTrials:st.validTrials,pValuePearsonTwoSided:r6(st.pPearson),pValueSpearmanTwoSided:r6(st.pSpearman),looRmseLinearFit:r6(rmse),looRmseMeanBaseline:r6(base),looSkillVsMeanBaseline:r6(1-rmse/base)});
   }
   targets.push({target:tg.key,label:tg.label,unit:tg.unit,n:y.length,models});
  }
  const ratios={};
  if(fams.includes("fibonacci")){
   if(k==="planets"){ratios.orbitalPeriod=ratioAnalysis(rows,r=>r.orbitalPeriodDays,"orbital period (days)");ratios.semiMajorAxis=ratioAnalysis(rows,r=>r.semiMajorAxisAU,"semi-major axis (AU)");ratios.mass=ratioAnalysis(rows,r=>r.mass1e24kg,"mass");}
   if(k==="isotopes"){ratios.halfLife=ratioAnalysis(rows,r=>r.halfLifeSeconds,"half-life (s)");}
   if(k==="ligo"){ratios.chirpMass=ratioAnalysis(rows,r=>r.chirpMass,"chirp mass");}
  }
  const mapping=rows.map(r=>({index:r.index,name:r.name,piPosition:r.piPosition,piDigit:r.piDigit}));
  const entry={dataset:k,title:ds.title,source:ds.source,count:n,mapping,targets,physicsBaseline:physicsBaseline(k,ds)};
  if(Object.keys(ratios).length)entry.fibonacciRatioAnalysis=ratios;
  if(k==="planets")entry.data=rows.map(r=>({body:r.body,piDigit:r.piDigit,mass1e24kg:r.mass1e24kg,semiMajorAxisAU:r6(r.semiMajorAxisAU),orbitalPeriodDays:r.orbitalPeriodDays,eccentricity:r.eccentricity}));
  if(k==="isotopes")entry.data=rows.map(r=>({nuclide:r.nuclide,Z:r.Z,A:r.A,piDigit:r.piDigit,halfLife:r.halfLifePublished+" "+r.halfLifeUnit,halfLifeSeconds:r.halfLifeSeconds,bindingEnergyPerNucleonKeV:r.bindingEnergyPerNucleonKeV,decay:r.decay}));
  if(k==="ligo")entry.data=rows.map(r=>({event:r.name,gps:r.gps,catalog:r.catalog,piDigit:r.piDigit,mass1:r.mass1,mass2:r.mass2,chirpMass:r6(r.chirpMass),massRatio:r6(r.massRatio),chiEff:r.chiEff,luminosityDistanceMpc:r.distanceMpc,redshift:r.redshift}));
  out[k]=entry;
 }
 let tests=0,sig=0;const sigList=[];
 for(const k of Object.keys(out))for(const tg of out[k].targets)for(const m of tg.models){if(m.status==="undefined")continue;for(const [nm,p] of [["pearson",m.pValuePearsonTwoSided],["spearman",m.pValueSpearmanTwoSided]]){tests++;if(p<0.05){sig++;sigList.push(k+"/"+tg.target+"/"+m.feature+"/"+nm+" p="+p);}}}
 const result={schema:"universal-codex.benchmark.v1",version:"1.1.0",dataset:datasetSel,mode:modeSel,permutationTrials:trials,randomSeed:BENCH_SEED,
  piDigits:{first60:pi.slice(0,60),totalComputed:pi.length,method:"Machin formula pi/4 = 4 arctan(1/5) - arctan(1/239) with BigInt fixed-point arithmetic"},
  modelFamilies:{pi:"Sequential pi-digit index: catalog entry i gets digit i of pi (Sun -> 3, Mercury -> 1, Venus -> 4, ...).",fibonacci:"Fibonacci family: position index i, ratio F(i+1)/F(i) approaching the golden ratio, F(i) mod 10, and successive-ratio comparison of physical quantities with Fibonacci ratios.",figure8:"Knot family: figure-eight knot 4_1 Alexander polynomial -t + 3 - t^-1 (and trefoil 3_1 t - 1 + t^-1 for comparison) evaluated on the unit circle at an index phase 2*pi*i/8 and at a pi-digit phase 2*pi*d_i/10."},
  nullModels:{digitFeatures:"Each trial draws a fresh sequence of uniformly random digits 0-9 of the same length.",indexFeatures:"Each trial randomly permutes the target values across catalog positions (features fixed by position).",pValue:"Two-sided empirical p = (1 + #{|stat_null| >= |stat_observed|}) / (1 + trials)."},
  prediction:"looRmseLinearFit is the leave-one-out RMSE of a straight-line fit of the target on the feature; looSkillVsMeanBaseline = 1 - RMSE_model / RMSE_mean (positive means better than predicting the mean).",
  datasets:out,
  multipleTesting:{testsComputed:tests,uncorrectedPBelow0_05:sig,bonferroniThreshold:r6(0.05/Math.max(1,tests)),list:sigList,note:"With many tests some uncorrected p < 0.05 are expected by chance (about 5% of tests). Compare against the Bonferroni threshold before calling any result significant."},
  interpretation:"These are exploratory association tests. A small p-value would show that a digit/index feature lines up with a physical quantity better than chance; it would not show causation or a physical mechanism. Results at or above chance mean the feature matches random sequences.",
  computeMs:Date.now()-t0};
 BENCH_CACHE.set(ck,result);return result;
}

function benchmarkSelfTests(check){
 const pi=codexPi();
 check("pi digits (BigInt Machin) match reference prefix and tail",pi.startsWith("314159265358979323846264338327950288419716939937510")&&pi.length===701&&pi.endsWith("796892589235"),pi.slice(0,20)+"..."+pi.slice(-6));
 const ds=buildDatasets();
 const pm=ds.planets.rows.map(r=>r.name+":"+r.piDigit).join(",");
 check("pi-digit mapping Sun 3, Mercury 1, Venus 4 ... Neptune 5",pm==="Sun:3,Mercury:1,Venus:4,Earth:1,Mars:5,Jupiter:9,Saturn:2,Uranus:6,Neptune:5",pm);
 check("isotope table has 21 nuclides ordered by Z then A",ds.isotopes.rows.length===21&&ds.isotopes.rows.every((r,i,a)=>i===0||r.Z>a[i-1].Z||(r.Z===a[i-1].Z&&r.A>a[i-1].A)),"21 isotopes");
 check("GWOSC snapshot has 350 confident events with masses, chronological",ds.ligo.rows.length===350&&ds.ligo.rows.every((r,i,a)=>i===0||r.gps>a[i-1].gps)&&ds.ligo.rows[0].name==="GW150914","events="+ds.ligo.rows.length);
 check("figure-eight Alexander determinant |Delta(-1)| = 5 and Delta(1) = 1",Math.abs(alexanderFigureEight(-1))===5&&Math.abs(alexanderFigureEight(1)-1)<1e-12,"Delta_41(t) = -t + 3 - t^-1");
 check("trefoil Alexander determinant |Delta(-1)| = 3 and Delta(1) = 1",Math.abs(alexanderTrefoil(-1))===3&&Math.abs(alexanderTrefoil(1)-1)<1e-12,"Delta_31(t) = t - 1 + t^-1");
 check("Pearson/Spearman helpers",Math.abs(pearson([1,2,3,4],[2,4,6,8])-1)<1e-12&&Math.abs(spearman([1,2,3,4],[10,20,5,1])+0.8)<1e-12&&Math.abs(spearman([1,2,3,4],[4,3,2,1])+1)<1e-12,"exact +1 / -0.8 / -1 cases");
 const kb=physicsBaseline("planets",ds.planets);
 check("Kepler third-law baseline holds for 8 planets",kb.planets===8&&kb.pearsonP2vsA3>0.9999&&kb.maxRelativeDeviationP2overA3<0.03,"pearson(P^2,a^3)="+kb.pearsonP2vsA3+", max dev="+kb.maxRelativeDeviationP2overA3);
 const b=runCodexBenchmark({dataset:"planets",mode:"all",trials:500});
 const again=runCodexBenchmark({dataset:"planets",mode:"all",trials:500});
 const ms=b.datasets.planets.targets.flatMap(t=>t.models);
 check("benchmark returns finite correlations and p-values in (0,1]",ms.length>0&&ms.every(m=>m.status==="undefined"||(Number.isFinite(m.pearson)&&m.pValuePearsonTwoSided>0&&m.pValuePearsonTwoSided<=1)),"models="+ms.length);
 check("benchmark is deterministic for fixed seed",JSON.stringify(b.datasets)===JSON.stringify(again.datasets),"seed "+BENCH_SEED);
 let bad=false;try{runCodexBenchmark({dataset:"stars"});}catch{bad=true;}
 check("benchmark rejects unknown dataset",bad,"dataset must be planets, isotopes, ligo or all");
}
// ===== end benchmark suite =====


// ===== Muon g-2 Standard Model & Topological Hypothesis Benchmark (v1.2.0) =====
const MUON_SEED=116592071;
const MUON_BASELINES={
 units:"1e-11",
 experiment:{
  worldAverage:{label:"Experimental World Average (BNL E821 + Fermilab E989 final)",value:116592071.5,uncertainty:14.5,precisionPpb:124,source:"Muon g-2 Theory Initiative WP25 Eq. (9.5), arXiv:2505.21476"},
  fermilabFinal:{label:"Fermilab E989 Final (Run 1-6, 127 ppb)",value:116592070.5,stat:11.4,syst:9.1,ext:2.1,uncertainty:Number(Math.hypot(11.4,9.1,2.1).toFixed(2)),precisionPpb:127,source:"Phys. Rev. D 114, 112018 (2026)"}
 },
 standardModel:{
  wp20:{label:"Standard Model - Theory Initiative WP20 (2020, Data-Driven e+e- HVP)",source:"Phys. Rep. 887 (2020) 1-166, arXiv:2006.04822",components:{qed:{value:116584718.931,uncertainty:0.104},electroweak:{value:153.6,uncertainty:1.0},hvpLo:{value:6931.0,uncertainty:40.0},hvpNlo:{value:-98.3,uncertainty:0.7},hvpNnlo:{value:12.4,uncertainty:0.1},hvpTotal:{value:6845.0,uncertainty:40.0},hlblTotal:{value:92.0,uncertainty:18.0}},total:116591810.0,uncertainty:43.0},
  wp25:{label:"Standard Model - Theory Initiative WP25 (2025, Lattice QCD HVP)",source:"arXiv:2505.21476 (Summary Table, Eqs. 3.37, 7.27, 8.12, 9.1-9.6)",components:{qed:{value:116584718.8,uncertainty:0.2},electroweak:{value:154.4,uncertainty:0.4},hvpLoLattice:{value:7132.0,uncertainty:61.0},hvpNlo:{value:-99.6,uncertainty:1.3},hvpNnlo:{value:12.4,uncertainty:0.1},hvpTotal:{value:7045.0,uncertainty:61.0},hlblTotal:{value:115.5,uncertainty:9.9}},total:116592033.0,uncertainty:62.0}
 }
};
function mRound(x,d=6){const f=10**d;return Math.round(x*f)/f;}
function muonTension(aVal,aErr,bVal,bErr){const diff=aVal-bVal,comb=Math.hypot(aErr,bErr);return{delta_1e11:mRound(diff,2),combinedUncertainty_1e11:mRound(comb,2),sigma:mRound(comb>0?Math.abs(diff)/comb:0,3)};}
function computeQedPerturbative(){
 const alphaInv=137.035999177,x=(1/alphaInv)/Math.PI;
 const coeffs=[{loop:1,name:"Schwinger (1-loop)",c:0.5},{loop:2,name:"2-loop QED (e, mu, tau)",c:0.765857425},{loop:3,name:"3-loop QED",c:24.05050996},{loop:4,name:"4-loop QED",c:130.8796},{loop:5,name:"5-loop QED (Aoyama et al.)",c:753.29}];
 let sum=0;const terms=coeffs.map(t=>{const val=t.c*Math.pow(x,t.loop)*1e11;sum+=val;return{loop:t.loop,name:t.name,coefficient:t.c,contribution_1e11:mRound(val,4)};});
 const wp25Qed=MUON_BASELINES.standardModel.wp25.components.qed.value;
 return{alphaInv,alphaOverPi:mRound(x,12),terms,computedTotal_1e11:mRound(sum,3),wp25Reference_1e11:wp25Qed,residualVsWp25_1e11:mRound(sum-wp25Qed,3)};
}
const MUON_CACHE=new Map();
function runMuonG2Benchmark(opts={}){
 const t0=Date.now();
 let trials=Number(opts.trials??10000);if(!Number.isFinite(trials))trials=10000;trials=Math.max(200,Math.min(20000,Math.round(trials)));
 if(MUON_CACHE.has(trials))return MUON_CACHE.get(trials);
 const exp=MUON_BASELINES.experiment.worldAverage,wp20=MUON_BASELINES.standardModel.wp20,wp25=MUON_BASELINES.standardModel.wp25;
 const qed=computeQedPerturbative();
 const tensionWp20VsExp=muonTension(exp.value,exp.uncertainty,wp20.total,wp20.uncertainty);
 const tensionWp25VsExp=muonTension(exp.value,exp.uncertainty,wp25.total,wp25.uncertainty);
 const tensionWp25VsWp20=muonTension(wp25.total,wp25.uncertainty,wp20.total,wp20.uncertainty);
 const theta=0.314159*Math.PI,expModSq=Math.cos(theta)**2+Math.sin(theta)**2,cosSq=Math.cos(theta)**2;
 const phi=(1+Math.sqrt(5))/2,phiInvSqrt5=(1/phi)*Math.sqrt(5),invSqrt5=1/Math.sqrt(5);
 const formulaAudits=[
  {id:"complex_phase_modulus",draftClaim:"|exp(i * 0.314159 * pi)|^2 ~= 0.305",exactValue:mRound(expModSq,12),likelyIntendedExpression:"cos^2(0.314159 * pi)",likelyIntendedValue:mRound(cosSq,6),verdict:"FORMULA_ERROR_CAUGHT",note:"For any real angle theta, |exp(i*theta)|^2 = cos^2(theta) + sin^2(theta) = 1 identically. Only cos^2(0.314159*pi) equals 0.30381."},
  {id:"golden_ratio_damping_constant",draftClaim:"Phi^-1 * sqrt(5) ~= 0.4472",exactValue:mRound(phiInvSqrt5,6),likelyIntendedExpression:"1 / sqrt(5)",likelyIntendedValue:mRound(invSqrt5,6),verdict:"NOTATION_ERROR_CAUGHT",note:"Phi^-1 * sqrt(5) = 1.381966, whereas 1/sqrt(5) = 0.447214 is the Binet asymptotic coefficient for Fibonacci scaling."}
 ];
 const hvpLo=wp20.components.hvpLo.value,targetGap=exp.value-wp20.total,uc=3.76e-5,v41=2.0298832128,det41=5;
 const ucShift=1000*uc*hvpLo,fig8Shift=(v41/((10*det41*Math.PI)/3))*hvpLo;
 const candidateHypotheses=[
  {id:"sm_wp25_lattice_baseline",label:"Standard Model WP25 Lattice QCD HVP (reference physics baseline)",shift_1e11:mRound(wp25.total-wp20.total,2),predicted_1e11:wp25.total,uncertainty_1e11:wp25.uncertainty,tensionVsExp:tensionWp25VsExp,freeParameters:0,status:"PEER_REVIEWED_PHYSICS_BASELINE"},
  {id:"codex_1000x_uc_on_hvp_lo",label:"Exploratory: +1000 * UC * HVP_LO(WP20), UC = 3.76e-5",shift_1e11:mRound(ucShift,2),predicted_1e11:mRound(wp20.total+ucShift,2),uncertainty_1e11:wp20.uncertainty,tensionVsExp:muonTension(exp.value,exp.uncertainty,wp20.total+ucShift,wp20.uncertainty),freeParameters:2,status:"EXPLORATORY_POST_HOC_SCALE"},
  {id:"codex_fig8_volume_over_100pi",label:"Exploratory: +(V_41 / (10 * det(4_1) * pi / 3)) * HVP_LO(WP20)",shift_1e11:mRound(fig8Shift,2),predicted_1e11:mRound(wp20.total+fig8Shift,2),uncertainty_1e11:wp20.uncertainty,tensionVsExp:muonTension(exp.value,exp.uncertainty,wp20.total+fig8Shift,wp20.uncertainty),freeParameters:3,status:"EXPLORATORY_NUMEROLOGY_CHECK"}
 ];
 const rng=benchRng(MUON_SEED+trials);
 let hits18=0,hits10=0;const scales=[1,10,100,1000];
 for(let i=0;i<trials;i++){
  const c=Math.pow(10,-6+rng()*4);let best=Infinity;
  for(const sc of scales){const sig=Math.abs(exp.value-(wp20.total+sc*c*hvpLo))/Math.hypot(exp.uncertainty,wp20.uncertainty);if(sig<best)best=sig;}
  if(best<=1.8)hits18++;if(best<=1.0)hits10++;
 }
 const p18=(1+hits18)/(1+trials),p10=(1+hits10)/(1+trials);
 const res={
  schema:"universal-codex.muon-g2-benchmark.v1",version:"1.2.0",execution:"classical",randomSeed:MUON_SEED,nullTrials:trials,
  baselines:MUON_BASELINES,qedPerturbativeCheck:qed,
  standardModelTensions:{wp20VsExp:tensionWp20VsExp,wp25VsExp:tensionWp25VsExp,wp25VsWp20:tensionWp25VsWp20,requiredShiftFromWp20ToExp_1e11:mRound(targetGap,2),requiredFractionalHvpShift:mRound(targetGap/hvpLo,6)},
  formulaAudits,candidateHypotheses,
  nullBaseline:{description:"Monte Carlo null: random dimensionless constant c ~ LogUniform(1e-6, 1e-2) with best decade multiplier {1, 10, 100, 1000} applied to WP20 HVP_LO.",trials,hitsWithin1_8Sigma:hits18,empiricalPValueWithin1_8Sigma:mRound(p18,5),hitsWithin1_0Sigma:hits10,empiricalPValueWithin1_0Sigma:mRound(p10,5),interpretation:"A random constant with one post-hoc decade multiplier hits within 1.8 sigma of Fermilab ~"+(p18*100).toFixed(1)+"% of the time by chance alone; matching the WP20-Fermilab gap with a scaled constant is not statistically distinctive."},
  hallucination_check:{status:"VERIFIED_AGAINST_PRIMARY_LITERATURE",checks:["Experimental world average 116592071.5(14.5) x 10^-11 matches TI WP25 Eq. (9.5) and Fermilab E989 final 127 ppb report (Phys. Rev. D 114, 112018).","WP20 (116591810 +/- 43) and WP25 (116592033 +/- 62) match published Theory Initiative summary tables.","5-loop QED perturbative sum from CODATA alpha^-1 = 137.035999177 reproduces WP25 QED to within 0.5 x 10^-11.","Two mathematical/notation errors in the draft Codex paper (|exp(i*theta)|^2 = 1 and Phi^-1*sqrt(5) != 1/sqrt(5)) are explicitly flagged rather than repeated."]},
  claim_ceiling:"Reproducible classical numerical comparison against published Fermilab E989/E821 and Muon g-2 Theory Initiative (WP20/WP25) bounds. It does NOT derive HVP from first principles, does NOT prove any knot-topology or Universal Codex mechanism for Muon g-2, and does NOT establish physics beyond the Standard Model. Under WP25 Lattice QCD, experiment and theory already agree at 0.605 sigma.",
  computeMs:Date.now()-t0
 };
 MUON_CACHE.set(trials,res);return res;
}
function testMuonHypothesis(input){
 const baseKey=input?.baseModel==="wp25"?"wp25":"wp20";
 const base=MUON_BASELINES.standardModel[baseKey],exp=MUON_BASELINES.experiment.worldAverage;
 const hvpBase=baseKey==="wp25"?MUON_BASELINES.standardModel.wp25.components.hvpLoLattice.value:MUON_BASELINES.standardModel.wp20.components.hvpLo.value;
 let shift=0;
 if(typeof input?.deltaAmu_1e11==="number"&&Number.isFinite(input.deltaAmu_1e11))shift=input.deltaAmu_1e11;
 else if(typeof input?.hvpFractionalShift==="number"&&Number.isFinite(input.hvpFractionalShift))shift=input.hvpFractionalShift*hvpBase;
 else throw new Error("Provide a finite numeric deltaAmu_1e11 or hvpFractionalShift.");
 const unc=typeof input?.theoryUncertainty_1e11==="number"&&Number.isFinite(input.theoryUncertainty_1e11)&&input.theoryUncertainty_1e11>=0?input.theoryUncertainty_1e11:base.uncertainty;
 const predicted=base.total+shift;
 return{schema:"universal-codex.muon-g2-hypothesis.v1",label:String(input?.label||"Custom Muon g-2 shift").slice(0,120),baseModel:baseKey,shift_1e11:mRound(shift,3),predicted_1e11:mRound(predicted,3),theoryUncertainty_1e11:mRound(unc,3),vsWorldAverage:muonTension(exp.value,exp.uncertainty,predicted,unc),vsWp25Lattice:muonTension(MUON_BASELINES.standardModel.wp25.total,MUON_BASELINES.standardModel.wp25.uncertainty,predicted,unc),claim_ceiling:"Numerical proximity to the experimental world average does not prove a physical mechanism; any proposed shift must be derived from a renormalizable QFT or lattice calculation and checked against WP25 (0.605 sigma)."};
}
function muonSelfTests(check){
 const q=computeQedPerturbative();
 check("muon g-2 5-loop QED perturbative sum matches WP25 within 0.5e-11",Math.abs(q.residualVsWp25_1e11)<0.5,"computed="+q.computedTotal_1e11+", res="+q.residualVsWp25_1e11);
 const m=runMuonG2Benchmark({trials:1000});
 const m2=runMuonG2Benchmark({trials:1000});
 check("muon g-2 WP25 Lattice QCD agrees with World Average (< 1 sigma)",m.standardModelTensions.wp25VsExp.sigma<1.0,"sigma="+m.standardModelTensions.wp25VsExp.sigma);
 check("muon g-2 WP20 data-driven shows > 5 sigma tension with final World Average",m.standardModelTensions.wp20VsExp.sigma>5.0,"sigma="+m.standardModelTensions.wp20VsExp.sigma);
 check("muon g-2 formula audit catches |exp(i*theta)|^2 === 1 identity",m.formulaAudits[0].exactValue===1&&m.formulaAudits[0].verdict==="FORMULA_ERROR_CAUGHT","exact="+m.formulaAudits[0].exactValue);
 check("muon g-2 benchmark is deterministic and carries explicit claim_ceiling",JSON.stringify(m.nullBaseline)===JSON.stringify(m2.nullBaseline)&&m.claim_ceiling.includes("does NOT prove"),"p18="+m.nullBaseline.empiricalPValueWithin1_8Sigma);
 let badMuon=false;try{testMuonHypothesis({});}catch{badMuon=true;}
 check("muon g-2 hypothesis tester rejects missing numeric shift",badMuon,"requires deltaAmu_1e11 or hvpFractionalShift");
}
// ===== end Muon g-2 benchmark =====

Bun.serve({port:Number(Bun.env.PORT||8080),fetch:async req=>{const url=new URL(req.url);if(url.pathname==="/api/health")return Response.json({ok:true,app:"Universal Codex Pi",version:"1.2.0",execution:"classical"});if(url.pathname==="/api/backtest/jupiter-saturn-1802-2020"&&req.method==="GET"){const events=["1802-07-17T00:00:00Z","1821-06-19T00:00:00Z","1842-01-26T00:00:00Z","1861-10-21T00:00:00Z","1881-04-18T00:00:00Z","1901-11-28T00:00:00Z","1921-09-10T00:00:00Z","1940-08-08T00:00:00Z","1940-10-20T00:00:00Z","1941-02-15T00:00:00Z","1961-02-19T00:00:00Z","1980-12-31T00:00:00Z","1981-03-04T00:00:00Z","1981-07-24T00:00:00Z","2000-05-28T00:00:00Z","2020-12-21T00:00:00Z"];return Response.json({source:"SkyEye planetary conjunction table; ecliptic-longitude dates; date-only values normalized to 00:00 UTC",sourceUrl:"https://www.obliquity.com/skyeye/misc/conjunction.html",...runHistoricalBacktest({events})});}if(url.pathname==="/api/backtest"&&req.method==="POST"){try{return Response.json(runHistoricalBacktest(await req.json()));}catch(e){return Response.json({error:e.message},{status:400});}}if(url.pathname==="/api/map/v2"&&req.method==="POST"){try{return Response.json(mapSpacetimeV2(await req.json()));}catch(e){return Response.json({error:e.message},{status:400});}}if(url.pathname==="/api/codex-benchmark"&&req.method==="GET"){try{const o={dataset:url.searchParams.get("dataset")||"all",mode:url.searchParams.get("mode")||"all"};if(url.searchParams.get("trials"))o.trials=Number(url.searchParams.get("trials"));const r=runCodexBenchmark(o);if(url.searchParams.get("includeData")==="false"){const c=structuredClone(r);for(const k of Object.keys(c.datasets))delete c.datasets[k].data;return Response.json(c);}return Response.json(r);}catch(e){return Response.json({error:e.message},{status:400});}}if(url.pathname==="/api/codex-benchmark/run"&&req.method==="POST"){try{const b=await req.json().catch(()=>({}));return Response.json(runCodexBenchmark(b||{}));}catch(e){return Response.json({error:e.message},{status:400});}}if(url.pathname==="/api/codex-benchmark/mapping"&&req.method==="GET"){try{const r=runCodexBenchmark({dataset:url.searchParams.get("dataset")||"all",trials:100});const o={};for(const k of Object.keys(r.datasets))o[k]={title:r.datasets[k].title,source:r.datasets[k].source,count:r.datasets[k].count,mapping:r.datasets[k].mapping,data:r.datasets[k].data};return Response.json({schema:"universal-codex.benchmark-mapping.v1",piDigits:r.piDigits,datasets:o});}catch(e){return Response.json({error:e.message},{status:400});}}if(url.pathname==="/api/muon-g2/benchmark"&&req.method==="GET"){try{const o={};if(url.searchParams.get("trials"))o.trials=Number(url.searchParams.get("trials"));return Response.json(runMuonG2Benchmark(o));}catch(e){return Response.json({error:e.message},{status:400});}}if(url.pathname==="/api/muon-g2/test-hypothesis"&&req.method==="POST"){try{return Response.json(testMuonHypothesis(await req.json()));}catch(e){return Response.json({error:e.message},{status:400});}}if(url.pathname==="/api/self-test")return Response.json(runCodexSelfTests());if(url.pathname==="/api/fibonacci"){const n=Math.max(0,Math.min(78,Number(url.searchParams.get("n")||10)));return Response.json({n,value:fib(n)});}if(url.pathname==="/api/chat"&&req.method==="POST"){try{const apiKey=Bun.env.OLLAMA_API_KEY;if(!apiKey)return Response.json({error:"The assistant API key is not configured on the server."},{status:503});const body=await req.json();const messages=Array.isArray(body?.messages)?body.messages.slice(-20):[];if(!messages.length||messages[messages.length-1]?.role!=="user"||messages.some(m=>!["user","assistant"].includes(m?.role)||typeof m?.content!=="string"||!m.content.trim()||m.content.length>12000))return Response.json({error:"Provide up to 20 valid user/assistant messages; each message must be 1–12000 characters and end with a user message."},{status:400});const upstream=await fetch("https://ollama.com/api/chat",{method:"POST",headers:{"content-type":"application/json","authorization":"Bearer "+apiKey},body:JSON.stringify({model:"glm-5.3-flash",messages,stream:false})});if(!upstream.ok){const status=upstream.status;const messagesByStatus={401:"The assistant provider rejected the API key. Check or replace the server key.",402:"The assistant provider reports that credits or billing are required.",404:"The assistant provider could not find the configured model.",429:"Assistant usage limit reached. Wait and retry."};return Response.json({error:messagesByStatus[status]||("Assistant request failed with HTTP "+status)},{status:status===401||status===402||status===404||status===429?status:502});}const result=await upstream.json();const reply=result?.message?.content;if(typeof reply!=="string"||!reply.trim())return Response.json({error:"The assistant returned no message."},{status:502});return Response.json({model:"Codex Pi assistant",reply});}catch(e){return Response.json({error:"Chat request failed: "+e.message},{status:502});}}if(url.pathname==="/api/map"&&req.method==="POST"){try{return Response.json(mapSpacetime(await req.json()));}catch(e){return Response.json({error:e.message},{status:400});}}if(url.pathname==="/"||url.pathname==="/index.html")return new Response(html,{headers:{"content-type":"text/html; charset=utf-8"}});return new Response("Not found",{status:404});}});
