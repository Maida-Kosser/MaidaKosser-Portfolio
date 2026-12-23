const recent = new Map();

module.exports = async function contact(req, res) {
  res.setHeader('Cache-Control','no-store');
  const reject=(code,error)=>res.status(code).json({ok:false,error});
  if(req.method!=='POST'){
    res.setHeader('Allow','POST');
    return reject(405,'POST required.');
  }
  if(!/^application\/json\b/i.test(req.headers['content-type']||''))return reject(415,'JSON required.');
  if(req.headers.origin && req.headers.origin!=='https://'+req.headers.host && !(process.env.VERCEL!=='1' && /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(req.headers.origin) && req.headers.origin==='http://'+req.headers.host)) return reject(403,'Invalid origin.');
  if(Number(req.headers['content-length'])>16000)return reject(413,'Message too long.');
  const body=req.body||{};
  const valid=(key,min,max)=>typeof body[key]==='string' && body[key].trim().length>=min && body[key].length<=max;
  if(body.website || !valid('name',2,80) || !valid('email',5,254) || !valid('subject',1,120) ||
    !valid('message',10,3000) || /[\r\n]/.test(body.name+body.subject+body.email) ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email))
    return reject(400,'Check your name, email, subject and message.');
  // Best-effort per-instance throttle. The recipient never comes from the request.
  const ip=req.headers['x-vercel-forwarded-for'] || req.socket?.remoteAddress || 'unknown';
  const now=Date.now();
  for(const [key,entry] of recent)if(entry.until<=now)recent.delete(key);
  const entry=recent.get(ip)||{count:0,until:now+60000};
  recent.set(ip,entry);
  if(++entry.count>3)return reject(429,'Please wait a minute before trying again.');
  // Only the website's fixed recipient is used by the browser. Never accept
  // provider control fields, redirects or templates from the form.
  return res.status(200).json({
    validated:true,
    fields:{
      name:body.name.trim(),
      email:body.email.trim(),
      _subject:'Portfolio | '+body.subject.trim(),
      message:body.message.trim()
    }
  });
};
