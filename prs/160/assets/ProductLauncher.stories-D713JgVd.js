import{r as h,ao as dn,j as r,h as K,ap as X,d as ie}from"./iframe-cVXVA6Xw.js";import{B as Yr}from"./Button-BDN6S2L7.js";import{W as cn}from"./arg-types-aHTVF8Ke.js";import{c as Jr}from"./docs-source-C_O40UCi.js";import{U as ln,b as mn,c as pn}from"./uiScale-DBauGOvS.js";import{I as gn}from"./IconButton-nJbNabcX.js";import{H as hn}from"./Heading-DIszw5T7.js";import{P as fn}from"./Popover-vhBMP8Al.js";import{a as ne}from"./Skeleton-BHutr9kH.js";import{T as bn}from"./TextInput-By4du9Vx.js";import{c as yn}from"./textControl-B_sf00bf.js";const xn=new Set(["provisioning","pending","awaiting_commission"]);function vn(e,n){const{status:a,included:s}=e;return a==="not_managed"?{product:e,section:"hidden"}:n?{product:e,section:"unavailable",reason:"establishmentClosed"}:a==="not_declared"||!s&&a==="active"?{product:e,section:"add"}:a==="active"?{product:e,section:"open"}:xn.has(a)?{product:e,section:"unavailable",reason:"pending"}:a==="failed"?{product:e,section:"unavailable",reason:"failed"}:a==="suspended"?{product:e,section:"unavailable",reason:"suspended"}:a==="closed"?{product:e,section:"unavailable",reason:"closed"}:{product:e,section:"unavailable",reason:"unavailable"}}function ge(e){return e.normalize("NFD").replace(new RegExp("\\p{M}","gu"),"").toLowerCase().trim()}function Pn(e,n){const a=ge(n);return a===""?!0:ge(`${e.name} ${e.summary??""}`).includes(a)}const he=ln.filter(e=>e!=="neutral"&&e!=="warning"&&e!=="danger");function jn(e){let n=0;for(const a of e)n=n*31+a.codePointAt(0)>>>0;return he[n%he.length]}function Sn(e){const n=e.trim().split(/\s+/),[a]=[...n.at(-1)??""];return a?a.toLocaleUpperCase():"?"}const ae=4;function Xr(){return r.jsx("svg",{width:"20",height:"20",viewBox:"0 0 20 20",fill:"currentColor","aria-hidden":"true",children:[3,10,17].flatMap(e=>[3,10,17].map(n=>r.jsx("circle",{cx:e,cy:n,r:"1.6"},`${e}-${n}`)))})}function Ln({kind:e}){return r.jsx("span",{"aria-hidden":"true",className:"bg-surface-raised border-line text-fg-muted absolute -right-1 -bottom-1 grid size-5 place-items-center rounded-full border",children:r.jsx("svg",{width:"10",height:"10",viewBox:"0 0 10 10",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",children:e==="plus"?r.jsx("path",{d:"M5 1.5v7M1.5 5h7"}):r.jsxs(r.Fragment,{children:[r.jsx("rect",{x:"2",y:"4.5",width:"6",height:"4",rx:"1"}),r.jsx("path",{d:"M3.5 4.5V3a1.5 1.5 0 0 1 3 0v1.5"})]})})})}function wn({product:e,muted:n,badge:a}){const s=jn(e.key);return r.jsxs("span",{"aria-hidden":"true","data-d-ui-product-icon":"",style:pn(s,22),className:K("relative grid size-11 place-items-center rounded-xl text-lg font-semibold",mn[s],n&&"opacity-50 saturate-50"),children:[Sn(e.name),a?r.jsx(Ln,{kind:a}):null]})}const te="hover:bg-surface-hover focus-visible:ring-focus focus-visible:ring-2",J="flex w-full min-w-0 flex-col items-center gap-2 rounded-xl px-1 py-3 text-center text-xs outline-none";function fe({entry:e,audience:n,labels:a,onSelectProduct:s}){const{product:o,section:c,reason:l}=e,m=l===void 0?void 0:(n==="admin"?a.reasonAdmin:a.reasonMember)[l],g=c!=="open",i=c==="add"?n==="admin"?"plus":"lock":void 0,p=r.jsxs(r.Fragment,{children:[r.jsx(wn,{product:o,muted:g,badge:i}),r.jsx("span",{className:K("font-medium break-words",g&&"text-fg-muted"),children:o.name}),o.summary?r.jsx("span",{className:"d-ui-visually-hidden",children:o.summary}):null,m?r.jsx("span",{className:"text-fg-muted text-xs leading-tight break-words",children:m}):null]});return c==="open"&&o.href?r.jsx("a",{href:o.href,className:K(J,te),children:p}):c==="open"&&s?r.jsx("button",{type:"button",onClick:()=>s(o),className:K(J,te),children:p}):r.jsx("div",{className:J,children:p})}function se({children:e}){return r.jsx("ul",{className:"grid list-none grid-cols-5 gap-0.5 p-0",children:e})}function kn(){return r.jsxs("div",{"aria-hidden":"true",className:"flex flex-col gap-3",children:[r.jsx(ne,{height:36,className:"rounded-md"}),r.jsx(se,{children:Array.from({length:ae+1},(e,n)=>r.jsxs("li",{className:"flex flex-col items-center gap-2 px-1 py-3",children:[r.jsx(ne,{size:44,className:"rounded-xl"}),r.jsx(ne,{shape:"text",width:"70%"})]},n))})]})}function Cn({products:e,audience:n,loading:a=!1,error:s=!1,establishmentClosed:o=!1,paymentPending:c=!1,footer:l,onSelectProduct:m,onRetry:g,labels:i}){const p=h.useId(),[f,ee]=h.useState(""),[b,y]=h.useState(!1),re=h.useMemo(()=>e.map(u=>vn(u,o)).filter(u=>u.section!=="hidden"),[e,o]),nn=f.trim()!=="",Q=re.filter(u=>Pn(u.product,f)),Y=Q.filter(u=>u.section!=="add"),le=Q.filter(u=>u.section==="add"),me=!nn&&Y.length>ae,an=me&&!b?Y.slice(0,ae):Y,tn=n==="admin"&&c,pe=!a&&!s&&re.length>0&&Q.length===0,sn=a?i.loading:pe?i.noResult:"",on=re.length===0?r.jsx("p",{className:"text-fg-muted px-1 py-4 text-center text-sm",children:i.empty}):Q.length===0?null:r.jsxs(r.Fragment,{children:[Y.length>0?r.jsxs(se,{children:[an.map(u=>r.jsx("li",{className:"min-w-0",children:r.jsx(fe,{entry:u,audience:n,labels:i,onSelectProduct:m})},u.product.key)),me?r.jsx("li",{className:"min-w-0",children:r.jsxs("button",{type:"button","aria-expanded":b,onClick:()=>y(u=>!u),className:K(J,te),children:[r.jsx("span",{"aria-hidden":"true",className:"text-fg-muted grid size-11 place-items-center",children:r.jsx(Xr,{})}),r.jsx("span",{className:"font-medium",children:b?i.less:i.more})]})}):null]}):null,le.length>0?r.jsxs("section",{"aria-labelledby":p,className:"border-line border-t pt-3",children:[r.jsx(hn,{level:2,size:"body",id:p,className:"px-1 pb-2",children:n==="admin"?i.add:i.notIncluded}),r.jsx(se,{children:le.map(u=>r.jsx("li",{className:"min-w-0",children:r.jsx(fe,{entry:u,audience:n,labels:i})},u.product.key))}),n==="member"?r.jsx("p",{className:"text-fg-muted px-1 pt-2 text-xs",children:i.memberHint}):null]}):null]}),un=a?r.jsx(kn,{}):s?r.jsxs("div",{className:"flex flex-col items-start gap-2 p-3 text-sm",children:[r.jsx("p",{role:"alert",children:i.error}),g?r.jsx(Yr,{variant:"ghost",size:"sm",onClick:g,children:i.retry}):null]}):r.jsxs(r.Fragment,{children:[tn?r.jsx("p",{className:"bg-warning/10 text-fg rounded-lg px-3 py-2 text-xs",children:i.paymentPending}):null,on]});return r.jsxs("div",{"data-d-ui-product-launcher":"",children:[r.jsxs("div",{className:"flex flex-col gap-3",children:[a||s?null:r.jsx(bn,{type:"search",icon:r.jsx(yn,{}),"aria-label":i.search,placeholder:i.search,value:f,onChange:u=>ee(u.target.value)}),r.jsx("div",{role:"status",className:pe?"text-fg-muted px-1 py-4 text-center text-sm":"d-ui-visually-hidden",children:sn}),un]}),l&&!a?r.jsx("div",{className:"border-line mt-3 flex items-center justify-between gap-3 border-t pt-3 text-xs",children:l}):null]})}function Z({products:e,audience:n="member",loading:a=!1,error:s=!1,establishmentClosed:o=!1,paymentPending:c=!1,footer:l,onSelectProduct:m,onRetry:g,labels:i,placement:p="bottom-end",open:f,defaultOpen:ee,onOpenChange:b}){const y=h.useMemo(()=>dn(i),[i]);return r.jsx(fn,{trapFocus:!0,arrow:!1,placement:p,open:f,defaultOpen:ee,onOpenChange:b,"aria-label":y.trigger,className:"border-brand w-[min(26rem,calc(100vw-1rem))] max-w-none border-2 p-3",content:r.jsx(Cn,{products:e,audience:n,loading:a,error:s,establishmentClosed:o,paymentPending:c,footer:l,onSelectProduct:m,onRetry:g,labels:y}),children:r.jsx(gn,{variant:"ghost",radius:"control",icon:r.jsx(Xr,{}),"aria-label":y.trigger})})}Z.__docgenInfo={description:`Lanceur de produits : un bouton à neuf points qui ouvre la liste des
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
}`,signature:{properties:[{key:"trigger",value:{name:"string",required:!0},description:"Nom accessible du lanceur."},{key:"search",value:{name:"string",required:!0}},{key:"noResult",value:{name:"string",required:!0}},{key:"more",value:{name:"string",required:!0}},{key:"less",value:{name:"string",required:!0}},{key:"add",value:{name:"string",required:!0}},{key:"notIncluded",value:{name:"string",required:!0}},{key:"memberHint",value:{name:"string",required:!0}},{key:"paymentPending",value:{name:"string",required:!0}},{key:"empty",value:{name:"string",required:!0}},{key:"error",value:{name:"string",required:!0}},{key:"retry",value:{name:"string",required:!0}},{key:"loading",value:{name:"string",required:!0}},{key:"reasonAdmin",value:{name:"Record",elements:[{name:"union",raw:"'pending' | 'failed' | 'suspended' | 'closed' | 'unavailable' | 'establishmentClosed'",elements:[{name:"literal",value:"'pending'"},{name:"literal",value:"'failed'"},{name:"literal",value:"'suspended'"},{name:"literal",value:"'closed'"},{name:"literal",value:"'unavailable'"},{name:"literal",value:"'establishmentClosed'"}]},{name:"string"}],raw:"Record<ProductLauncherReason, string>",required:!0},description:"Raison affichée sous un produit grisé, pour l'administrateur."},{key:"reasonMember",value:{name:"Record",elements:[{name:"union",raw:"'pending' | 'failed' | 'suspended' | 'closed' | 'unavailable' | 'establishmentClosed'",elements:[{name:"literal",value:"'pending'"},{name:"literal",value:"'failed'"},{name:"literal",value:"'suspended'"},{name:"literal",value:"'closed'"},{name:"literal",value:"'unavailable'"},{name:"literal",value:"'establishmentClosed'"}]},{name:"string"}],raw:"Record<ProductLauncherReason, string>",required:!0},description:"Idem pour un membre : renvoie vers l'administrateur, sans détail."}]}},{name:"union",raw:"'reasonAdmin' | 'reasonMember'",elements:[{name:"literal",value:"'reasonAdmin'"},{name:"literal",value:"'reasonMember'"}]}],raw:"Omit<ProductLauncherLabels, 'reasonAdmin' | 'reasonMember'>"}],raw:`Partial<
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
| 'right-end'`,elements:[{name:"literal",value:"'top'"},{name:"literal",value:"'top-start'"},{name:"literal",value:"'top-end'"},{name:"literal",value:"'bottom'"},{name:"literal",value:"'bottom-start'"},{name:"literal",value:"'bottom-end'"},{name:"literal",value:"'left'"},{name:"literal",value:"'left-start'"},{name:"literal",value:"'left-end'"},{name:"literal",value:"'right'"},{name:"literal",value:"'right-start'"},{name:"literal",value:"'right-end'"}]},description:"",defaultValue:{value:"'bottom-end'",computed:!1}},open:{required:!1,tsType:{name:"boolean"},description:""},defaultOpen:{required:!1,tsType:{name:"boolean"},description:""},onOpenChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(open: boolean) => void",signature:{arguments:[{type:{name:"boolean"},name:"open"}],return:{name:"void"}}},description:""}}};const d=[{key:"lms",name:"Dudalo LMS",summary:"Cours, ressources et suivi pédagogique.",status:"active",included:!0,href:"#lms"},{key:"studio",name:"Studio Aurore",summary:"Créez et publiez vos contenus.",status:"active",included:!0,href:"#studio"},{key:"compass",name:"Boussole",summary:"Un outil de plus pour votre équipe.",status:"not_declared",included:!1}],ue=[...d.slice(0,2),...Array.from({length:5},(e,n)=>({key:`produit-${n}`,name:`Produit ${n+1}`,summary:"Un produit déclaré au catalogue.",status:"active",included:!0,href:`#produit-${n}`}))],Zr=[{key:"lms",name:"Dudalo LMS",status:"pending",included:!0},{key:"studio",name:"Studio Aurore",status:"failed",included:!0},{key:"forum",name:"Forum Lumen",status:"suspended",included:!0},{key:"compass",name:"Boussole",status:"closed",included:!0}],An=[{key:"quantum-x",name:"Dudalo Quantique",summary:"Déclaré hier au catalogue.",status:"active",included:!0,href:"#quantum"},{key:"nova",name:"Atelier Nova",status:"migrating",included:!0}],qn=d.map(e=>({...e,href:void 0})),Nn=[{key:"gestion",name:"Gestion-pédagogique-et-administrative",summary:"Un nom sans espace, plus long que sa colonne.",status:"active",included:!0,href:"#gestion"},{key:"evaluations",name:"Évaluations et délibérations des examens",summary:"Un nom de plusieurs mots.",status:"active",included:!0,href:"#evaluations"},{key:"assistants",name:"Assistants intelligents pour toute votre équipe",status:"failed",included:!0}],{userEvent:de,within:ce}=__STORYBOOK_MODULE_TEST__,En="import { ProductLauncher } from '@dudaloglobal/d-ui';",Mn={title:"Components/ProductLauncher",component:Z,argTypes:cn,render:(e,{globals:n})=>rn(e,n),parameters:{layout:"fullscreen",controls:{include:["audience","loading","error","establishmentClosed","paymentPending"]}}};function en({children:e,justify:n="justify-end",align:a="items-start"}){return r.jsx("div",{className:`flex min-h-[34rem] p-3 ${n} ${a}`,children:r.jsx("div",{className:"flex items-center gap-2",children:e})})}function Rn(e){return r.jsxs(r.Fragment,{children:[r.jsx("span",{children:e.footer}),r.jsx("a",{href:"#abonnement",className:"text-link font-semibold",children:e.manage})]})}function rn(e,n,{defaultOpen:a=!0,justify:s,align:o}={}){const c=X(ie(n.locale));return r.jsx(en,{justify:s,align:o,children:r.jsx(Z,{...e,defaultOpen:a,labels:e.labels??c,footer:e.audience==="admin"?Rn(c):void 0})})}const oe=X("fr"),On=`const footer = (
    <>
        <span>${oe.footer}</span>
        <a href="#abonnement" className="text-link font-semibold">
            ${oe.manage}
        </a>
    </>
);`;function Bn(e,{defaultOpen:n=!0}={},a=""){const s=e.audience==="admin",c=`<ProductLauncher ${[e.products.length===0?"products={[]}":"products={products}",e.audience?`audience="${e.audience}"`:"",e.loading?"loading":"",e.error?"error":"",e.establishmentClosed?"establishmentClosed":"",e.paymentPending?"paymentPending":"",e.onSelectProduct?"onSelectProduct={open}":"",e.onRetry?"onRetry={reload}":"",e.placement?`placement="${e.placement}"`:"",n?"defaultOpen":"","labels={labels}",s?"footer={footer}":""].filter(Boolean).join(" ")} />`,l=e.labels?"":"// labels : les textes de l'application",m=[s?On:"",l,a].filter(Boolean).join(`

`);return Jr(En,c,m)}function t(e,n,{options:a,prelude:s}={}){return{name:n,args:e,parameters:Bn(e,a,s),...a?{render:(o,{globals:c})=>rn(o,c,a)}:{}}}const Tn="// products : la clé `products` de GET /me/entitlements",x=t({products:d.slice(0,2)},"Par défaut",{prelude:Tn}),v=t({products:d.slice(0,2),audience:"member",paymentPending:!0},"Membre"),P=t({products:d,audience:"admin"},"Administrateur"),j=t({products:d,audience:"member"},"Membre, produits non inclus"),S={...t({products:d,audience:"admin"},"Recherche sans résultat",{prelude:"// l’utilisateur saisit « zzz » dans la recherche : aucun produit ne correspond"}),play:async()=>{const e=await ce(document.body).findByRole("searchbox");await de.type(e,"zzz")}},L={...t({products:ue,audience:"admin"},"Recherche avec résultat",{prelude:"// l’utilisateur saisit « Produit 5 » : le produit replié derrière « Plus de produits » apparaît"}),play:async()=>{const e=await ce(document.body).findByRole("searchbox");await de.type(e,"Produit 5")}},w=t({products:ue,audience:"admin"},"Plus de produits"),k={...t({products:ue,audience:"admin"},"Plus de produits, déplié",{prelude:"// l’utilisateur a cliqué sur « Plus de produits »"}),play:async({globals:e})=>{const n=X(ie(e.locale)),a=await ce(document.body).findByRole("button",{name:n.more});await de.click(a)}},C=t({products:Nn,audience:"admin"},"Noms longs"),A=t({audience:"admin",products:Zr},"Mise en place et pannes"),q=t({audience:"member",products:Zr},"Mise en place, membre"),N=t({products:d,audience:"admin",paymentPending:!0},"Paiement attendu"),E=t({products:d,audience:"admin",establishmentClosed:!0},"Établissement fermé"),M=t({products:d,audience:"member",establishmentClosed:!0},"Établissement fermé, membre"),R=t({audience:"admin",products:An},"Produit inconnu du code",{prelude:"// products : un produit déclaré hier au catalogue, inconnu du code"}),O=t({audience:"member",products:d,labels:{trigger:"Applications",search:"Chercher une application"}},"Textes partiels",{prelude:`// deux textes seulement : le reste retombe sur l'anglais
const labels = { trigger: 'Applications', search: 'Chercher une application' };`}),B=t({products:qn,onSelectProduct:()=>{}},"Sans adresse",{prelude:"// un produit sans href est un bouton qui appelle onSelectProduct"}),T=t({products:d.slice(0,2),onSelectProduct:()=>{}},"Adresse et gestionnaire",{prelude:"// les produits ont un href : le lien l’emporte, onSelectProduct n’est pas appelé"}),I=t({products:d},"Au repos",{options:{defaultOpen:!1}});function In({args:e,globals:n}){const a=X(ie(n.locale)),[s,o]=h.useState(!1);return r.jsxs(en,{children:[r.jsx(Yr,{variant:"secondary","aria-haspopup":"dialog",onClick:()=>o(!0),children:a.open}),r.jsx(Z,{...e,open:s,onOpenChange:o,labels:a})]})}const _={name:"Contrôlé",args:{products:d},parameters:Jr("import { Button, ProductLauncher } from '@dudaloglobal/d-ui';",`<>
    <Button variant="secondary" aria-haspopup="dialog" onClick={() => setOpen(true)}>
        ${oe.open}
    </Button>
    <ProductLauncher products={products} open={open} onOpenChange={setOpen} labels={labels} />
</>`,`// Échap et un clic à l'extérieur ferment le panneau : onOpenChange reçoit false
const [open, setOpen] = useState(false);`),render:(e,{globals:n})=>r.jsx(In,{args:e,globals:n})},z=t({products:d,placement:"bottom-start"},"Placement",{options:{defaultOpen:!0,justify:"justify-start"}}),F=t({products:d,placement:"top-end"},"Placement vers le haut",{options:{defaultOpen:!0,align:"items-end"}}),U=t({products:d.slice(0,2),audience:"admin"},"Avec un pied"),$=t({products:[],loading:!0,audience:"admin"},"Chargement avec un pied"),D=t({products:[],loading:!0,audience:"member"},"Chargement"),W=t({products:[],error:!0,audience:"member"},"Erreur"),V=t({products:[],error:!0,audience:"admin"},"Erreur, administrateur"),G=t({products:[],error:!0,onRetry:()=>{},audience:"member"},"Erreur avec réessai"),H=t({products:[],audience:"member"},"Liste vide"),_n=["Default","Member","Admin","MemberNotIncluded","SearchNoResult","SearchFinds","MoreProducts","MoreProductsExpanded","LongNames","SetUpAndFailures","SetUpMember","PaymentPending","EstablishmentClosed","EstablishmentClosedMember","UnknownProduct","PartialLabels","WithoutAddress","LinkWins","AtRest","Controlled","Placement","PlacementTop","WithFooter","LoadingWithFooter","Loading","ErrorState","ErrorAdmin","ErrorWithRetry","EmptyList"];var be,ye,xe;x.parameters={...x.parameters,docs:{...(be=x.parameters)==null?void 0:be.docs,source:{originalSource:`story({
  products: demoProducts.slice(0, 2)
}, 'Par défaut', {
  prelude: fromApi
})`,...(xe=(ye=x.parameters)==null?void 0:ye.docs)==null?void 0:xe.source}}};var ve,Pe,je;v.parameters={...v.parameters,docs:{...(ve=v.parameters)==null?void 0:ve.docs,source:{originalSource:`story({
  products: demoProducts.slice(0, 2),
  audience: 'member',
  paymentPending: true
}, 'Membre')`,...(je=(Pe=v.parameters)==null?void 0:Pe.docs)==null?void 0:je.source}}};var Se,Le,we;P.parameters={...P.parameters,docs:{...(Se=P.parameters)==null?void 0:Se.docs,source:{originalSource:`story({
  products: demoProducts,
  audience: 'admin'
}, 'Administrateur')`,...(we=(Le=P.parameters)==null?void 0:Le.docs)==null?void 0:we.source}}};var ke,Ce,Ae;j.parameters={...j.parameters,docs:{...(ke=j.parameters)==null?void 0:ke.docs,source:{originalSource:`story({
  products: demoProducts,
  audience: 'member'
}, 'Membre, produits non inclus')`,...(Ae=(Ce=j.parameters)==null?void 0:Ce.docs)==null?void 0:Ae.source}}};var qe,Ne,Ee;S.parameters={...S.parameters,docs:{...(qe=S.parameters)==null?void 0:qe.docs,source:{originalSource:`{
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
}`,...(Ee=(Ne=S.parameters)==null?void 0:Ne.docs)==null?void 0:Ee.source}}};var Me,Re,Oe;L.parameters={...L.parameters,docs:{...(Me=L.parameters)==null?void 0:Me.docs,source:{originalSource:`{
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
}`,...(Oe=(Re=L.parameters)==null?void 0:Re.docs)==null?void 0:Oe.source}}};var Be,Te,Ie;w.parameters={...w.parameters,docs:{...(Be=w.parameters)==null?void 0:Be.docs,source:{originalSource:`story({
  products: manyProducts,
  audience: 'admin'
}, 'Plus de produits')`,...(Ie=(Te=w.parameters)==null?void 0:Te.docs)==null?void 0:Ie.source}}};var _e,ze,Fe;k.parameters={...k.parameters,docs:{...(_e=k.parameters)==null?void 0:_e.docs,source:{originalSource:`{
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
}`,...(Fe=(ze=k.parameters)==null?void 0:ze.docs)==null?void 0:Fe.source}}};var Ue,$e,De;C.parameters={...C.parameters,docs:{...(Ue=C.parameters)==null?void 0:Ue.docs,source:{originalSource:`story({
  products: longNamesProducts,
  audience: 'admin'
}, 'Noms longs')`,...(De=($e=C.parameters)==null?void 0:$e.docs)==null?void 0:De.source}}};var We,Ve,Ge;A.parameters={...A.parameters,docs:{...(We=A.parameters)==null?void 0:We.docs,source:{originalSource:`story({
  audience: 'admin',
  products: setUpProducts
}, 'Mise en place et pannes')`,...(Ge=(Ve=A.parameters)==null?void 0:Ve.docs)==null?void 0:Ge.source}}};var He,Ke,Qe;q.parameters={...q.parameters,docs:{...(He=q.parameters)==null?void 0:He.docs,source:{originalSource:`story({
  audience: 'member',
  products: setUpProducts
}, 'Mise en place, membre')`,...(Qe=(Ke=q.parameters)==null?void 0:Ke.docs)==null?void 0:Qe.source}}};var Ye,Je,Xe;N.parameters={...N.parameters,docs:{...(Ye=N.parameters)==null?void 0:Ye.docs,source:{originalSource:`story({
  products: demoProducts,
  audience: 'admin',
  paymentPending: true
}, 'Paiement attendu')`,...(Xe=(Je=N.parameters)==null?void 0:Je.docs)==null?void 0:Xe.source}}};var Ze,er,rr;E.parameters={...E.parameters,docs:{...(Ze=E.parameters)==null?void 0:Ze.docs,source:{originalSource:`story({
  products: demoProducts,
  audience: 'admin',
  establishmentClosed: true
}, 'Établissement fermé')`,...(rr=(er=E.parameters)==null?void 0:er.docs)==null?void 0:rr.source}}};var nr,ar,tr;M.parameters={...M.parameters,docs:{...(nr=M.parameters)==null?void 0:nr.docs,source:{originalSource:`story({
  products: demoProducts,
  audience: 'member',
  establishmentClosed: true
}, 'Établissement fermé, membre')`,...(tr=(ar=M.parameters)==null?void 0:ar.docs)==null?void 0:tr.source}}};var sr,or,ir;R.parameters={...R.parameters,docs:{...(sr=R.parameters)==null?void 0:sr.docs,source:{originalSource:`story({
  audience: 'admin',
  products: unknownProducts
}, 'Produit inconnu du code', {
  prelude: '// products : un produit déclaré hier au catalogue, inconnu du code'
})`,...(ir=(or=R.parameters)==null?void 0:or.docs)==null?void 0:ir.source}}};var ur,dr,cr;O.parameters={...O.parameters,docs:{...(ur=O.parameters)==null?void 0:ur.docs,source:{originalSource:`story({
  audience: 'member',
  products: demoProducts,
  labels: {
    trigger: 'Applications',
    search: 'Chercher une application'
  }
}, 'Textes partiels', {
  prelude: "// deux textes seulement : le reste retombe sur l'anglais\\nconst labels = { trigger: 'Applications', search: 'Chercher une application' };"
})`,...(cr=(dr=O.parameters)==null?void 0:dr.docs)==null?void 0:cr.source}}};var lr,mr,pr;B.parameters={...B.parameters,docs:{...(lr=B.parameters)==null?void 0:lr.docs,source:{originalSource:`story({
  products: withoutAddressProducts,
  onSelectProduct: () => undefined
}, 'Sans adresse', {
  prelude: '// un produit sans href est un bouton qui appelle onSelectProduct'
})`,...(pr=(mr=B.parameters)==null?void 0:mr.docs)==null?void 0:pr.source}}};var gr,hr,fr;T.parameters={...T.parameters,docs:{...(gr=T.parameters)==null?void 0:gr.docs,source:{originalSource:`story({
  products: demoProducts.slice(0, 2),
  onSelectProduct: () => undefined
}, 'Adresse et gestionnaire', {
  prelude: '// les produits ont un href : le lien l’emporte, onSelectProduct n’est pas appelé'
})`,...(fr=(hr=T.parameters)==null?void 0:hr.docs)==null?void 0:fr.source}}};var br,yr,xr;I.parameters={...I.parameters,docs:{...(br=I.parameters)==null?void 0:br.docs,source:{originalSource:`story({
  products: demoProducts
}, 'Au repos', {
  options: {
    defaultOpen: false
  }
})`,...(xr=(yr=I.parameters)==null?void 0:yr.docs)==null?void 0:xr.source}}};var vr,Pr,jr;_.parameters={..._.parameters,docs:{...(vr=_.parameters)==null?void 0:vr.docs,source:{originalSource:`{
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
}`,...(jr=(Pr=_.parameters)==null?void 0:Pr.docs)==null?void 0:jr.source}}};var Sr,Lr,wr;z.parameters={...z.parameters,docs:{...(Sr=z.parameters)==null?void 0:Sr.docs,source:{originalSource:`story({
  products: demoProducts,
  placement: 'bottom-start'
}, 'Placement', {
  options: {
    defaultOpen: true,
    justify: 'justify-start'
  }
})`,...(wr=(Lr=z.parameters)==null?void 0:Lr.docs)==null?void 0:wr.source}}};var kr,Cr,Ar;F.parameters={...F.parameters,docs:{...(kr=F.parameters)==null?void 0:kr.docs,source:{originalSource:`story({
  products: demoProducts,
  placement: 'top-end'
}, 'Placement vers le haut', {
  options: {
    defaultOpen: true,
    align: 'items-end'
  }
})`,...(Ar=(Cr=F.parameters)==null?void 0:Cr.docs)==null?void 0:Ar.source}}};var qr,Nr,Er;U.parameters={...U.parameters,docs:{...(qr=U.parameters)==null?void 0:qr.docs,source:{originalSource:`story({
  products: demoProducts.slice(0, 2),
  audience: 'admin'
}, 'Avec un pied')`,...(Er=(Nr=U.parameters)==null?void 0:Nr.docs)==null?void 0:Er.source}}};var Mr,Rr,Or;$.parameters={...$.parameters,docs:{...(Mr=$.parameters)==null?void 0:Mr.docs,source:{originalSource:`story({
  products: [],
  loading: true,
  audience: 'admin'
}, 'Chargement avec un pied')`,...(Or=(Rr=$.parameters)==null?void 0:Rr.docs)==null?void 0:Or.source}}};var Br,Tr,Ir;D.parameters={...D.parameters,docs:{...(Br=D.parameters)==null?void 0:Br.docs,source:{originalSource:`story({
  products: [],
  loading: true,
  audience: 'member'
}, 'Chargement')`,...(Ir=(Tr=D.parameters)==null?void 0:Tr.docs)==null?void 0:Ir.source}}};var _r,zr,Fr;W.parameters={...W.parameters,docs:{...(_r=W.parameters)==null?void 0:_r.docs,source:{originalSource:`story({
  products: [],
  error: true,
  audience: 'member'
}, 'Erreur')`,...(Fr=(zr=W.parameters)==null?void 0:zr.docs)==null?void 0:Fr.source}}};var Ur,$r,Dr;V.parameters={...V.parameters,docs:{...(Ur=V.parameters)==null?void 0:Ur.docs,source:{originalSource:`story({
  products: [],
  error: true,
  audience: 'admin'
}, 'Erreur, administrateur')`,...(Dr=($r=V.parameters)==null?void 0:$r.docs)==null?void 0:Dr.source}}};var Wr,Vr,Gr;G.parameters={...G.parameters,docs:{...(Wr=G.parameters)==null?void 0:Wr.docs,source:{originalSource:`story({
  products: [],
  error: true,
  onRetry: () => undefined,
  audience: 'member'
}, 'Erreur avec réessai')`,...(Gr=(Vr=G.parameters)==null?void 0:Vr.docs)==null?void 0:Gr.source}}};var Hr,Kr,Qr;H.parameters={...H.parameters,docs:{...(Hr=H.parameters)==null?void 0:Hr.docs,source:{originalSource:`story({
  products: [],
  audience: 'member'
}, 'Liste vide')`,...(Qr=(Kr=H.parameters)==null?void 0:Kr.docs)==null?void 0:Qr.source}}};const Yn=Object.freeze(Object.defineProperty({__proto__:null,Admin:P,AtRest:I,Controlled:_,Default:x,EmptyList:H,ErrorAdmin:V,ErrorState:W,ErrorWithRetry:G,EstablishmentClosed:E,EstablishmentClosedMember:M,LinkWins:T,Loading:D,LoadingWithFooter:$,LongNames:C,Member:v,MemberNotIncluded:j,MoreProducts:w,MoreProductsExpanded:k,PartialLabels:O,PaymentPending:N,Placement:z,PlacementTop:F,SearchFinds:L,SearchNoResult:S,SetUpAndFailures:A,SetUpMember:q,UnknownProduct:R,WithFooter:U,WithoutAddress:B,__namedExportsOrder:_n,default:Mn},Symbol.toStringTag,{value:"Module"}));export{P as A,_ as C,x as D,E,C as L,v as M,Yn as P,L as S,R as U,B as W,j as a,S as b,w as c,k as d,A as e,q as f,N as g,M as h,O as i,T as j,I as k,z as l,F as m,U as n,$ as o,D as p,W as q,V as r,G as s,H as t};
