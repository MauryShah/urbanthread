const {timingSafeEqual,createHash}=require('node:crypto');
const hash=s=>createHash('sha256').update(s).digest();
module.exports=function(req,res){
res.setHeader('Cache-Control','private, no-store');
res.setHeader('X-Content-Type-Options','nosniff');
res.setHeader('Content-Type','text/plain; charset=utf-8');
const key=process.env.OWNER_PASSWORD;
if(!key||key.length<20)return res.status(503).end('Owner access disabled. Configure OWNER_PASSWORD with at least 20 characters in Vercel.');
const auth=req.headers.authorization||'';
if(!timingSafeEqual(hash(auth),hash('Basic '+Buffer.from('owner:'+key).toString('base64')))){
res.setHeader('WWW-Authenticate','Basic realm="UrbanThread owner"');
return res.status(401).end('Owner sign-in required.')}
res.setHeader('Content-Type','text/html; charset=utf-8');
res.end(`<!doctype html><meta name="viewport" content="width=device-width, initial-scale=1"><title>UrbanThread / Owner</title>
<style>body{font:16px/1.6 Arial;margin:6vh auto;max-width:650px;padding:20px}input,button,select,textarea{font:inherit;display:block;padding:10px;border:1px solid #aaa;margin:5px 0 15px;width:100%;box-sizing:border-box}button{background:#111;color:white;cursor:pointer}pre{white-space:pre-wrap;background:#eee;padding:16px}a{color:black}</style>
<a href="/">UrbanThread / Store</a><h1>Campaign workspace</h1>
<label>Campaign name<input id="campaign" value="oversized_launch"></label><label>Creative<input id="creative" value="monochrome_a"></label><label>Destination<select id="dest"><option value="">Collection</option>${Array.from({length:6},(_,i)=>'<option>UT-0'+(i+1)+'</option>').join('')}</select></label><textarea id="link" readonly rows="4"></textarea><button id="copy">Copy campaign URL</button>
<h2>Pixel test</h2><p>Only this browser sends events. Use a dedicated test Pixel. Simulated orders stay in the local log and never send Purchase to Meta.</p><input id="pid" placeholder="Test Pixel ID"><button id="enable">Enable test events on this browser</button><button id="disable">Disable test events</button><p id="status"></p><h2>Local event log</h2><p>Activity from this browser only. Refresh after shopping.</p><pre id="log"></pre>
<script>
const el=id=>document.getElementById(id);
function build(){let url=new URL('/',location.origin);url.search=new URLSearchParams({utm_source:'meta',utm_medium:'paid_social',utm_campaign:el('campaign').value,utm_content:el('creative').value});if(el('dest').value)url.searchParams.set('product',el('dest').value);else url.hash='collection';el('link').value=url}
document.oninput=build;build();el('copy').onclick=async()=>{await navigator.clipboard.writeText(el('link').value);el('copy').textContent='Copied'};
el('pid').value=JSON.parse(localStorage.getItem('ut-pixel')||'{}').id||'';
el('enable').onclick=()=>{let id=el('pid').value.trim();if(!/^[0-9]{10,25}$/.test(id))return alert('Check the numeric Pixel ID');localStorage.setItem('ut-pixel',JSON.stringify({id,enabled:true}));location.href='/'};
el('disable').onclick=()=>{localStorage.removeItem('ut-pixel');location.href='/'};
el('log').textContent=JSON.parse(localStorage.getItem('ut-events')||'[]').map(e=>e.time+'   '+e.name+'   '+(e.data.value||'')+'   '+e.mode).join('\\n')||'No activity yet.';
</script>`)}
