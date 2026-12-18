import{r as s,j as e,h as he,z as l,d as i}from"./iframe-B5BDT4mh.js";import{Q as Te}from"./arg-types-BhqeV_8L.js";import{c as d,b as Se}from"./docs-source-C_O40UCi.js";import{B as c}from"./Button-bA5vfBn6.js";import{e as xe,u as be,d as Be,w as Ee,D as je,a as Ce,b as Ae,c as Oe,F as _e,i as we,O,j as De,k as Re,l as Me,m as Pe,s as Ne,n as Fe,o as Le,p as _}from"./floating-XZhUzS8p.js";import{c as qe}from"./cornerRadius-DeKDLDx-.js";const Ve=200;function r({content:o,children:n,placement:t="top",open:a,defaultOpen:X=!1,onOpenChange:b,delayMs:Z=Ve,disabled:x=!1,radius:$="inner",className:ee}){const E=s.useId(),j=s.useRef(null),te=xe(),[ne,oe]=s.useState(X),[re,ae]=s.useState(null),se=a!==void 0,B=x?!1:a??ne,le=p=>{x&&p||(se||oe(p),b==null||b(p))},{refs:C,floatingStyles:ie,context:m}=be({open:B,onOpenChange:le,placement:t,middleware:[Me(O+4),Pe({padding:_,fallbackAxisSideDirection:"start"}),Ne({padding:_}),Fe({element:j,padding:6})],whileElementsMounted:Re}),{theme:ce,style:pe}=Be(re),A=Le(ce),de=Ee(m,{enabled:!x,move:!1,delay:{open:te?0:Z,close:0}}),ue=je(m,{enabled:!x}),me=Ce(m,{ancestorScroll:!0}),ye=Ae(m,{role:"tooltip"}),{getReferenceProps:ge,getFloatingProps:ve}=Oe([de,ue,me,ye]),fe=s.isValidElement(n)?s.cloneElement(n,ge({"aria-describedby":B?E:void 0})):n;return e.jsxs(e.Fragment,{children:[e.jsx("span",{ref:p=>{C.setReference(p),ae(p)},className:"inline-flex max-w-full",children:fe}),B?e.jsx(_e,{children:e.jsxs("div",{ref:C.setFloating,style:{...ie,...pe},...ve(),...A,id:E,className:he(A.className,"pointer-events-none max-w-xs bg-fg px-2 py-1 text-sm text-bg shadow-md",qe[$],ee),children:[o,e.jsx(we,{ref:j,context:m,width:De,height:O,className:"d-ui-tooltip-arrow","data-d-ui-tooltip-arrow":"","aria-hidden":!0})]})}):null]})}r.__docgenInfo={description:"",methods:[],displayName:"Tooltip",props:{content:{required:!0,tsType:{name:"ReactNode"},description:"Contenu non interactif. Ne pas y placer de bouton, lien ou champ."},children:{required:!0,tsType:{name:"ReactElement"},description:"Déclencheur unique (focusable). `Button` n’expose pas de ref : un wrapper sert de référence."},placement:{required:!1,tsType:{name:"union",raw:`| 'top'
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
| 'right-end'`,elements:[{name:"literal",value:"'top'"},{name:"literal",value:"'top-start'"},{name:"literal",value:"'top-end'"},{name:"literal",value:"'bottom'"},{name:"literal",value:"'bottom-start'"},{name:"literal",value:"'bottom-end'"},{name:"literal",value:"'left'"},{name:"literal",value:"'left-start'"},{name:"literal",value:"'left-end'"},{name:"literal",value:"'right'"},{name:"literal",value:"'right-start'"},{name:"literal",value:"'right-end'"}]},description:"Côté préféré. Flip/shift recadrent près des bords du viewport.",defaultValue:{value:"'top'",computed:!1}},open:{required:!1,tsType:{name:"boolean"},description:"Ouvert contrôlé. Sinon `defaultOpen`."},defaultOpen:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},onOpenChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(open: boolean) => void",signature:{arguments:[{type:{name:"boolean"},name:"open"}],return:{name:"void"}}},description:""},delayMs:{required:!1,tsType:{name:"number"},description:"Délai d’ouverture au survol (ms). `0` si `prefers-reduced-motion`.",defaultValue:{value:"200",computed:!1}},disabled:{required:!1,tsType:{name:"boolean"},description:"Empêche l’ouverture.",defaultValue:{value:"false",computed:!1}},radius:{required:!1,tsType:{name:"union",raw:"'none' | 'sm' | 'md' | 'lg' | 'xl' | 'xs' | 'inner' | 'control' | 'card' | 'panel'",elements:[{name:"literal",value:"'none'"},{name:"literal",value:"'sm'"},{name:"literal",value:"'md'"},{name:"literal",value:"'lg'"},{name:"literal",value:"'xl'"},{name:"literal",value:"'xs'"},{name:"literal",value:"'inner'"},{name:"literal",value:"'control'"},{name:"literal",value:"'card'"},{name:"literal",value:"'panel'"}]},description:"Arrondi des coins du panneau. Défaut : `inner` (arrondi intérieur, 6 px).",defaultValue:{value:"'inner'",computed:!1}},className:{required:!1,tsType:{name:"string"},description:""}}};const u="import { Button, Tooltip } from '@dudaloglobal/d-ui';",Ie=`import { useState } from 'react';
import { Button, Tooltip } from '@dudaloglobal/d-ui';`,He={title:"Components/Tooltip",component:r,argTypes:Te,parameters:{controls:{include:["placement","delayMs","disabled","content","radius"]}}},y={name:"Par défaut",args:{content:"Enregistrer (⌘S)",children:e.jsx("span",{})},parameters:d(u,`<Tooltip content="Enregistrer (⌘S)">
    <Button variant="secondary">Aide</Button>
</Tooltip>`),render:(o,{globals:n})=>{const t=l(i(n.locale));return e.jsx(r,{...o,content:t.tip,delayMs:0,children:e.jsx(c,{variant:"secondary",children:t.help})})}},g={name:"Placement",args:{content:"Enregistrer (⌘S)",children:e.jsx("span",{})},parameters:d(u,`<>
    <Tooltip content="Enregistrer (⌘S)" placement="top">
        <Button variant="secondary">Haut</Button>
    </Tooltip>
    <Tooltip content="Enregistrer (⌘S)" placement="bottom">
        <Button variant="secondary">Bas</Button>
    </Tooltip>
    <Tooltip content="Enregistrer (⌘S)" placement="left">
        <Button variant="secondary">Gauche</Button>
    </Tooltip>
    <Tooltip content="Enregistrer (⌘S)" placement="right">
        <Button variant="secondary">Droite</Button>
    </Tooltip>
</>`),render:(o,{globals:n})=>{const t=l(i(n.locale));return e.jsx("div",{className:"flex flex-wrap items-center justify-center gap-4 py-12",children:["top","bottom","left","right"].map(a=>e.jsx(r,{content:t.tip,placement:a,delayMs:0,children:e.jsx(c,{variant:"secondary",children:t[a]})},a))})}},v={name:"Contrôlé",args:{content:"Enregistrer (⌘S)",children:e.jsx("span",{})},parameters:Se(Ie,`const [open, setOpen] = useState(false);
return (
    <Tooltip content="Enregistrer (⌘S)" open={open} onOpenChange={setOpen}>
        <Button variant="secondary">Aide</Button>
    </Tooltip>
);`),render:(o,{globals:n})=>{const t=l(i(n.locale));return e.jsx(Ge,{label:t.help,tip:t.tip})}},f={name:"Désactivé",args:{content:"Enregistrer (⌘S)",children:e.jsx("span",{})},parameters:d(u,`<Tooltip content="Enregistrer (⌘S)" disabled>
    <Button variant="secondary">Aide</Button>
</Tooltip>`),render:(o,{globals:n})=>{const t=l(i(n.locale));return e.jsx(r,{content:t.tip,disabled:!0,delayMs:0,children:e.jsx(c,{variant:"secondary",children:t.help})})}},h={name:"Collision",args:{content:"Enregistrer (⌘S)",children:e.jsx("span",{})},parameters:d(u,`<Tooltip content="Enregistrer (⌘S)" placement="top">
    <Button variant="secondary">Aide</Button>
</Tooltip>`),render:(o,{globals:n})=>{const t=l(i(n.locale));return e.jsx("div",{className:"flex h-40 items-start justify-start",children:e.jsx(r,{content:t.tip,placement:"top",delayMs:0,children:e.jsx(c,{variant:"secondary",children:t.help})})})}},T={name:"Portail",args:{content:"Enregistrer (⌘S)",children:e.jsx("span",{})},parameters:d(u,`<div className="relative h-24 overflow-hidden">
    <Tooltip content="Enregistrer (⌘S)">
        <Button variant="secondary">Aide</Button>
    </Tooltip>
</div>`),render:(o,{globals:n})=>{const t=l(i(n.locale));return e.jsx("div",{className:"relative h-24 overflow-hidden rounded-md border border-line p-4",children:e.jsx(r,{content:t.tip,defaultOpen:!0,delayMs:0,children:e.jsx(c,{variant:"secondary",children:t.help})})})}};function Ge({label:o,tip:n}){const[t,a]=s.useState(!1);return e.jsx(r,{content:n,open:t,onOpenChange:a,delayMs:0,children:e.jsx(c,{variant:"secondary",children:o})})}const S={name:"Arrondi",args:{content:"Enregistrer (⌘S)",children:e.jsx("span",{})},parameters:d(u,`<Tooltip content="Enregistrer (⌘S)" radius="xl">
    <Button variant="secondary">Aide</Button>
</Tooltip>`),render:(o,{globals:n})=>{const t=l(i(n.locale));return e.jsx(r,{...o,content:t.tip,radius:"xl",defaultOpen:!0,delayMs:0,children:e.jsx(c,{variant:"secondary",children:t.help})})}},Ye=["Default","Placement","Controlled","Disabled","Collision","Portal","Radius"];var w,D,R;y.parameters={...y.parameters,docs:{...(w=y.parameters)==null?void 0:w.docs,source:{originalSource:`{
  name: 'Par défaut',
  args: {
    content: 'Enregistrer (⌘S)',
    children: <span />
  },
  parameters: componentSource(importTooltip, \`<Tooltip content="Enregistrer (⌘S)">
    <Button variant="secondary">Aide</Button>
</Tooltip>\`),
  render: (args, {
    globals
  }) => {
    const copy = overlayCopy(docsLocale(globals.locale));
    return <Tooltip {...args} content={copy.tip} delayMs={0}>
        <Button variant="secondary">{copy.help}</Button>
      </Tooltip>;
  }
}`,...(R=(D=y.parameters)==null?void 0:D.docs)==null?void 0:R.source}}};var M,P,N;g.parameters={...g.parameters,docs:{...(M=g.parameters)==null?void 0:M.docs,source:{originalSource:`{
  name: 'Placement',
  args: {
    content: 'Enregistrer (⌘S)',
    children: <span />
  },
  parameters: componentSource(importTooltip, \`<>
    <Tooltip content="Enregistrer (⌘S)" placement="top">
        <Button variant="secondary">Haut</Button>
    </Tooltip>
    <Tooltip content="Enregistrer (⌘S)" placement="bottom">
        <Button variant="secondary">Bas</Button>
    </Tooltip>
    <Tooltip content="Enregistrer (⌘S)" placement="left">
        <Button variant="secondary">Gauche</Button>
    </Tooltip>
    <Tooltip content="Enregistrer (⌘S)" placement="right">
        <Button variant="secondary">Droite</Button>
    </Tooltip>
</>\`),
  render: (_, {
    globals
  }) => {
    const copy = overlayCopy(docsLocale(globals.locale));
    return <div className="flex flex-wrap items-center justify-center gap-4 py-12">
        {(['top', 'bottom', 'left', 'right'] as const).map(placement => <Tooltip key={placement} content={copy.tip} placement={placement} delayMs={0}>
            <Button variant="secondary">{copy[placement]}</Button>
          </Tooltip>)}
      </div>;
  }
}`,...(N=(P=g.parameters)==null?void 0:P.docs)==null?void 0:N.source}}};var F,L,q;v.parameters={...v.parameters,docs:{...(F=v.parameters)==null?void 0:F.docs,source:{originalSource:`{
  name: 'Contrôlé',
  args: {
    content: 'Enregistrer (⌘S)',
    children: <span />
  },
  parameters: componentSourceFn(importControlled, \`const [open, setOpen] = useState(false);
return (
    <Tooltip content="Enregistrer (⌘S)" open={open} onOpenChange={setOpen}>
        <Button variant="secondary">Aide</Button>
    </Tooltip>
);\`),
  render: (_, {
    globals
  }) => {
    const copy = overlayCopy(docsLocale(globals.locale));
    return <ControlledTooltip label={copy.help} tip={copy.tip} />;
  }
}`,...(q=(L=v.parameters)==null?void 0:L.docs)==null?void 0:q.source}}};var V,I,H;f.parameters={...f.parameters,docs:{...(V=f.parameters)==null?void 0:V.docs,source:{originalSource:`{
  name: 'Désactivé',
  args: {
    content: 'Enregistrer (⌘S)',
    children: <span />
  },
  parameters: componentSource(importTooltip, \`<Tooltip content="Enregistrer (⌘S)" disabled>
    <Button variant="secondary">Aide</Button>
</Tooltip>\`),
  render: (_, {
    globals
  }) => {
    const copy = overlayCopy(docsLocale(globals.locale));
    return <Tooltip content={copy.tip} disabled delayMs={0}>
        <Button variant="secondary">{copy.help}</Button>
      </Tooltip>;
  }
}`,...(H=(I=f.parameters)==null?void 0:I.docs)==null?void 0:H.source}}};var G,Y,k;h.parameters={...h.parameters,docs:{...(G=h.parameters)==null?void 0:G.docs,source:{originalSource:`{
  name: 'Collision',
  args: {
    content: 'Enregistrer (⌘S)',
    children: <span />
  },
  parameters: componentSource(importTooltip, \`<Tooltip content="Enregistrer (⌘S)" placement="top">
    <Button variant="secondary">Aide</Button>
</Tooltip>\`),
  render: (_, {
    globals
  }) => {
    const copy = overlayCopy(docsLocale(globals.locale));
    return <div className="flex h-40 items-start justify-start">
        <Tooltip content={copy.tip} placement="top" delayMs={0}>
          <Button variant="secondary">{copy.help}</Button>
        </Tooltip>
      </div>;
  }
}`,...(k=(Y=h.parameters)==null?void 0:Y.docs)==null?void 0:k.source}}};var U,W,z;T.parameters={...T.parameters,docs:{...(U=T.parameters)==null?void 0:U.docs,source:{originalSource:`{
  name: 'Portail',
  args: {
    content: 'Enregistrer (⌘S)',
    children: <span />
  },
  parameters: componentSource(importTooltip, \`<div className="relative h-24 overflow-hidden">
    <Tooltip content="Enregistrer (⌘S)">
        <Button variant="secondary">Aide</Button>
    </Tooltip>
</div>\`),
  render: (_, {
    globals
  }) => {
    const copy = overlayCopy(docsLocale(globals.locale));
    return <div className="relative h-24 overflow-hidden rounded-md border border-line p-4">
        <Tooltip content={copy.tip} defaultOpen delayMs={0}>
          <Button variant="secondary">{copy.help}</Button>
        </Tooltip>
      </div>;
  }
}`,...(z=(W=T.parameters)==null?void 0:W.docs)==null?void 0:z.source}}};var Q,J,K;S.parameters={...S.parameters,docs:{...(Q=S.parameters)==null?void 0:Q.docs,source:{originalSource:`{
  name: 'Arrondi',
  args: {
    content: 'Enregistrer (⌘S)',
    children: <span />
  },
  parameters: componentSource(importTooltip, \`<Tooltip content="Enregistrer (⌘S)" radius="xl">
    <Button variant="secondary">Aide</Button>
</Tooltip>\`),
  render: (args, {
    globals
  }) => {
    const copy = overlayCopy(docsLocale(globals.locale));
    return <Tooltip {...args} content={copy.tip} radius="xl" defaultOpen delayMs={0}>
        <Button variant="secondary">{copy.help}</Button>
      </Tooltip>;
  }
}`,...(K=(J=S.parameters)==null?void 0:J.docs)==null?void 0:K.source}}};const Xe=Object.freeze(Object.defineProperty({__proto__:null,Collision:h,Controlled:v,Default:y,Disabled:f,Placement:g,Portal:T,Radius:S,__namedExportsOrder:Ye,default:He},Symbol.toStringTag,{value:"Module"}));export{v as C,y as D,g as P,S as R,Xe as T,f as a,h as b,T as c};
