const $=id=>document.getElementById(id);
let widgetId=null;
function notice(t){$('toast').textContent=t;$('toast').classList.remove('hidden');setTimeout(()=>$('toast').classList.add('hidden'),6500)}
async function api(route,body){
  const r=await fetch('/api/'+route,{method:body?'POST':'GET',headers:{'Content-Type':'application/json'},body:body?JSON.stringify(body):undefined});
  const j=await r.json();if(!r.ok)throw new Error(j.error||'Request failed.');return j;
}
async function start(){
  try {
    const conf=await api('config');
    if(!window.turnstile)throw new Error('Security check could not load. Refresh this page.');
    widgetId=window.turnstile.render('#turnstile-box',{sitekey:conf.turnstileSiteKey,theme:'light'});
  }catch(e){notice(e.message);$('generateBtn').disabled=true;}
}
$('buildForm').addEventListener('submit',async e=>{
  e.preventDefault();const btn=$('generateBtn');
  const token=window.turnstile?.getResponse(widgetId);
  if(!token)return notice('Complete the security check before generating your sheet.');
  btn.disabled=true;btn.textContent='Building your Excel download…';$('result').classList.add('hidden');
  try{
    const f=new FormData(e.target);const body=Object.fromEntries(f.entries());
    
    body.turnstileToken=token;
    const response=await fetch('/api/generate',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),signal:AbortSignal.timeout(45000)});
    if(!response.ok){let message='Unable to generate the spreadsheet.';try{message=(await response.json()).error||message}catch{}throw new Error(message)}
    const blob=await response.blob();
    const name='Cash-Out-Operations-'+String(body.company||'Business').replace(/[^a-z0-9-_ ]/gi,'').trim().replace(/\s+/g,'-').slice(0,45)+'.xlsx';
    const url=URL.createObjectURL(blob);
    const a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),60000);
    $('result').classList.remove('hidden');$('result').textContent='Your Excel Operations Dashboard has downloaded. Open it in Excel, or upload it to Google Sheets.';
  }catch(err){notice(err.message)}finally{
    btn.disabled=false;btn.innerHTML='Build &amp; download my Operations Dashboard <span>→</span>';
    if(widgetId!==null)window.turnstile?.reset(widgetId);
  }
});
window.addEventListener('load',()=>{
  if(window.turnstile)start();else {notice('Security check could not load. Refresh or open the tool in a new tab.');$('generateBtn').disabled=true;}
});


$('month').value=new Date().toISOString().slice(0,7);
const hints={'Services / agency':'Includes delivery, backlog, client retention and utilization.','E-commerce / retail':'Includes orders, returns, fulfillment and inventory.','Subscriptions / SaaS':'Includes MRR, churn, uptime and support.','B2B / wholesale':'Includes pipeline, orders, delivery and receivables.','Manufacturing':'Includes throughput, defects, downtime and on-time delivery.','Other':'Includes universal financial, customer and delivery metrics.'};
const update=()=>$('modelNote').textContent=hints[$('businessModel').value];$('businessModel').addEventListener('change',update);update();
