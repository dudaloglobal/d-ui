import{r as s,j as n,h as B,ao as l,d as c}from"./iframe-B5BDT4mh.js";import{W as te}from"./arg-types-BhqeV_8L.js";import{c as d}from"./docs-source-C_O40UCi.js";import{B as ie}from"./Button-bA5vfBn6.js";import{I as i}from"./Icon-DQr083UN.js";import{I as le}from"./IconButton-D-9ZoRdZ.js";import{H as ce}from"./Heading-CPtZVENT.js";import{T as de}from"./Text-0Fc-Yxi1.js";import{D as me,C as ue}from"./FeedbackIcons-DeTJuVSO.js";import{c as pe,d as fe,e as ge,b as ve}from"./feedbackSurface-DE8pfPF8.js";import{F as Z}from"./ExclamationTriangleIcon-mqTmkoXX.js";function Ae({title:e,titleId:a,...r},t){return s.createElement("svg",Object.assign({xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor","aria-hidden":"true","data-slot":"icon",ref:t,"aria-labelledby":a},r),e?s.createElement("title",{id:a},e):null,s.createElement("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"}))}const ye=s.forwardRef(Ae);function be({title:e,titleId:a,...r},t){return s.createElement("svg",Object.assign({xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor","aria-hidden":"true","data-slot":"icon",ref:t,"aria-labelledby":a},r),e?s.createElement("title",{id:a},e):null,s.createElement("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z"}))}const y=s.forwardRef(be);function xe({title:e,titleId:a,...r},t){return s.createElement("svg",Object.assign({xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:1.5,stroke:"currentColor","aria-hidden":"true","data-slot":"icon",ref:t,"aria-labelledby":a},r),e?s.createElement("title",{id:a},e):null,s.createElement("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"m9.75 9.75 4.5 4.5m0-4.5-4.5 4.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"}))}const he=s.forwardRef(xe);function o({variant:e="info",title:a,icon:r,hasBackground:t=!0,actions:h,dismissible:H=!1,onDismiss:b,dismissLabel:$="Dismiss alert",open:w,defaultOpen:P=!0,onOpenChange:x,className:X,style:G,children:U,...J}){const[K,Q]=s.useState(P),Y=w!==void 0,ee=w??K,ne=ge(e),re=H&&e==="info"&&t,ae=j=>{Y||Q(j),x==null||x(j),b==null||b()};if(!ee)return null;const se=t?fe(e):void 0,oe=ve(e);return n.jsxs("div",{...J,role:ne,className:B("flex items-start gap-3 text-start",t?"rounded-card px-3 py-2":"px-0 py-1",X),style:{...se,...G},children:[n.jsx("span",{className:B("inline-flex shrink-0 pt-0.5",oe),children:r??n.jsx(me,{variant:e})}),n.jsxs("div",{className:"min-w-0 flex-1",children:[a?n.jsx(ce,{level:3,size:"body",className:"mb-0.5 font-medium",children:a}):null,n.jsx(de,{as:"div",size:"body-sm",color:pe(e),children:U}),h?n.jsx("div",{className:"mt-2 flex flex-wrap items-center gap-2",children:h}):null]}),re?n.jsx(le,{size:"sm",variant:"ghost",icon:n.jsx(ue,{}),"aria-label":$,onClick:()=>ae(!1),className:"shrink-0"}):null]})}o.__docgenInfo={description:"Message inline permanent (LumApps Message). Distinct de `Notification` et de Toast (DS-033).",methods:[],displayName:"Alert",props:{variant:{required:!1,tsType:{name:"union",raw:"'info' | 'success' | 'warning' | 'danger'",elements:[{name:"literal",value:"'info'"},{name:"literal",value:"'success'"},{name:"literal",value:"'warning'"},{name:"literal",value:"'danger'"}]},description:"",defaultValue:{value:"'info'",computed:!1}},title:{required:!1,tsType:{name:"ReactNode"},description:""},icon:{required:!1,tsType:{name:"ReactNode"},description:""},hasBackground:{required:!1,tsType:{name:"boolean"},description:"Aplat teinté de l'état, sans contour. `false` = variante « trimmed » LumApps Message.",defaultValue:{value:"true",computed:!1}},actions:{required:!1,tsType:{name:"ReactNode"},description:"Boutons ou liens (`Button`, `Link`)."},dismissible:{required:!1,tsType:{name:"boolean"},description:"Affiche le bouton fermer. LumApps Message : seulement `info` + `hasBackground`.\nLes autres combinaisons ignorent `dismissible`.",defaultValue:{value:"false",computed:!1}},onDismiss:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},dismissLabel:{required:!1,tsType:{name:"string"},description:"Fallback anglais : `Dismiss alert`.",defaultValue:{value:"'Dismiss alert'",computed:!1}},open:{required:!1,tsType:{name:"boolean"},description:"Ouvert contrôlé. Sinon l’alerte se masque après fermeture."},defaultOpen:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"true",computed:!1}},onOpenChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(open: boolean) => void",signature:{arguments:[{type:{name:"boolean"},name:"open"}],return:{name:"void"}}},description:""}}};const m="import { Alert, Icon } from '@dudaloglobal/d-ui';",we={title:"Components/Alert",component:o,argTypes:te},u={name:"Par défaut",args:{variant:"info"},parameters:d(m,`<Alert variant="info">
    Les notes seront visibles après la correction.
</Alert>`),render:(e,{globals:a})=>{const r=l(c(a.locale));return n.jsx(o,{...e,children:r.infoBody})}},p={name:"Variantes",parameters:d(m,`<Alert variant="info">…</Alert>
<Alert variant="success">…</Alert>
<Alert variant="warning">…</Alert>
<Alert variant="danger">…</Alert>`),render:(e,{globals:a})=>{const r=l(c(a.locale));return n.jsxs("div",{className:"flex flex-col gap-3",children:[n.jsx(o,{...e,variant:"info",icon:n.jsx(i,{as:y,size:"md"}),children:r.infoBody}),n.jsx(o,{...e,variant:"success",icon:n.jsx(i,{as:ye,size:"md"}),children:r.successBody}),n.jsx(o,{...e,variant:"warning",icon:n.jsx(i,{as:Z,size:"md"}),children:r.warningBody}),n.jsx(o,{...e,variant:"danger",icon:n.jsx(i,{as:he,size:"md"}),children:r.dangerBody})]})}},f={name:"Avec titre",args:{variant:"warning"},parameters:d(m,`<Alert variant="warning" title="Session expirée">
    Reconnectez-vous pour continuer.
</Alert>`),render:(e,{globals:a})=>{const r=l(c(a.locale));return n.jsx(o,{...e,title:r.sessionTitle,icon:n.jsx(i,{as:Z,size:"md"}),children:r.sessionBody})}},g={name:"Fermable",args:{variant:"info",dismissible:!0},parameters:d(m,`<Alert variant="info" dismissible dismissLabel="Fermer l’alerte">
    Nouvelle fonctionnalité disponible.
</Alert>`),render:(e,{globals:a})=>{const r=l(c(a.locale));return n.jsx(o,{...e,dismissLabel:r.dismiss,icon:n.jsx(i,{as:y,size:"md"}),children:r.featureBody})}},v={name:"Sans fond",args:{variant:"info",hasBackground:!1},parameters:d(m,`<Alert variant="info" hasBackground={false}>
    Conseil sans fond teinté (LumApps Message trimmed).
</Alert>`),render:(e,{globals:a})=>{const r=l(c(a.locale));return n.jsx(o,{...e,icon:n.jsx(i,{as:y,size:"md"}),children:r.trimmedBody})}},A={name:"Avec action",args:{variant:"info"},parameters:d(m,`<Alert
    variant="info"
    actions={<Button size="sm" variant="ghost">En savoir plus</Button>}
>
    Nouvelle fonctionnalité disponible.
</Alert>`),render:(e,{globals:a})=>{const r=l(c(a.locale));return n.jsx(o,{...e,icon:n.jsx(i,{as:y,size:"md"}),actions:n.jsx(ie,{size:"sm",variant:"ghost",children:r.learnMore}),children:r.featureBody})}},je=["Default","Variants","WithTitle","Dismissible","Trimmed","WithAction"];var I,k,L;u.parameters={...u.parameters,docs:{...(I=u.parameters)==null?void 0:I.docs,source:{originalSource:`{
  name: 'Par défaut',
  args: {
    variant: 'info'
  },
  parameters: componentSource(importAlert, \`<Alert variant="info">
    Les notes seront visibles après la correction.
</Alert>\`),
  render: (args, {
    globals
  }) => {
    const copy = alertCopy(docsLocale(globals.locale));
    return <Alert {...args}>{copy.infoBody}</Alert>;
  }
}`,...(L=(k=u.parameters)==null?void 0:k.docs)==null?void 0:L.source}}};var C,z,T;p.parameters={...p.parameters,docs:{...(C=p.parameters)==null?void 0:C.docs,source:{originalSource:`{
  name: 'Variantes',
  parameters: componentSource(importAlert, \`<Alert variant="info">…</Alert>
<Alert variant="success">…</Alert>
<Alert variant="warning">…</Alert>
<Alert variant="danger">…</Alert>\`),
  render: (args, {
    globals
  }) => {
    const copy = alertCopy(docsLocale(globals.locale));
    return <div className="flex flex-col gap-3">
        <Alert {...args} variant="info" icon={<Icon as={InformationCircleIcon} size="md" />}>
          {copy.infoBody}
        </Alert>
        <Alert {...args} variant="success" icon={<Icon as={CheckCircleIcon} size="md" />}>
          {copy.successBody}
        </Alert>
        <Alert {...args} variant="warning" icon={<Icon as={ExclamationTriangleIcon} size="md" />}>
          {copy.warningBody}
        </Alert>
        <Alert {...args} variant="danger" icon={<Icon as={XCircleIcon} size="md" />}>
          {copy.dangerBody}
        </Alert>
      </div>;
  }
}`,...(T=(z=p.parameters)==null?void 0:z.docs)==null?void 0:T.source}}};var S,E,N;f.parameters={...f.parameters,docs:{...(S=f.parameters)==null?void 0:S.docs,source:{originalSource:`{
  name: 'Avec titre',
  args: {
    variant: 'warning'
  },
  parameters: componentSource(importAlert, \`<Alert variant="warning" title="Session expirée">
    Reconnectez-vous pour continuer.
</Alert>\`),
  render: (args, {
    globals
  }) => {
    const copy = alertCopy(docsLocale(globals.locale));
    return <Alert {...args} title={copy.sessionTitle} icon={<Icon as={ExclamationTriangleIcon} size="md" />}>
        {copy.sessionBody}
      </Alert>;
  }
}`,...(N=(E=f.parameters)==null?void 0:E.docs)==null?void 0:N.source}}};var R,M,q;g.parameters={...g.parameters,docs:{...(R=g.parameters)==null?void 0:R.docs,source:{originalSource:`{
  name: 'Fermable',
  args: {
    variant: 'info',
    dismissible: true
  },
  parameters: componentSource(importAlert, \`<Alert variant="info" dismissible dismissLabel="Fermer l’alerte">
    Nouvelle fonctionnalité disponible.
</Alert>\`),
  render: (args, {
    globals
  }) => {
    const copy = alertCopy(docsLocale(globals.locale));
    return <Alert {...args} dismissLabel={copy.dismiss} icon={<Icon as={InformationCircleIcon} size="md" />}>
        {copy.featureBody}
      </Alert>;
  }
}`,...(q=(M=g.parameters)==null?void 0:M.docs)==null?void 0:q.source}}};var V,F,D;v.parameters={...v.parameters,docs:{...(V=v.parameters)==null?void 0:V.docs,source:{originalSource:`{
  name: 'Sans fond',
  args: {
    variant: 'info',
    hasBackground: false
  },
  parameters: componentSource(importAlert, \`<Alert variant="info" hasBackground={false}>
    Conseil sans fond teinté (LumApps Message trimmed).
</Alert>\`),
  render: (args, {
    globals
  }) => {
    const copy = alertCopy(docsLocale(globals.locale));
    return <Alert {...args} icon={<Icon as={InformationCircleIcon} size="md" />}>
        {copy.trimmedBody}
      </Alert>;
  }
}`,...(D=(F=v.parameters)==null?void 0:F.docs)==null?void 0:D.source}}};var W,O,_;A.parameters={...A.parameters,docs:{...(W=A.parameters)==null?void 0:W.docs,source:{originalSource:`{
  name: 'Avec action',
  args: {
    variant: 'info'
  },
  parameters: componentSource(importAlert, \`<Alert
    variant="info"
    actions={<Button size="sm" variant="ghost">En savoir plus</Button>}
>
    Nouvelle fonctionnalité disponible.
</Alert>\`),
  render: (args, {
    globals
  }) => {
    const copy = alertCopy(docsLocale(globals.locale));
    return <Alert {...args} icon={<Icon as={InformationCircleIcon} size="md" />} actions={<Button size="sm" variant="ghost">
            {copy.learnMore}
          </Button>}>
        {copy.featureBody}
      </Alert>;
  }
}`,...(_=(O=A.parameters)==null?void 0:O.docs)==null?void 0:_.source}}};const Me=Object.freeze(Object.defineProperty({__proto__:null,Default:u,Dismissible:g,Trimmed:v,Variants:p,WithAction:A,WithTitle:f,__namedExportsOrder:je,default:we},Symbol.toStringTag,{value:"Module"}));export{Me as A,u as D,v as T,p as V,f as W,g as a,A as b};
