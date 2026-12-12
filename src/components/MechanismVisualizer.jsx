// Stylized from the C.A.N.A.L. CAD model (gold actuator post, red perforated collector, dark servo + storage bin on a base plate).
// Illustrative only: not an export of the CAD file and not verified physical motion.
const POSE={initializing:{},idle:{},monitoring:{},safety:{},lifting:{lift:1},shaking:{lift:1,shake:1},unloading:{lift:1},
 gate_opening:{lift:1,gate:65},discharging:{lift:1,gate:65,drop:1},gate_closing:{lift:1,gate:0},returning:{lift:0},completed:{},fault:{fault:1}}
export default function MechanismVisualizer({state}){const p={lift:0,gate:0,...POSE[state]},y=-p.lift*110,led=on=>on?'#16a34a':'#94a3b8'
 return <svg viewBox="0 0 440 332" className="w-full rounded-lg bg-slate-50" role="img" aria-label={`Mechanism state: ${state}`}>
 <defs><pattern id="holes" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="4.5" cy="4.5" r="2" fill="#450a0a"/></pattern></defs>
 <polygon points="10,300 60,266 430,266 380,300" fill="#e5e7eb" stroke="#9ca3af"/><rect x="10" y="300" width="370" height="16" fill="#cbd5e1" stroke="#9ca3af"/>
 <polygon points="380,300 430,266 430,282 380,316" fill="#94a3b8" stroke="#9ca3af"/>
 <rect x="40" y="280" width="240" height="6" fill="#9ca3af"/>
 <rect x="52" y="10" width="18" height="275" fill="#b8891f" stroke="#8a6512"/><rect x="48" y="6" width="26" height="12" fill="#a07416"/>
 <text x="80" y="24" fontSize="10" fill="#475569">Linear actuator (post)</text>
 <rect x="73" y="62" width="10" height="8" rx="1" fill={led(p.lift===1)}/><text x="2" y="69" fontSize="9" fill="#475569">Upper limit</text>
 <rect x="73" y="214" width="10" height="8" rx="1" fill={led(p.lift===0)}/><text x="2" y="221" fontSize="9" fill="#475569">Lower limit</text>
 <g style={{transform:`translateY(${y}px)`,transition:'transform 1.6s ease-in-out'}}><g className={p.shake?'shake':''}>
 <rect x="70" y="190" width="24" height="10" fill="#6b7280"/>
 <rect x="94" y="160" width="150" height="100" rx="3" fill={p.fault?'#ef4444':'#b91c1c'} stroke="#7f1d1d" strokeWidth="2"/><rect x="94" y="160" width="150" height="100" fill="url(#holes)"/>
 <rect x="139" y="200" width="60" height="18" rx="3" fill="#fff" opacity=".9"/><text x="169" y="213" fontSize="11" textAnchor="middle" fill="#0d2340">Collector</text>
 {!p.drop&&p.gate===0&&[0,1,2,3].map(i=><circle key={i} cx={112+i*30} cy={250} r="6" fill="#8b6b3d"/>)}
 <rect x="248" y="232" width="24" height="24" rx="3" fill="#111827"/><text x="260" y="227" fontSize="10" textAnchor="middle" fill="#475569">Servo</text>
 <g style={{transform:`rotate(${p.gate}deg)`,transformOrigin:'244px 260px',transition:'transform 1.2s'}}><rect x="241" y="160" width="5" height="100" fill="#f59e0b"/></g>
 {p.drop&&[0,1,2].map(i=><circle key={i} className="drop" style={{animationDelay:`${i*.3}s`}} cx={262+i*16} cy={262} r="6" fill="#8b6b3d"/>)}</g></g>
 <rect x="281" y="211" width="128" height="8" fill="#4b5563"/><rect x="285" y="219" width="120" height="66" fill="#374151" stroke="#111827" strokeWidth="2"/>
 <text x="345" y="258" fontSize="11" textAnchor="middle" fill="#fff">Storage bin</text>
 <text x="430" y="14" fontSize="10" textAnchor="end" fill="#b45309">SIMULATED ILLUSTRATION (CAD-inspired)</text></svg>}
