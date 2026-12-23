const {test}=require('node:test');
const assert=require('node:assert/strict');
const handler=require('../api/contact');
const body={name:'Test User',email:'user@example.org',subject:'Enquiry',message:'This is a test message.'};
const call=async(changes={},method='POST',address='test')=>{
 const req={method,headers:{'content-type':'application/json','x-vercel-forwarded-for':address},body:{...body,...changes}};
 const res={setHeader(){},status(code){this.code=code;return this},json(data){this.data=data}};
 await handler(req,res);
 return res;
};
test('reject invalid submissions before forwarding',async()=>{
 assert.equal((await call({},'GET')).code,405);
 for(const change of [{website:'spam'},{email:'bad'},{subject:'hello\nheader'},{message:'short'},{name:null}])
  assert.equal((await call(change)).code,400);
});
test('validation returns only permitted fields and does not report delivery',async()=>{
 const result=await call({_next:'untrusted',_subject:'untrusted',_cc:'untrusted'});
 assert.equal(result.code,200);
 assert.deepEqual(result.data,{validated:true,fields:{
   name:body.name,email:body.email,
   _subject:'Portfolio | Enquiry',message:body.message
 }});
});
test('throttle the fourth validation within one minute',async()=>{
 for(let i=0;i<3;i++)assert.equal((await call({},'POST','throttle')).code,200);
 assert.equal((await call({},'POST','throttle')).code,429);
});
