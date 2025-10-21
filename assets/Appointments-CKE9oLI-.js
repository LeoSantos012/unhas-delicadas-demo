import{c as gn,r as p,j as t,w as ce,x as bn,i as _t,t as Pt,B as Y,X as vt,y as Ye,I as de,o as Mt,q as Ce,z as Ve,s as oe,A as ht,D as kt,E as yn,R as jn,F as wn,G as Dn,H as St,P as Ot,J as Me,K as Ft,L as At,N as Cn,O as Nn,Q as _n,T as Pn,V as Mn,W as kn,Y as Sn,Z as On,_ as Fn,h as An,C as Rn,v as We,$ as Tn,p as pt,k as Wn,a0 as $n,m as En}from"./index-CvFz06ig.js";import{B as ke}from"./badge-C3A55nmY.js";import{C as Ln,a as In,D as zn}from"./DataTable-z2NPGsen.js";import{D as Rt,b as Tt,c as Wt,d as $t,e as Et,f as Lt}from"./dialog-CiRVJIze.js";import{F as It,a as E,b as L,c as I,d as z,e as B}from"./form-CApha7de.js";import{S as re,a as se,b as ie,c as le,d as R}from"./select-DBZWIxbF.js";import{T as Bn}from"./tag-Bf-40fGf.js";import{P as Je}from"./plus-Dfp0-4oE.js";import{A as Yn,a as Vn,b as Hn,c as qn,d as Un,e as Xn,f as Kn,g as Qn}from"./alert-dialog-Dr8SNI3D.js";import{T as Gn}from"./textarea-Exml7kTY.js";import{t as A,c as be,s as Le,a as Se,g as xt,m as Zn,b as Jn,d as He,e as Ne,f as _e,h as ea,i as ta,j as ee,k as te,l as na,n as nt,o as aa,p as oa,q as zt}from"./format-DrCsLDSR.js";import{C as ra}from"./checkbox-Br0vcXAT.js";import{S as sa}from"./square-pen-EmYUAAZF.js";import{T as ia}from"./trash-2-BGJHKTxJ.js";import"./index-DPMRfebZ.js";/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bt=gn("Printer",[["path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2",key:"143wyd"}],["path",{d:"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6",key:"1itne7"}],["rect",{x:"6",y:"14",width:"12",height:"8",rx:"1",key:"1ue0tg"}]]),la=bn("relative w-full rounded-lg border p-4 [&>svg~*]:pl-7 [&>svg+div]:translate-y-[-3px] [&>svg]:absolute [&>svg]:left-4 [&>svg]:top-4 [&>svg]:text-foreground",{variants:{variant:{default:"bg-background text-foreground",destructive:"border-destructive/50 text-destructive dark:border-destructive [&>svg]:text-destructive"}},defaultVariants:{variant:"default"}}),Yt=p.forwardRef(({className:e,variant:a,...n},o)=>t.jsx("div",{ref:o,role:"alert",className:ce(la({variant:a}),e),...n}));Yt.displayName="Alert";const da=p.forwardRef(({className:e,...a},n)=>t.jsx("h5",{ref:n,className:ce("mb-1 font-medium leading-none tracking-tight",e),...a}));da.displayName="AlertTitle";const Vt=p.forwardRef(({className:e,...a},n)=>t.jsx("div",{ref:n,className:ce("text-sm [&_p]:leading-relaxed",e),...a}));Vt.displayName="AlertDescription";const ca=Mt({discount:Ve().min(0).max(100),paymentMethod:oe().min(1,"Forma de pagamento é obrigatória"),cardBrand:oe().optional(),installments:Ve().min(1).optional(),installmentFee:Ve().min(0).optional()}),Pe=[{id:"1",name:"Maria Santos"},{id:"2",name:"João Pedro"},{id:"3",name:"Paula Costa"},{id:"4",name:"Rita Moura"}],$e=[{id:"1",name:"Corte Feminino",price:80,commissionType:"percentage",commissionValue:30},{id:"2",name:"Corte Masculino",price:50,commissionType:"percentage",commissionValue:30},{id:"3",name:"Manicure",price:40,commissionType:"percentage",commissionValue:25},{id:"4",name:"Pedicure",price:45,commissionType:"percentage",commissionValue:25},{id:"5",name:"Massagem",price:120,commissionType:"fixed",commissionValue:40},{id:"6",name:"Escova",price:60,commissionType:"percentage",commissionValue:30}],gt=[{id:"1",name:"Shampoo Premium",price:45},{id:"2",name:"Condicionador",price:40},{id:"3",name:"Máscara Capilar",price:55},{id:"4",name:"Esmalte",price:15}],ua=[{id:"1",name:"Promoção Primavera 2025",description:"Desconto de 20% em todos os serviços",type:"discount",discount:"20%",startDate:"2025-10-01",endDate:"2025-12-31",status:"active"},{id:"2",name:"Campanha Clientes VIP",description:"Ganhe 10% de desconto na próxima visita",type:"campaign",discount:"10%",startDate:"2025-10-01",endDate:"2025-11-30",status:"active"}];function fa({open:e,onOpenChange:a,appointment:n}){var pe;const[o,r]=p.useState([]),[s,i]=p.useState([]),[l,c]=p.useState(""),[u,f]=p.useState([]),[v,h]=p.useState(""),[x,j]=p.useState(1),[b,C]=p.useState(""),P=ua.filter(m=>{if(m.status!=="active")return!1;const D=new Date,_=new Date(m.startDate),ae=new Date(m.endDate);return D>=_&&D<=ae}),M=m=>{if(C(m),m&&m!=="none"){const D=P.find(_=>_.id===m);if(D&&D.discount){const _=parseInt(D.discount.replace("%",""));O.setValue("discount",_)}}else O.setValue("discount",0)},O=_t({resolver:Pt(ca),defaultValues:{discount:0,paymentMethod:"",cardBrand:"",installments:1,installmentFee:0}});p.useEffect(()=>{if(e&&n){const m=$e.find(D=>D.name===n.service);if(m){const D={id:m.id,name:m.name,price:n.price||m.price,professionals:n.professionals};r([D])}i([]),O.reset({discount:0,paymentMethod:"",cardBrand:"",installments:1,installmentFee:0})}},[e,n,O]);const fe=()=>{if(!l||u.length===0){Ce.error("Selecione um serviço e pelo menos um profissional");return}const m=$e.find(D=>D.id===l);m&&(r([...o,{id:m.id,name:m.name,price:m.price,professionals:u}]),c(""),f([]))},me=m=>{r(o.filter((D,_)=>_!==m))},Z=()=>{if(!v||x<1){Ce.error("Selecione um produto e quantidade válida");return}const m=gt.find(D=>D.id===v);if(m){const D=s.find(_=>_.id===m.id);i(D?s.map(_=>_.id===m.id?{..._,quantity:_.quantity+x}:_):[...s,{id:m.id,name:m.name,price:m.price,quantity:x}]),h(""),j(1)}},he=m=>{i(s.filter((D,_)=>_!==m))},je=m=>{u.includes(m)?f(u.filter(D=>D!==m)):f([...u,m])},ve=o.reduce((m,D)=>m+D.price,0),d=s.reduce((m,D)=>m+D.price*D.quantity,0),N=ve+d,k=O.watch("discount")||0,T=O.watch("paymentMethod"),F=O.watch("installments")||1,U=O.watch("installmentFee")||0;let ne=N-N*k/100;T==="credit"&&F>1&&(ne=ne+ne*U/100);const g=ne,y=m=>{switch(m){case"scheduled":return"Agendado";case"confirmed":return"Confirmado";case"completed":return"Concluído";case"cancelled":return"Cancelado";default:return m}},we=()=>{if(!n)return;n.professionals.map(X=>{var K;return(K=Pe.find(ge=>ge.id===X))==null?void 0:K.name}).filter(Boolean).join(", ");const D=new Date(n.date).toLocaleDateString("pt-BR",{day:"2-digit",month:"2-digit",year:"numeric",weekday:"long"}),_=window.open("","_blank");if(!_){Ce.error("Não foi possível abrir a janela de impressão. Verifique se pop-ups não estão bloqueados.");return}const ae={cash:"Dinheiro",credit:"Cartão de Crédito",debit:"Cartão de Débito",pix:"PIX"},W={visa:"Visa",mastercard:"Mastercard",elo:"Elo",amex:"American Express",hipercard:"Hipercard"},$=O.getValues(),xe=`
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <title>Comanda - ${n.client}</title>
          <style>
            * {
              margin: 0;
              padding: 0;
              box-sizing: border-box;
            }
            
            body {
              font-family: Arial, sans-serif;
              padding: 20px;
              max-width: 800px;
              margin: 0 auto;
              line-height: 1.6;
            }
            
            .header {
              text-align: center;
              margin-bottom: 30px;
              padding-bottom: 20px;
              border-bottom: 3px solid #e63888;
            }
            
            .header h1 {
              color: #e63888;
              font-size: 28px;
              margin-bottom: 10px;
            }
            
            .header p {
              color: #666;
              font-size: 14px;
            }
            
            .section {
              margin-bottom: 25px;
            }
            
            .section-title {
              background-color: #e63888;
              color: white;
              padding: 8px 12px;
              font-size: 16px;
              font-weight: bold;
              margin-bottom: 12px;
              border-radius: 4px;
            }
            
            .info-grid {
              display: grid;
              grid-template-columns: repeat(2, 1fr);
              gap: 15px;
              margin-bottom: 15px;
            }
            
            .info-item {
              padding: 10px;
              background-color: #f8f9fa;
              border-left: 3px solid #e63888;
              border-radius: 4px;
            }
            
            .info-label {
              font-size: 12px;
              color: #666;
              text-transform: uppercase;
              margin-bottom: 4px;
              font-weight: 600;
            }
            
            .info-value {
              font-size: 16px;
              color: #333;
              font-weight: 500;
            }
            
            .full-width {
              grid-column: 1 / -1;
            }
            
            .status-badge {
              display: inline-block;
              padding: 4px 12px;
              border-radius: 12px;
              font-size: 14px;
              font-weight: 600;
            }
            
            .status-scheduled {
              background-color: #fef3c7;
              color: #92400e;
            }
            
            .status-confirmed {
              background-color: #dbeafe;
              color: #1e40af;
            }
            
            .status-completed {
              background-color: #d1fae5;
              color: #065f46;
            }
            
            .status-cancelled {
              background-color: #fee2e2;
              color: #991b1b;
            }
            
            .footer {
              margin-top: 40px;
              padding-top: 20px;
              border-top: 2px dashed #ccc;
              text-align: center;
              color: #666;
              font-size: 12px;
            }
            
            .price-highlight {
              font-size: 24px;
              color: #e63888;
              font-weight: bold;
            }
            
            .notes-box {
              background-color: #fffbeb;
              border: 1px solid #fbbf24;
              padding: 12px;
              border-radius: 4px;
              font-size: 14px;
              color: #78350f;
            }

            .service-item, .product-item {
              padding: 8px;
              background-color: #f8f9fa;
              border-radius: 4px;
              margin-bottom: 8px;
              display: flex;
              justify-content: space-between;
              align-items: center;
            }

            .totals-box {
              background-color: #f8f9fa;
              padding: 15px;
              border-radius: 4px;
              border: 2px solid #e63888;
            }

            .total-line {
              display: flex;
              justify-content: space-between;
              padding: 5px 0;
              font-size: 14px;
            }

            .total-line.final {
              font-size: 20px;
              font-weight: bold;
              color: #e63888;
              border-top: 2px solid #e63888;
              padding-top: 10px;
              margin-top: 10px;
            }
            
            @media print {
              body {
                padding: 10px;
              }
              
              .no-print {
                display: none;
              }
            }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>🌸 Studio Unhas Delicadas 🌸</h1>
            <p>Michele Fonseca e Equipe</p>
            <p style="margin-top: 10px; font-size: 16px; font-weight: 600;">COMANDA DE ATENDIMENTO</p>
          </div>

          <div class="section">
            <div class="section-title">Informações do Cliente</div>
            <div class="info-grid">
              <div class="info-item">
                <div class="info-label">Cliente</div>
                <div class="info-value">${n.client}</div>
              </div>
              ${n.clientPhone?`
                <div class="info-item">
                  <div class="info-label">Telefone</div>
                  <div class="info-value">${n.clientPhone}</div>
                </div>
              `:""}
            </div>
          </div>

          <div class="section">
            <div class="section-title">Detalhes do Agendamento</div>
            <div class="info-grid">
              <div class="info-item">
                <div class="info-label">Data</div>
                <div class="info-value">${D}</div>
              </div>
              <div class="info-item">
                <div class="info-label">Horário</div>
                <div class="info-value">${n.time}</div>
              </div>
              ${n.duration?`
                <div class="info-item">
                  <div class="info-label">Duração</div>
                  <div class="info-value">${n.duration} minutos</div>
                </div>
              `:""}
              <div class="info-item">
                <div class="info-label">Status</div>
                <div class="info-value">
                  <span class="status-badge status-${n.status}">
                    ${y(n.status)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div class="section">
            <div class="section-title">Serviços Realizados</div>
            ${o.length>0?o.map(X=>`
              <div class="service-item">
                <div>
                  <strong>${X.name}</strong>
                  <div style="font-size: 12px; color: #666;">
                    Profissionais: ${X.professionals.map(K=>{var ge;return(ge=Pe.find(xn=>xn.id===K))==null?void 0:ge.name}).join(", ")}
                  </div>
                </div>
                <div style="font-weight: bold;">R$ ${X.price.toFixed(2)}</div>
              </div>
            `).join(""):`
              <div class="info-item">
                <div class="info-value">${n.service}</div>
                <div style="font-weight: bold;">R$ ${(n.price||0).toFixed(2)}</div>
              </div>
            `}
          </div>

          ${s.length>0?`
            <div class="section">
              <div class="section-title">Produtos Adquiridos</div>
              ${s.map(X=>`
                <div class="product-item">
                  <div>
                    <strong>${X.name}</strong>
                    <div style="font-size: 12px; color: #666;">Quantidade: ${X.quantity}</div>
                  </div>
                  <div style="font-weight: bold;">R$ ${(X.price*X.quantity).toFixed(2)}</div>
                </div>
              `).join("")}
            </div>
          `:""}

          <div class="section">
            <div class="section-title">Resumo Financeiro</div>
            <div class="totals-box">
              <div class="total-line">
                <span>Subtotal Serviços:</span>
                <span>R$ ${ve.toFixed(2)}</span>
              </div>
              ${s.length>0?`
                <div class="total-line">
                  <span>Subtotal Produtos:</span>
                  <span>R$ ${d.toFixed(2)}</span>
                </div>
              `:""}
              <div class="total-line">
                <span>Subtotal:</span>
                <span>R$ ${N.toFixed(2)}</span>
              </div>
              ${k>0?`
                <div class="total-line" style="color: #dc2626;">
                  <span>Desconto (${k}%):</span>
                  <span>- R$ ${(N*k/100).toFixed(2)}</span>
                </div>
              `:""}
              ${T==="credit"&&F>1&&U>0?`
                <div class="total-line" style="color: #e63888;">
                  <span>Acréscimo Parcelamento (${U}%):</span>
                  <span>+ R$ ${((N-N*k/100)*U/100).toFixed(2)}</span>
                </div>
              `:""}
              <div class="total-line final">
                <span>TOTAL:</span>
                <span>R$ ${g.toFixed(2)}</span>
              </div>
            </div>
          </div>

          ${$.paymentMethod?`
            <div class="section">
              <div class="section-title">Forma de Pagamento</div>
              <div class="info-grid">
                <div class="info-item">
                  <div class="info-label">Método</div>
                  <div class="info-value">${ae[$.paymentMethod]||$.paymentMethod}</div>
                </div>
                ${$.cardBrand?`
                  <div class="info-item">
                    <div class="info-label">Bandeira</div>
                    <div class="info-value">${W[$.cardBrand]||$.cardBrand}</div>
                  </div>
                `:""}
                ${$.paymentMethod==="credit"&&F>1?`
                  <div class="info-item">
                    <div class="info-label">Parcelamento</div>
                    <div class="info-value">${F}x de R$ ${(g/F).toFixed(2)}</div>
                  </div>
                `:""}
              </div>
            </div>
          `:""}

          ${n.notes?`
            <div class="section">
              <div class="section-title">Observações</div>
              <div class="notes-box">
                ${n.notes}
              </div>
            </div>
          `:""}

          <div class="footer">
            <p><strong>Studio Unhas Delicadas - Michele Fonseca e Equipe</strong></p>
            <p>Comanda impressa em ${new Date().toLocaleDateString("pt-BR")} às ${new Date().toLocaleTimeString("pt-BR")}</p>
            <p style="margin-top: 10px;">Obrigado pela preferência! 💅</p>
          </div>
        </body>
      </html>
    `;_.document.write(xe),_.document.close(),_.onload=()=>{_.focus(),_.print()}},De=m=>{if(o.length===0){Ce.error("Adicione pelo menos um serviço");return}const D=[];o.forEach(W=>{const $=$e.find(xe=>xe.id===W.id);W.professionals.forEach(xe=>{const X=Pe.find(K=>K.id===xe);if($&&X){let K=0;$.commissionType==="percentage"?K=W.price*$.commissionValue/100:K=$.commissionValue;const ge=W.professionals.length;K=K/ge,D.push({professionalId:xe,professionalName:X.name,serviceName:W.name,servicePrice:W.price,commissionAmount:K})}})});const _=D.map((W,$)=>({id:`commission-${Date.now()}-${$}`,description:`Comissão - ${W.serviceName}`,supplier:W.professionalName,category:"Comissão",dueDate:new Date().toISOString().split("T")[0],amount:W.commissionAmount,status:"pending",paymentMethod:null,notes:`Cliente: ${n==null?void 0:n.client}
Serviço: ${W.serviceName}
Valor do Serviço: R$ ${W.servicePrice.toFixed(2)}`}));console.log("Checkout:",{appointment:n,services:o,products:s,...m,subtotal:N,total:g,commissions:D,accountsPayable:_});const ae=D.reduce((W,$)=>W+$.commissionAmount,0);Ce.success(`Atendimento finalizado com sucesso!
Total: R$ ${g.toFixed(2)}
Comissões geradas: R$ ${ae.toFixed(2)} (${D.length} conta${D.length>1?"s":""} a pagar)`,{duration:5e3}),a(!1),r([]),i([]),O.reset()};return n?t.jsx(Rt,{open:e,onOpenChange:a,children:t.jsxs(Tt,{className:"max-w-3xl max-h-[90vh] overflow-y-auto",children:[t.jsxs(Wt,{children:[t.jsx($t,{children:"Finalizar Atendimento"}),t.jsxs(Et,{children:["Cliente: ",n.client," • ",new Date(n.date).toLocaleDateString("pt-BR")," às"," ",n.time]})]}),P.length>0&&t.jsxs("div",{className:"space-y-3",children:[t.jsxs("div",{className:"flex items-center gap-2",children:[t.jsx(Bn,{className:"h-5 w-5 text-primary"}),t.jsx("h3",{className:"font-semibold",children:"Promoção/Campanha"})]}),t.jsxs(re,{value:b,onValueChange:M,children:[t.jsx(se,{children:t.jsx(ie,{placeholder:"Selecione uma promoção (opcional)"})}),t.jsxs(le,{children:[t.jsx(R,{value:"none",children:"Nenhuma promoção"}),P.map(m=>t.jsx(R,{value:m.id,children:t.jsxs("div",{className:"flex items-center justify-between gap-3",children:[t.jsx("span",{children:m.name}),m.discount&&t.jsx(ke,{variant:"secondary",className:"ml-2",children:m.discount})]})},m.id))]})]}),b&&b!=="none"&&t.jsx(Yt,{className:"border-success/50 bg-success/5",children:t.jsxs(Vt,{className:"text-sm text-success",children:["✓ Promoção aplicada: ",(pe=P.find(m=>m.id===b))==null?void 0:pe.description]})})]}),t.jsxs("div",{className:"space-y-6",children:[t.jsxs("div",{className:"space-y-4",children:[t.jsx("h3",{className:"font-semibold",children:"Serviços Realizados"}),t.jsxs("div",{className:"space-y-3",children:[t.jsxs("div",{className:"grid grid-cols-2 gap-3",children:[t.jsxs(re,{value:l,onValueChange:c,children:[t.jsx(se,{children:t.jsx(ie,{placeholder:"Selecione um serviço"})}),t.jsx(le,{children:$e.map(m=>t.jsxs(R,{value:m.id,children:[m.name," - R$ ",m.price.toFixed(2)]},m.id))})]}),t.jsxs(Y,{type:"button",variant:"outline",onClick:fe,disabled:!l||u.length===0,children:[t.jsx(Je,{className:"h-4 w-4 mr-2"}),"Adicionar Serviço"]})]}),l&&t.jsxs("div",{className:"space-y-2",children:[t.jsx("p",{className:"text-sm text-muted-foreground",children:"Selecione os profissionais (pode selecionar múltiplos):"}),t.jsx("div",{className:"flex flex-wrap gap-2",children:Pe.map(m=>t.jsx(ke,{variant:u.includes(m.id)?"default":"outline",className:"cursor-pointer",onClick:()=>je(m.id),children:m.name},m.id))})]})]}),o.length>0&&t.jsx("div",{className:"space-y-2",children:o.map((m,D)=>t.jsxs("div",{className:"flex items-start justify-between p-3 border rounded-lg",children:[t.jsxs("div",{className:"flex-1",children:[t.jsx("p",{className:"font-medium",children:m.name}),t.jsxs("p",{className:"text-sm text-muted-foreground",children:["Profissionais:"," ",m.professionals.map(_=>{var ae;return(ae=Pe.find(W=>W.id===_))==null?void 0:ae.name}).join(", ")]}),t.jsxs("p",{className:"text-sm font-medium mt-1",children:["R$ ",m.price.toFixed(2)]})]}),t.jsx(Y,{type:"button",variant:"ghost",size:"icon",onClick:()=>me(D),children:t.jsx(vt,{className:"h-4 w-4"})})]},D))})]}),t.jsx(Ye,{}),t.jsxs("div",{className:"space-y-4",children:[t.jsx("h3",{className:"font-semibold",children:"Produtos Adquiridos"}),t.jsxs("div",{className:"grid grid-cols-3 gap-3",children:[t.jsxs(re,{value:v,onValueChange:h,children:[t.jsx(se,{children:t.jsx(ie,{placeholder:"Selecione um produto"})}),t.jsx(le,{children:gt.map(m=>t.jsxs(R,{value:m.id,children:[m.name," - R$ ",m.price.toFixed(2)]},m.id))})]}),t.jsx(de,{type:"number",min:"1",value:x,onChange:m=>j(parseInt(m.target.value)||1),placeholder:"Qtd"}),t.jsxs(Y,{type:"button",variant:"outline",onClick:Z,disabled:!v,children:[t.jsx(Je,{className:"h-4 w-4 mr-2"}),"Adicionar"]})]}),s.length>0&&t.jsx("div",{className:"space-y-2",children:s.map((m,D)=>t.jsxs("div",{className:"flex items-center justify-between p-3 border rounded-lg",children:[t.jsxs("div",{className:"flex-1",children:[t.jsx("p",{className:"font-medium",children:m.name}),t.jsxs("p",{className:"text-sm text-muted-foreground",children:["Quantidade: ",m.quantity]})]}),t.jsxs("div",{className:"flex items-center gap-3",children:[t.jsxs("p",{className:"font-medium",children:["R$ ",(m.price*m.quantity).toFixed(2)]}),t.jsx(Y,{type:"button",variant:"ghost",size:"icon",onClick:()=>he(D),children:t.jsx(vt,{className:"h-4 w-4"})})]})]},D))})]}),t.jsx(Ye,{}),t.jsx(It,{...O,children:t.jsxs("form",{onSubmit:O.handleSubmit(De),className:"space-y-4",children:[t.jsx("h3",{className:"font-semibold",children:"Pagamento"}),t.jsxs("div",{className:"grid grid-cols-2 gap-4",children:[t.jsx(E,{control:O.control,name:"discount",render:({field:m})=>t.jsxs(L,{children:[t.jsx(I,{children:"Desconto (%)"}),t.jsx(z,{children:t.jsx(de,{type:"number",min:"0",max:"100",...m,onChange:D=>m.onChange(parseFloat(D.target.value)||0)})}),t.jsx(B,{})]})}),t.jsx(E,{control:O.control,name:"paymentMethod",render:({field:m})=>t.jsxs(L,{children:[t.jsx(I,{children:"Forma de Pagamento"}),t.jsxs(re,{onValueChange:m.onChange,value:m.value,children:[t.jsx(z,{children:t.jsx(se,{children:t.jsx(ie,{placeholder:"Selecione"})})}),t.jsxs(le,{children:[t.jsx(R,{value:"cash",children:"Dinheiro"}),t.jsx(R,{value:"credit",children:"Cartão de Crédito"}),t.jsx(R,{value:"debit",children:"Cartão de Débito"}),t.jsx(R,{value:"pix",children:"PIX"})]})]}),t.jsx(B,{})]})})]}),(T==="credit"||T==="debit")&&t.jsx(E,{control:O.control,name:"cardBrand",render:({field:m})=>t.jsxs(L,{children:[t.jsx(I,{children:"Bandeira do Cartão"}),t.jsxs(re,{onValueChange:m.onChange,value:m.value,children:[t.jsx(z,{children:t.jsx(se,{children:t.jsx(ie,{placeholder:"Selecione a bandeira"})})}),t.jsxs(le,{children:[t.jsx(R,{value:"visa",children:"Visa"}),t.jsx(R,{value:"mastercard",children:"Mastercard"}),t.jsx(R,{value:"elo",children:"Elo"}),t.jsx(R,{value:"amex",children:"American Express"}),t.jsx(R,{value:"hipercard",children:"Hipercard"})]})]}),t.jsx(B,{})]})}),T==="credit"&&t.jsxs("div",{className:"grid grid-cols-2 gap-4",children:[t.jsx(E,{control:O.control,name:"installments",render:({field:m})=>{var D;return t.jsxs(L,{children:[t.jsx(I,{children:"Número de Parcelas"}),t.jsxs(re,{onValueChange:_=>m.onChange(parseInt(_)),value:(D=m.value)==null?void 0:D.toString(),children:[t.jsx(z,{children:t.jsx(se,{children:t.jsx(ie,{placeholder:"Selecione"})})}),t.jsx(le,{children:[1,2,3,4,5,6,7,8,9,10,11,12].map(_=>t.jsxs(R,{value:_.toString(),children:[_,"x"]},_))})]}),t.jsx(B,{})]})}}),t.jsx(E,{control:O.control,name:"installmentFee",render:({field:m})=>t.jsxs(L,{children:[t.jsx(I,{children:"Acréscimo (%)"}),t.jsx(z,{children:t.jsx(de,{type:"number",min:"0",max:"100",step:"0.01",...m,onChange:D=>m.onChange(parseFloat(D.target.value)||0)})}),t.jsx(B,{})]})})]}),t.jsxs("div",{className:"space-y-2 p-4 bg-muted rounded-lg",children:[t.jsxs("div",{className:"flex justify-between text-sm",children:[t.jsx("span",{children:"Serviços:"}),t.jsxs("span",{children:["R$ ",ve.toFixed(2)]})]}),t.jsxs("div",{className:"flex justify-between text-sm",children:[t.jsx("span",{children:"Produtos:"}),t.jsxs("span",{children:["R$ ",d.toFixed(2)]})]}),t.jsxs("div",{className:"flex justify-between text-sm",children:[t.jsx("span",{children:"Subtotal:"}),t.jsxs("span",{children:["R$ ",N.toFixed(2)]})]}),k>0&&t.jsxs("div",{className:"flex justify-between text-sm text-destructive",children:[t.jsxs("span",{children:["Desconto (",k,"%):"]}),t.jsxs("span",{children:["- R$ ",(N*k/100).toFixed(2)]})]}),T==="credit"&&F>1&&U>0&&t.jsxs("div",{className:"flex justify-between text-sm text-primary",children:[t.jsxs("span",{children:["Acréscimo Parcelamento (",U,"%):"]}),t.jsxs("span",{children:["+ R$ ",((N-N*k/100)*U/100).toFixed(2)]})]}),t.jsx(Ye,{}),t.jsxs("div",{className:"flex justify-between text-lg font-bold",children:[t.jsx("span",{children:"Total:"}),t.jsxs("span",{children:["R$ ",g.toFixed(2)]})]}),T==="credit"&&F>1&&t.jsxs("div",{className:"flex justify-between text-sm text-muted-foreground",children:[t.jsxs("span",{children:[F,"x de:"]}),t.jsxs("span",{children:["R$ ",(g/F).toFixed(2)]})]})]}),t.jsxs(Lt,{className:"flex-col sm:flex-row gap-2",children:[t.jsxs(Y,{type:"button",variant:"outline",onClick:we,className:"gap-2",children:[t.jsx(Bt,{className:"h-4 w-4"}),"Imprimir Comanda"]}),t.jsxs("div",{className:"flex gap-2 flex-1 justify-end",children:[t.jsx(Y,{type:"button",variant:"outline",onClick:()=>a(!1),children:"Cancelar"}),t.jsx(Y,{type:"submit",children:"Finalizar Atendimento"})]})]})]})})]})]})}):null}function V(e,a){const n=A(e);return isNaN(a)?be(e,NaN):(a&&n.setDate(n.getDate()+a),n)}function Q(e,a){const n=A(e);if(isNaN(a))return be(e,NaN);if(!a)return n;const o=n.getDate(),r=be(e,n.getTime());r.setMonth(n.getMonth()+a+1,0);const s=r.getDate();return o>=s?r:(n.setFullYear(r.getFullYear(),r.getMonth(),o),n)}function et(e,a){const n=a*7;return V(e,n)}function ma(e,a){return Q(e,a*12)}function va(e){let a;return e.forEach(function(n){const o=A(n);(a===void 0||a<o||isNaN(Number(o)))&&(a=o)}),a||new Date(NaN)}function ha(e){let a;return e.forEach(n=>{const o=A(n);(!a||a>o||isNaN(+o))&&(a=o)}),a||new Date(NaN)}function H(e,a){const n=Le(e),o=Le(a);return+n==+o}function Oe(e,a){const n=A(e),o=A(a),r=n.getFullYear()-o.getFullYear(),s=n.getMonth()-o.getMonth();return r*12+s}function pa(e,a,n){const o=Se(e,n),r=Se(a,n),s=+o-xt(o),i=+r-xt(r);return Math.round((s-i)/Zn)}function at(e){const a=A(e),n=a.getMonth();return a.setFullYear(a.getFullYear(),n+1,0),a.setHours(23,59,59,999),a}function q(e){const a=A(e);return a.setDate(1),a.setHours(0,0,0,0),a}function ot(e,a){var l,c,u,f;const n=Jn(),o=(a==null?void 0:a.weekStartsOn)??((c=(l=a==null?void 0:a.locale)==null?void 0:l.options)==null?void 0:c.weekStartsOn)??n.weekStartsOn??((f=(u=n.locale)==null?void 0:u.options)==null?void 0:f.weekStartsOn)??0,r=A(e),s=r.getDay(),i=(s<o?-7:0)+6-(s-o);return r.setDate(r.getDate()+i),r.setHours(23,59,59,999),r}function Ht(e){return ot(e,{weekStartsOn:1})}function xa(e){const a=A(e),n=a.getFullYear(),o=a.getMonth(),r=be(e,0);return r.setFullYear(n,o+1,0),r.setHours(0,0,0,0),r.getDate()}function ga(e){return Math.trunc(+A(e)/1e3)}function ba(e){const a=A(e),n=a.getMonth();return a.setFullYear(a.getFullYear(),n+1,0),a.setHours(0,0,0,0),a}function ya(e,a){return pa(ba(e),q(e),a)+1}function tt(e,a){const n=A(e),o=A(a);return n.getTime()>o.getTime()}function qt(e,a){const n=A(e),o=A(a);return+n<+o}function rt(e,a){const n=A(e),o=A(a);return n.getFullYear()===o.getFullYear()&&n.getMonth()===o.getMonth()}function ja(e,a){const n=A(e),o=A(a);return n.getFullYear()===o.getFullYear()}function qe(e,a){return V(e,-a)}function Ue(e,a){const n=A(e),o=n.getFullYear(),r=n.getDate(),s=be(e,0);s.setFullYear(o,a,15),s.setHours(0,0,0,0);const i=xa(s);return n.setMonth(a,Math.min(r,i)),n}function bt(e,a){const n=A(e);return isNaN(+n)?be(e,NaN):(n.setFullYear(a),n)}const wa={lessThanXSeconds:{one:"menos de um segundo",other:"menos de {{count}} segundos"},xSeconds:{one:"1 segundo",other:"{{count}} segundos"},halfAMinute:"meio minuto",lessThanXMinutes:{one:"menos de um minuto",other:"menos de {{count}} minutos"},xMinutes:{one:"1 minuto",other:"{{count}} minutos"},aboutXHours:{one:"cerca de 1 hora",other:"cerca de {{count}} horas"},xHours:{one:"1 hora",other:"{{count}} horas"},xDays:{one:"1 dia",other:"{{count}} dias"},aboutXWeeks:{one:"cerca de 1 semana",other:"cerca de {{count}} semanas"},xWeeks:{one:"1 semana",other:"{{count}} semanas"},aboutXMonths:{one:"cerca de 1 mês",other:"cerca de {{count}} meses"},xMonths:{one:"1 mês",other:"{{count}} meses"},aboutXYears:{one:"cerca de 1 ano",other:"cerca de {{count}} anos"},xYears:{one:"1 ano",other:"{{count}} anos"},overXYears:{one:"mais de 1 ano",other:"mais de {{count}} anos"},almostXYears:{one:"quase 1 ano",other:"quase {{count}} anos"}},Da=(e,a,n)=>{let o;const r=wa[e];return typeof r=="string"?o=r:a===1?o=r.one:o=r.other.replace("{{count}}",String(a)),n!=null&&n.addSuffix?n.comparison&&n.comparison>0?"em "+o:"há "+o:o},Ca={full:"EEEE, d 'de' MMMM 'de' y",long:"d 'de' MMMM 'de' y",medium:"d MMM y",short:"dd/MM/yyyy"},Na={full:"HH:mm:ss zzzz",long:"HH:mm:ss z",medium:"HH:mm:ss",short:"HH:mm"},_a={full:"{{date}} 'às' {{time}}",long:"{{date}} 'às' {{time}}",medium:"{{date}}, {{time}}",short:"{{date}}, {{time}}"},Pa={date:He({formats:Ca,defaultWidth:"full"}),time:He({formats:Na,defaultWidth:"full"}),dateTime:He({formats:_a,defaultWidth:"full"})},Ma={lastWeek:e=>{const a=e.getDay();return"'"+(a===0||a===6?"último":"última")+"' eeee 'às' p"},yesterday:"'ontem às' p",today:"'hoje às' p",tomorrow:"'amanhã às' p",nextWeek:"eeee 'às' p",other:"P"},ka=(e,a,n,o)=>{const r=Ma[e];return typeof r=="function"?r(a):r},Sa={narrow:["AC","DC"],abbreviated:["AC","DC"],wide:["antes de cristo","depois de cristo"]},Oa={narrow:["1","2","3","4"],abbreviated:["T1","T2","T3","T4"],wide:["1º trimestre","2º trimestre","3º trimestre","4º trimestre"]},Fa={narrow:["j","f","m","a","m","j","j","a","s","o","n","d"],abbreviated:["jan","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez"],wide:["janeiro","fevereiro","março","abril","maio","junho","julho","agosto","setembro","outubro","novembro","dezembro"]},Aa={narrow:["D","S","T","Q","Q","S","S"],short:["dom","seg","ter","qua","qui","sex","sab"],abbreviated:["domingo","segunda","terça","quarta","quinta","sexta","sábado"],wide:["domingo","segunda-feira","terça-feira","quarta-feira","quinta-feira","sexta-feira","sábado"]},Ra={narrow:{am:"a",pm:"p",midnight:"mn",noon:"md",morning:"manhã",afternoon:"tarde",evening:"tarde",night:"noite"},abbreviated:{am:"AM",pm:"PM",midnight:"meia-noite",noon:"meio-dia",morning:"manhã",afternoon:"tarde",evening:"tarde",night:"noite"},wide:{am:"a.m.",pm:"p.m.",midnight:"meia-noite",noon:"meio-dia",morning:"manhã",afternoon:"tarde",evening:"tarde",night:"noite"}},Ta={narrow:{am:"a",pm:"p",midnight:"mn",noon:"md",morning:"da manhã",afternoon:"da tarde",evening:"da tarde",night:"da noite"},abbreviated:{am:"AM",pm:"PM",midnight:"meia-noite",noon:"meio-dia",morning:"da manhã",afternoon:"da tarde",evening:"da tarde",night:"da noite"},wide:{am:"a.m.",pm:"p.m.",midnight:"meia-noite",noon:"meio-dia",morning:"da manhã",afternoon:"da tarde",evening:"da tarde",night:"da noite"}},Wa=(e,a)=>{const n=Number(e);return(a==null?void 0:a.unit)==="week"?n+"ª":n+"º"},$a={ordinalNumber:Wa,era:Ne({values:Sa,defaultWidth:"wide"}),quarter:Ne({values:Oa,defaultWidth:"wide",argumentCallback:e=>e-1}),month:Ne({values:Fa,defaultWidth:"wide"}),day:Ne({values:Aa,defaultWidth:"wide"}),dayPeriod:Ne({values:Ra,defaultWidth:"wide",formattingValues:Ta,defaultFormattingWidth:"wide"})},Ea=/^(\d+)[ºªo]?/i,La=/\d+/i,Ia={narrow:/^(ac|dc|a|d)/i,abbreviated:/^(a\.?\s?c\.?|d\.?\s?c\.?)/i,wide:/^(antes de cristo|depois de cristo)/i},za={any:[/^ac/i,/^dc/i],wide:[/^antes de cristo/i,/^depois de cristo/i]},Ba={narrow:/^[1234]/i,abbreviated:/^T[1234]/i,wide:/^[1234](º)? trimestre/i},Ya={any:[/1/i,/2/i,/3/i,/4/i]},Va={narrow:/^[jfmajsond]/i,abbreviated:/^(jan|fev|mar|abr|mai|jun|jul|ago|set|out|nov|dez)/i,wide:/^(janeiro|fevereiro|março|abril|maio|junho|julho|agosto|setembro|outubro|novembro|dezembro)/i},Ha={narrow:[/^j/i,/^f/i,/^m/i,/^a/i,/^m/i,/^j/i,/^j/i,/^a/i,/^s/i,/^o/i,/^n/i,/^d/i],any:[/^ja/i,/^fev/i,/^mar/i,/^abr/i,/^mai/i,/^jun/i,/^jul/i,/^ago/i,/^set/i,/^out/i,/^nov/i,/^dez/i]},qa={narrow:/^(dom|[23456]ª?|s[aá]b)/i,short:/^(dom|[23456]ª?|s[aá]b)/i,abbreviated:/^(dom|seg|ter|qua|qui|sex|s[aá]b)/i,wide:/^(domingo|(segunda|ter[cç]a|quarta|quinta|sexta)([- ]feira)?|s[aá]bado)/i},Ua={short:[/^d/i,/^2/i,/^3/i,/^4/i,/^5/i,/^6/i,/^s[aá]/i],narrow:[/^d/i,/^2/i,/^3/i,/^4/i,/^5/i,/^6/i,/^s[aá]/i],any:[/^d/i,/^seg/i,/^t/i,/^qua/i,/^qui/i,/^sex/i,/^s[aá]b/i]},Xa={narrow:/^(a|p|mn|md|(da) (manhã|tarde|noite))/i,any:/^([ap]\.?\s?m\.?|meia[-\s]noite|meio[-\s]dia|(da) (manhã|tarde|noite))/i},Ka={any:{am:/^a/i,pm:/^p/i,midnight:/^mn|^meia[-\s]noite/i,noon:/^md|^meio[-\s]dia/i,morning:/manhã/i,afternoon:/tarde/i,evening:/tarde/i,night:/noite/i}},Qa={ordinalNumber:ea({matchPattern:Ea,parsePattern:La,valueCallback:e=>parseInt(e,10)}),era:_e({matchPatterns:Ia,defaultMatchWidth:"wide",parsePatterns:za,defaultParseWidth:"any"}),quarter:_e({matchPatterns:Ba,defaultMatchWidth:"wide",parsePatterns:Ya,defaultParseWidth:"any",valueCallback:e=>e+1}),month:_e({matchPatterns:Va,defaultMatchWidth:"wide",parsePatterns:Ha,defaultParseWidth:"any"}),day:_e({matchPatterns:qa,defaultMatchWidth:"wide",parsePatterns:Ua,defaultParseWidth:"any"}),dayPeriod:_e({matchPatterns:Xa,defaultMatchWidth:"any",parsePatterns:Ka,defaultParseWidth:"any"})},yt={code:"pt-BR",formatDistance:Da,formatLong:Pa,formatRelative:ka,localize:$a,match:Qa,options:{weekStartsOn:0,firstWeekContainsDate:1}};var w=function(){return w=Object.assign||function(a){for(var n,o=1,r=arguments.length;o<r;o++){n=arguments[o];for(var s in n)Object.prototype.hasOwnProperty.call(n,s)&&(a[s]=n[s])}return a},w.apply(this,arguments)};function Ga(e,a){var n={};for(var o in e)Object.prototype.hasOwnProperty.call(e,o)&&a.indexOf(o)<0&&(n[o]=e[o]);if(e!=null&&typeof Object.getOwnPropertySymbols=="function")for(var r=0,o=Object.getOwnPropertySymbols(e);r<o.length;r++)a.indexOf(o[r])<0&&Object.prototype.propertyIsEnumerable.call(e,o[r])&&(n[o[r]]=e[o[r]]);return n}function Ut(e,a,n){for(var o=0,r=a.length,s;o<r;o++)(s||!(o in a))&&(s||(s=Array.prototype.slice.call(a,0,o)),s[o]=a[o]);return e.concat(s||Array.prototype.slice.call(a))}function Fe(e){return e.mode==="multiple"}function Ae(e){return e.mode==="range"}function ze(e){return e.mode==="single"}var Za={root:"rdp",multiple_months:"rdp-multiple_months",with_weeknumber:"rdp-with_weeknumber",vhidden:"rdp-vhidden",button_reset:"rdp-button_reset",button:"rdp-button",caption:"rdp-caption",caption_start:"rdp-caption_start",caption_end:"rdp-caption_end",caption_between:"rdp-caption_between",caption_label:"rdp-caption_label",caption_dropdowns:"rdp-caption_dropdowns",dropdown:"rdp-dropdown",dropdown_month:"rdp-dropdown_month",dropdown_year:"rdp-dropdown_year",dropdown_icon:"rdp-dropdown_icon",months:"rdp-months",month:"rdp-month",table:"rdp-table",tbody:"rdp-tbody",tfoot:"rdp-tfoot",head:"rdp-head",head_row:"rdp-head_row",head_cell:"rdp-head_cell",nav:"rdp-nav",nav_button:"rdp-nav_button",nav_button_previous:"rdp-nav_button_previous",nav_button_next:"rdp-nav_button_next",nav_icon:"rdp-nav_icon",row:"rdp-row",weeknumber:"rdp-weeknumber",cell:"rdp-cell",day:"rdp-day",day_today:"rdp-day_today",day_outside:"rdp-day_outside",day_selected:"rdp-day_selected",day_disabled:"rdp-day_disabled",day_hidden:"rdp-day_hidden",day_range_start:"rdp-day_range_start",day_range_end:"rdp-day_range_end",day_range_middle:"rdp-day_range_middle"};function Ja(e,a){return te(e,"LLLL y",a)}function eo(e,a){return te(e,"d",a)}function to(e,a){return te(e,"LLLL",a)}function no(e){return"".concat(e)}function ao(e,a){return te(e,"cccccc",a)}function oo(e,a){return te(e,"yyyy",a)}var ro=Object.freeze({__proto__:null,formatCaption:Ja,formatDay:eo,formatMonthCaption:to,formatWeekNumber:no,formatWeekdayName:ao,formatYearCaption:oo}),so=function(e,a,n){return te(e,"do MMMM (EEEE)",n)},io=function(){return"Month: "},lo=function(){return"Go to next month"},co=function(){return"Go to previous month"},uo=function(e,a){return te(e,"cccc",a)},fo=function(e){return"Week n. ".concat(e)},mo=function(){return"Year: "},vo=Object.freeze({__proto__:null,labelDay:so,labelMonthDropdown:io,labelNext:lo,labelPrevious:co,labelWeekNumber:fo,labelWeekday:uo,labelYearDropdown:mo});function ho(){var e="buttons",a=Za,n=ta,o={},r={},s=1,i={},l=new Date;return{captionLayout:e,classNames:a,formatters:ro,labels:vo,locale:n,modifiersClassNames:o,modifiers:r,numberOfMonths:s,styles:i,today:l,mode:"default"}}function po(e){var a=e.fromYear,n=e.toYear,o=e.fromMonth,r=e.toMonth,s=e.fromDate,i=e.toDate;return o?s=q(o):a&&(s=new Date(a,0,1)),r?i=at(r):n&&(i=new Date(n,11,31)),{fromDate:s?Le(s):void 0,toDate:i?Le(i):void 0}}var Xt=p.createContext(void 0);function xo(e){var a,n=e.initialProps,o=ho(),r=po(n),s=r.fromDate,i=r.toDate,l=(a=n.captionLayout)!==null&&a!==void 0?a:o.captionLayout;l!=="buttons"&&(!s||!i)&&(l="buttons");var c;(ze(n)||Fe(n)||Ae(n))&&(c=n.onSelect);var u=w(w(w({},o),n),{captionLayout:l,classNames:w(w({},o.classNames),n.classNames),components:w({},n.components),formatters:w(w({},o.formatters),n.formatters),fromDate:s,labels:w(w({},o.labels),n.labels),mode:n.mode||o.mode,modifiers:w(w({},o.modifiers),n.modifiers),modifiersClassNames:w(w({},o.modifiersClassNames),n.modifiersClassNames),onSelect:c,styles:w(w({},o.styles),n.styles),toDate:i});return t.jsx(Xt.Provider,{value:u,children:e.children})}function S(){var e=p.useContext(Xt);if(!e)throw new Error("useDayPicker must be used within a DayPickerProvider.");return e}function Kt(e){var a=S(),n=a.locale,o=a.classNames,r=a.styles,s=a.formatters.formatCaption;return t.jsx("div",{className:o.caption_label,style:r.caption_label,"aria-live":"polite",role:"presentation",id:e.id,children:s(e.displayMonth,{locale:n})})}function go(e){return t.jsx("svg",w({width:"8px",height:"8px",viewBox:"0 0 120 120","data-testid":"iconDropdown"},e,{children:t.jsx("path",{d:"M4.22182541,48.2218254 C8.44222828,44.0014225 15.2388494,43.9273804 19.5496459,47.9996989 L19.7781746,48.2218254 L60,88.443 L100.221825,48.2218254 C104.442228,44.0014225 111.238849,43.9273804 115.549646,47.9996989 L115.778175,48.2218254 C119.998577,52.4422283 120.07262,59.2388494 116.000301,63.5496459 L115.778175,63.7781746 L67.7781746,111.778175 C63.5577717,115.998577 56.7611506,116.07262 52.4503541,112.000301 L52.2218254,111.778175 L4.22182541,63.7781746 C-0.0739418023,59.4824074 -0.0739418023,52.5175926 4.22182541,48.2218254 Z",fill:"currentColor",fillRule:"nonzero"})}))}function Qt(e){var a,n,o=e.onChange,r=e.value,s=e.children,i=e.caption,l=e.className,c=e.style,u=S(),f=(n=(a=u.components)===null||a===void 0?void 0:a.IconDropdown)!==null&&n!==void 0?n:go;return t.jsxs("div",{className:l,style:c,children:[t.jsx("span",{className:u.classNames.vhidden,children:e["aria-label"]}),t.jsx("select",{name:e.name,"aria-label":e["aria-label"],className:u.classNames.dropdown,style:u.styles.dropdown,value:r,onChange:o,children:s}),t.jsxs("div",{className:u.classNames.caption_label,style:u.styles.caption_label,"aria-hidden":"true",children:[i,t.jsx(f,{className:u.classNames.dropdown_icon,style:u.styles.dropdown_icon})]})]})}function bo(e){var a,n=S(),o=n.fromDate,r=n.toDate,s=n.styles,i=n.locale,l=n.formatters.formatMonthCaption,c=n.classNames,u=n.components,f=n.labels.labelMonthDropdown;if(!o)return t.jsx(t.Fragment,{});if(!r)return t.jsx(t.Fragment,{});var v=[];if(ja(o,r))for(var h=q(o),x=o.getMonth();x<=r.getMonth();x++)v.push(Ue(h,x));else for(var h=q(new Date),x=0;x<=11;x++)v.push(Ue(h,x));var j=function(C){var P=Number(C.target.value),M=Ue(q(e.displayMonth),P);e.onChange(M)},b=(a=u==null?void 0:u.Dropdown)!==null&&a!==void 0?a:Qt;return t.jsx(b,{name:"months","aria-label":f(),className:c.dropdown_month,style:s.dropdown_month,onChange:j,value:e.displayMonth.getMonth(),caption:l(e.displayMonth,{locale:i}),children:v.map(function(C){return t.jsx("option",{value:C.getMonth(),children:l(C,{locale:i})},C.getMonth())})})}function yo(e){var a,n=e.displayMonth,o=S(),r=o.fromDate,s=o.toDate,i=o.locale,l=o.styles,c=o.classNames,u=o.components,f=o.formatters.formatYearCaption,v=o.labels.labelYearDropdown,h=[];if(!r)return t.jsx(t.Fragment,{});if(!s)return t.jsx(t.Fragment,{});for(var x=r.getFullYear(),j=s.getFullYear(),b=x;b<=j;b++)h.push(bt(na(new Date),b));var C=function(M){var O=bt(q(n),Number(M.target.value));e.onChange(O)},P=(a=u==null?void 0:u.Dropdown)!==null&&a!==void 0?a:Qt;return t.jsx(P,{name:"years","aria-label":v(),className:c.dropdown_year,style:l.dropdown_year,onChange:C,value:n.getFullYear(),caption:f(n,{locale:i}),children:h.map(function(M){return t.jsx("option",{value:M.getFullYear(),children:f(M,{locale:i})},M.getFullYear())})})}function jo(e,a){var n=p.useState(e),o=n[0],r=n[1],s=a===void 0?o:a;return[s,r]}function wo(e){var a=e.month,n=e.defaultMonth,o=e.today,r=a||n||o||new Date,s=e.toDate,i=e.fromDate,l=e.numberOfMonths,c=l===void 0?1:l;if(s&&Oe(s,r)<0){var u=-1*(c-1);r=Q(s,u)}return i&&Oe(r,i)<0&&(r=i),q(r)}function Do(){var e=S(),a=wo(e),n=jo(a,e.month),o=n[0],r=n[1],s=function(i){var l;if(!e.disableNavigation){var c=q(i);r(c),(l=e.onMonthChange)===null||l===void 0||l.call(e,c)}};return[o,s]}function Co(e,a){for(var n=a.reverseMonths,o=a.numberOfMonths,r=q(e),s=q(Q(r,o)),i=Oe(s,r),l=[],c=0;c<i;c++){var u=Q(r,c);l.push(u)}return n&&(l=l.reverse()),l}function No(e,a){if(!a.disableNavigation){var n=a.toDate,o=a.pagedNavigation,r=a.numberOfMonths,s=r===void 0?1:r,i=o?s:1,l=q(e);if(!n)return Q(l,i);var c=Oe(n,e);if(!(c<s))return Q(l,i)}}function _o(e,a){if(!a.disableNavigation){var n=a.fromDate,o=a.pagedNavigation,r=a.numberOfMonths,s=r===void 0?1:r,i=o?s:1,l=q(e);if(!n)return Q(l,-i);var c=Oe(l,n);if(!(c<=0))return Q(l,-i)}}var Gt=p.createContext(void 0);function Po(e){var a=S(),n=Do(),o=n[0],r=n[1],s=Co(o,a),i=No(o,a),l=_o(o,a),c=function(v){return s.some(function(h){return rt(v,h)})},u=function(v,h){c(v)||(h&&qt(v,h)?r(Q(v,1+a.numberOfMonths*-1)):r(v))},f={currentMonth:o,displayMonths:s,goToMonth:r,goToDate:u,previousMonth:l,nextMonth:i,isDateDisplayed:c};return t.jsx(Gt.Provider,{value:f,children:e.children})}function Re(){var e=p.useContext(Gt);if(!e)throw new Error("useNavigation must be used within a NavigationProvider");return e}function jt(e){var a,n=S(),o=n.classNames,r=n.styles,s=n.components,i=Re().goToMonth,l=function(f){i(Q(f,e.displayIndex?-e.displayIndex:0))},c=(a=s==null?void 0:s.CaptionLabel)!==null&&a!==void 0?a:Kt,u=t.jsx(c,{id:e.id,displayMonth:e.displayMonth});return t.jsxs("div",{className:o.caption_dropdowns,style:r.caption_dropdowns,children:[t.jsx("div",{className:o.vhidden,children:u}),t.jsx(bo,{onChange:l,displayMonth:e.displayMonth}),t.jsx(yo,{onChange:l,displayMonth:e.displayMonth})]})}function Mo(e){return t.jsx("svg",w({width:"16px",height:"16px",viewBox:"0 0 120 120"},e,{children:t.jsx("path",{d:"M69.490332,3.34314575 C72.6145263,0.218951416 77.6798462,0.218951416 80.8040405,3.34314575 C83.8617626,6.40086786 83.9268205,11.3179931 80.9992143,14.4548388 L80.8040405,14.6568542 L35.461,60 L80.8040405,105.343146 C83.8617626,108.400868 83.9268205,113.317993 80.9992143,116.454839 L80.8040405,116.656854 C77.7463184,119.714576 72.8291931,119.779634 69.6923475,116.852028 L69.490332,116.656854 L18.490332,65.6568542 C15.4326099,62.5991321 15.367552,57.6820069 18.2951583,54.5451612 L18.490332,54.3431458 L69.490332,3.34314575 Z",fill:"currentColor",fillRule:"nonzero"})}))}function ko(e){return t.jsx("svg",w({width:"16px",height:"16px",viewBox:"0 0 120 120"},e,{children:t.jsx("path",{d:"M49.8040405,3.34314575 C46.6798462,0.218951416 41.6145263,0.218951416 38.490332,3.34314575 C35.4326099,6.40086786 35.367552,11.3179931 38.2951583,14.4548388 L38.490332,14.6568542 L83.8333725,60 L38.490332,105.343146 C35.4326099,108.400868 35.367552,113.317993 38.2951583,116.454839 L38.490332,116.656854 C41.5480541,119.714576 46.4651794,119.779634 49.602025,116.852028 L49.8040405,116.656854 L100.804041,65.6568542 C103.861763,62.5991321 103.926821,57.6820069 100.999214,54.5451612 L100.804041,54.3431458 L49.8040405,3.34314575 Z",fill:"currentColor"})}))}var Ie=p.forwardRef(function(e,a){var n=S(),o=n.classNames,r=n.styles,s=[o.button_reset,o.button];e.className&&s.push(e.className);var i=s.join(" "),l=w(w({},r.button_reset),r.button);return e.style&&Object.assign(l,e.style),t.jsx("button",w({},e,{ref:a,type:"button",className:i,style:l}))});function So(e){var a,n,o=S(),r=o.dir,s=o.locale,i=o.classNames,l=o.styles,c=o.labels,u=c.labelPrevious,f=c.labelNext,v=o.components;if(!e.nextMonth&&!e.previousMonth)return t.jsx(t.Fragment,{});var h=u(e.previousMonth,{locale:s}),x=[i.nav_button,i.nav_button_previous].join(" "),j=f(e.nextMonth,{locale:s}),b=[i.nav_button,i.nav_button_next].join(" "),C=(a=v==null?void 0:v.IconRight)!==null&&a!==void 0?a:ko,P=(n=v==null?void 0:v.IconLeft)!==null&&n!==void 0?n:Mo;return t.jsxs("div",{className:i.nav,style:l.nav,children:[!e.hidePrevious&&t.jsx(Ie,{name:"previous-month","aria-label":h,className:x,style:l.nav_button_previous,disabled:!e.previousMonth,onClick:e.onPreviousClick,children:r==="rtl"?t.jsx(C,{className:i.nav_icon,style:l.nav_icon}):t.jsx(P,{className:i.nav_icon,style:l.nav_icon})}),!e.hideNext&&t.jsx(Ie,{name:"next-month","aria-label":j,className:b,style:l.nav_button_next,disabled:!e.nextMonth,onClick:e.onNextClick,children:r==="rtl"?t.jsx(P,{className:i.nav_icon,style:l.nav_icon}):t.jsx(C,{className:i.nav_icon,style:l.nav_icon})})]})}function wt(e){var a=S().numberOfMonths,n=Re(),o=n.previousMonth,r=n.nextMonth,s=n.goToMonth,i=n.displayMonths,l=i.findIndex(function(j){return rt(e.displayMonth,j)}),c=l===0,u=l===i.length-1,f=a>1&&(c||!u),v=a>1&&(u||!c),h=function(){o&&s(o)},x=function(){r&&s(r)};return t.jsx(So,{displayMonth:e.displayMonth,hideNext:f,hidePrevious:v,nextMonth:r,previousMonth:o,onPreviousClick:h,onNextClick:x})}function Oo(e){var a,n=S(),o=n.classNames,r=n.disableNavigation,s=n.styles,i=n.captionLayout,l=n.components,c=(a=l==null?void 0:l.CaptionLabel)!==null&&a!==void 0?a:Kt,u;return r?u=t.jsx(c,{id:e.id,displayMonth:e.displayMonth}):i==="dropdown"?u=t.jsx(jt,{displayMonth:e.displayMonth,id:e.id}):i==="dropdown-buttons"?u=t.jsxs(t.Fragment,{children:[t.jsx(jt,{displayMonth:e.displayMonth,displayIndex:e.displayIndex,id:e.id}),t.jsx(wt,{displayMonth:e.displayMonth,displayIndex:e.displayIndex,id:e.id})]}):u=t.jsxs(t.Fragment,{children:[t.jsx(c,{id:e.id,displayMonth:e.displayMonth,displayIndex:e.displayIndex}),t.jsx(wt,{displayMonth:e.displayMonth,id:e.id})]}),t.jsx("div",{className:o.caption,style:s.caption,children:u})}function Fo(e){var a=S(),n=a.footer,o=a.styles,r=a.classNames.tfoot;return n?t.jsx("tfoot",{className:r,style:o.tfoot,children:t.jsx("tr",{children:t.jsx("td",{colSpan:8,children:n})})}):t.jsx(t.Fragment,{})}function Ao(e,a,n){for(var o=n?nt(new Date):Se(new Date,{locale:e,weekStartsOn:a}),r=[],s=0;s<7;s++){var i=V(o,s);r.push(i)}return r}function Ro(){var e=S(),a=e.classNames,n=e.styles,o=e.showWeekNumber,r=e.locale,s=e.weekStartsOn,i=e.ISOWeek,l=e.formatters.formatWeekdayName,c=e.labels.labelWeekday,u=Ao(r,s,i);return t.jsxs("tr",{style:n.head_row,className:a.head_row,children:[o&&t.jsx("td",{style:n.head_cell,className:a.head_cell}),u.map(function(f,v){return t.jsx("th",{scope:"col",className:a.head_cell,style:n.head_cell,"aria-label":c(f,{locale:r}),children:l(f,{locale:r})},v)})]})}function To(){var e,a=S(),n=a.classNames,o=a.styles,r=a.components,s=(e=r==null?void 0:r.HeadRow)!==null&&e!==void 0?e:Ro;return t.jsx("thead",{style:o.head,className:n.head,children:t.jsx(s,{})})}function Wo(e){var a=S(),n=a.locale,o=a.formatters.formatDay;return t.jsx(t.Fragment,{children:o(e.date,{locale:n})})}var st=p.createContext(void 0);function $o(e){if(!Fe(e.initialProps)){var a={selected:void 0,modifiers:{disabled:[]}};return t.jsx(st.Provider,{value:a,children:e.children})}return t.jsx(Eo,{initialProps:e.initialProps,children:e.children})}function Eo(e){var a=e.initialProps,n=e.children,o=a.selected,r=a.min,s=a.max,i=function(u,f,v){var h,x;(h=a.onDayClick)===null||h===void 0||h.call(a,u,f,v);var j=!!(f.selected&&r&&(o==null?void 0:o.length)===r);if(!j){var b=!!(!f.selected&&s&&(o==null?void 0:o.length)===s);if(!b){var C=o?Ut([],o):[];if(f.selected){var P=C.findIndex(function(M){return H(u,M)});C.splice(P,1)}else C.push(u);(x=a.onSelect)===null||x===void 0||x.call(a,C,u,f,v)}}},l={disabled:[]};o&&l.disabled.push(function(u){var f=s&&o.length>s-1,v=o.some(function(h){return H(h,u)});return!!(f&&!v)});var c={selected:o,onDayClick:i,modifiers:l};return t.jsx(st.Provider,{value:c,children:n})}function it(){var e=p.useContext(st);if(!e)throw new Error("useSelectMultiple must be used within a SelectMultipleProvider");return e}function Lo(e,a){var n=a||{},o=n.from,r=n.to;return o&&r?H(r,e)&&H(o,e)?void 0:H(r,e)?{from:r,to:void 0}:H(o,e)?void 0:tt(o,e)?{from:e,to:r}:{from:o,to:e}:r?tt(e,r)?{from:r,to:e}:{from:e,to:r}:o?qt(e,o)?{from:e,to:o}:{from:o,to:e}:{from:e,to:void 0}}var lt=p.createContext(void 0);function Io(e){if(!Ae(e.initialProps)){var a={selected:void 0,modifiers:{range_start:[],range_end:[],range_middle:[],disabled:[]}};return t.jsx(lt.Provider,{value:a,children:e.children})}return t.jsx(zo,{initialProps:e.initialProps,children:e.children})}function zo(e){var a=e.initialProps,n=e.children,o=a.selected,r=o||{},s=r.from,i=r.to,l=a.min,c=a.max,u=function(x,j,b){var C,P;(C=a.onDayClick)===null||C===void 0||C.call(a,x,j,b);var M=Lo(x,o);(P=a.onSelect)===null||P===void 0||P.call(a,M,x,j,b)},f={range_start:[],range_end:[],range_middle:[],disabled:[]};if(s?(f.range_start=[s],i?(f.range_end=[i],H(s,i)||(f.range_middle=[{after:s,before:i}])):f.range_end=[s]):i&&(f.range_start=[i],f.range_end=[i]),l&&(s&&!i&&f.disabled.push({after:qe(s,l-1),before:V(s,l-1)}),s&&i&&f.disabled.push({after:s,before:V(s,l-1)}),!s&&i&&f.disabled.push({after:qe(i,l-1),before:V(i,l-1)})),c){if(s&&!i&&(f.disabled.push({before:V(s,-c+1)}),f.disabled.push({after:V(s,c-1)})),s&&i){var v=ee(i,s)+1,h=c-v;f.disabled.push({before:qe(s,h)}),f.disabled.push({after:V(i,h)})}!s&&i&&(f.disabled.push({before:V(i,-c+1)}),f.disabled.push({after:V(i,c-1)}))}return t.jsx(lt.Provider,{value:{selected:o,onDayClick:u,modifiers:f},children:n})}function dt(){var e=p.useContext(lt);if(!e)throw new Error("useSelectRange must be used within a SelectRangeProvider");return e}function Ee(e){return Array.isArray(e)?Ut([],e):e!==void 0?[e]:[]}function Bo(e){var a={};return Object.entries(e).forEach(function(n){var o=n[0],r=n[1];a[o]=Ee(r)}),a}var G;(function(e){e.Outside="outside",e.Disabled="disabled",e.Selected="selected",e.Hidden="hidden",e.Today="today",e.RangeStart="range_start",e.RangeEnd="range_end",e.RangeMiddle="range_middle"})(G||(G={}));var Yo=G.Selected,J=G.Disabled,Vo=G.Hidden,Ho=G.Today,Xe=G.RangeEnd,Ke=G.RangeMiddle,Qe=G.RangeStart,qo=G.Outside;function Uo(e,a,n){var o,r=(o={},o[Yo]=Ee(e.selected),o[J]=Ee(e.disabled),o[Vo]=Ee(e.hidden),o[Ho]=[e.today],o[Xe]=[],o[Ke]=[],o[Qe]=[],o[qo]=[],o);return e.fromDate&&r[J].push({before:e.fromDate}),e.toDate&&r[J].push({after:e.toDate}),Fe(e)?r[J]=r[J].concat(a.modifiers[J]):Ae(e)&&(r[J]=r[J].concat(n.modifiers[J]),r[Qe]=n.modifiers[Qe],r[Ke]=n.modifiers[Ke],r[Xe]=n.modifiers[Xe]),r}var Zt=p.createContext(void 0);function Xo(e){var a=S(),n=it(),o=dt(),r=Uo(a,n,o),s=Bo(a.modifiers),i=w(w({},r),s);return t.jsx(Zt.Provider,{value:i,children:e.children})}function Jt(){var e=p.useContext(Zt);if(!e)throw new Error("useModifiers must be used within a ModifiersProvider");return e}function Ko(e){return!!(e&&typeof e=="object"&&"before"in e&&"after"in e)}function Qo(e){return!!(e&&typeof e=="object"&&"from"in e)}function Go(e){return!!(e&&typeof e=="object"&&"after"in e)}function Zo(e){return!!(e&&typeof e=="object"&&"before"in e)}function Jo(e){return!!(e&&typeof e=="object"&&"dayOfWeek"in e)}function er(e,a){var n,o=a.from,r=a.to;if(o&&r){var s=ee(r,o)<0;s&&(n=[r,o],o=n[0],r=n[1]);var i=ee(e,o)>=0&&ee(r,e)>=0;return i}return r?H(r,e):o?H(o,e):!1}function tr(e){return zt(e)}function nr(e){return Array.isArray(e)&&e.every(zt)}function ar(e,a){return a.some(function(n){if(typeof n=="boolean")return n;if(tr(n))return H(e,n);if(nr(n))return n.includes(e);if(Qo(n))return er(e,n);if(Jo(n))return n.dayOfWeek.includes(e.getDay());if(Ko(n)){var o=ee(n.before,e),r=ee(n.after,e),s=o>0,i=r<0,l=tt(n.before,n.after);return l?i&&s:s||i}return Go(n)?ee(e,n.after)>0:Zo(n)?ee(n.before,e)>0:typeof n=="function"?n(e):!1})}function ct(e,a,n){var o=Object.keys(a).reduce(function(s,i){var l=a[i];return ar(e,l)&&s.push(i),s},[]),r={};return o.forEach(function(s){return r[s]=!0}),n&&!rt(e,n)&&(r.outside=!0),r}function or(e,a){for(var n=q(e[0]),o=at(e[e.length-1]),r,s,i=n;i<=o;){var l=ct(i,a),c=!l.disabled&&!l.hidden;if(!c){i=V(i,1);continue}if(l.selected)return i;l.today&&!s&&(s=i),r||(r=i),i=V(i,1)}return s||r}var rr=365;function en(e,a){var n=a.moveBy,o=a.direction,r=a.context,s=a.modifiers,i=a.retry,l=i===void 0?{count:0,lastFocused:e}:i,c=r.weekStartsOn,u=r.fromDate,f=r.toDate,v=r.locale,h={day:V,week:et,month:Q,year:ma,startOfWeek:function(C){return r.ISOWeek?nt(C):Se(C,{locale:v,weekStartsOn:c})},endOfWeek:function(C){return r.ISOWeek?Ht(C):ot(C,{locale:v,weekStartsOn:c})}},x=h[n](e,o==="after"?1:-1);o==="before"&&u?x=va([u,x]):o==="after"&&f&&(x=ha([f,x]));var j=!0;if(s){var b=ct(x,s);j=!b.disabled&&!b.hidden}return j?x:l.count>rr?l.lastFocused:en(x,{moveBy:n,direction:o,context:r,modifiers:s,retry:w(w({},l),{count:l.count+1})})}var tn=p.createContext(void 0);function sr(e){var a=Re(),n=Jt(),o=p.useState(),r=o[0],s=o[1],i=p.useState(),l=i[0],c=i[1],u=or(a.displayMonths,n),f=r??(l&&a.isDateDisplayed(l))?l:u,v=function(){c(r),s(void 0)},h=function(C){s(C)},x=S(),j=function(C,P){if(r){var M=en(r,{moveBy:C,direction:P,context:x,modifiers:n});H(r,M)||(a.goToDate(M,r),h(M))}},b={focusedDay:r,focusTarget:f,blur:v,focus:h,focusDayAfter:function(){return j("day","after")},focusDayBefore:function(){return j("day","before")},focusWeekAfter:function(){return j("week","after")},focusWeekBefore:function(){return j("week","before")},focusMonthBefore:function(){return j("month","before")},focusMonthAfter:function(){return j("month","after")},focusYearBefore:function(){return j("year","before")},focusYearAfter:function(){return j("year","after")},focusStartOfWeek:function(){return j("startOfWeek","before")},focusEndOfWeek:function(){return j("endOfWeek","after")}};return t.jsx(tn.Provider,{value:b,children:e.children})}function ut(){var e=p.useContext(tn);if(!e)throw new Error("useFocusContext must be used within a FocusProvider");return e}function ir(e,a){var n=Jt(),o=ct(e,n,a);return o}var ft=p.createContext(void 0);function lr(e){if(!ze(e.initialProps)){var a={selected:void 0};return t.jsx(ft.Provider,{value:a,children:e.children})}return t.jsx(dr,{initialProps:e.initialProps,children:e.children})}function dr(e){var a=e.initialProps,n=e.children,o=function(s,i,l){var c,u,f;if((c=a.onDayClick)===null||c===void 0||c.call(a,s,i,l),i.selected&&!a.required){(u=a.onSelect)===null||u===void 0||u.call(a,void 0,s,i,l);return}(f=a.onSelect)===null||f===void 0||f.call(a,s,s,i,l)},r={selected:a.selected,onDayClick:o};return t.jsx(ft.Provider,{value:r,children:n})}function nn(){var e=p.useContext(ft);if(!e)throw new Error("useSelectSingle must be used within a SelectSingleProvider");return e}function cr(e,a){var n=S(),o=nn(),r=it(),s=dt(),i=ut(),l=i.focusDayAfter,c=i.focusDayBefore,u=i.focusWeekAfter,f=i.focusWeekBefore,v=i.blur,h=i.focus,x=i.focusMonthBefore,j=i.focusMonthAfter,b=i.focusYearBefore,C=i.focusYearAfter,P=i.focusStartOfWeek,M=i.focusEndOfWeek,O=function(g){var y,we,De,pe;ze(n)?(y=o.onDayClick)===null||y===void 0||y.call(o,e,a,g):Fe(n)?(we=r.onDayClick)===null||we===void 0||we.call(r,e,a,g):Ae(n)?(De=s.onDayClick)===null||De===void 0||De.call(s,e,a,g):(pe=n.onDayClick)===null||pe===void 0||pe.call(n,e,a,g)},fe=function(g){var y;h(e),(y=n.onDayFocus)===null||y===void 0||y.call(n,e,a,g)},me=function(g){var y;v(),(y=n.onDayBlur)===null||y===void 0||y.call(n,e,a,g)},Z=function(g){var y;(y=n.onDayMouseEnter)===null||y===void 0||y.call(n,e,a,g)},he=function(g){var y;(y=n.onDayMouseLeave)===null||y===void 0||y.call(n,e,a,g)},je=function(g){var y;(y=n.onDayPointerEnter)===null||y===void 0||y.call(n,e,a,g)},ve=function(g){var y;(y=n.onDayPointerLeave)===null||y===void 0||y.call(n,e,a,g)},d=function(g){var y;(y=n.onDayTouchCancel)===null||y===void 0||y.call(n,e,a,g)},N=function(g){var y;(y=n.onDayTouchEnd)===null||y===void 0||y.call(n,e,a,g)},k=function(g){var y;(y=n.onDayTouchMove)===null||y===void 0||y.call(n,e,a,g)},T=function(g){var y;(y=n.onDayTouchStart)===null||y===void 0||y.call(n,e,a,g)},F=function(g){var y;(y=n.onDayKeyUp)===null||y===void 0||y.call(n,e,a,g)},U=function(g){var y;switch(g.key){case"ArrowLeft":g.preventDefault(),g.stopPropagation(),n.dir==="rtl"?l():c();break;case"ArrowRight":g.preventDefault(),g.stopPropagation(),n.dir==="rtl"?c():l();break;case"ArrowDown":g.preventDefault(),g.stopPropagation(),u();break;case"ArrowUp":g.preventDefault(),g.stopPropagation(),f();break;case"PageUp":g.preventDefault(),g.stopPropagation(),g.shiftKey?b():x();break;case"PageDown":g.preventDefault(),g.stopPropagation(),g.shiftKey?C():j();break;case"Home":g.preventDefault(),g.stopPropagation(),P();break;case"End":g.preventDefault(),g.stopPropagation(),M();break}(y=n.onDayKeyDown)===null||y===void 0||y.call(n,e,a,g)},ne={onClick:O,onFocus:fe,onBlur:me,onKeyDown:U,onKeyUp:F,onMouseEnter:Z,onMouseLeave:he,onPointerEnter:je,onPointerLeave:ve,onTouchCancel:d,onTouchEnd:N,onTouchMove:k,onTouchStart:T};return ne}function ur(){var e=S(),a=nn(),n=it(),o=dt(),r=ze(e)?a.selected:Fe(e)?n.selected:Ae(e)?o.selected:void 0;return r}function fr(e){return Object.values(G).includes(e)}function mr(e,a){var n=[e.classNames.day];return Object.keys(a).forEach(function(o){var r=e.modifiersClassNames[o];if(r)n.push(r);else if(fr(o)){var s=e.classNames["day_".concat(o)];s&&n.push(s)}}),n}function vr(e,a){var n=w({},e.styles.day);return Object.keys(a).forEach(function(o){var r;n=w(w({},n),(r=e.modifiersStyles)===null||r===void 0?void 0:r[o])}),n}function hr(e,a,n){var o,r,s,i=S(),l=ut(),c=ir(e,a),u=cr(e,c),f=ur(),v=!!(i.onDayClick||i.mode!=="default");p.useEffect(function(){var Z;c.outside||l.focusedDay&&v&&H(l.focusedDay,e)&&((Z=n.current)===null||Z===void 0||Z.focus())},[l.focusedDay,e,n,v,c.outside]);var h=mr(i,c).join(" "),x=vr(i,c),j=!!(c.outside&&!i.showOutsideDays||c.hidden),b=(s=(r=i.components)===null||r===void 0?void 0:r.DayContent)!==null&&s!==void 0?s:Wo,C=t.jsx(b,{date:e,displayMonth:a,activeModifiers:c}),P={style:x,className:h,children:C,role:"gridcell"},M=l.focusTarget&&H(l.focusTarget,e)&&!c.outside,O=l.focusedDay&&H(l.focusedDay,e),fe=w(w(w({},P),(o={disabled:c.disabled,role:"gridcell"},o["aria-selected"]=c.selected,o.tabIndex=O||M?0:-1,o)),u),me={isButton:v,isHidden:j,activeModifiers:c,selectedDays:f,buttonProps:fe,divProps:P};return me}function pr(e){var a=p.useRef(null),n=hr(e.date,e.displayMonth,a);return n.isHidden?t.jsx("div",{role:"gridcell"}):n.isButton?t.jsx(Ie,w({name:"day",ref:a},n.buttonProps)):t.jsx("div",w({},n.divProps))}function xr(e){var a=e.number,n=e.dates,o=S(),r=o.onWeekNumberClick,s=o.styles,i=o.classNames,l=o.locale,c=o.labels.labelWeekNumber,u=o.formatters.formatWeekNumber,f=u(Number(a),{locale:l});if(!r)return t.jsx("span",{className:i.weeknumber,style:s.weeknumber,children:f});var v=c(Number(a),{locale:l}),h=function(x){r(a,n,x)};return t.jsx(Ie,{name:"week-number","aria-label":v,className:i.weeknumber,style:s.weeknumber,onClick:h,children:f})}function gr(e){var a,n,o=S(),r=o.styles,s=o.classNames,i=o.showWeekNumber,l=o.components,c=(a=l==null?void 0:l.Day)!==null&&a!==void 0?a:pr,u=(n=l==null?void 0:l.WeekNumber)!==null&&n!==void 0?n:xr,f;return i&&(f=t.jsx("td",{className:s.cell,style:r.cell,children:t.jsx(u,{number:e.weekNumber,dates:e.dates})})),t.jsxs("tr",{className:s.row,style:r.row,children:[f,e.dates.map(function(v){return t.jsx("td",{className:s.cell,style:r.cell,role:"presentation",children:t.jsx(c,{displayMonth:e.displayMonth,date:v})},ga(v))})]})}function Dt(e,a,n){for(var o=n!=null&&n.ISOWeek?Ht(a):ot(a,n),r=n!=null&&n.ISOWeek?nt(e):Se(e,n),s=ee(o,r),i=[],l=0;l<=s;l++)i.push(V(r,l));var c=i.reduce(function(u,f){var v=n!=null&&n.ISOWeek?aa(f):oa(f,n),h=u.find(function(x){return x.weekNumber===v});return h?(h.dates.push(f),u):(u.push({weekNumber:v,dates:[f]}),u)},[]);return c}function br(e,a){var n=Dt(q(e),at(e),a);if(a!=null&&a.useFixedWeeks){var o=ya(e,a);if(o<6){var r=n[n.length-1],s=r.dates[r.dates.length-1],i=et(s,6-o),l=Dt(et(s,1),i,a);n.push.apply(n,l)}}return n}function yr(e){var a,n,o,r=S(),s=r.locale,i=r.classNames,l=r.styles,c=r.hideHead,u=r.fixedWeeks,f=r.components,v=r.weekStartsOn,h=r.firstWeekContainsDate,x=r.ISOWeek,j=br(e.displayMonth,{useFixedWeeks:!!u,ISOWeek:x,locale:s,weekStartsOn:v,firstWeekContainsDate:h}),b=(a=f==null?void 0:f.Head)!==null&&a!==void 0?a:To,C=(n=f==null?void 0:f.Row)!==null&&n!==void 0?n:gr,P=(o=f==null?void 0:f.Footer)!==null&&o!==void 0?o:Fo;return t.jsxs("table",{id:e.id,className:i.table,style:l.table,role:"grid","aria-labelledby":e["aria-labelledby"],children:[!c&&t.jsx(b,{}),t.jsx("tbody",{className:i.tbody,style:l.tbody,children:j.map(function(M){return t.jsx(C,{displayMonth:e.displayMonth,dates:M.dates,weekNumber:M.weekNumber},M.weekNumber)})}),t.jsx(P,{displayMonth:e.displayMonth})]})}function jr(){return!!(typeof window<"u"&&window.document&&window.document.createElement)}var wr=jr()?p.useLayoutEffect:p.useEffect,Ge=!1,Dr=0;function Ct(){return"react-day-picker-".concat(++Dr)}function Cr(e){var a,n=e??(Ge?Ct():null),o=p.useState(n),r=o[0],s=o[1];return wr(function(){r===null&&s(Ct())},[]),p.useEffect(function(){Ge===!1&&(Ge=!0)},[]),(a=e??r)!==null&&a!==void 0?a:void 0}function Nr(e){var a,n,o=S(),r=o.dir,s=o.classNames,i=o.styles,l=o.components,c=Re().displayMonths,u=Cr(o.id?"".concat(o.id,"-").concat(e.displayIndex):void 0),f=o.id?"".concat(o.id,"-grid-").concat(e.displayIndex):void 0,v=[s.month],h=i.month,x=e.displayIndex===0,j=e.displayIndex===c.length-1,b=!x&&!j;r==="rtl"&&(a=[x,j],j=a[0],x=a[1]),x&&(v.push(s.caption_start),h=w(w({},h),i.caption_start)),j&&(v.push(s.caption_end),h=w(w({},h),i.caption_end)),b&&(v.push(s.caption_between),h=w(w({},h),i.caption_between));var C=(n=l==null?void 0:l.Caption)!==null&&n!==void 0?n:Oo;return t.jsxs("div",{className:v.join(" "),style:h,children:[t.jsx(C,{id:u,displayMonth:e.displayMonth,displayIndex:e.displayIndex}),t.jsx(yr,{id:f,"aria-labelledby":u,displayMonth:e.displayMonth})]},e.displayIndex)}function _r(e){var a=S(),n=a.classNames,o=a.styles;return t.jsx("div",{className:n.months,style:o.months,children:e.children})}function Pr(e){var a,n,o=e.initialProps,r=S(),s=ut(),i=Re(),l=p.useState(!1),c=l[0],u=l[1];p.useEffect(function(){r.initialFocus&&s.focusTarget&&(c||(s.focus(s.focusTarget),u(!0)))},[r.initialFocus,c,s.focus,s.focusTarget,s]);var f=[r.classNames.root,r.className];r.numberOfMonths>1&&f.push(r.classNames.multiple_months),r.showWeekNumber&&f.push(r.classNames.with_weeknumber);var v=w(w({},r.styles.root),r.style),h=Object.keys(o).filter(function(j){return j.startsWith("data-")}).reduce(function(j,b){var C;return w(w({},j),(C={},C[b]=o[b],C))},{}),x=(n=(a=o.components)===null||a===void 0?void 0:a.Months)!==null&&n!==void 0?n:_r;return t.jsx("div",w({className:f.join(" "),style:v,dir:r.dir,id:r.id,nonce:o.nonce,title:o.title,lang:o.lang},h,{children:t.jsx(x,{children:i.displayMonths.map(function(j,b){return t.jsx(Nr,{displayIndex:b,displayMonth:j},b)})})}))}function Mr(e){var a=e.children,n=Ga(e,["children"]);return t.jsx(xo,{initialProps:n,children:t.jsx(Po,{children:t.jsx(lr,{initialProps:n,children:t.jsx($o,{initialProps:n,children:t.jsx(Io,{initialProps:n,children:t.jsx(Xo,{children:t.jsx(sr,{children:a})})})})})})})}function kr(e){return t.jsx(Mr,w({},e,{children:t.jsx(Pr,{initialProps:e})}))}function an({className:e,classNames:a,showOutsideDays:n=!0,...o}){return t.jsx(kr,{showOutsideDays:n,className:ce("p-3",e),classNames:{months:"flex flex-col sm:flex-row space-y-4 sm:space-x-4 sm:space-y-0",month:"space-y-4",caption:"flex justify-center pt-1 relative items-center",caption_label:"text-sm font-medium",nav:"space-x-1 flex items-center",nav_button:ce(ht({variant:"outline"}),"h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100"),nav_button_previous:"absolute left-1",nav_button_next:"absolute right-1",table:"w-full border-collapse space-y-1",head_row:"flex",head_cell:"text-muted-foreground rounded-md w-9 font-normal text-[0.8rem]",row:"flex w-full mt-2",cell:"h-9 w-9 text-center text-sm p-0 relative [&:has([aria-selected].day-range-end)]:rounded-r-md [&:has([aria-selected].day-outside)]:bg-accent/50 [&:has([aria-selected])]:bg-accent first:[&:has([aria-selected])]:rounded-l-md last:[&:has([aria-selected])]:rounded-r-md focus-within:relative focus-within:z-20",day:ce(ht({variant:"ghost"}),"h-9 w-9 p-0 font-normal aria-selected:opacity-100"),day_range_end:"day-range-end",day_selected:"bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground focus:bg-primary focus:text-primary-foreground",day_today:"bg-accent text-accent-foreground",day_outside:"day-outside text-muted-foreground opacity-50 aria-selected:bg-accent/50 aria-selected:text-muted-foreground aria-selected:opacity-30",day_disabled:"text-muted-foreground opacity-50",day_range_middle:"aria-selected:bg-accent aria-selected:text-accent-foreground",day_hidden:"invisible",...a},components:{IconLeft:({...r})=>t.jsx(In,{className:"h-4 w-4"}),IconRight:({...r})=>t.jsx(Ln,{className:"h-4 w-4"})},...o})}an.displayName="Calendar";var Be="Popover",[on]=wn(Be,[kt]),Te=kt(),[Sr,ue]=on(Be),rn=e=>{const{__scopePopover:a,children:n,open:o,defaultOpen:r,onOpenChange:s,modal:i=!1}=e,l=Te(a),c=p.useRef(null),[u,f]=p.useState(!1),[v,h]=yn({prop:o,defaultProp:r??!1,onChange:s,caller:Be});return t.jsx(jn,{...l,children:t.jsx(Sr,{scope:a,contentId:Dn(),triggerRef:c,open:v,onOpenChange:h,onOpenToggle:p.useCallback(()=>h(x=>!x),[h]),hasCustomAnchor:u,onCustomAnchorAdd:p.useCallback(()=>f(!0),[]),onCustomAnchorRemove:p.useCallback(()=>f(!1),[]),modal:i,children:n})})};rn.displayName=Be;var sn="PopoverAnchor",Or=p.forwardRef((e,a)=>{const{__scopePopover:n,...o}=e,r=ue(sn,n),s=Te(n),{onCustomAnchorAdd:i,onCustomAnchorRemove:l}=r;return p.useEffect(()=>(i(),()=>l()),[i,l]),t.jsx(Ft,{...s,...o,ref:a})});Or.displayName=sn;var ln="PopoverTrigger",dn=p.forwardRef((e,a)=>{const{__scopePopover:n,...o}=e,r=ue(ln,n),s=Te(n),i=St(a,r.triggerRef),l=t.jsx(Ot.button,{type:"button","aria-haspopup":"dialog","aria-expanded":r.open,"aria-controls":r.contentId,"data-state":vn(r.open),...o,ref:i,onClick:Me(e.onClick,r.onOpenToggle)});return r.hasCustomAnchor?l:t.jsx(Ft,{asChild:!0,...s,children:l})});dn.displayName=ln;var mt="PopoverPortal",[Fr,Ar]=on(mt,{forceMount:void 0}),cn=e=>{const{__scopePopover:a,forceMount:n,children:o,container:r}=e,s=ue(mt,a);return t.jsx(Fr,{scope:a,forceMount:n,children:t.jsx(At,{present:n||s.open,children:t.jsx(Cn,{asChild:!0,container:r,children:o})})})};cn.displayName=mt;var ye="PopoverContent",un=p.forwardRef((e,a)=>{const n=Ar(ye,e.__scopePopover),{forceMount:o=n.forceMount,...r}=e,s=ue(ye,e.__scopePopover);return t.jsx(At,{present:o||s.open,children:s.modal?t.jsx(Tr,{...r,ref:a}):t.jsx(Wr,{...r,ref:a})})});un.displayName=ye;var Rr=Pn("PopoverContent.RemoveScroll"),Tr=p.forwardRef((e,a)=>{const n=ue(ye,e.__scopePopover),o=p.useRef(null),r=St(a,o),s=p.useRef(!1);return p.useEffect(()=>{const i=o.current;if(i)return Nn(i)},[]),t.jsx(_n,{as:Rr,allowPinchZoom:!0,children:t.jsx(fn,{...e,ref:r,trapFocus:n.open,disableOutsidePointerEvents:!0,onCloseAutoFocus:Me(e.onCloseAutoFocus,i=>{var l;i.preventDefault(),s.current||(l=n.triggerRef.current)==null||l.focus()}),onPointerDownOutside:Me(e.onPointerDownOutside,i=>{const l=i.detail.originalEvent,c=l.button===0&&l.ctrlKey===!0,u=l.button===2||c;s.current=u},{checkForDefaultPrevented:!1}),onFocusOutside:Me(e.onFocusOutside,i=>i.preventDefault(),{checkForDefaultPrevented:!1})})})}),Wr=p.forwardRef((e,a)=>{const n=ue(ye,e.__scopePopover),o=p.useRef(!1),r=p.useRef(!1);return t.jsx(fn,{...e,ref:a,trapFocus:!1,disableOutsidePointerEvents:!1,onCloseAutoFocus:s=>{var i,l;(i=e.onCloseAutoFocus)==null||i.call(e,s),s.defaultPrevented||(o.current||(l=n.triggerRef.current)==null||l.focus(),s.preventDefault()),o.current=!1,r.current=!1},onInteractOutside:s=>{var c,u;(c=e.onInteractOutside)==null||c.call(e,s),s.defaultPrevented||(o.current=!0,s.detail.originalEvent.type==="pointerdown"&&(r.current=!0));const i=s.target;((u=n.triggerRef.current)==null?void 0:u.contains(i))&&s.preventDefault(),s.detail.originalEvent.type==="focusin"&&r.current&&s.preventDefault()}})}),fn=p.forwardRef((e,a)=>{const{__scopePopover:n,trapFocus:o,onOpenAutoFocus:r,onCloseAutoFocus:s,disableOutsidePointerEvents:i,onEscapeKeyDown:l,onPointerDownOutside:c,onFocusOutside:u,onInteractOutside:f,...v}=e,h=ue(ye,n),x=Te(n);return Mn(),t.jsx(kn,{asChild:!0,loop:!0,trapped:o,onMountAutoFocus:r,onUnmountAutoFocus:s,children:t.jsx(Sn,{asChild:!0,disableOutsidePointerEvents:i,onInteractOutside:f,onEscapeKeyDown:l,onPointerDownOutside:c,onFocusOutside:u,onDismiss:()=>h.onOpenChange(!1),children:t.jsx(On,{"data-state":vn(h.open),role:"dialog",id:h.contentId,...x,...v,ref:a,style:{...v.style,"--radix-popover-content-transform-origin":"var(--radix-popper-transform-origin)","--radix-popover-content-available-width":"var(--radix-popper-available-width)","--radix-popover-content-available-height":"var(--radix-popper-available-height)","--radix-popover-trigger-width":"var(--radix-popper-anchor-width)","--radix-popover-trigger-height":"var(--radix-popper-anchor-height)"}})})})}),mn="PopoverClose",$r=p.forwardRef((e,a)=>{const{__scopePopover:n,...o}=e,r=ue(mn,n);return t.jsx(Ot.button,{type:"button",...o,ref:a,onClick:Me(e.onClick,()=>r.onOpenChange(!1))})});$r.displayName=mn;var Er="PopoverArrow",Lr=p.forwardRef((e,a)=>{const{__scopePopover:n,...o}=e,r=Te(n);return t.jsx(Fn,{...r,...o,ref:a})});Lr.displayName=Er;function vn(e){return e?"open":"closed"}var Ir=rn,zr=dn,Br=cn,hn=un;const Yr=Ir,Vr=zr,pn=p.forwardRef(({className:e,align:a="center",sideOffset:n=4,...o},r)=>t.jsx(Br,{children:t.jsx(hn,{ref:r,align:a,sideOffset:n,className:ce("z-50 w-72 rounded-md border bg-popover p-4 text-popover-foreground shadow-md outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",e),...o})}));pn.displayName=hn.displayName;const Hr=Mt({client:oe().trim().min(1,"Cliente é obrigatório").max(100,"Nome muito longo"),clientPhone:oe().trim().max(20,"Telefone muito longo").optional(),service:oe().min(1,"Serviço é obrigatório"),professionals:En(oe()).min(1,"Selecione pelo menos um profissional"),date:$n({required_error:"Data é obrigatória"}),time:oe().min(1,"Horário é obrigatório"),duration:pt.number().min(15,"Duração mínima de 15 minutos").optional(),status:Wn(["scheduled","confirmed","completed","cancelled"]),notes:oe().trim().max(500,"Observações muito longas").optional(),price:pt.number().min(0,"Preço inválido").optional()}),Ze=[{id:"1",name:"Maria Santos"},{id:"2",name:"João Pedro"},{id:"3",name:"Paula Costa"},{id:"4",name:"Rita Moura"}],Nt=[{id:"1",name:"Corte Feminino",duration:60,price:80},{id:"2",name:"Corte Masculino",duration:45,price:50},{id:"3",name:"Manicure",duration:30,price:35},{id:"4",name:"Pedicure",duration:45,price:45},{id:"5",name:"Massagem",duration:90,price:120},{id:"6",name:"Coloração",duration:120,price:200}],qr=[{id:"1",client:"Ana Silva",clientPhone:"(11) 98765-4321",service:"Corte Feminino",professionals:["1"],date:"2025-10-15",time:"14:00",duration:60,status:"scheduled",price:80,notes:"Cliente prefere franja reta"},{id:"2",client:"Carlos Souza",service:"Corte Masculino",professionals:["2"],date:"2025-10-15",time:"15:00",duration:45,status:"confirmed",price:50},{id:"3",client:"Beatriz Lima",service:"Manicure",professionals:["3"],date:"2025-10-15",time:"16:00",duration:30,status:"completed",price:35},{id:"4",client:"Diego Alves",service:"Massagem",professionals:["4","1"],date:"2025-10-16",time:"10:00",duration:90,status:"cancelled",price:120}];function ls(){const[e,a]=p.useState(qr),[n,o]=p.useState(null),[r,s]=p.useState(!1),[i,l]=p.useState(!1),[c,u]=p.useState(!1),[f,v]=p.useState(null),[h,x]=p.useState(null),{can:j}=An(),b=_t({resolver:Pt(Hr),defaultValues:{client:"",clientPhone:"",service:"",professionals:[],time:"",duration:void 0,status:"scheduled",notes:"",price:void 0}}),C=d=>{d?(v(d),b.reset({client:d.client,clientPhone:d.clientPhone||"",service:d.service,professionals:d.professionals,date:new Date(d.date),time:d.time,duration:d.duration,status:d.status,notes:d.notes||"",price:d.price})):(v(null),b.reset({client:"",clientPhone:"",service:"",professionals:[],time:"",duration:void 0,status:"scheduled",notes:"",price:void 0})),l(!0)},P=()=>{l(!1),v(null),b.reset()},M=d=>{const N=te(d.date,"yyyy-MM-dd");if(f)a(e.map(k=>k.id===f.id?{...k,client:d.client,clientPhone:d.clientPhone,service:d.service,professionals:d.professionals,date:N,time:d.time,duration:d.duration,status:d.status,notes:d.notes,price:d.price}:k)),We({title:"Agendamento atualizado",description:"Agendamento atualizado com sucesso."});else{const k={id:Date.now().toString(),client:d.client,clientPhone:d.clientPhone,service:d.service,professionals:d.professionals,date:N,time:d.time,duration:d.duration,status:d.status,notes:d.notes,price:d.price};a([...e,k]),We({title:"Agendamento criado",description:"Novo agendamento adicionado com sucesso."})}P()},O=d=>{x(d),u(!0)},fe=()=>{h&&(a(e.filter(d=>d.id!==h)),We({title:"Agendamento excluído",description:"Agendamento removido com sucesso."})),u(!1),x(null)},me=d=>{o(d),s(!0)},Z=d=>{switch(d){case"scheduled":return"secondary";case"confirmed":return"default";case"completed":return"outline";case"cancelled":return"destructive";default:return"secondary"}},he=d=>{switch(d){case"scheduled":return"Agendado";case"confirmed":return"Confirmado";case"completed":return"Concluído";case"cancelled":return"Cancelado";default:return d}},je=d=>{const N=d.professionals.map(ne=>{var g;return(g=Ze.find(y=>y.id===ne))==null?void 0:g.name}).filter(Boolean).join(", "),T=new Date(d.date).toLocaleDateString("pt-BR",{day:"2-digit",month:"2-digit",year:"numeric",weekday:"long"}),F=window.open("","_blank");if(!F){We({title:"Erro",description:"Não foi possível abrir a janela de impressão. Verifique se pop-ups não estão bloqueados.",variant:"destructive"});return}const U=`
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <title>Comanda - ${d.client}</title>
          <style>
            * {
              margin: 0;
              padding: 0;
              box-sizing: border-box;
            }
            
            body {
              font-family: Arial, sans-serif;
              padding: 20px;
              max-width: 800px;
              margin: 0 auto;
              line-height: 1.6;
            }
            
            .header {
              text-align: center;
              margin-bottom: 30px;
              padding-bottom: 20px;
              border-bottom: 3px solid #e63888;
            }
            
            .header h1 {
              color: #e63888;
              font-size: 28px;
              margin-bottom: 10px;
            }
            
            .header p {
              color: #666;
              font-size: 14px;
            }
            
            .section {
              margin-bottom: 25px;
            }
            
            .section-title {
              background-color: #e63888;
              color: white;
              padding: 8px 12px;
              font-size: 16px;
              font-weight: bold;
              margin-bottom: 12px;
              border-radius: 4px;
            }
            
            .info-grid {
              display: grid;
              grid-template-columns: repeat(2, 1fr);
              gap: 15px;
              margin-bottom: 15px;
            }
            
            .info-item {
              padding: 10px;
              background-color: #f8f9fa;
              border-left: 3px solid #e63888;
              border-radius: 4px;
            }
            
            .info-label {
              font-size: 12px;
              color: #666;
              text-transform: uppercase;
              margin-bottom: 4px;
              font-weight: 600;
            }
            
            .info-value {
              font-size: 16px;
              color: #333;
              font-weight: 500;
            }
            
            .full-width {
              grid-column: 1 / -1;
            }
            
            .status-badge {
              display: inline-block;
              padding: 4px 12px;
              border-radius: 12px;
              font-size: 14px;
              font-weight: 600;
            }
            
            .status-scheduled {
              background-color: #fef3c7;
              color: #92400e;
            }
            
            .status-confirmed {
              background-color: #dbeafe;
              color: #1e40af;
            }
            
            .status-completed {
              background-color: #d1fae5;
              color: #065f46;
            }
            
            .status-cancelled {
              background-color: #fee2e2;
              color: #991b1b;
            }
            
            .footer {
              margin-top: 40px;
              padding-top: 20px;
              border-top: 2px dashed #ccc;
              text-align: center;
              color: #666;
              font-size: 12px;
            }
            
            .price-highlight {
              font-size: 24px;
              color: #e63888;
              font-weight: bold;
            }
            
            .notes-box {
              background-color: #fffbeb;
              border: 1px solid #fbbf24;
              padding: 12px;
              border-radius: 4px;
              font-size: 14px;
              color: #78350f;
            }
            
            @media print {
              body {
                padding: 10px;
              }
              
              .no-print {
                display: none;
              }
            }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>🌸 Studio Unhas Delicadas 🌸</h1>
            <p>Michele Fonseca e Equipe</p>
            <p style="margin-top: 10px; font-size: 16px; font-weight: 600;">COMANDA DE ATENDIMENTO</p>
          </div>

          <div class="section">
            <div class="section-title">Informações do Cliente</div>
            <div class="info-grid">
              <div class="info-item">
                <div class="info-label">Cliente</div>
                <div class="info-value">${d.client}</div>
              </div>
              ${d.clientPhone?`
                <div class="info-item">
                  <div class="info-label">Telefone</div>
                  <div class="info-value">${d.clientPhone}</div>
                </div>
              `:""}
            </div>
          </div>

          <div class="section">
            <div class="section-title">Detalhes do Agendamento</div>
            <div class="info-grid">
              <div class="info-item">
                <div class="info-label">Data</div>
                <div class="info-value">${T}</div>
              </div>
              <div class="info-item">
                <div class="info-label">Horário</div>
                <div class="info-value">${d.time}</div>
              </div>
              ${d.duration?`
                <div class="info-item">
                  <div class="info-label">Duração</div>
                  <div class="info-value">${d.duration} minutos</div>
                </div>
              `:""}
              <div class="info-item">
                <div class="info-label">Status</div>
                <div class="info-value">
                  <span class="status-badge status-${d.status}">
                    ${he(d.status)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div class="section">
            <div class="section-title">Serviços e Profissionais</div>
            <div class="info-grid">
              <div class="info-item full-width">
                <div class="info-label">Serviço</div>
                <div class="info-value">${d.service}</div>
              </div>
              <div class="info-item full-width">
                <div class="info-label">Profissional(is)</div>
                <div class="info-value">${N||"Não especificado"}</div>
              </div>
            </div>
          </div>

          ${d.price?`
            <div class="section">
              <div class="section-title">Valores</div>
              <div class="info-item" style="text-align: center; padding: 20px;">
                <div class="info-label">Valor Total</div>
                <div class="price-highlight">R$ ${d.price.toFixed(2)}</div>
              </div>
            </div>
          `:""}

          ${d.notes?`
            <div class="section">
              <div class="section-title">Observações</div>
              <div class="notes-box">
                ${d.notes}
              </div>
            </div>
          `:""}

          <div class="footer">
            <p><strong>Studio Unhas Delicadas - Michele Fonseca e Equipe</strong></p>
            <p>Comanda impressa em ${new Date().toLocaleDateString("pt-BR")} às ${new Date().toLocaleTimeString("pt-BR")}</p>
            <p style="margin-top: 10px;">Obrigado pela preferência! 💅</p>
          </div>
        </body>
      </html>
    `;F.document.write(U),F.document.close(),F.onload=()=>{F.focus(),F.print()}},ve=[{key:"client",header:"Cliente"},{key:"service",header:"Serviço"},{key:"professionals",header:"Profissionais",render:d=>{const N=d.professionals.map(k=>{var T;return(T=Ze.find(F=>F.id===k))==null?void 0:T.name}).filter(Boolean);return N.length===0?"-":N.length===1?N[0]:t.jsxs("div",{className:"flex flex-wrap gap-1",children:[t.jsx(ke,{variant:"secondary",children:N[0]}),N.length>1&&t.jsxs(ke,{variant:"outline",children:["+",N.length-1]})]})}},{key:"date",header:"Data",render:d=>new Date(d.date).toLocaleDateString("pt-BR")},{key:"time",header:"Horário"},{key:"status",header:"Status",render:d=>t.jsx(ke,{variant:Z(d.status),children:he(d.status)})},{key:"actions",header:"Ações",render:d=>t.jsxs("div",{className:"flex gap-2",children:[t.jsx(Y,{variant:"ghost",size:"icon",onClick:()=>je(d),title:"Imprimir Comanda",children:t.jsx(Bt,{className:"h-4 w-4"})}),(d.status==="scheduled"||d.status==="confirmed")&&j("appointments","edit")&&t.jsx(Y,{variant:"ghost",size:"icon",onClick:()=>me(d),title:"Finalizar Atendimento",children:t.jsx(Tn,{className:"h-4 w-4 text-success"})}),j("appointments","edit")&&t.jsx(Y,{variant:"ghost",size:"icon",onClick:()=>C(d),children:t.jsx(sa,{className:"h-4 w-4"})}),j("appointments","delete")&&t.jsx(Y,{variant:"ghost",size:"icon",onClick:()=>O(d.id),children:t.jsx(ia,{className:"h-4 w-4 text-destructive"})})]})}];return t.jsxs("div",{className:"space-y-6",children:[t.jsxs("div",{className:"flex items-center justify-between",children:[t.jsxs("div",{children:[t.jsx("h1",{className:"text-3xl font-bold tracking-tight",children:"Agendamentos"}),t.jsx("p",{className:"text-muted-foreground",children:"Gerencie os agendamentos do salão"})]}),j("appointments","create")&&t.jsxs(Y,{className:"shadow-md",onClick:()=>C(),children:[t.jsx(Je,{className:"mr-2 h-4 w-4"}),"Novo Agendamento"]})]}),t.jsx(zn,{data:e,columns:ve,searchPlaceholder:"Buscar agendamentos..."}),t.jsx(Rt,{open:i,onOpenChange:l,children:t.jsxs(Tt,{className:"max-w-3xl max-h-[90vh] overflow-y-auto",children:[t.jsxs(Wt,{children:[t.jsx($t,{children:f?"Editar Agendamento":"Novo Agendamento"}),t.jsx(Et,{children:"Preencha os dados do agendamento. Campos marcados são obrigatórios."})]}),t.jsx(It,{...b,children:t.jsxs("form",{onSubmit:b.handleSubmit(M),className:"space-y-4",children:[t.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[t.jsx(E,{control:b.control,name:"client",render:({field:d})=>t.jsxs(L,{children:[t.jsx(I,{children:"Cliente *"}),t.jsx(z,{children:t.jsx(de,{placeholder:"Nome do cliente",...d})}),t.jsx(B,{})]})}),t.jsx(E,{control:b.control,name:"clientPhone",render:({field:d})=>t.jsxs(L,{children:[t.jsx(I,{children:"Telefone"}),t.jsx(z,{children:t.jsx(de,{placeholder:"(00) 00000-0000",...d})}),t.jsx(B,{})]})})]}),t.jsx(E,{control:b.control,name:"service",render:({field:d})=>t.jsxs(L,{children:[t.jsx(I,{children:"Serviço *"}),t.jsxs(re,{onValueChange:N=>{d.onChange(N);const k=Nt.find(T=>T.name===N);k&&(b.setValue("duration",k.duration),b.setValue("price",k.price))},value:d.value,children:[t.jsx(z,{children:t.jsx(se,{children:t.jsx(ie,{placeholder:"Selecione o serviço"})})}),t.jsx(le,{children:Nt.map(N=>t.jsxs(R,{value:N.name,children:[N.name," - ",N.duration,"min - R$ ",N.price.toFixed(2)]},N.id))})]}),t.jsx(B,{})]})}),t.jsx(E,{control:b.control,name:"professionals",render:()=>t.jsxs(L,{children:[t.jsx(I,{children:"Profissionais *"}),t.jsx("div",{className:"grid grid-cols-2 gap-4 border rounded-md p-4",children:Ze.map(d=>t.jsx(E,{control:b.control,name:"professionals",render:({field:N})=>{var k;return t.jsxs(L,{className:"flex flex-row items-start space-x-3 space-y-0",children:[t.jsx(z,{children:t.jsx(ra,{checked:(k=N.value)==null?void 0:k.includes(d.id),onCheckedChange:T=>{var F;return T?N.onChange([...N.value,d.id]):N.onChange((F=N.value)==null?void 0:F.filter(U=>U!==d.id))}})}),t.jsx(I,{className:"font-normal cursor-pointer",children:d.name})]},d.id)}},d.id))}),t.jsx(B,{})]})}),t.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4",children:[t.jsx(E,{control:b.control,name:"date",render:({field:d})=>t.jsxs(L,{className:"flex flex-col",children:[t.jsx(I,{children:"Data *"}),t.jsxs(Yr,{children:[t.jsx(Vr,{asChild:!0,children:t.jsx(z,{children:t.jsxs(Y,{variant:"outline",className:ce("pl-3 text-left font-normal",!d.value&&"text-muted-foreground"),children:[d.value?te(d.value,"PPP",{locale:yt}):t.jsx("span",{children:"Selecione a data"}),t.jsx(Rn,{className:"ml-auto h-4 w-4 opacity-50"})]})})}),t.jsx(pn,{className:"w-auto p-0",align:"start",children:t.jsx(an,{mode:"single",selected:d.value,onSelect:d.onChange,disabled:N=>N<new Date(new Date().setHours(0,0,0,0)),locale:yt,initialFocus:!0})})]}),t.jsx(B,{})]})}),t.jsx(E,{control:b.control,name:"time",render:({field:d})=>t.jsxs(L,{children:[t.jsx(I,{children:"Horário *"}),t.jsx(z,{children:t.jsx(de,{type:"time",...d})}),t.jsx(B,{})]})}),t.jsx(E,{control:b.control,name:"duration",render:({field:d})=>t.jsxs(L,{children:[t.jsx(I,{children:"Duração (min)"}),t.jsx(z,{children:t.jsx(de,{type:"number",placeholder:"60",...d})}),t.jsx(B,{})]})})]}),t.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[t.jsx(E,{control:b.control,name:"price",render:({field:d})=>t.jsxs(L,{children:[t.jsx(I,{children:"Preço (R$)"}),t.jsx(z,{children:t.jsx(de,{type:"number",step:"0.01",placeholder:"0.00",...d})}),t.jsx(B,{})]})}),t.jsx(E,{control:b.control,name:"status",render:({field:d})=>t.jsxs(L,{children:[t.jsx(I,{children:"Status *"}),t.jsxs(re,{onValueChange:d.onChange,value:d.value,children:[t.jsx(z,{children:t.jsx(se,{children:t.jsx(ie,{})})}),t.jsxs(le,{children:[t.jsx(R,{value:"scheduled",children:"Agendado"}),t.jsx(R,{value:"confirmed",children:"Confirmado"}),t.jsx(R,{value:"completed",children:"Concluído"}),t.jsx(R,{value:"cancelled",children:"Cancelado"})]})]}),t.jsx(B,{})]})})]}),t.jsx(E,{control:b.control,name:"notes",render:({field:d})=>t.jsxs(L,{children:[t.jsx(I,{children:"Observações"}),t.jsx(z,{children:t.jsx(Gn,{placeholder:"Observações sobre o agendamento",className:"resize-none",...d})}),t.jsx(B,{})]})}),t.jsxs(Lt,{children:[t.jsx(Y,{type:"button",variant:"outline",onClick:P,children:"Cancelar"}),t.jsx(Y,{type:"submit",children:f?"Salvar":"Criar"})]})]})})]})}),t.jsx(Yn,{open:c,onOpenChange:u,children:t.jsxs(Vn,{children:[t.jsxs(Hn,{children:[t.jsx(qn,{children:"Confirmar exclusão"}),t.jsx(Un,{children:"Tem certeza que deseja excluir este agendamento? Esta ação não pode ser desfeita."})]}),t.jsxs(Xn,{children:[t.jsx(Kn,{children:"Cancelar"}),t.jsx(Qn,{onClick:fe,children:"Excluir"})]})]})}),t.jsx(fa,{open:r,onOpenChange:s,appointment:n})]})}export{ls as default};
