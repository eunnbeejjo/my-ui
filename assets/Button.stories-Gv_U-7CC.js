import{j as e}from"./jsx-runtime-Cf8x2fCZ.js";import{B as m}from"./Button-DXUDH_RK.js";import"./index-yBjzXJbu.js";import"./index-BioFo8Zg.js";import"./utils-DaT-yT0k.js";const u=["primary","secondary","outline","ghost","destructive"],g=["sm","md","lg"],G={title:"Components/Button",component:m,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{variant:{control:"select",options:u},size:{control:"select",options:g}},args:{children:"Button",variant:"primary",size:"md",isLoading:!1,disabled:!1}},s={},n={render:a=>e.jsx("div",{className:"flex flex-wrap items-center gap-3",children:u.map(r=>e.jsx(m,{...a,variant:r,children:r},r))})},t={render:a=>e.jsx("div",{className:"flex flex-wrap items-center gap-3",children:g.map(r=>e.jsx(m,{...a,size:r,children:r},r))})},o={render:a=>e.jsx("div",{className:"flex flex-col gap-4",children:u.map(r=>e.jsx("div",{className:"flex flex-wrap items-center gap-3",children:g.map(p=>e.jsxs(m,{...a,variant:r,size:p,children:[r," / ",p]},p))},r))})},i={args:{isLoading:!0,children:"Loading"}},c={args:{disabled:!0,children:"Disabled"}},h=()=>e.jsx("svg",{className:"h-4 w-4",viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:e.jsx("path",{d:"M12 4v16m8-8H4",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round"})}),l={args:{leftIcon:e.jsx(h,{}),rightIcon:e.jsx(h,{}),children:"With icons"}},d={args:{asChild:!0,children:e.jsx("a",{href:"https://example.com",target:"_blank",rel:"noreferrer",children:"Link styled as button"})}};var x,f,v;s.parameters={...s.parameters,docs:{...(x=s.parameters)==null?void 0:x.docs,source:{originalSource:"{}",...(v=(f=s.parameters)==null?void 0:f.docs)==null?void 0:v.source}}};var z,j,b;n.parameters={...n.parameters,docs:{...(z=n.parameters)==null?void 0:z.docs,source:{originalSource:`{
  render: args => <div className="flex flex-wrap items-center gap-3">
      {variants.map(variant => <Button key={variant} {...args} variant={variant}>
          {variant}
        </Button>)}
    </div>
}`,...(b=(j=n.parameters)==null?void 0:j.docs)==null?void 0:b.source}}};var k,y,L;t.parameters={...t.parameters,docs:{...(k=t.parameters)==null?void 0:k.docs,source:{originalSource:`{
  render: args => <div className="flex flex-wrap items-center gap-3">
      {sizes.map(size => <Button key={size} {...args} size={size}>
          {size}
        </Button>)}
    </div>
}`,...(L=(y=t.parameters)==null?void 0:y.docs)==null?void 0:L.source}}};var S,B,I;o.parameters={...o.parameters,docs:{...(S=o.parameters)==null?void 0:S.docs,source:{originalSource:`{
  render: args => <div className="flex flex-col gap-4">
      {variants.map(variant => <div key={variant} className="flex flex-wrap items-center gap-3">
          {sizes.map(size => <Button key={size} {...args} variant={variant} size={size}>
              {variant} / {size}
            </Button>)}
        </div>)}
    </div>
}`,...(I=(B=o.parameters)==null?void 0:B.docs)==null?void 0:I.source}}};var N,w,A;i.parameters={...i.parameters,docs:{...(N=i.parameters)==null?void 0:N.docs,source:{originalSource:`{
  args: {
    isLoading: true,
    children: 'Loading'
  }
}`,...(A=(w=i.parameters)==null?void 0:w.docs)==null?void 0:A.source}}};var C,P,W;c.parameters={...c.parameters,docs:{...(C=c.parameters)==null?void 0:C.docs,source:{originalSource:`{
  args: {
    disabled: true,
    children: 'Disabled'
  }
}`,...(W=(P=c.parameters)==null?void 0:P.docs)==null?void 0:W.source}}};var D,V,_;l.parameters={...l.parameters,docs:{...(D=l.parameters)==null?void 0:D.docs,source:{originalSource:`{
  args: {
    leftIcon: <IconPlaceholder />,
    rightIcon: <IconPlaceholder />,
    children: 'With icons'
  }
}`,...(_=(V=l.parameters)==null?void 0:V.docs)==null?void 0:_.source}}};var E,H,M;d.parameters={...d.parameters,docs:{...(E=d.parameters)==null?void 0:E.docs,source:{originalSource:`{
  args: {
    asChild: true,
    children: <a href="https://example.com" target="_blank" rel="noreferrer">
        Link styled as button
      </a>
  }
}`,...(M=(H=d.parameters)==null?void 0:H.docs)==null?void 0:M.source}}};const J=["Playground","AllVariants","AllSizes","AllVariantSizeCombinations","Loading","Disabled","WithIcons","AsChildLink"];export{t as AllSizes,o as AllVariantSizeCombinations,n as AllVariants,d as AsChildLink,c as Disabled,i as Loading,s as Playground,l as WithIcons,J as __namedExportsOrder,G as default};
