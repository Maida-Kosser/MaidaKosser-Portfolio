import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

// A compact WebM slideshow using independent VP8 frames from reviewed project screenshots.
// No audio, synthetic application screens or private recordings.
const W = 960, H = 540, FPS = 8, HOLD = 4.5, FADE = .375;
const asset = name => path.join('src', 'assets', name);
const requested = new Set(process.argv.slice(2));
const bytes = n => { let h = n.toString(16); if (h.length % 2) h = '0' + h; return Buffer.from(h,'hex'); };
const size = n => { for(let k=1;k<=8;k++) if(BigInt(n)<(1n<<BigInt(7*k))-1n) {const b=Buffer.alloc(k);let v=BigInt(n)|(1n<<BigInt(7*k));for(let i=k-1;i>=0;i--){b[i]=Number(v&255n);v>>=8n;}return b;} throw Error('Element too large'); };
const el = (id, value) => {const b=Buffer.isBuffer(value)?value:Array.isArray(value)?Buffer.concat(value):typeof value==='number'?bytes(value):Buffer.from(value);return Buffer.concat([Buffer.from(id,'hex'),size(b.length),b]);};
const float = n => {const b=Buffer.alloc(8);b.writeDoubleBE(n);return b;};
const escape = s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;');
const wrap = (s, limit) => s.split(' ').reduce((lines, word) => { const i=lines.length-1; if(lines[i] && (lines[i]+' '+word).length>limit) lines.push(word); else lines[i]+=(lines[i]?' ':'')+word; return lines; }, ['']);
const svg = (title, shot, count, index, portrait) => {
 const tx=portrait?510:62, ty=portrait?226:447;
 const body=wrap(shot[2],portrait?34:88).map((line,i)=>`<text x="${tx}" y="${ty+i*26}" font-family="Arial" font-size="${portrait?21:17}" fill="#4d4050">${escape(line)}</text>`).join('');
 return Buffer.from(`<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg"><defs><pattern id="g" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" fill="none" stroke="#cfb8d1" stroke-opacity=".24"/></pattern></defs><rect width="960" height="540" fill="#f8eef5"/><rect width="960" height="540" fill="url(#g)"/><rect x="32" y="32" width="896" height="476" rx="22" fill="#fff8fc" stroke="#dfc7d8"/><text x="62" y="72" font-family="Arial" font-size="13" font-weight="700" fill="#754c73" letter-spacing="2">MAIDA KOSSER / APPLICATION WALKTHROUGH</text><text x="62" y="108" font-family="Arial" font-size="28" font-weight="700" fill="#362039">${escape(title)}</text><text x="${tx}" y="${portrait?185:419}" font-family="Arial" font-size="${portrait?26:21}" font-weight="700" fill="#362039">${escape(shot[1])}</text>${body}<text x="898" y="486" text-anchor="end" font-family="Arial" font-size="14" fill="#754c73">${index+1} / ${count}</text><rect x="62" y="495" width="836" height="3" rx="2" fill="#ead8e7"/><rect x="62" y="495" width="${836*(index+1)/count}" height="3" rx="2" fill="#976189"/></svg>`);
};
async function slide(title, shot, count, i){if(!shot[0]){const lines=wrap(shot[2],62).map((line,j)=>`<text x="62" y="${185+j*29}" font-family="Arial" font-size="23" fill="#4d4050">${escape(line)}</text>`).join('');const flow=(shot[3]??[]).map((step,j)=>`<rect x="${62+j*279}" y="315" width="255" height="112" rx="12" fill="#fff8fc" stroke="#c9abc4"/><text x="${82+j*279}" y="343" font-family="Arial" font-size="14" font-weight="700" fill="#754c73">STEP ${j+1}</text>${wrap(step,22).map((line,k)=>`<text x="${82+j*279}" y="${375+k*24}" font-family="Arial" font-size="19" fill="#362039">${escape(line)}</text>`).join('')}`).join('');const graphic=Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="960" height="540"><rect width="960" height="540" fill="#f8eef5"/><rect x="32" y="32" width="896" height="476" rx="22" fill="#fff8fc" stroke="#dfc7d8"/><text x="62" y="72" font-family="Arial" font-size="13" font-weight="700" fill="#754c73" letter-spacing="2">MAIDA KOSSER / WORKFLOW EXPLANATION</text><text x="62" y="111" font-family="Arial" font-size="27" font-weight="700" fill="#362039">${escape(title)}</text><text x="62" y="148" font-family="Arial" font-size="23" font-weight="700" fill="#362039">${escape(shot[1])}</text>${lines}${flow}<text x="62" y="482" font-family="Arial" font-size="14" fill="#754c73">Illustrative workflow, not an application screenshot</text><text x="898" y="482" text-anchor="end" font-family="Arial" font-size="14" fill="#754c73">${i+1} / ${count}</text></svg>`);return sharp(graphic).removeAlpha().raw().toBuffer();}const meta=await sharp(asset(shot[0])).metadata();const portrait=meta.height>meta.width;const img=await sharp(asset(shot[0])).resize({width:portrait?390:824,height:portrait?368:282,fit:'inside'}).png().toBuffer({resolveWithObject:true});return sharp(svg(title,shot,count,i,portrait)).composite([{input:img.data,left:Math.round((portrait?529:W)-img.info.width)/2|0,top:124+Math.round(((portrait?368:282)-img.info.height)/2)}]).removeAlpha().raw().toBuffer();}
async function vp8(raw){const webp=await sharp(raw,{raw:{width:W,height:H,channels:3}}).webp({quality:78}).toBuffer();for(let p=12;p+8<=webp.length;){const len=webp.readUInt32LE(p+4);if(webp.toString('ascii',p,p+4)==='VP8 ')return webp.subarray(p+8,p+8+len);p+=8+len+(len%2);}throw Error('VP8 chunk unavailable');}
async function make(title, filename, shots){if(requested.size && !requested.has(filename.replace(".webm","")))return;const stills=await Promise.all(shots.map((shot,i)=>slide(title,shot,shots.length,i)));await sharp(stills[0],{raw:{width:W,height:H,channels:3}}).webp({quality:85}).toFile(path.join('public','walkthroughs',filename.replace('.webm','.webp')));const frames=[];for(let i=0;i<stills.length;i++){const frame=await vp8(stills[i]);for(let j=0;j<Math.round(HOLD*FPS);j++)frames.push(frame);if(i+1<stills.length){for(let j=1;j<=Math.round(FADE*FPS);j++){const a=j/(Math.round(FADE*FPS)+1), raw=Buffer.alloc(stills[i].length);for(let k=0;k<raw.length;k++)raw[k]=Math.round(stills[i][k]*(1-a)+stills[i+1][k]*a);frames.push(await vp8(raw));}}}const duration=frames.length*1000/FPS;const clusters=[];for(let i=0;i<frames.length;i+=FPS){const start=Math.round(i*1000/FPS);const blocks=[];for(let j=i;j<Math.min(i+FPS,frames.length);j++){const head=Buffer.from([0x81,0,0,0x80]);head.writeInt16BE(Math.round(j*1000/FPS)-start,1);blocks.push(el('a3',Buffer.concat([head,frames[j]])));}clusters.push(el('1f43b675',[el('e7',start),...blocks]));}const header=el('1a45dfa3',[el('4286',1),el('42f7',1),el('42f2',4),el('42f3',8),el('4282','webm'),el('4287',2),el('4285',2)]);const info=el('1549a966',[el('2ad7b1',1000000),el('4489',float(duration)),el('4d80','Portfolio walkthrough'),el('5741','Portfolio walkthrough')]);const tracks=el('1654ae6b',[el('ae',[el('d7',1),el('73c5',1),el('83',1),el('86','V_VP8'),el('23e383',Math.round(1e9/FPS)),el('e0',[el('b0',W),el('ba',H)])])]);const video=Buffer.concat([header,el('18538067',[info,tracks,...clusters])]);await writeFile(path.join('public','walkthroughs',filename),video);console.log(filename,video.length,Math.round(duration/1000)+'s');}
await mkdir('public/walkthroughs',{recursive:true});
await make('SolarIQ','solariq.webm',[
  ['splash screen.jpg','Mobile app launch','One entry point to a mobile solar monitoring experience.'],
  ['device manage.png','Device management','View connected inverters and batteries, device status and synchronization.'],
  ['solar analyzer.png','Solar monitoring','Compare production and consumption readings over different periods.'],
  ['battery health.png','Battery analytics','Review battery health, cycles and operating readings in a dedicated view.'],
  ['billing.png','Time-of-Use billing','Explore estimated electricity charges and meter reading history.'],
  ['installer analyzer.png','Installer Analyzer','Choose an approach for sizing a proposed solar installation.'],
  ['direct kw recommendation.png','Direct kW sizing','Enter a desired capacity to explore a system recommendation.'],
  ['load base recommendation.png','Load-based sizing','Estimate a suitable installation from the expected electricity load.'],
  ['roof image.png','Satellite roof analysis','Use roof boundaries as an input for installation planning.'],
  ['chatbot.png','Chat assistance','Ask questions in a dedicated conversational interface.'],
  ['notifications.png','Notifications','Review system alerts and updates in one place.'],
  ['optimization.png','Optimization','Read recommendations for improving solar energy use.'],
  ['solar-loginpage-public.webp','Admin sign-in','The web administration portal starts with authenticated access.'],
  ['solar-dashboard-public.webp','Admin dashboard','Review platform information through a dedicated administration dashboard.'],
  ['solar-add-oem-public.webp','OEM onboarding','Manage equipment-maker accounts through an administration form.'],
  ['solar-tariff-page-public.webp','Tariff configuration','View and manage electricity tariff slabs used by the billing workflow.'],
  ['solar-login-public.webp','OEM sign-in','Equipment makers have a separate authenticated web portal.'],
  ['solar-users-list-public.webp','OEM user overview','Explore connected users and associated system variants.'],
  ['solar-user-list-details-public.webp','OEM analytics','Inspect the detailed analytics associated with system variants.'],
]);
await make('LabLink','lablink.webm',[
  ['user app page.jpg','Patient home','Browse test categories and begin a laboratory booking from the mobile app.'],
  ['patient test page.jpg','Test catalogue','Explore available tests and select a service before the booking checkout.'],
  ['checkout page.jpg','Booking checkout','Review the selected test and booking details before confirmation.'],
  ['lablinkadmin.jpg','Administration','View test orders and support the administrative side of the booking workflow.'],
]);

await make('555 Management System','555-management-system.webm',[
 ['inventory.webp','Sign in','Access the management workspace through its actual sign-in interface.'],
 [null,'Inventory & products','Search the auto-parts catalogue, review stock and prices, and manage product details.',['Search part or SKU','Review stock & pricing','Edit or export catalogue']],
 [null,'Sales & purchases','Create orders using a party, product quantities, rates and payment details.',['Choose customer or vendor','Add order line items','Review totals and save']],
 [null,'Payments','Record cash or bank payments and review the payment history.',['Choose business party','Enter payment details','Review transaction']],
 [null,'Ledgers & returns','Track individual party statements, balances and related transactions.',['Open party profile','Review ledger entries','Find related transaction']],
 [null,'Alerts & data scale','Navigate stock, payment and activity alerts. Large record sets need efficient filtering and rendering.',['Select alert category','Open associated record','Review or update']],
]);
await make('Butt Sanitary & Electric Store','store.webm',[
 ['bss-customer-public.webp','Customer management','Customer management summary and search filters, with private records omitted.'],
 [null,'Dashboard & insights','Review stock, daily activity, balances and restock information.',['Open dashboard','Review business metrics','Inspect alerts']],
 [null,'Catalogue & stock','Search product records and manage stock, pricing or purchase activity.',['Find product or barcode','Review rates and stock','Save product or purchase']],
 [null,'Sales & payments','Use the shared transaction workflow to enter quantities and payment details.',['Select or scan items','Review order and payment','Save transaction']],
 [null,'Customer ledger & receipts','Follow customer histories, balances and transactions.',['Open customer profile','Review ledger or payment','Prepare receipt']],
 [null,'Reports & architecture','The current React demo uses shared business state and browser-local IndexedDB data.',['React interface','Business data workflow','Local browser persistence']],
]);
