import{c as i,r as l,j as e,w as d,I as L,B as b}from"./index-CvFz06ig.js";/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const S=i("ChevronLeft",[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]);/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const P=i("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const z=i("ChevronsLeft",[["path",{d:"m11 17-5-5 5-5",key:"13zhaf"}],["path",{d:"m18 17-5-5 5-5",key:"h8a8et"}]]);/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const B=i("ChevronsRight",[["path",{d:"m6 17 5-5-5-5",key:"xnjwq"}],["path",{d:"m13 17 5-5-5-5",key:"17xmmf"}]]);/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const M=i("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]),v=l.forwardRef(({className:t,...s},a)=>e.jsx("div",{className:"relative w-full overflow-auto",children:e.jsx("table",{ref:a,className:d("w-full caption-bottom text-sm",t),...s})}));v.displayName="Table";const y=l.forwardRef(({className:t,...s},a)=>e.jsx("thead",{ref:a,className:d("[&_tr]:border-b",t),...s}));y.displayName="TableHeader";const w=l.forwardRef(({className:t,...s},a)=>e.jsx("tbody",{ref:a,className:d("[&_tr:last-child]:border-0",t),...s}));w.displayName="TableBody";const q=l.forwardRef(({className:t,...s},a)=>e.jsx("tfoot",{ref:a,className:d("border-t bg-muted/50 font-medium [&>tr]:last:border-b-0",t),...s}));q.displayName="TableFooter";const j=l.forwardRef(({className:t,...s},a)=>e.jsx("tr",{ref:a,className:d("border-b transition-colors data-[state=selected]:bg-muted hover:bg-muted/50",t),...s}));j.displayName="TableRow";const T=l.forwardRef(({className:t,...s},a)=>e.jsx("th",{ref:a,className:d("h-12 px-4 text-left align-middle font-medium text-muted-foreground [&:has([role=checkbox])]:pr-0",t),...s}));T.displayName="TableHead";const u=l.forwardRef(({className:t,...s},a)=>e.jsx("td",{ref:a,className:d("p-4 align-middle [&:has([role=checkbox])]:pr-0",t),...s}));u.displayName="TableCell";const D=l.forwardRef(({className:t,...s},a)=>e.jsx("caption",{ref:a,className:d("mt-4 text-sm text-muted-foreground",t),...s}));D.displayName="TableCaption";function I({data:t,columns:s,onRowClick:a,searchPlaceholder:C="Buscar...",emptyMessage:k="Nenhum registro encontrado."}){const[N,R]=l.useState(""),[n,c]=l.useState(1),h=10,m=t.filter(r=>Object.values(r).some(p=>String(p).toLowerCase().includes(N.toLowerCase()))),o=Math.ceil(m.length/h),x=(n-1)*h,g=m.slice(x,x+h);return e.jsxs("div",{className:"space-y-4",children:[e.jsx("div",{className:"flex items-center gap-2",children:e.jsxs("div",{className:"relative flex-1",children:[e.jsx(M,{className:"absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"}),e.jsx(L,{placeholder:C,value:N,onChange:r=>{R(r.target.value),c(1)},className:"pl-9"})]})}),e.jsx("div",{className:"rounded-md border shadow-sm",children:e.jsxs(v,{children:[e.jsx(y,{children:e.jsx(j,{className:"bg-muted/50",children:s.map(r=>e.jsx(T,{className:"font-semibold",children:r.header},r.key))})}),e.jsx(w,{children:g.length===0?e.jsx(j,{children:e.jsx(u,{colSpan:s.length,className:"h-24 text-center text-muted-foreground",children:k})}):g.map((r,p)=>e.jsx(j,{onClick:()=>a==null?void 0:a(r),className:a?"cursor-pointer hover:bg-muted/50":"",children:s.map(f=>e.jsx(u,{children:f.render?f.render(r):r[f.key]},f.key))},p))})]})}),o>1&&e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("p",{className:"text-sm text-muted-foreground",children:["Mostrando ",x+1," a ",Math.min(x+h,m.length)," de"," ",m.length," resultados"]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx(b,{variant:"outline",size:"icon",onClick:()=>c(1),disabled:n===1,children:e.jsx(z,{className:"h-4 w-4"})}),e.jsx(b,{variant:"outline",size:"icon",onClick:()=>c(r=>Math.max(1,r-1)),disabled:n===1,children:e.jsx(S,{className:"h-4 w-4"})}),e.jsxs("span",{className:"text-sm",children:["Página ",n," de ",o]}),e.jsx(b,{variant:"outline",size:"icon",onClick:()=>c(r=>Math.min(o,r+1)),disabled:n===o,children:e.jsx(P,{className:"h-4 w-4"})}),e.jsx(b,{variant:"outline",size:"icon",onClick:()=>c(o),disabled:n===o,children:e.jsx(B,{className:"h-4 w-4"})})]})]})]})}export{P as C,I as D,S as a};
