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
test('provider failure, confirmed acceptance and throttling',async t=>{
 const mock=t.mock.method(global,'fetch',async()=>({ok:true,json:async()=>({success:'false'})}));
 assert.equal((await call()).code,502);
 mock.mock.mockImplementation(async()=>{throw Error()});
 assert.equal((await call()).code,503);
 mock.mock.mockImplementation(async()=>({ok:true,json:async()=>({success:'true'})}));
 assert.equal((await call()).data.ok,true);
 assert.equal((await call()).code,429);
 assert.equal(mock.mock.callCount(),3);
});
