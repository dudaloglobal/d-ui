import{s as u,d as k,j as n}from"./iframe-2rmJs6rh.js";import{s as x}from"./arg-types-BcQCQrR3.js";import{c as b}from"./docs-source-C_O40UCi.js";import{S as t}from"./SkipLink-H9UYa-PZ.js";const S={title:"Accessibility/SkipLink",component:t,argTypes:x,parameters:{controls:{include:["href","children","className"]}}},r={name:"Clavier",parameters:b("import { SkipLink } from '@dudaloglobal/d-ui';",`<SkipLink>Aller au contenu principal</SkipLink>
<main id="main" tabIndex={-1}>
  Contenu principal
</main>`),render:(a,{globals:o})=>{const e=u(k(o.locale));return n.jsxs("div",{className:"text-fg",children:[n.jsx(t,{...a,children:a.children??e.label}),n.jsx("p",{className:"m-0 text-sm opacity-80",children:e.hint}),n.jsx("main",{id:"main",tabIndex:-1,className:"mt-4 rounded-md border border-line p-4",children:e.main})]})}},i={name:"Cible personnalisée",args:{href:"#content"},parameters:b("import { SkipLink } from '@dudaloglobal/d-ui';",`<SkipLink href="#content">Aller au contenu</SkipLink>
<main id="content" tabIndex={-1}>
  Zone de contenu
</main>`),render:(a,{globals:o})=>{const e=u(k(o.locale));return n.jsxs("div",{className:"text-fg",children:[n.jsx(t,{...a,children:a.children??e.customLabel}),n.jsx("p",{className:"m-0 text-sm opacity-80",children:e.customHint}),n.jsx("main",{id:"content",tabIndex:-1,className:"mt-4 rounded-md border border-line p-4",children:e.customTarget})]})}},L=["Keyboard","CustomHref"];var s,c,m;r.parameters={...r.parameters,docs:{...(s=r.parameters)==null?void 0:s.docs,source:{originalSource:`{
  name: 'Clavier',
  parameters: componentSource("import { SkipLink } from '@dudaloglobal/d-ui';", \`<SkipLink>Aller au contenu principal</SkipLink>
<main id="main" tabIndex={-1}>
  Contenu principal
</main>\`),
  render: (args, {
    globals
  }) => {
    const copy = skipLinkCopy(docsLocale(globals.locale));
    return <div className="text-fg">
        <SkipLink {...args}>{args.children ?? copy.label}</SkipLink>
        <p className="m-0 text-sm opacity-80">{copy.hint}</p>
        <main id="main" tabIndex={-1} className="mt-4 rounded-md border border-line p-4">
          {copy.main}
        </main>
      </div>;
  }
}`,...(m=(c=r.parameters)==null?void 0:c.docs)==null?void 0:m.source}}};var l,p,d;i.parameters={...i.parameters,docs:{...(l=i.parameters)==null?void 0:l.docs,source:{originalSource:`{
  name: 'Cible personnalisée',
  args: {
    href: '#content'
  },
  parameters: componentSource("import { SkipLink } from '@dudaloglobal/d-ui';", \`<SkipLink href="#content">Aller au contenu</SkipLink>
<main id="content" tabIndex={-1}>
  Zone de contenu
</main>\`),
  render: (args, {
    globals
  }) => {
    const copy = skipLinkCopy(docsLocale(globals.locale));
    return <div className="text-fg">
        <SkipLink {...args}>{args.children ?? copy.customLabel}</SkipLink>
        <p className="m-0 text-sm opacity-80">{copy.customHint}</p>
        <main id="content" tabIndex={-1} className="mt-4 rounded-md border border-line p-4">
          {copy.customTarget}
        </main>
      </div>;
  }
}`,...(d=(p=i.parameters)==null?void 0:p.docs)==null?void 0:d.source}}};const N=Object.freeze(Object.defineProperty({__proto__:null,CustomHref:i,Keyboard:r,__namedExportsOrder:L,default:S},Symbol.toStringTag,{value:"Module"}));export{i as C,r as K,N as S};
