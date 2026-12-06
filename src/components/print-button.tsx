"use client";
export default function PrintButton(){return <button type="button" className="print:hidden rounded-lg border px-4 py-3" onClick={()=>window.print()}>Print / Save as PDF</button>;}
