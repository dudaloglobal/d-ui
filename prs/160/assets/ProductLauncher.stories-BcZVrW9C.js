import{r as p,ao as hn,j as r,h as V,ap as Y,d as oe}from"./iframe-Edi1pByU.js";import{B as Jr}from"./Button-BX-bmY0r.js";import{W as fn}from"./arg-types-aHTVF8Ke.js";import{c as Xr}from"./docs-source-C_O40UCi.js";import{U as bn,b as yn,c as xn}from"./uiScale-DBauGOvS.js";import{I as vn}from"./IconButton-Bwn3oLmm.js";import{H as Pn}from"./Heading-VRnfVUtT.js";import{P as jn}from"./Popover-DID-7jN-.js";import{a as re}from"./Skeleton-Bx-35ypE.js";import{T as Sn}from"./TextInput-Bfjh4TD9.js";import{c as Ln}from"./textControl-CQ-D92Uk.js";const wn=new Set(["provisioning","pending","awaiting_commission"]);function kn(e,n){const{status:a,included:s}=e;return a==="not_managed"?{product:e,section:"hidden"}:n?{product:e,section:"unavailable",reason:"establishmentClosed"}:!s&&(a==="not_declared"||a==="active")?{product:e,section:"add"}:a==="active"||a==="not_declared"?{product:e,section:"open"}:wn.has(a)?{product:e,section:"unavailable",reason:"pending"}:a==="failed"?{product:e,section:"unavailable",reason:"failed"}:a==="suspended"?{product:e,section:"unavailable",reason:"suspended"}:{product:e,section:"unavailable",reason:"closed"}}function ge(e){return e.normalize("NFD").replace(new RegExp("\\p{M}","gu"),"").toLowerCase().trim()}function Cn(e,n){const a=ge(n);return a===""?!0:ge(`${e.name} ${e.summary??""}`).includes(a)}const he=bn.filter(e=>e!=="neutral");function An(e){let n=0;for(const a of e)n=n*31+a.codePointAt(0)>>>0;return he[n%he.length]}function qn(e){const[n]=[...e.trim()];return n?n.toLocaleUpperCase():"?"}const ne=4;function fe(){return r.jsx("svg",{width:"20",height:"20",viewBox:"0 0 20 20",fill:"currentColor","aria-hidden":"true",children:[3,10,17].flatMap(e=>[3,10,17].map(n=>r.jsx("circle",{cx:e,cy:n,r:"1.6"},`${e}-${n}`)))})}function Nn({kind:e}){return r.jsx("span",{"aria-hidden":"true",className:"bg-surface-raised border-line text-fg-muted absolute -right-1 -bottom-1 grid size-5 place-items-center rounded-full border",children:r.jsx("svg",{width:"10",height:"10",viewBox:"0 0 10 10",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",children:e==="plus"?r.jsx("path",{d:"M5 1.5v7M1.5 5h7"}):r.jsxs(r.Fragment,{children:[r.jsx("rect",{x:"2",y:"4.5",width:"6",height:"4",rx:"1"}),r.jsx("path",{d:"M3.5 4.5V3a1.5 1.5 0 0 1 3 0v1.5"})]})})})}function En({product:e,muted:n,badge:a}){const s=An(e.key);return r.jsxs("span",{"aria-hidden":"true","data-d-ui-product-icon":"",style:xn(s,22),className:V("relative grid size-11 place-items-center rounded-xl text-lg font-semibold",yn[s],n&&"opacity-50 saturate-50"),children:[qn(e.name),a?r.jsx(Nn,{kind:a}):null]})}const ae="hover:bg-surface-hover focus-visible:ring-focus focus-visible:ring-2",Q="flex w-full min-w-0 flex-col items-center gap-2 rounded-xl px-1 py-3 text-center text-xs outline-none";function be({entry:e,audience:n,labels:a,onSelectProduct:s}){const{product:i,section:c,reason:l}=e,m=l===void 0?void 0:(n==="admin"?a.reasonAdmin:a.reasonMember)[l],g=c!=="open",G=c==="add"?n==="admin"?"plus":"lock":void 0,h=r.jsxs(r.Fragment,{children:[r.jsx(En,{product:i,muted:g,badge:G}),r.jsx("span",{className:V("font-medium break-words",g&&"text-fg-muted"),children:i.name}),i.summary?r.jsx("span",{className:"sr-only",children:i.summary}):null,m?r.jsx("span",{className:"text-fg-muted text-xs leading-tight break-words",children:m}):null]});return c==="open"&&i.href?r.jsx("a",{href:i.href,className:V(Q,ae),children:h}):c==="open"&&s?r.jsx("button",{type:"button",onClick:()=>s(i),className:V(Q,ae),children:h}):r.jsx("div",{className:Q,children:h})}function te({children:e}){return r.jsx("ul",{className:"grid list-none grid-cols-5 gap-0.5 p-0",children:e})}function Mn(){return r.jsxs("div",{"aria-hidden":"true",className:"flex flex-col gap-3",children:[r.jsx(re,{height:36,className:"rounded-md"}),r.jsx(te,{children:Array.from({length:ne+1},(e,n)=>r.jsxs("li",{className:"flex flex-col items-center gap-2 px-1 py-3",children:[r.jsx(re,{size:44,className:"rounded-xl"}),r.jsx(re,{shape:"text",width:"70%"})]},n))})]})}function J({products:e,audience:n="member",loading:a=!1,error:s=!1,establishmentClosed:i=!1,paymentPending:c=!1,footer:l,onSelectProduct:m,onRetry:g,labels:G,placement:h="bottom-end",open:nn,defaultOpen:an,onOpenChange:tn}){const u=p.useMemo(()=>hn(G),[G]),ce=p.useId(),[X,sn]=p.useState(""),[Z,on]=p.useState(!1),ee=p.useMemo(()=>e.map(o=>kn(o,i)).filter(o=>o.section!=="hidden"),[e,i]),un=X.trim()!=="",H=ee.filter(o=>Cn(o.product,X)),K=H.filter(o=>o.section!=="add"),le=H.filter(o=>o.section==="add"),me=!un&&K.length>ne,dn=me&&!Z?K.slice(0,ne):K,cn=n==="admin"&&c,pe=!a&&!s&&ee.length>0&&H.length===0,ln=a?u.loading:pe?u.noResult:"",mn=ee.length===0?r.jsx("p",{className:"text-fg-muted px-1 py-4 text-center text-sm",children:u.empty}):H.length===0?null:r.jsxs(r.Fragment,{children:[K.length>0?r.jsxs(te,{children:[dn.map(o=>r.jsx("li",{className:"min-w-0",children:r.jsx(be,{entry:o,audience:n,labels:u,onSelectProduct:m})},o.product.key)),me?r.jsx("li",{className:"min-w-0",children:r.jsxs("button",{type:"button","aria-expanded":Z,onClick:()=>on(o=>!o),className:V(Q,ae),children:[r.jsx("span",{"aria-hidden":"true",className:"text-fg-muted grid size-11 place-items-center",children:r.jsx(fe,{})}),r.jsx("span",{className:"font-medium",children:Z?u.less:u.more})]})}):null]}):null,le.length>0?r.jsxs("section",{"aria-labelledby":ce,className:"border-line border-t pt-3",children:[r.jsx(Pn,{level:2,size:"body",id:ce,className:"px-1 pb-2",children:n==="admin"?u.add:u.notIncluded}),r.jsx(te,{children:le.map(o=>r.jsx("li",{className:"min-w-0",children:r.jsx(be,{entry:o,audience:n,labels:u})},o.product.key))}),n==="member"?r.jsx("p",{className:"text-fg-muted px-1 pt-2 text-xs",children:u.memberHint}):null]}):null]}),pn=a?r.jsx(Mn,{}):s?r.jsxs("div",{className:"flex flex-col items-start gap-2 p-3 text-sm",children:[r.jsx("p",{role:"alert",children:u.error}),g?r.jsx(Jr,{variant:"ghost",size:"sm",onClick:g,children:u.retry}):null]}):r.jsxs(r.Fragment,{children:[cn?r.jsx("p",{className:"bg-warning/10 text-fg rounded-lg px-3 py-2 text-xs",children:u.paymentPending}):null,mn]}),gn=r.jsxs("div",{className:"flex flex-col gap-3",children:[a||s?null:r.jsx(Sn,{type:"search",icon:r.jsx(Ln,{}),"aria-label":u.search,placeholder:u.search,value:X,onChange:o=>sn(o.target.value)}),r.jsx("div",{role:"status",className:pe?"text-fg-muted px-1 py-4 text-center text-sm":"d-ui-visually-hidden",children:ln}),pn]});return r.jsx(jn,{trapFocus:!0,arrow:!1,placement:h,open:nn,defaultOpen:an,onOpenChange:tn,"aria-label":u.trigger,className:"border-brand w-[min(26rem,calc(100vw-1rem))] max-w-none border-2 p-3",content:r.jsxs("div",{"data-d-ui-product-launcher":"",children:[gn,l&&!a?r.jsx("div",{className:"border-line mt-3 flex items-center justify-between gap-3 border-t pt-3 text-xs",children:l}):null]}),children:r.jsx(vn,{variant:"ghost",radius:"control",icon:r.jsx(fe,{}),"aria-label":u.trigger})})}J.__docgenInfo={description:`Lanceur de produits : un bouton à neuf points qui ouvre la liste des
produits Dudalo de l'établissement.

**Le composant ne connaît aucun produit.** Noms, résumés et états viennent de
l'API ; un produit déclaré demain au catalogue apparaît sans nouveau code,
avec un monogramme coloré déduit de sa clé. Il ne montre que ce qu'on lui
donne : le filtre des produits à venir se fait côté API, jamais ici.

La couleur de la bordure suit la marque du tenant (\`--d-ui-color-brand\`),
que le portail du \`Popover\` reprend de l'hôte.`,methods:[],displayName:"ProductLauncher",props:{products:{required:!0,tsType:{name:"unknown"},description:`Produits reçus de l'API, déjà filtrés côté serveur : le composant ne
reçoit ni ne montre jamais un produit à venir.`},audience:{required:!1,tsType:{name:"union",raw:"'admin' | 'member'",elements:[{name:"literal",value:"'admin'"},{name:"literal",value:"'member'"}]},description:"Vue de l'utilisateur. `member` ne lit jamais l'état du paiement.",defaultValue:{value:"'member'",computed:!1}},loading:{required:!1,tsType:{name:"boolean"},description:"Chargement : un squelette de la même forme que l'état final.",defaultValue:{value:"false",computed:!1}},error:{required:!1,tsType:{name:"boolean"},description:"API injoignable ou refus : un message, jamais d'erreur technique.",defaultValue:{value:"false",computed:!1}},establishmentClosed:{required:!1,tsType:{name:"boolean"},description:"Établissement fermé : tout est grisé.",defaultValue:{value:"false",computed:!1}},paymentPending:{required:!1,tsType:{name:"boolean"},description:"Paiement attendu. Ignoré pour un `member`.",defaultValue:{value:"false",computed:!1}},footer:{required:!1,tsType:{name:"ReactNode"},description:"Pied du panneau : offre, lien d'abonnement… fourni par l'hôte."},onSelectProduct:{required:!1,tsType:{name:"signature",type:"function",raw:"(product: ProductLauncherProduct) => void",signature:{arguments:[{type:{name:"signature",type:"object",raw:`{
  /** Clé stable du produit, déclarée au catalogue de l'API. */
  key: string;
  /** Nom lu au catalogue : le composant ne connaît aucun nom de produit. */
  name: string;
  /** Résumé lu au catalogue ; sert aussi à la recherche. */
  summary?: string;
  status: ProductLauncherStatus | (string & {});
  /** Le produit est dans les droits de l'établissement. */
  included: boolean;
  /** Adresse d'ouverture, fournie par l'application hôte. */
  href?: string;
}`,signature:{properties:[{key:"key",value:{name:"string",required:!0},description:"Clé stable du produit, déclarée au catalogue de l'API."},{key:"name",value:{name:"string",required:!0},description:"Nom lu au catalogue : le composant ne connaît aucun nom de produit."},{key:"summary",value:{name:"string",required:!1},description:"Résumé lu au catalogue ; sert aussi à la recherche."},{key:"status",value:{name:"union",raw:"ProductLauncherStatus | (string & {})",elements:[{name:"union",raw:`| 'active'
| 'provisioning'
| 'pending'
| 'awaiting_commission'
| 'suspended'
| 'failed'
| 'closed'
| 'not_declared'
| 'not_managed'`,elements:[{name:"literal",value:"'active'"},{name:"literal",value:"'provisioning'"},{name:"literal",value:"'pending'"},{name:"literal",value:"'awaiting_commission'"},{name:"literal",value:"'suspended'"},{name:"literal",value:"'failed'"},{name:"literal",value:"'closed'"},{name:"literal",value:"'not_declared'"},{name:"literal",value:"'not_managed'"}]},{name:"unknown"}],required:!0}},{key:"included",value:{name:"boolean",required:!0},description:"Le produit est dans les droits de l'établissement."},{key:"href",value:{name:"string",required:!1},description:"Adresse d'ouverture, fournie par l'application hôte."}]}},name:"product"}],return:{name:"void"}}},description:"Ouverture d'un produit sans `href` (sinon le produit est un lien)."},onRetry:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},labels:{required:!1,tsType:{name:"intersection",raw:`Partial<
  Omit<ProductLauncherLabels, 'reasonAdmin' | 'reasonMember'>
> & {
  reasonAdmin?: Partial<ProductLauncherLabels['reasonAdmin']>;
  reasonMember?: Partial<ProductLauncherLabels['reasonMember']>;
}`,elements:[{name:"Partial",elements:[{name:"Omit",elements:[{name:"signature",type:"object",raw:`{
  /** Nom accessible du lanceur. */
  trigger: string;
  search: string;
  noResult: string;
  more: string;
  less: string;
  add: string;
  notIncluded: string;
  memberHint: string;
  paymentPending: string;
  empty: string;
  error: string;
  retry: string;
  loading: string;
  /** Raison affichée sous un produit grisé, pour l'administrateur. */
  reasonAdmin: Record<ProductLauncherReason, string>;
  /** Idem pour un membre : renvoie vers l'administrateur, sans détail. */
  reasonMember: Record<ProductLauncherReason, string>;
}`,signature:{properties:[{key:"trigger",value:{name:"string",required:!0},description:"Nom accessible du lanceur."},{key:"search",value:{name:"string",required:!0}},{key:"noResult",value:{name:"string",required:!0}},{key:"more",value:{name:"string",required:!0}},{key:"less",value:{name:"string",required:!0}},{key:"add",value:{name:"string",required:!0}},{key:"notIncluded",value:{name:"string",required:!0}},{key:"memberHint",value:{name:"string",required:!0}},{key:"paymentPending",value:{name:"string",required:!0}},{key:"empty",value:{name:"string",required:!0}},{key:"error",value:{name:"string",required:!0}},{key:"retry",value:{name:"string",required:!0}},{key:"loading",value:{name:"string",required:!0}},{key:"reasonAdmin",value:{name:"Record",elements:[{name:"union",raw:"'pending' | 'failed' | 'suspended' | 'closed' | 'establishmentClosed'",elements:[{name:"literal",value:"'pending'"},{name:"literal",value:"'failed'"},{name:"literal",value:"'suspended'"},{name:"literal",value:"'closed'"},{name:"literal",value:"'establishmentClosed'"}]},{name:"string"}],raw:"Record<ProductLauncherReason, string>",required:!0},description:"Raison affichée sous un produit grisé, pour l'administrateur."},{key:"reasonMember",value:{name:"Record",elements:[{name:"union",raw:"'pending' | 'failed' | 'suspended' | 'closed' | 'establishmentClosed'",elements:[{name:"literal",value:"'pending'"},{name:"literal",value:"'failed'"},{name:"literal",value:"'suspended'"},{name:"literal",value:"'closed'"},{name:"literal",value:"'establishmentClosed'"}]},{name:"string"}],raw:"Record<ProductLauncherReason, string>",required:!0},description:"Idem pour un membre : renvoie vers l'administrateur, sans détail."}]}},{name:"union",raw:"'reasonAdmin' | 'reasonMember'",elements:[{name:"literal",value:"'reasonAdmin'"},{name:"literal",value:"'reasonMember'"}]}],raw:"Omit<ProductLauncherLabels, 'reasonAdmin' | 'reasonMember'>"}],raw:`Partial<
  Omit<ProductLauncherLabels, 'reasonAdmin' | 'reasonMember'>
>`},{name:"signature",type:"object",raw:`{
  reasonAdmin?: Partial<ProductLauncherLabels['reasonAdmin']>;
  reasonMember?: Partial<ProductLauncherLabels['reasonMember']>;
}`,signature:{properties:[{key:"reasonAdmin",value:{name:"Partial",elements:[{name:"Record",raw:"ProductLauncherLabels['reasonAdmin']"}],raw:"Partial<ProductLauncherLabels['reasonAdmin']>",required:!1}},{key:"reasonMember",value:{name:"Partial",elements:[{name:"Record",raw:"ProductLauncherLabels['reasonMember']"}],raw:"Partial<ProductLauncherLabels['reasonMember']>",required:!1}}]}}]},description:""},placement:{required:!1,tsType:{name:"union",raw:`| 'top'
| 'top-start'
| 'top-end'
| 'bottom'
| 'bottom-start'
| 'bottom-end'
| 'left'
| 'left-start'
| 'left-end'
| 'right'
| 'right-start'
| 'right-end'`,elements:[{name:"literal",value:"'top'"},{name:"literal",value:"'top-start'"},{name:"literal",value:"'top-end'"},{name:"literal",value:"'bottom'"},{name:"literal",value:"'bottom-start'"},{name:"literal",value:"'bottom-end'"},{name:"literal",value:"'left'"},{name:"literal",value:"'left-start'"},{name:"literal",value:"'left-end'"},{name:"literal",value:"'right'"},{name:"literal",value:"'right-start'"},{name:"literal",value:"'right-end'"}]},description:"",defaultValue:{value:"'bottom-end'",computed:!1}},open:{required:!1,tsType:{name:"boolean"},description:""},defaultOpen:{required:!1,tsType:{name:"boolean"},description:""},onOpenChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(open: boolean) => void",signature:{arguments:[{type:{name:"boolean"},name:"open"}],return:{name:"void"}}},description:""}}};const d=[{key:"lms",name:"Dudalo LMS",summary:"Cours, ressources et suivi pédagogique.",status:"active",included:!0,href:"#lms"},{key:"academy",name:"Dudalo Académie",summary:"Créez et vendez vos cours en ligne.",status:"active",included:!0,href:"#academy"},{key:"agents",name:"Dudalo Agents",summary:"Des assistants pour votre équipe.",status:"not_declared",included:!1}],ie=[...d.slice(0,2),...Array.from({length:5},(e,n)=>({key:`produit-${n}`,name:`Produit ${n+1}`,summary:"Un produit déclaré au catalogue.",status:"active",included:!0,href:`#produit-${n}`}))],Zr=[{key:"lms",name:"Dudalo LMS",status:"pending",included:!0},{key:"academy",name:"Dudalo Académie",status:"failed",included:!0},{key:"meet",name:"Dudalo Meet",status:"suspended",included:!0},{key:"agents",name:"Dudalo Agents",status:"closed",included:!0}],Rn=[{key:"quantum-x",name:"Dudalo Quantique",summary:"Déclaré hier au catalogue.",status:"active",included:!0,href:"#quantum"}],On=d.map(e=>({...e,href:void 0})),Bn=[{key:"gestion",name:"Gestion-pédagogique-et-administrative",summary:"Un nom sans espace, plus long que sa colonne.",status:"active",included:!0,href:"#gestion"},{key:"evaluations",name:"Évaluations et délibérations des examens",summary:"Un nom de plusieurs mots.",status:"active",included:!0,href:"#evaluations"},{key:"agents",name:"Assistants intelligents pour toute votre équipe",status:"failed",included:!0}],{userEvent:ue,within:de}=__STORYBOOK_MODULE_TEST__,Tn="import { ProductLauncher } from '@dudaloglobal/d-ui';",_n={title:"Components/ProductLauncher",component:J,argTypes:fn,render:(e,{globals:n})=>rn(e,n),parameters:{layout:"fullscreen",controls:{include:["audience","loading","error","establishmentClosed","paymentPending"]}}};function en({children:e,justify:n="justify-end",align:a="items-start"}){return r.jsx("div",{className:`flex min-h-[34rem] p-3 ${n} ${a}`,children:r.jsx("div",{className:"flex items-center gap-2",children:e})})}function In(e){return r.jsxs(r.Fragment,{children:[r.jsx("span",{children:e.footer}),r.jsx("a",{href:"#abonnement",className:"text-link font-semibold",children:e.manage})]})}function rn(e,n,{defaultOpen:a=!0,justify:s,align:i}={}){const c=Y(oe(n.locale));return r.jsx(en,{justify:s,align:i,children:r.jsx(J,{...e,defaultOpen:a,labels:e.labels??c,footer:e.audience==="admin"?In(c):void 0})})}const se=Y("fr"),zn=`const footer = (
    <>
        <span>${se.footer}</span>
        <a href="#abonnement" className="text-link font-semibold">
            ${se.manage}
        </a>
    </>
);`;function Dn(e,{defaultOpen:n=!0}={},a=""){const s=e.audience==="admin",c=`<ProductLauncher ${[e.products.length===0?"products={[]}":"products={products}",e.audience?`audience="${e.audience}"`:"",e.loading?"loading":"",e.error?"error":"",e.establishmentClosed?"establishmentClosed":"",e.paymentPending?"paymentPending":"",e.onSelectProduct?"onSelectProduct={open}":"",e.onRetry?"onRetry={reload}":"",e.placement?`placement="${e.placement}"`:"",n?"defaultOpen":"","labels={labels}",s?"footer={footer}":""].filter(Boolean).join(" ")} />`,l=e.labels?"":"// labels : les textes de l'application",m=[s?zn:"",l,a].filter(Boolean).join(`

`);return Xr(Tn,c,m)}function t(e,n,{options:a,prelude:s}={}){return{name:n,args:e,parameters:Dn(e,a,s),...a?{render:(i,{globals:c})=>rn(i,c,a)}:{}}}const Fn="// products : la clé `products` de GET /me/entitlements",f=t({products:d.slice(0,2)},"Par défaut",{prelude:Fn}),b=t({products:d.slice(0,2),audience:"member",paymentPending:!0},"Membre"),y=t({products:d,audience:"admin"},"Administrateur"),x=t({products:d,audience:"member"},"Membre, produits non inclus"),v={...t({products:d,audience:"admin"},"Recherche sans résultat",{prelude:"// l’utilisateur saisit « zzz » dans la recherche : aucun produit ne correspond"}),play:async()=>{const e=await de(document.body).findByRole("searchbox");await ue.type(e,"zzz")}},P={...t({products:ie,audience:"admin"},"Recherche avec résultat",{prelude:"// l’utilisateur saisit « Produit 5 » : le produit replié derrière « Plus de produits » apparaît"}),play:async()=>{const e=await de(document.body).findByRole("searchbox");await ue.type(e,"Produit 5")}},j=t({products:ie,audience:"admin"},"Plus de produits"),S={...t({products:ie,audience:"admin"},"Plus de produits, déplié",{prelude:"// l’utilisateur a cliqué sur « Plus de produits »"}),play:async({globals:e})=>{const n=Y(oe(e.locale)),a=await de(document.body).findByRole("button",{name:n.more});await ue.click(a)}},L=t({products:Bn,audience:"admin"},"Noms longs"),w=t({audience:"admin",products:Zr},"Mise en place et pannes"),k=t({audience:"member",products:Zr},"Mise en place, membre"),C=t({products:d,audience:"admin",paymentPending:!0},"Paiement attendu"),A=t({products:d,audience:"admin",establishmentClosed:!0},"Établissement fermé"),q=t({products:d,audience:"member",establishmentClosed:!0},"Établissement fermé, membre"),N=t({audience:"admin",products:Rn},"Produit inconnu du code",{prelude:"// products : un produit déclaré hier au catalogue, inconnu du code"}),E=t({audience:"member",products:d,labels:{trigger:"Applications",search:"Chercher une application"}},"Textes partiels",{prelude:`// deux textes seulement : le reste retombe sur l'anglais
const labels = { trigger: 'Applications', search: 'Chercher une application' };`}),M=t({products:On,onSelectProduct:()=>{}},"Sans adresse",{prelude:"// un produit sans href est un bouton qui appelle onSelectProduct"}),R=t({products:d.slice(0,2),onSelectProduct:()=>{}},"Adresse et gestionnaire",{prelude:"// les produits ont un href : le lien l’emporte, onSelectProduct n’est pas appelé"}),O=t({products:d},"Au repos",{options:{defaultOpen:!1}});function Un({args:e,globals:n}){const a=Y(oe(n.locale)),[s,i]=p.useState(!1);return r.jsxs(en,{children:[r.jsx(Jr,{variant:"secondary","aria-haspopup":"dialog",onClick:()=>i(!0),children:a.open}),r.jsx(J,{...e,open:s,onOpenChange:i,labels:a})]})}const B={name:"Contrôlé",args:{products:d},parameters:Xr("import { Button, ProductLauncher } from '@dudaloglobal/d-ui';",`<>
    <Button variant="secondary" aria-haspopup="dialog" onClick={() => setOpen(true)}>
        ${se.open}
    </Button>
    <ProductLauncher products={products} open={open} onOpenChange={setOpen} labels={labels} />
</>`,`// Échap et un clic à l'extérieur ferment le panneau : onOpenChange reçoit false
const [open, setOpen] = useState(false);`),render:(e,{globals:n})=>r.jsx(Un,{args:e,globals:n})},T=t({products:d,placement:"bottom-start"},"Placement",{options:{defaultOpen:!0,justify:"justify-start"}}),_=t({products:d,placement:"top-end"},"Placement vers le haut",{options:{defaultOpen:!0,align:"items-end"}}),I=t({products:d.slice(0,2),audience:"admin"},"Avec un pied"),z=t({products:[],loading:!0,audience:"admin"},"Chargement avec un pied"),D=t({products:[],loading:!0,audience:"member"},"Chargement"),F=t({products:[],error:!0,audience:"member"},"Erreur"),U=t({products:[],error:!0,audience:"admin"},"Erreur, administrateur"),$=t({products:[],error:!0,onRetry:()=>{},audience:"member"},"Erreur avec réessai"),W=t({products:[],audience:"member"},"Liste vide"),$n=["Default","Member","Admin","MemberNotIncluded","SearchNoResult","SearchFinds","MoreProducts","MoreProductsExpanded","LongNames","SetUpAndFailures","SetUpMember","PaymentPending","EstablishmentClosed","EstablishmentClosedMember","UnknownProduct","PartialLabels","WithoutAddress","LinkWins","AtRest","Controlled","Placement","PlacementTop","WithFooter","LoadingWithFooter","Loading","ErrorState","ErrorAdmin","ErrorWithRetry","EmptyList"];var ye,xe,ve;f.parameters={...f.parameters,docs:{...(ye=f.parameters)==null?void 0:ye.docs,source:{originalSource:`story({
  products: demoProducts.slice(0, 2)
}, 'Par défaut', {
  prelude: fromApi
})`,...(ve=(xe=f.parameters)==null?void 0:xe.docs)==null?void 0:ve.source}}};var Pe,je,Se;b.parameters={...b.parameters,docs:{...(Pe=b.parameters)==null?void 0:Pe.docs,source:{originalSource:`story({
  products: demoProducts.slice(0, 2),
  audience: 'member',
  paymentPending: true
}, 'Membre')`,...(Se=(je=b.parameters)==null?void 0:je.docs)==null?void 0:Se.source}}};var Le,we,ke;y.parameters={...y.parameters,docs:{...(Le=y.parameters)==null?void 0:Le.docs,source:{originalSource:`story({
  products: demoProducts,
  audience: 'admin'
}, 'Administrateur')`,...(ke=(we=y.parameters)==null?void 0:we.docs)==null?void 0:ke.source}}};var Ce,Ae,qe;x.parameters={...x.parameters,docs:{...(Ce=x.parameters)==null?void 0:Ce.docs,source:{originalSource:`story({
  products: demoProducts,
  audience: 'member'
}, 'Membre, produits non inclus')`,...(qe=(Ae=x.parameters)==null?void 0:Ae.docs)==null?void 0:qe.source}}};var Ne,Ee,Me;v.parameters={...v.parameters,docs:{...(Ne=v.parameters)==null?void 0:Ne.docs,source:{originalSource:`{
  ...story({
    products: demoProducts,
    audience: 'admin'
  }, 'Recherche sans résultat', {
    prelude: '// l’utilisateur saisit « zzz » dans la recherche : aucun produit ne correspond'
  }),
  play: async () => {
    const search = await within(document.body).findByRole('searchbox');
    await userEvent.type(search, 'zzz');
  }
}`,...(Me=(Ee=v.parameters)==null?void 0:Ee.docs)==null?void 0:Me.source}}};var Re,Oe,Be;P.parameters={...P.parameters,docs:{...(Re=P.parameters)==null?void 0:Re.docs,source:{originalSource:`{
  ...story({
    products: manyProducts,
    audience: 'admin'
  }, 'Recherche avec résultat', {
    prelude: '// l’utilisateur saisit « Produit 5 » : le produit replié derrière « Plus de produits » apparaît'
  }),
  play: async () => {
    const search = await within(document.body).findByRole('searchbox');
    await userEvent.type(search, 'Produit 5');
  }
}`,...(Be=(Oe=P.parameters)==null?void 0:Oe.docs)==null?void 0:Be.source}}};var Te,_e,Ie;j.parameters={...j.parameters,docs:{...(Te=j.parameters)==null?void 0:Te.docs,source:{originalSource:`story({
  products: manyProducts,
  audience: 'admin'
}, 'Plus de produits')`,...(Ie=(_e=j.parameters)==null?void 0:_e.docs)==null?void 0:Ie.source}}};var ze,De,Fe;S.parameters={...S.parameters,docs:{...(ze=S.parameters)==null?void 0:ze.docs,source:{originalSource:`{
  ...story({
    products: manyProducts,
    audience: 'admin'
  }, 'Plus de produits, déplié', {
    prelude: '// l’utilisateur a cliqué sur « Plus de produits »'
  }),
  play: async ({
    globals
  }) => {
    const copy = productLauncherCopy(docsLocale(globals.locale));
    const more = await within(document.body).findByRole('button', {
      name: copy.more
    });
    await userEvent.click(more);
  }
}`,...(Fe=(De=S.parameters)==null?void 0:De.docs)==null?void 0:Fe.source}}};var Ue,$e,We;L.parameters={...L.parameters,docs:{...(Ue=L.parameters)==null?void 0:Ue.docs,source:{originalSource:`story({
  products: longNamesProducts,
  audience: 'admin'
}, 'Noms longs')`,...(We=($e=L.parameters)==null?void 0:$e.docs)==null?void 0:We.source}}};var Ve,Ge,He;w.parameters={...w.parameters,docs:{...(Ve=w.parameters)==null?void 0:Ve.docs,source:{originalSource:`story({
  audience: 'admin',
  products: setUpProducts
}, 'Mise en place et pannes')`,...(He=(Ge=w.parameters)==null?void 0:Ge.docs)==null?void 0:He.source}}};var Ke,Qe,Ye;k.parameters={...k.parameters,docs:{...(Ke=k.parameters)==null?void 0:Ke.docs,source:{originalSource:`story({
  audience: 'member',
  products: setUpProducts
}, 'Mise en place, membre')`,...(Ye=(Qe=k.parameters)==null?void 0:Qe.docs)==null?void 0:Ye.source}}};var Je,Xe,Ze;C.parameters={...C.parameters,docs:{...(Je=C.parameters)==null?void 0:Je.docs,source:{originalSource:`story({
  products: demoProducts,
  audience: 'admin',
  paymentPending: true
}, 'Paiement attendu')`,...(Ze=(Xe=C.parameters)==null?void 0:Xe.docs)==null?void 0:Ze.source}}};var er,rr,nr;A.parameters={...A.parameters,docs:{...(er=A.parameters)==null?void 0:er.docs,source:{originalSource:`story({
  products: demoProducts,
  audience: 'admin',
  establishmentClosed: true
}, 'Établissement fermé')`,...(nr=(rr=A.parameters)==null?void 0:rr.docs)==null?void 0:nr.source}}};var ar,tr,sr;q.parameters={...q.parameters,docs:{...(ar=q.parameters)==null?void 0:ar.docs,source:{originalSource:`story({
  products: demoProducts,
  audience: 'member',
  establishmentClosed: true
}, 'Établissement fermé, membre')`,...(sr=(tr=q.parameters)==null?void 0:tr.docs)==null?void 0:sr.source}}};var or,ir,ur;N.parameters={...N.parameters,docs:{...(or=N.parameters)==null?void 0:or.docs,source:{originalSource:`story({
  audience: 'admin',
  products: unknownProducts
}, 'Produit inconnu du code', {
  prelude: '// products : un produit déclaré hier au catalogue, inconnu du code'
})`,...(ur=(ir=N.parameters)==null?void 0:ir.docs)==null?void 0:ur.source}}};var dr,cr,lr;E.parameters={...E.parameters,docs:{...(dr=E.parameters)==null?void 0:dr.docs,source:{originalSource:`story({
  audience: 'member',
  products: demoProducts,
  labels: {
    trigger: 'Applications',
    search: 'Chercher une application'
  }
}, 'Textes partiels', {
  prelude: "// deux textes seulement : le reste retombe sur l'anglais\\nconst labels = { trigger: 'Applications', search: 'Chercher une application' };"
})`,...(lr=(cr=E.parameters)==null?void 0:cr.docs)==null?void 0:lr.source}}};var mr,pr,gr;M.parameters={...M.parameters,docs:{...(mr=M.parameters)==null?void 0:mr.docs,source:{originalSource:`story({
  products: withoutAddressProducts,
  onSelectProduct: () => undefined
}, 'Sans adresse', {
  prelude: '// un produit sans href est un bouton qui appelle onSelectProduct'
})`,...(gr=(pr=M.parameters)==null?void 0:pr.docs)==null?void 0:gr.source}}};var hr,fr,br;R.parameters={...R.parameters,docs:{...(hr=R.parameters)==null?void 0:hr.docs,source:{originalSource:`story({
  products: demoProducts.slice(0, 2),
  onSelectProduct: () => undefined
}, 'Adresse et gestionnaire', {
  prelude: '// les produits ont un href : le lien l’emporte, onSelectProduct n’est pas appelé'
})`,...(br=(fr=R.parameters)==null?void 0:fr.docs)==null?void 0:br.source}}};var yr,xr,vr;O.parameters={...O.parameters,docs:{...(yr=O.parameters)==null?void 0:yr.docs,source:{originalSource:`story({
  products: demoProducts
}, 'Au repos', {
  options: {
    defaultOpen: false
  }
})`,...(vr=(xr=O.parameters)==null?void 0:xr.docs)==null?void 0:vr.source}}};var Pr,jr,Sr;B.parameters={...B.parameters,docs:{...(Pr=B.parameters)==null?void 0:Pr.docs,source:{originalSource:`{
  name: 'Contrôlé',
  args: {
    products: demoProducts
  },
  parameters: componentSource("import { Button, ProductLauncher } from '@dudaloglobal/d-ui';", \`<>
    <Button variant="secondary" aria-haspopup="dialog" onClick={() => setOpen(true)}>
        \${frCopy.open}
    </Button>
    <ProductLauncher products={products} open={open} onOpenChange={setOpen} labels={labels} />
</>\`, "// Échap et un clic à l'extérieur ferment le panneau : onOpenChange reçoit false\\nconst [open, setOpen] = useState(false);"),
  render: (args, {
    globals
  }) => <ControlledDemo args={args} globals={globals} />
}`,...(Sr=(jr=B.parameters)==null?void 0:jr.docs)==null?void 0:Sr.source}}};var Lr,wr,kr;T.parameters={...T.parameters,docs:{...(Lr=T.parameters)==null?void 0:Lr.docs,source:{originalSource:`story({
  products: demoProducts,
  placement: 'bottom-start'
}, 'Placement', {
  options: {
    defaultOpen: true,
    justify: 'justify-start'
  }
})`,...(kr=(wr=T.parameters)==null?void 0:wr.docs)==null?void 0:kr.source}}};var Cr,Ar,qr;_.parameters={..._.parameters,docs:{...(Cr=_.parameters)==null?void 0:Cr.docs,source:{originalSource:`story({
  products: demoProducts,
  placement: 'top-end'
}, 'Placement vers le haut', {
  options: {
    defaultOpen: true,
    align: 'items-end'
  }
})`,...(qr=(Ar=_.parameters)==null?void 0:Ar.docs)==null?void 0:qr.source}}};var Nr,Er,Mr;I.parameters={...I.parameters,docs:{...(Nr=I.parameters)==null?void 0:Nr.docs,source:{originalSource:`story({
  products: demoProducts.slice(0, 2),
  audience: 'admin'
}, 'Avec un pied')`,...(Mr=(Er=I.parameters)==null?void 0:Er.docs)==null?void 0:Mr.source}}};var Rr,Or,Br;z.parameters={...z.parameters,docs:{...(Rr=z.parameters)==null?void 0:Rr.docs,source:{originalSource:`story({
  products: [],
  loading: true,
  audience: 'admin'
}, 'Chargement avec un pied')`,...(Br=(Or=z.parameters)==null?void 0:Or.docs)==null?void 0:Br.source}}};var Tr,_r,Ir;D.parameters={...D.parameters,docs:{...(Tr=D.parameters)==null?void 0:Tr.docs,source:{originalSource:`story({
  products: [],
  loading: true,
  audience: 'member'
}, 'Chargement')`,...(Ir=(_r=D.parameters)==null?void 0:_r.docs)==null?void 0:Ir.source}}};var zr,Dr,Fr;F.parameters={...F.parameters,docs:{...(zr=F.parameters)==null?void 0:zr.docs,source:{originalSource:`story({
  products: [],
  error: true,
  audience: 'member'
}, 'Erreur')`,...(Fr=(Dr=F.parameters)==null?void 0:Dr.docs)==null?void 0:Fr.source}}};var Ur,$r,Wr;U.parameters={...U.parameters,docs:{...(Ur=U.parameters)==null?void 0:Ur.docs,source:{originalSource:`story({
  products: [],
  error: true,
  audience: 'admin'
}, 'Erreur, administrateur')`,...(Wr=($r=U.parameters)==null?void 0:$r.docs)==null?void 0:Wr.source}}};var Vr,Gr,Hr;$.parameters={...$.parameters,docs:{...(Vr=$.parameters)==null?void 0:Vr.docs,source:{originalSource:`story({
  products: [],
  error: true,
  onRetry: () => undefined,
  audience: 'member'
}, 'Erreur avec réessai')`,...(Hr=(Gr=$.parameters)==null?void 0:Gr.docs)==null?void 0:Hr.source}}};var Kr,Qr,Yr;W.parameters={...W.parameters,docs:{...(Kr=W.parameters)==null?void 0:Kr.docs,source:{originalSource:`story({
  products: [],
  audience: 'member'
}, 'Liste vide')`,...(Yr=(Qr=W.parameters)==null?void 0:Qr.docs)==null?void 0:Yr.source}}};const ra=Object.freeze(Object.defineProperty({__proto__:null,Admin:y,AtRest:O,Controlled:B,Default:f,EmptyList:W,ErrorAdmin:U,ErrorState:F,ErrorWithRetry:$,EstablishmentClosed:A,EstablishmentClosedMember:q,LinkWins:R,Loading:D,LoadingWithFooter:z,LongNames:L,Member:b,MemberNotIncluded:x,MoreProducts:j,MoreProductsExpanded:S,PartialLabels:E,PaymentPending:C,Placement:T,PlacementTop:_,SearchFinds:P,SearchNoResult:v,SetUpAndFailures:w,SetUpMember:k,UnknownProduct:N,WithFooter:I,WithoutAddress:M,__namedExportsOrder:$n,default:_n},Symbol.toStringTag,{value:"Module"}));export{y as A,B as C,f as D,A as E,L,b as M,ra as P,P as S,N as U,M as W,x as a,v as b,j as c,S as d,w as e,k as f,C as g,q as h,E as i,R as j,O as k,T as l,_ as m,I as n,z as o,D as p,F as q,U as r,$ as s,W as t};
