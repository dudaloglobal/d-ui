import{g as a,d as s,j as n,h as C}from"./iframe-C4s2Xcr6.js";import{d as vn}from"./arg-types-BhqeV_8L.js";import{c as i,p,a as hn}from"./docs-source-C_O40UCi.js";import{B as o}from"./Button-BbcpYZ5z.js";import{I as d}from"./IconButton-NGew5jYy.js";function u(){return n.jsx("svg",{width:"1em",height:"1em",viewBox:"0 0 16 16",fill:"none","aria-hidden":"true",children:n.jsx("path",{d:"M8 3v10M3 8h10",stroke:"currentColor",strokeWidth:"1.75",strokeLinecap:"round"})})}function gn(){return n.jsx("svg",{width:"1em",height:"1em",viewBox:"0 0 16 16",fill:"none","aria-hidden":"true",children:n.jsx("path",{d:"M4 6l4 4 4-4",stroke:"currentColor",strokeWidth:"1.75",strokeLinecap:"round",strokeLinejoin:"round"})})}function l({children:r}){return n.jsx("div",{className:"flex flex-wrap items-center gap-4",children:r})}function R({children:r}){return n.jsx("div",{className:"flex w-full items-center gap-4",children:r})}function bn({copy:r,variant:e,size:t}){return n.jsx(o,{variant:e,size:t,icon:n.jsx(gn,{}),iconPosition:"end","aria-haspopup":"true","aria-expanded":!1,children:r.dropdown})}function xn({copy:r,variant:e,size:t}){const c=e==="secondary";return n.jsxs("div",{className:C("inline-flex overflow-hidden rounded-md",c&&"ring-1 ring-inset ring-line-control"),children:[n.jsx(o,{variant:e,size:t,className:C("!rounded-none",c&&"!border-0"),children:r.split}),n.jsx("span",{className:C("w-px shrink-0 self-stretch",c?"bg-border":"bg-on-brand/30"),"aria-hidden":"true"}),n.jsx(d,{variant:e,size:t,icon:n.jsx(gn,{}),"aria-label":r.moreActions,"aria-haspopup":"true","aria-expanded":!1,className:C("!rounded-none",c&&"!border-0")})]})}function B({copy:r,variant:e,size:t,includeSplit:c=!0}){return n.jsxs(l,{children:[n.jsx(o,{variant:e,size:t,children:r.default}),n.jsx(o,{variant:e,size:t,disabled:!0,children:r.disabled}),n.jsx(o,{variant:e,size:t,loading:!0,children:r.saving}),n.jsx(o,{variant:e,size:t,icon:n.jsx(u,{}),children:r.withIcon}),n.jsx(bn,{copy:r,variant:e,size:t}),c?n.jsx(xn,{copy:r,variant:e,size:t}):null]})}const fn={title:"Components/Button",component:o,argTypes:vn,parameters:{controls:{include:["children","variant","size","disabled","loading","loadingIndicator","iconPosition","fullWidth","href","external","externalLabel","target","rel","isSelected","radius"]}}},m={name:"Par défaut",render:(r,{globals:e})=>{const t=a(s(e.locale));return n.jsx(o,{...r,children:r.children??t.continue})}},g={name:"Forte emphase",parameters:i("import { Button, IconButton } from '@dudaloglobal/d-ui';",`<Button>Par défaut</Button>
<Button disabled>Désactivé</Button>
<Button loading>Enregistrement</Button>
<Button icon={plus}>Avec icône</Button>
<Button icon={chevron} iconPosition="end" aria-haspopup="true">
  Menu
</Button>
<Button>Fractionné</Button>
<IconButton icon={chevron} aria-label="Plus d'actions" aria-haspopup="true" />
<IconButton icon={plus} aria-label="Ajouter" />`,`${p}

${hn}`),render:(r,{globals:e})=>n.jsx(B,{copy:a(s(e.locale))})},v={name:"Emphase moyenne",parameters:i("import { Button } from '@dudaloglobal/d-ui';",`<Button variant="secondary">Par défaut</Button>
<Button variant="secondary" disabled>
  Désactivé
</Button>
<Button variant="secondary" loading>
  Enregistrement
</Button>
<Button variant="secondary" icon={plus}>
  Avec icône
</Button>`,p),render:(r,{globals:e})=>n.jsx(B,{copy:a(s(e.locale)),variant:"secondary"})},h={name:"Bouton bascule",parameters:i("import { Button } from '@dudaloglobal/d-ui';",`<Button variant="secondary">S'abonner</Button>
<Button variant="secondary" isSelected>
  Abonné
</Button>`),render:(r,{globals:e})=>{const t=a(s(e.locale));return n.jsxs(l,{children:[n.jsx(o,{variant:"secondary",children:t.subscribe}),n.jsx(o,{variant:"secondary",isSelected:!0,children:t.subscribed})]})}},b={name:"Faible emphase",parameters:i("import { Button } from '@dudaloglobal/d-ui';",`<Button variant="ghost">Par défaut</Button>
<Button variant="ghost" disabled>
  Désactivé
</Button>
<Button variant="ghost" loading>
  Enregistrement
</Button>
<Button variant="ghost" icon={plus}>
  Avec icône
</Button>`,p),render:(r,{globals:e})=>n.jsx(B,{copy:a(s(e.locale)),variant:"ghost",includeSplit:!1})},x={name:"Teinté (soft)",parameters:i("import { Button } from '@dudaloglobal/d-ui';",`<Button variant="soft">Partager</Button>
<Button variant="soft" disabled>
  Désactivé
</Button>
<Button variant="soft" loading>
  Relance en cours
</Button>
<Button variant="soft" icon={plus}>
  Relancer
</Button>`,p),render:(r,{globals:e})=>n.jsx(B,{copy:a(s(e.locale)),variant:"soft",includeSplit:!1})},f={name:"Action irréversible",parameters:i("import { Button, IconButton } from '@dudaloglobal/d-ui';",`<Button variant="destructive">Supprimer</Button>
<Button variant="destructive" disabled>
  Désactivé
</Button>
<Button variant="destructive" loading>
  Enregistrement
</Button>
<Button variant="destructive" icon={plus}>
  Avec icône
</Button>
<Button variant="destructive" icon={plus} iconPosition="end">
  Avec icône
</Button>
<Button variant="destructive" size="sm">
  Supprimer
</Button>
<Button variant="destructive" size="lg">
  Supprimer
</Button>
<Button variant="destructive" fullWidth>
  Supprimer
</Button>
<IconButton variant="destructive" icon={plus} aria-label="Supprimer" />`,p),render:(r,{globals:e})=>{const t=a(s(e.locale));return n.jsxs("div",{className:"flex flex-col gap-4",children:[n.jsxs(l,{children:[n.jsx(o,{variant:"destructive",children:t.remove}),n.jsx(o,{variant:"destructive",disabled:!0,children:t.disabled}),n.jsx(o,{variant:"destructive",loading:!0,children:t.saving}),n.jsx(o,{variant:"destructive",icon:n.jsx(u,{}),children:t.withIcon}),n.jsx(o,{variant:"destructive",icon:n.jsx(u,{}),iconPosition:"end",children:t.withIcon})]}),n.jsxs(l,{children:[n.jsx(o,{variant:"destructive",size:"sm",children:t.remove}),n.jsx(o,{variant:"destructive",size:"lg",children:t.remove}),n.jsx(o,{variant:"destructive",fullWidth:!0,children:t.remove}),n.jsx(d,{variant:"destructive",icon:n.jsx(u,{}),"aria-label":t.remove})]})]})}},y={name:"Lien habillé en bouton",parameters:i("import { Button, IconButton } from '@dudaloglobal/d-ui';",`<Button href="/cours">Retour</Button>
<Button href="/cours" disabled>
  Désactivé
</Button>
<Button href="/cours" loading>
  Enregistrement
</Button>
<Button href="/cours" icon={plus}>
  Avec icône
</Button>
<Button href="/cours" icon={plus} iconPosition="end">
  Avec icône
</Button>
<Button
  href="https://example.com"
  external
  target="_blank"
  rel="noopener noreferrer"
  externalLabel="(ouvre dans un nouvel onglet)"
>
  Ouvrir le cours
</Button>
<IconButton
  href="https://example.com"
  external
  externalLabel="(ouvre dans un nouvel onglet)"
  icon={plus}
  aria-label="Ouvrir le cours"
/>
<Button href="/cours" variant="secondary">Retour</Button>
<Button href="/cours" variant="ghost">Retour</Button>
<Button href="/cours" size="sm">Retour</Button>
<Button href="/cours" size="lg">Retour</Button>
<Button href="/cours" fullWidth>Retour</Button>`,p),render:(r,{globals:e})=>{const t=a(s(e.locale));return n.jsxs("div",{className:"flex w-full flex-col gap-4",children:[n.jsxs(l,{children:[n.jsx(o,{href:"/cours",children:t.back}),n.jsx(o,{href:"/cours",disabled:!0,children:t.disabled}),n.jsx(o,{href:"/cours",loading:!0,children:t.saving}),n.jsx(o,{href:"/cours",icon:n.jsx(u,{}),children:t.withIcon}),n.jsx(o,{href:"/cours",icon:n.jsx(u,{}),iconPosition:"end",children:t.withIcon}),n.jsx(o,{href:"https://example.com",external:!0,target:"_blank",rel:"noopener noreferrer",externalLabel:t.externalLabel,children:t.openCourse}),n.jsx(d,{href:"https://example.com",external:!0,externalLabel:t.externalLabel,icon:n.jsx(u,{}),"aria-label":t.openCourse})]}),n.jsxs(l,{children:[n.jsx(o,{href:"/cours",variant:"secondary",children:t.back}),n.jsx(o,{href:"/cours",variant:"ghost",children:t.back}),n.jsx(o,{href:"/cours",size:"sm",children:t.back}),n.jsx(o,{href:"/cours",size:"lg",children:t.back})]}),n.jsx(R,{children:n.jsx(o,{href:"/cours",fullWidth:!0,children:t.back})})]})}},j={name:"Petite taille",parameters:i("import { Button } from '@dudaloglobal/d-ui';",`<Button size="sm">Par défaut</Button>
<Button size="sm" variant="secondary">
  Par défaut
</Button>
<Button size="sm" variant="ghost">
  Par défaut
</Button>`),render:(r,{globals:e})=>{const t=a(s(e.locale));return n.jsxs("div",{className:"flex flex-col gap-4",children:[n.jsx(B,{copy:t,size:"sm"}),n.jsx(B,{copy:t,variant:"secondary",size:"sm"}),n.jsx(B,{copy:t,variant:"ghost",size:"sm",includeSplit:!1})]})}},I={name:"Pleine largeur",parameters:i("import { Button } from '@dudaloglobal/d-ui';",`<Button fullWidth>Bouton pleine largeur</Button>
<Button fullWidth variant="secondary">
  Deux boutons pleine largeur
</Button>
<Button fullWidth variant="secondary">
  Deux boutons pleine largeur
</Button>`),render:(r,{globals:e})=>{const t=a(s(e.locale));return n.jsxs("div",{className:"flex w-full flex-col gap-4",children:[n.jsx(R,{children:n.jsx(o,{fullWidth:!0,children:t.fullWidthSingle})}),n.jsxs(R,{children:[n.jsx(o,{fullWidth:!0,variant:"secondary",children:t.fullWidthTwo}),n.jsx(o,{fullWidth:!0,variant:"secondary",children:t.fullWidthTwo})]}),n.jsxs(R,{children:[n.jsx(o,{fullWidth:!0,children:t.fullWidthSingle}),n.jsx(o,{variant:"ghost",children:t.button})]})]})}},S={name:"Chargement",parameters:i("import { Button, IconButton } from '@dudaloglobal/d-ui';",`<Button loading>Enregistrement</Button>
<Button loading variant="secondary">
  Enregistrement
</Button>
<Button loading variant="ghost">
  Enregistrement
</Button>
<IconButton loading icon={plus} aria-label="Ajouter" />
<Button loading loadingIndicator="bounce">
  Enregistrement
</Button>
<Button loading loadingIndicator="bounce" variant="secondary">
  Enregistrement
</Button>
<Button loading loadingIndicator="bounce" variant="ghost">
  Enregistrement
</Button>
<IconButton loading loadingIndicator="bounce" icon={plus} aria-label="Ajouter" />`,p),render:(r,{globals:e})=>{const t=a(s(e.locale));return n.jsxs("div",{className:"flex flex-col gap-4",children:[n.jsxs(l,{children:[n.jsx(o,{loading:!0,children:t.saving}),n.jsx(o,{loading:!0,variant:"secondary",children:t.saving}),n.jsx(o,{loading:!0,variant:"ghost",children:t.saving}),n.jsx(d,{loading:!0,icon:n.jsx(u,{}),"aria-label":t.add})]}),n.jsxs(l,{children:[n.jsx(o,{loading:!0,loadingIndicator:"bounce",children:t.saving}),n.jsx(o,{loading:!0,loadingIndicator:"bounce",variant:"secondary",children:t.saving}),n.jsx(o,{loading:!0,loadingIndicator:"bounce",variant:"ghost",children:t.saving}),n.jsx(d,{loading:!0,loadingIndicator:"bounce",icon:n.jsx(u,{}),"aria-label":t.add})]})]})}},E={name:"Icône seule",parameters:i("import { IconButton } from '@dudaloglobal/d-ui';",`<IconButton icon={plus} aria-label="Ajouter" />
<IconButton variant="destructive" icon={plus} aria-label="Supprimer" />
<IconButton href="/cours" icon={plus} aria-label="Retour" />`,p),render:(r,{globals:e})=>{const t=a(s(e.locale));return n.jsxs(l,{children:[n.jsx(d,{icon:n.jsx(u,{}),"aria-label":t.add}),n.jsx(d,{variant:"destructive",icon:n.jsx(u,{}),"aria-label":t.remove}),n.jsx(d,{href:"/cours",icon:n.jsx(u,{}),"aria-label":t.back})]})}},yn=["none","sm","md","lg","xl"],w={name:"Arrondi",parameters:i("import { Button } from '@dudaloglobal/d-ui';",'<Button radius="lg">Continuer</Button>'),render:(r,{globals:e})=>{const t=a(s(e.locale));return n.jsxs(l,{children:[yn.map(c=>n.jsx(o,{radius:c,variant:"secondary",children:c},c)),n.jsx(o,{radius:"lg",children:t.continue})]})}},jn=["Primary","HighEmphasis","MediumEmphasis","Toggled","LowEmphasis","Soft","Destructive","AsLink","SmallSize","FullWidth","Loading","IconOnly","Radius"];var P,L,A;m.parameters={...m.parameters,docs:{...(P=m.parameters)==null?void 0:P.docs,source:{originalSource:`{
  name: 'Par défaut',
  render: (args, {
    globals
  }) => {
    const copy = buttonCopy(docsLocale(globals.locale));
    return <Button {...args}>{args.children ?? copy.continue}</Button>;
  }
}`,...(A=(L=m.parameters)==null?void 0:L.docs)==null?void 0:A.source}}};var W,_,k;g.parameters={...g.parameters,docs:{...(W=g.parameters)==null?void 0:W.docs,source:{originalSource:`{
  name: 'Forte emphase',
  parameters: componentSource("import { Button, IconButton } from '@dudaloglobal/d-ui';", \`<Button>Par défaut</Button>
<Button disabled>Désactivé</Button>
<Button loading>Enregistrement</Button>
<Button icon={plus}>Avec icône</Button>
<Button icon={chevron} iconPosition="end" aria-haspopup="true">
  Menu
</Button>
<Button>Fractionné</Button>
<IconButton icon={chevron} aria-label="Plus d'actions" aria-haspopup="true" />
<IconButton icon={plus} aria-label="Ajouter" />\`, \`\${plusIconSource}\\n\\n\${chevronIconSource}\`),
  render: (_, {
    globals
  }) => <EmphasisUseCases copy={buttonCopy(docsLocale(globals.locale))} />
}`,...(k=(_=g.parameters)==null?void 0:_.docs)==null?void 0:k.source}}};var U,z,F;v.parameters={...v.parameters,docs:{...(U=v.parameters)==null?void 0:U.docs,source:{originalSource:`{
  name: 'Emphase moyenne',
  parameters: componentSource("import { Button } from '@dudaloglobal/d-ui';", \`<Button variant="secondary">Par défaut</Button>
<Button variant="secondary" disabled>
  Désactivé
</Button>
<Button variant="secondary" loading>
  Enregistrement
</Button>
<Button variant="secondary" icon={plus}>
  Avec icône
</Button>\`, plusIconSource),
  render: (_, {
    globals
  }) => <EmphasisUseCases copy={buttonCopy(docsLocale(globals.locale))} variant="secondary" />
}`,...(F=(z=v.parameters)==null?void 0:z.docs)==null?void 0:F.source}}};var D,N,T;h.parameters={...h.parameters,docs:{...(D=h.parameters)==null?void 0:D.docs,source:{originalSource:`{
  name: 'Bouton bascule',
  parameters: componentSource("import { Button } from '@dudaloglobal/d-ui';", \`<Button variant="secondary">S'abonner</Button>
<Button variant="secondary" isSelected>
  Abonné
</Button>\`),
  render: (_, {
    globals
  }) => {
    const copy = buttonCopy(docsLocale(globals.locale));
    return <UseCaseRow>
        <Button variant="secondary">{copy.subscribe}</Button>
        <Button variant="secondary" isSelected>
          {copy.subscribed}
        </Button>
      </UseCaseRow>;
  }
}`,...(T=(N=h.parameters)==null?void 0:N.docs)==null?void 0:T.source}}};var M,O,$;b.parameters={...b.parameters,docs:{...(M=b.parameters)==null?void 0:M.docs,source:{originalSource:`{
  name: 'Faible emphase',
  parameters: componentSource("import { Button } from '@dudaloglobal/d-ui';", \`<Button variant="ghost">Par défaut</Button>
<Button variant="ghost" disabled>
  Désactivé
</Button>
<Button variant="ghost" loading>
  Enregistrement
</Button>
<Button variant="ghost" icon={plus}>
  Avec icône
</Button>\`, plusIconSource),
  render: (_, {
    globals
  }) => <EmphasisUseCases copy={buttonCopy(docsLocale(globals.locale))} variant="ghost" includeSplit={false} />
}`,...($=(O=b.parameters)==null?void 0:O.docs)==null?void 0:$.source}}};var H,q,G;x.parameters={...x.parameters,docs:{...(H=x.parameters)==null?void 0:H.docs,source:{originalSource:`{
  name: 'Teinté (soft)',
  parameters: componentSource("import { Button } from '@dudaloglobal/d-ui';", \`<Button variant="soft">Partager</Button>
<Button variant="soft" disabled>
  Désactivé
</Button>
<Button variant="soft" loading>
  Relance en cours
</Button>
<Button variant="soft" icon={plus}>
  Relancer
</Button>\`, plusIconSource),
  render: (_, {
    globals
  }) => <EmphasisUseCases copy={buttonCopy(docsLocale(globals.locale))} variant="soft" includeSplit={false} />
}`,...(G=(q=x.parameters)==null?void 0:q.docs)==null?void 0:G.source}}};var J,K,Q;f.parameters={...f.parameters,docs:{...(J=f.parameters)==null?void 0:J.docs,source:{originalSource:`{
  name: 'Action irréversible',
  parameters: componentSource("import { Button, IconButton } from '@dudaloglobal/d-ui';", \`<Button variant="destructive">Supprimer</Button>
<Button variant="destructive" disabled>
  Désactivé
</Button>
<Button variant="destructive" loading>
  Enregistrement
</Button>
<Button variant="destructive" icon={plus}>
  Avec icône
</Button>
<Button variant="destructive" icon={plus} iconPosition="end">
  Avec icône
</Button>
<Button variant="destructive" size="sm">
  Supprimer
</Button>
<Button variant="destructive" size="lg">
  Supprimer
</Button>
<Button variant="destructive" fullWidth>
  Supprimer
</Button>
<IconButton variant="destructive" icon={plus} aria-label="Supprimer" />\`, plusIconSource),
  render: (_, {
    globals
  }) => {
    const copy = buttonCopy(docsLocale(globals.locale));
    return <div className="flex flex-col gap-4">
        <UseCaseRow>
          <Button variant="destructive">{copy.remove}</Button>
          <Button variant="destructive" disabled>
            {copy.disabled}
          </Button>
          <Button variant="destructive" loading>
            {copy.saving}
          </Button>
          <Button variant="destructive" icon={<PlusIcon />}>
            {copy.withIcon}
          </Button>
          <Button variant="destructive" icon={<PlusIcon />} iconPosition="end">
            {copy.withIcon}
          </Button>
        </UseCaseRow>
        <UseCaseRow>
          <Button variant="destructive" size="sm">
            {copy.remove}
          </Button>
          <Button variant="destructive" size="lg">
            {copy.remove}
          </Button>
          <Button variant="destructive" fullWidth>
            {copy.remove}
          </Button>
          <IconButton variant="destructive" icon={<PlusIcon />} aria-label={copy.remove} />
        </UseCaseRow>
      </div>;
  }
}`,...(Q=(K=f.parameters)==null?void 0:K.docs)==null?void 0:Q.source}}};var V,X,Y;y.parameters={...y.parameters,docs:{...(V=y.parameters)==null?void 0:V.docs,source:{originalSource:`{
  name: 'Lien habillé en bouton',
  parameters: componentSource("import { Button, IconButton } from '@dudaloglobal/d-ui';", \`<Button href="/cours">Retour</Button>
<Button href="/cours" disabled>
  Désactivé
</Button>
<Button href="/cours" loading>
  Enregistrement
</Button>
<Button href="/cours" icon={plus}>
  Avec icône
</Button>
<Button href="/cours" icon={plus} iconPosition="end">
  Avec icône
</Button>
<Button
  href="https://example.com"
  external
  target="_blank"
  rel="noopener noreferrer"
  externalLabel="(ouvre dans un nouvel onglet)"
>
  Ouvrir le cours
</Button>
<IconButton
  href="https://example.com"
  external
  externalLabel="(ouvre dans un nouvel onglet)"
  icon={plus}
  aria-label="Ouvrir le cours"
/>
<Button href="/cours" variant="secondary">Retour</Button>
<Button href="/cours" variant="ghost">Retour</Button>
<Button href="/cours" size="sm">Retour</Button>
<Button href="/cours" size="lg">Retour</Button>
<Button href="/cours" fullWidth>Retour</Button>\`, plusIconSource),
  render: (_, {
    globals
  }) => {
    const copy = buttonCopy(docsLocale(globals.locale));
    return <div className="flex w-full flex-col gap-4">
        <UseCaseRow>
          <Button href="/cours">{copy.back}</Button>
          <Button href="/cours" disabled>
            {copy.disabled}
          </Button>
          <Button href="/cours" loading>
            {copy.saving}
          </Button>
          <Button href="/cours" icon={<PlusIcon />}>
            {copy.withIcon}
          </Button>
          <Button href="/cours" icon={<PlusIcon />} iconPosition="end">
            {copy.withIcon}
          </Button>
          <Button href="https://example.com" external target="_blank" rel="noopener noreferrer" externalLabel={copy.externalLabel}>
            {copy.openCourse}
          </Button>
          <IconButton href="https://example.com" external externalLabel={copy.externalLabel} icon={<PlusIcon />} aria-label={copy.openCourse} />
        </UseCaseRow>
        <UseCaseRow>
          <Button href="/cours" variant="secondary">
            {copy.back}
          </Button>
          <Button href="/cours" variant="ghost">
            {copy.back}
          </Button>
          <Button href="/cours" size="sm">
            {copy.back}
          </Button>
          <Button href="/cours" size="lg">
            {copy.back}
          </Button>
        </UseCaseRow>
        <FillRow>
          <Button href="/cours" fullWidth>
            {copy.back}
          </Button>
        </FillRow>
      </div>;
  }
}`,...(Y=(X=y.parameters)==null?void 0:X.docs)==null?void 0:Y.source}}};var Z,nn,tn;j.parameters={...j.parameters,docs:{...(Z=j.parameters)==null?void 0:Z.docs,source:{originalSource:`{
  name: 'Petite taille',
  parameters: componentSource("import { Button } from '@dudaloglobal/d-ui';", \`<Button size="sm">Par défaut</Button>
<Button size="sm" variant="secondary">
  Par défaut
</Button>
<Button size="sm" variant="ghost">
  Par défaut
</Button>\`),
  render: (_, {
    globals
  }) => {
    const copy = buttonCopy(docsLocale(globals.locale));
    return <div className="flex flex-col gap-4">
        <EmphasisUseCases copy={copy} size="sm" />
        <EmphasisUseCases copy={copy} variant="secondary" size="sm" />
        <EmphasisUseCases copy={copy} variant="ghost" size="sm" includeSplit={false} />
      </div>;
  }
}`,...(tn=(nn=j.parameters)==null?void 0:nn.docs)==null?void 0:tn.source}}};var on,en,rn;I.parameters={...I.parameters,docs:{...(on=I.parameters)==null?void 0:on.docs,source:{originalSource:`{
  name: 'Pleine largeur',
  parameters: componentSource("import { Button } from '@dudaloglobal/d-ui';", \`<Button fullWidth>Bouton pleine largeur</Button>
<Button fullWidth variant="secondary">
  Deux boutons pleine largeur
</Button>
<Button fullWidth variant="secondary">
  Deux boutons pleine largeur
</Button>\`),
  render: (_, {
    globals
  }) => {
    const copy = buttonCopy(docsLocale(globals.locale));
    return <div className="flex w-full flex-col gap-4">
        <FillRow>
          <Button fullWidth>{copy.fullWidthSingle}</Button>
        </FillRow>
        <FillRow>
          <Button fullWidth variant="secondary">
            {copy.fullWidthTwo}
          </Button>
          <Button fullWidth variant="secondary">
            {copy.fullWidthTwo}
          </Button>
        </FillRow>
        <FillRow>
          <Button fullWidth>{copy.fullWidthSingle}</Button>
          <Button variant="ghost">{copy.button}</Button>
        </FillRow>
      </div>;
  }
}`,...(rn=(en=I.parameters)==null?void 0:en.docs)==null?void 0:rn.source}}};var an,sn,un;S.parameters={...S.parameters,docs:{...(an=S.parameters)==null?void 0:an.docs,source:{originalSource:`{
  name: 'Chargement',
  parameters: componentSource("import { Button, IconButton } from '@dudaloglobal/d-ui';", \`<Button loading>Enregistrement</Button>
<Button loading variant="secondary">
  Enregistrement
</Button>
<Button loading variant="ghost">
  Enregistrement
</Button>
<IconButton loading icon={plus} aria-label="Ajouter" />
<Button loading loadingIndicator="bounce">
  Enregistrement
</Button>
<Button loading loadingIndicator="bounce" variant="secondary">
  Enregistrement
</Button>
<Button loading loadingIndicator="bounce" variant="ghost">
  Enregistrement
</Button>
<IconButton loading loadingIndicator="bounce" icon={plus} aria-label="Ajouter" />\`, plusIconSource),
  render: (_, {
    globals
  }) => {
    const copy = buttonCopy(docsLocale(globals.locale));
    return <div className="flex flex-col gap-4">
        <UseCaseRow>
          <Button loading>{copy.saving}</Button>
          <Button loading variant="secondary">
            {copy.saving}
          </Button>
          <Button loading variant="ghost">
            {copy.saving}
          </Button>
          <IconButton loading icon={<PlusIcon />} aria-label={copy.add} />
        </UseCaseRow>
        <UseCaseRow>
          <Button loading loadingIndicator="bounce">
            {copy.saving}
          </Button>
          <Button loading loadingIndicator="bounce" variant="secondary">
            {copy.saving}
          </Button>
          <Button loading loadingIndicator="bounce" variant="ghost">
            {copy.saving}
          </Button>
          <IconButton loading loadingIndicator="bounce" icon={<PlusIcon />} aria-label={copy.add} />
        </UseCaseRow>
      </div>;
  }
}`,...(un=(sn=S.parameters)==null?void 0:sn.docs)==null?void 0:un.source}}};var cn,ln,dn;E.parameters={...E.parameters,docs:{...(cn=E.parameters)==null?void 0:cn.docs,source:{originalSource:`{
  name: 'Icône seule',
  parameters: componentSource("import { IconButton } from '@dudaloglobal/d-ui';", \`<IconButton icon={plus} aria-label="Ajouter" />
<IconButton variant="destructive" icon={plus} aria-label="Supprimer" />
<IconButton href="/cours" icon={plus} aria-label="Retour" />\`, plusIconSource),
  render: (_, {
    globals
  }) => {
    const copy = buttonCopy(docsLocale(globals.locale));
    return <UseCaseRow>
        <IconButton icon={<PlusIcon />} aria-label={copy.add} />
        <IconButton variant="destructive" icon={<PlusIcon />} aria-label={copy.remove} />
        <IconButton href="/cours" icon={<PlusIcon />} aria-label={copy.back} />
      </UseCaseRow>;
  }
}`,...(dn=(ln=E.parameters)==null?void 0:ln.docs)==null?void 0:dn.source}}};var pn,Bn,mn;w.parameters={...w.parameters,docs:{...(pn=w.parameters)==null?void 0:pn.docs,source:{originalSource:`{
  name: 'Arrondi',
  parameters: componentSource("import { Button } from '@dudaloglobal/d-ui';", \`<Button radius="lg">Continuer</Button>\`),
  render: (_, {
    globals
  }) => {
    const copy = buttonCopy(docsLocale(globals.locale));
    return <UseCaseRow>
        {RADII.map(radius => <Button key={radius} radius={radius} variant="secondary">
            {radius}
          </Button>)}
        <Button radius="lg">{copy.continue}</Button>
      </UseCaseRow>;
  }
}`,...(mn=(Bn=w.parameters)==null?void 0:Bn.docs)==null?void 0:mn.source}}};const Rn=Object.freeze(Object.defineProperty({__proto__:null,AsLink:y,Destructive:f,FullWidth:I,HighEmphasis:g,IconOnly:E,Loading:S,LowEmphasis:b,MediumEmphasis:v,Primary:m,Radius:w,SmallSize:j,Soft:x,Toggled:h,__namedExportsOrder:jn,default:fn},Symbol.toStringTag,{value:"Module"}));export{y as A,Rn as B,f as D,I as F,g as H,E as I,b as L,v as M,w as R,j as S,h as T,S as a};
