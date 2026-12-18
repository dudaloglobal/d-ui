import{r as u,j as a,h as G,l as t,d}from"./iframe-C4s2Xcr6.js";import{L as ue}from"./arg-types-BhqeV_8L.js";import{c as te,b as de}from"./docs-source-C_O40UCi.js";import{m as pe,R as ce,G as me,n as ye,b as ve}from"./selectionControl-B_jePKMN.js";const se=u.createContext(null);function _({label:o,name:n,value:e,defaultValue:p,onChange:i,disabled:c,required:m,invalid:R=!1,helper:y,error:s,size:h="md",orientation:F="vertical",children:P}){const A=u.useId(),M=`${A}-helper`,l=n??A,T=e!==void 0,[I,L]=u.useState(p),f=T?e:I,g=!!R||!!s,k=g?s:y;function N(D){T||L(D),i==null||i(D)}return a.jsx(se.Provider,{value:{name:l,value:f,disabled:c,invalid:g,size:h,required:m,helperId:k?M:void 0,setValue:N},children:a.jsx(me,{legend:o,required:m,disabled:c,invalid:g,helper:y,error:s,helperId:M,orientation:F,children:P})})}const r=u.forwardRef(function({id:n,size:e="md",label:p,value:i,className:c,disabled:m,required:R,checked:y,defaultChecked:s,onChange:h,name:F,"aria-describedby":P,...A},M){const l=u.useContext(se),T=u.useId(),I=n??T,L=!!(l!=null&&l.invalid),f=!!(m||l!=null&&l.disabled),g=(l==null?void 0:l.size)??e,k=l?l.value===i:void 0;return a.jsx("div",{className:G("flex min-w-0 flex-col",c),children:a.jsxs("label",{htmlFor:I,className:G("inline-flex max-w-full items-center gap-2 text-sm leading-5",f?"text-fg/40":"text-fg"),children:[a.jsxs("span",{className:G("relative inline-flex shrink-0",ve[g]),children:[a.jsx("input",{...A,ref:M,id:I,type:"radio",name:(l==null?void 0:l.name)??F,value:i,disabled:f,required:(l==null?void 0:l.required)||R,checked:l?k:y,defaultChecked:l?void 0:s,"aria-describedby":pe(P,l==null?void 0:l.helperId),onChange:N=>{l==null||l.setValue(N.target.value),h==null||h(N)},className:G(ye,"peer")}),a.jsx("span",{"aria-hidden":"true",className:G("pointer-events-none flex size-full items-center justify-center rounded-full","bg-field text-on-brand","peer-hover:bg-field-hover peer-checked:peer-hover:bg-brand","peer-focus-visible:ring-2 peer-focus-visible:ring-focus","[&_.d-ui-radio-dot]:hidden peer-checked:[&_.d-ui-radio-dot]:block","peer-checked:bg-brand peer-checked:ring-brand",L?"ring-2 ring-inset ring-danger peer-checked:ring-danger":"ring-1 ring-inset ring-border",f&&"opacity-50"),children:a.jsx(ce,{})})]}),p?a.jsx("span",{className:"min-w-0",children:p}):null]})})});_.__docgenInfo={description:"",methods:[],displayName:"RadioGroup",props:{label:{required:!1,tsType:{name:"ReactNode"},description:"Légende du groupe (`<legend>`)."},name:{required:!1,tsType:{name:"string"},description:""},value:{required:!1,tsType:{name:"string"},description:""},defaultValue:{required:!1,tsType:{name:"string"},description:""},onChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(value: string) => void",signature:{arguments:[{type:{name:"string"},name:"value"}],return:{name:"void"}}},description:""},disabled:{required:!1,tsType:{name:"boolean"},description:""},required:{required:!1,tsType:{name:"boolean"},description:""},invalid:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},helper:{required:!1,tsType:{name:"ReactNode"},description:""},error:{required:!1,tsType:{name:"ReactNode"},description:""},size:{required:!1,tsType:{name:"union",raw:"'sm' | 'md' | 'lg'",elements:[{name:"literal",value:"'sm'"},{name:"literal",value:"'md'"},{name:"literal",value:"'lg'"}]},description:"",defaultValue:{value:"'md'",computed:!1}},orientation:{required:!1,tsType:{name:"union",raw:"'vertical' | 'horizontal'",elements:[{name:"literal",value:"'vertical'"},{name:"literal",value:"'horizontal'"}]},description:"",defaultValue:{value:"'vertical'",computed:!1}},children:{required:!0,tsType:{name:"ReactNode"},description:""}}};r.__docgenInfo={description:"",methods:[],displayName:"Radio",props:{size:{required:!1,tsType:{name:"union",raw:"'sm' | 'md' | 'lg'",elements:[{name:"literal",value:"'sm'"},{name:"literal",value:"'md'"},{name:"literal",value:"'lg'"}]},description:'`"sm"` si l’espace est contraint. `"md"` par défaut. `"lg"` pour les formulaires aérés.',defaultValue:{value:"'md'",computed:!1}},label:{required:!1,tsType:{name:"ReactNode"},description:"Libellé visible à côté du bouton radio."},value:{required:!0,tsType:{name:"string"},description:"Valeur envoyée avec le groupe. Obligatoire dans un `RadioGroup`."}}};const be=`import { useState } from 'react';
import { Radio, RadioGroup } from '@dudaloglobal/d-ui';`;function v(o,n="'monthly'"){return de(be,`const [value, setValue] = useState(${n});
return (
${o.trim().split(`
`).map(e=>`    ${e}`).join(`
`)}
);`)}const Re={title:"Components/Radio",component:r,args:{value:"monthly"},argTypes:ue,parameters:{controls:{include:["size","label","disabled","required"]}}},x={name:"Par défaut",parameters:v(`<RadioGroup
    label="Formule"
    name="plan"
    value={value}
    onChange={setValue}
>
    <Radio value="monthly" label="Mensuel" />
    <Radio value="yearly" label="Annuel" />
    <Radio value="team" label="Équipe" />
</RadioGroup>`),render:(o,{globals:n})=>{const e=t(d(n.locale));return a.jsx(b,{copy:e})}},q={name:"Désactivé",parameters:v(`<RadioGroup
    label="Formule"
    name="plan"
    value={value}
    disabled
    onChange={setValue}
>
    <Radio value="monthly" label="Mensuel" />
    <Radio value="yearly" label="Annuel" />
    <Radio value="team" label="Équipe" />
</RadioGroup>`),render:(o,{globals:n})=>{const e=t(d(n.locale));return a.jsx(b,{copy:e,disabled:!0})}},V={name:"Invalide",parameters:v(`<RadioGroup
    label="Formule"
    name="plan"
    value={value}
    invalid
    error="Choisissez une formule."
    onChange={setValue}
>
    <Radio value="monthly" label="Mensuel" />
    <Radio value="yearly" label="Annuel" />
    <Radio value="team" label="Équipe" />
</RadioGroup>`,"''"),render:(o,{globals:n})=>{const e=t(d(n.locale));return a.jsx(b,{copy:e,defaultValue:"",invalid:!0,error:e.radioError})}},z={name:"Requis",parameters:v(`<RadioGroup
    label="Formule"
    name="plan"
    value={value}
    required
    onChange={setValue}
>
    <Radio value="monthly" label="Mensuel" />
    <Radio value="yearly" label="Annuel" />
    <Radio value="team" label="Équipe" />
</RadioGroup>`),render:(o,{globals:n})=>{const e=t(d(n.locale));return a.jsx(b,{copy:e,required:!0})}},j={name:"Aide",parameters:v(`<RadioGroup
    label="Formule"
    name="plan"
    value={value}
    helper="Vous pourrez changer d’avis."
    onChange={setValue}
>
    <Radio value="monthly" label="Mensuel" />
    <Radio value="yearly" label="Annuel" />
    <Radio value="team" label="Équipe" />
</RadioGroup>`),render:(o,{globals:n})=>{const e=t(d(n.locale));return a.jsx(b,{copy:e,helper:e.helper})}},C={name:"Tailles",parameters:te("import { Radio, RadioGroup } from '@dudaloglobal/d-ui';",`<>
    <RadioGroup label="Petite" name="plan-sm" defaultValue="monthly" size="sm">
        <Radio value="monthly" label="Mensuel" />
        <Radio value="yearly" label="Annuel" />
    </RadioGroup>
    <RadioGroup label="Moyenne" name="plan-md" defaultValue="monthly" size="md">
        <Radio value="monthly" label="Mensuel" />
        <Radio value="yearly" label="Annuel" />
    </RadioGroup>
    <RadioGroup label="Grande" name="plan-lg" defaultValue="monthly" size="lg">
        <Radio value="monthly" label="Mensuel" />
        <Radio value="yearly" label="Annuel" />
    </RadioGroup>
</>`),render:(o,{globals:n})=>{const e=t(d(n.locale));return a.jsxs("div",{className:"flex flex-col gap-6",children:[a.jsxs(_,{label:e.small,name:"plan-sm",defaultValue:"monthly",size:"sm",children:[a.jsx(r,{value:"monthly",label:e.monthly}),a.jsx(r,{value:"yearly",label:e.yearly})]}),a.jsxs(_,{label:e.medium,name:"plan-md",defaultValue:"monthly",size:"md",children:[a.jsx(r,{value:"monthly",label:e.monthly}),a.jsx(r,{value:"yearly",label:e.yearly})]}),a.jsxs(_,{label:e.large,name:"plan-lg",defaultValue:"monthly",size:"lg",children:[a.jsx(r,{value:"monthly",label:e.monthly}),a.jsx(r,{value:"yearly",label:e.yearly})]})]})}},S={name:"Groupe horizontal",parameters:v(`<RadioGroup
    label="Formule"
    name="plan"
    orientation="horizontal"
    value={value}
    onChange={setValue}
>
    <Radio value="monthly" label="Mensuel" />
    <Radio value="yearly" label="Annuel" />
    <Radio value="team" label="Équipe" />
</RadioGroup>`),render:(o,{globals:n})=>{const e=t(d(n.locale));return a.jsx(b,{copy:e,orientation:"horizontal"})}};function b({copy:o,disabled:n,required:e,invalid:p,error:i,helper:c,defaultValue:m="monthly",orientation:R="vertical"}){const[y,s]=u.useState(m);return a.jsxs(_,{label:o.plan,value:y,onChange:s,disabled:n,required:e,invalid:p,error:i,helper:c,orientation:R,children:[a.jsx(r,{value:"monthly",label:o.monthly}),a.jsx(r,{value:"yearly",label:o.yearly}),a.jsx(r,{value:"team",label:o.team})]})}const he=["Default","Disabled","Invalid","Required","Helper","Sizes","Horizontal"];var w,E,B;x.parameters={...x.parameters,docs:{...(w=x.parameters)==null?void 0:w.docs,source:{originalSource:`{
  name: 'Par défaut',
  parameters: radioGroupSource(\`<RadioGroup
    label="Formule"
    name="plan"
    value={value}
    onChange={setValue}
>
    <Radio value="monthly" label="Mensuel" />
    <Radio value="yearly" label="Annuel" />
    <Radio value="team" label="Équipe" />
</RadioGroup>\`),
  render: (_, {
    globals
  }) => {
    const copy = selectionCopy(docsLocale(globals.locale));
    return <PlanGroup copy={copy} />;
  }
}`,...(B=(E=x.parameters)==null?void 0:E.docs)==null?void 0:B.source}}};var H,O,$;q.parameters={...q.parameters,docs:{...(H=q.parameters)==null?void 0:H.docs,source:{originalSource:`{
  name: 'Désactivé',
  parameters: radioGroupSource(\`<RadioGroup
    label="Formule"
    name="plan"
    value={value}
    disabled
    onChange={setValue}
>
    <Radio value="monthly" label="Mensuel" />
    <Radio value="yearly" label="Annuel" />
    <Radio value="team" label="Équipe" />
</RadioGroup>\`),
  render: (_, {
    globals
  }) => {
    const copy = selectionCopy(docsLocale(globals.locale));
    return <PlanGroup copy={copy} disabled />;
  }
}`,...($=(O=q.parameters)==null?void 0:O.docs)==null?void 0:$.source}}};var U,J,K;V.parameters={...V.parameters,docs:{...(U=V.parameters)==null?void 0:U.docs,source:{originalSource:`{
  name: 'Invalide',
  parameters: radioGroupSource(\`<RadioGroup
    label="Formule"
    name="plan"
    value={value}
    invalid
    error="Choisissez une formule."
    onChange={setValue}
>
    <Radio value="monthly" label="Mensuel" />
    <Radio value="yearly" label="Annuel" />
    <Radio value="team" label="Équipe" />
</RadioGroup>\`, "''"),
  render: (_, {
    globals
  }) => {
    const copy = selectionCopy(docsLocale(globals.locale));
    return <PlanGroup copy={copy} defaultValue="" invalid error={copy.radioError} />;
  }
}`,...(K=(J=V.parameters)==null?void 0:J.docs)==null?void 0:K.source}}};var Q,W,X;z.parameters={...z.parameters,docs:{...(Q=z.parameters)==null?void 0:Q.docs,source:{originalSource:`{
  name: 'Requis',
  parameters: radioGroupSource(\`<RadioGroup
    label="Formule"
    name="plan"
    value={value}
    required
    onChange={setValue}
>
    <Radio value="monthly" label="Mensuel" />
    <Radio value="yearly" label="Annuel" />
    <Radio value="team" label="Équipe" />
</RadioGroup>\`),
  render: (_, {
    globals
  }) => {
    const copy = selectionCopy(docsLocale(globals.locale));
    return <PlanGroup copy={copy} required />;
  }
}`,...(X=(W=z.parameters)==null?void 0:W.docs)==null?void 0:X.source}}};var Y,Z,ee;j.parameters={...j.parameters,docs:{...(Y=j.parameters)==null?void 0:Y.docs,source:{originalSource:`{
  name: 'Aide',
  parameters: radioGroupSource(\`<RadioGroup
    label="Formule"
    name="plan"
    value={value}
    helper="Vous pourrez changer d’avis."
    onChange={setValue}
>
    <Radio value="monthly" label="Mensuel" />
    <Radio value="yearly" label="Annuel" />
    <Radio value="team" label="Équipe" />
</RadioGroup>\`),
  render: (_, {
    globals
  }) => {
    const copy = selectionCopy(docsLocale(globals.locale));
    return <PlanGroup copy={copy} helper={copy.helper} />;
  }
}`,...(ee=(Z=j.parameters)==null?void 0:Z.docs)==null?void 0:ee.source}}};var ae,le,ne;C.parameters={...C.parameters,docs:{...(ae=C.parameters)==null?void 0:ae.docs,source:{originalSource:`{
  name: 'Tailles',
  parameters: componentSource("import { Radio, RadioGroup } from '@dudaloglobal/d-ui';", \`<>
    <RadioGroup label="Petite" name="plan-sm" defaultValue="monthly" size="sm">
        <Radio value="monthly" label="Mensuel" />
        <Radio value="yearly" label="Annuel" />
    </RadioGroup>
    <RadioGroup label="Moyenne" name="plan-md" defaultValue="monthly" size="md">
        <Radio value="monthly" label="Mensuel" />
        <Radio value="yearly" label="Annuel" />
    </RadioGroup>
    <RadioGroup label="Grande" name="plan-lg" defaultValue="monthly" size="lg">
        <Radio value="monthly" label="Mensuel" />
        <Radio value="yearly" label="Annuel" />
    </RadioGroup>
</>\`),
  render: (_, {
    globals
  }) => {
    const copy = selectionCopy(docsLocale(globals.locale));
    return <div className="flex flex-col gap-6">
        <RadioGroup label={copy.small} name="plan-sm" defaultValue="monthly" size="sm">
          <Radio value="monthly" label={copy.monthly} />
          <Radio value="yearly" label={copy.yearly} />
        </RadioGroup>
        <RadioGroup label={copy.medium} name="plan-md" defaultValue="monthly" size="md">
          <Radio value="monthly" label={copy.monthly} />
          <Radio value="yearly" label={copy.yearly} />
        </RadioGroup>
        <RadioGroup label={copy.large} name="plan-lg" defaultValue="monthly" size="lg">
          <Radio value="monthly" label={copy.monthly} />
          <Radio value="yearly" label={copy.yearly} />
        </RadioGroup>
      </div>;
  }
}`,...(ne=(le=C.parameters)==null?void 0:le.docs)==null?void 0:ne.source}}};var oe,re,ie;S.parameters={...S.parameters,docs:{...(oe=S.parameters)==null?void 0:oe.docs,source:{originalSource:`{
  name: 'Groupe horizontal',
  parameters: radioGroupSource(\`<RadioGroup
    label="Formule"
    name="plan"
    orientation="horizontal"
    value={value}
    onChange={setValue}
>
    <Radio value="monthly" label="Mensuel" />
    <Radio value="yearly" label="Annuel" />
    <Radio value="team" label="Équipe" />
</RadioGroup>\`),
  render: (_, {
    globals
  }) => {
    const copy = selectionCopy(docsLocale(globals.locale));
    return <PlanGroup copy={copy} orientation="horizontal" />;
  }
}`,...(ie=(re=S.parameters)==null?void 0:re.docs)==null?void 0:ie.source}}};const qe=Object.freeze(Object.defineProperty({__proto__:null,Default:x,Disabled:q,Helper:j,Horizontal:S,Invalid:V,Required:z,Sizes:C,__namedExportsOrder:he,default:Re},Symbol.toStringTag,{value:"Module"}));export{x as D,j as H,V as I,qe as R,C as S,q as a,z as b,S as c};
