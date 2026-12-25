"use client";

import { useId, useState } from "react";
import { inspectDemoUrl, receiptItems, receiptTotal, type UrlDemoResult } from "@/content/demo-utils";

const rupees = (value: number) => `Rs. ${value.toLocaleString("en-PK")}`;

export function ReceiptDemo() {
  const [quantities, setQuantities] = useState([1,1,0]);
  const change = (index: number, delta: number) => setQuantities(previous => previous.map((value,i) => i === index ? Math.max(0,Math.min(99,value+delta)) : value));
  return <div className="mini-demo receipt-demo" aria-label="Interactive sample receipt">
    <div className="demo-heading"><div><p className="kicker">INTERACTIVE POS DEMO</p><h3>Build a receipt.</h3></div><button className="demo-reset" type="button" onClick={()=>setQuantities([1,1,0])}>Reset</button></div>
    <p className="demo-note">Adjust quantities to calculate a sample checkout total in real time.</p>
    <div className="receipt-lines">{receiptItems.map((item,index)=><div className="receipt-line" key={item.name}><div><strong>{item.name}</strong><small>{rupees(item.price)} each</small></div><div className="quantity-stepper"><button type="button" aria-label={`Decrease ${item.name} quantity`} disabled={quantities[index]===0} onClick={()=>change(index,-1)}>−</button><output aria-label={`${item.name} quantity`}>{quantities[index]}</output><button type="button" aria-label={`Increase ${item.name} quantity`} disabled={quantities[index]===99} onClick={()=>change(index,1)}>+</button></div><b>{rupees(item.price*quantities[index])}</b></div>)}</div>
    <div className="receipt-total" aria-live="polite"><div><span>Receipt total</span><small>{quantities.reduce((a,b)=>a+b,0)} items selected</small></div><strong>{rupees(receiptTotal(quantities))}</strong></div>
    <p className="demo-disclaimer">Sample prices and quantities only. No transaction is recorded.</p>
  </div>;
}

export function PhishingDemo() {
  const id=useId();
  const [url,setUrl]=useState("https://example.com");
  const [result,setResult]=useState<UrlDemoResult|null>(null);
  function sample(value: string) { setUrl(value); setResult(null); }
  return <div className="mini-demo url-demo" aria-label="Interactive URL format example">
    <div className="demo-heading"><div><p className="kicker">INTERACTIVE URL DEMO</p><h3>Explore a URL.</h3></div></div>
    <p className="demo-note">Try a local format check and see what the interface communicates back.</p>
    <form onSubmit={event=>{event.preventDefault();setResult(inspectDemoUrl(url));}}><label htmlFor={id}>URL to inspect</label><div className="url-input-row"><input id={id} type="text" inputMode="url" autoComplete="off" value={url} onChange={e=>{setUrl(e.target.value);setResult(null);}} required placeholder="https://example.com"/><button type="submit">Check URL</button></div></form>
    <div className="demo-examples"><button type="button" onClick={()=>sample("https://example.com")}>HTTPS example</button><button type="button" onClick={()=>sample("http://192.0.2.1")}>IP address example</button></div>
    {result && <div className="url-result" aria-live="polite"><strong>{result.heading}</strong><p>{result.detail}</p>{result.observations.length>0&&<ul>{result.observations.map(item=><li key={item}>{item}</li>)}</ul>}</div>}
    <p className="demo-disclaimer">Illustrative format analysis only. Not a live security scan or a safety verdict.</p>
  </div>;
}
