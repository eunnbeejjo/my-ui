import{j as a}from"./jsx-runtime-Cf8x2fCZ.js";import"./index-BioFo8Zg.js";import{c as u}from"./utils-DaT-yT0k.js";import"./index-yBjzXJbu.js";const q="inline-flex items-center rounded-full font-medium",E={default:"bg-gray-100 text-gray-800",primary:"bg-blue-100 text-blue-800",success:"bg-green-100 text-green-800",warning:"bg-yellow-100 text-yellow-800",destructive:"bg-red-100 text-red-800",outline:"border border-gray-300 bg-transparent text-gray-700"},P={sm:"gap-1 px-2 py-0.5 text-xs",md:"gap-1.5 px-2.5 py-1 text-sm"},I={default:"bg-gray-500",primary:"bg-blue-500",success:"bg-green-500",warning:"bg-yellow-500",destructive:"bg-red-500",outline:"bg-gray-500"},O={sm:"h-1.5 w-1.5",md:"h-2 w-2"};function t({className:r,variant:e="default",size:s="md",dot:T=!1,children:W,..._}){return a.jsxs("span",{className:u(q,E[e],P[s],r),..._,children:[T&&a.jsx("span",{className:u("shrink-0 rounded-full",O[s],I[e]),"aria-hidden":"true"}),W]})}t.__docgenInfo={description:"",methods:[],displayName:"Badge",props:{variant:{required:!1,tsType:{name:"union",raw:"'default' | 'primary' | 'success' | 'warning' | 'destructive' | 'outline'",elements:[{name:"literal",value:"'default'"},{name:"literal",value:"'primary'"},{name:"literal",value:"'success'"},{name:"literal",value:"'warning'"},{name:"literal",value:"'destructive'"},{name:"literal",value:"'outline'"}]},description:"",defaultValue:{value:"'default'",computed:!1}},size:{required:!1,tsType:{name:"union",raw:"'sm' | 'md'",elements:[{name:"literal",value:"'sm'"},{name:"literal",value:"'md'"}]},description:"",defaultValue:{value:"'md'",computed:!1}},dot:{required:!1,tsType:{name:"boolean"},description:"true면 텍스트 왼쪽에 variant 색상에 맞는 원형 dot을 표시합니다.",defaultValue:{value:"false",computed:!1}}}};const m=["default","primary","success","warning","destructive","outline"],p=["sm","md"],J={title:"Components/Badge",component:t,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{variant:{control:"select",options:m},size:{control:"select",options:p}},args:{children:"Badge",variant:"default",size:"md",dot:!1}},n={},l={render:r=>a.jsx("div",{className:"flex flex-wrap items-center gap-3",children:m.map(e=>a.jsx(t,{...r,variant:e,children:e},e))})},i={render:r=>a.jsx("div",{className:"flex flex-wrap items-center gap-3",children:p.map(e=>a.jsx(t,{...r,size:e,children:e},e))})},o={render:r=>a.jsx("div",{className:"flex flex-col gap-3",children:m.map(e=>a.jsx("div",{className:"flex flex-wrap items-center gap-3",children:p.map(s=>a.jsxs(t,{...r,variant:e,size:s,children:[e," / ",s]},s))},e))})},d={args:{dot:!0}},c={render:r=>a.jsx("div",{className:"flex flex-wrap items-center gap-3",children:m.map(e=>a.jsx(t,{...r,variant:e,dot:!0,children:e},e))})};var g,f,v;n.parameters={...n.parameters,docs:{...(g=n.parameters)==null?void 0:g.docs,source:{originalSource:"{}",...(v=(f=n.parameters)==null?void 0:f.docs)==null?void 0:v.source}}};var x,y,b;l.parameters={...l.parameters,docs:{...(x=l.parameters)==null?void 0:x.docs,source:{originalSource:`{
  render: args => <div className="flex flex-wrap items-center gap-3">
      {variants.map(variant => <Badge key={variant} {...args} variant={variant}>
          {variant}
        </Badge>)}
    </div>
}`,...(b=(y=l.parameters)==null?void 0:y.docs)==null?void 0:b.source}}};var h,w,z;i.parameters={...i.parameters,docs:{...(h=i.parameters)==null?void 0:h.docs,source:{originalSource:`{
  render: args => <div className="flex flex-wrap items-center gap-3">
      {sizes.map(size => <Badge key={size} {...args} size={size}>
          {size}
        </Badge>)}
    </div>
}`,...(z=(w=i.parameters)==null?void 0:w.docs)==null?void 0:z.source}}};var S,j,N;o.parameters={...o.parameters,docs:{...(S=o.parameters)==null?void 0:S.docs,source:{originalSource:`{
  render: args => <div className="flex flex-col gap-3">
      {variants.map(variant => <div key={variant} className="flex flex-wrap items-center gap-3">
          {sizes.map(size => <Badge key={size} {...args} variant={variant} size={size}>
              {variant} / {size}
            </Badge>)}
        </div>)}
    </div>
}`,...(N=(j=o.parameters)==null?void 0:j.docs)==null?void 0:N.source}}};var B,V,A;d.parameters={...d.parameters,docs:{...(B=d.parameters)==null?void 0:B.docs,source:{originalSource:`{
  args: {
    dot: true
  }
}`,...(A=(V=d.parameters)==null?void 0:V.docs)==null?void 0:A.source}}};var k,C,D;c.parameters={...c.parameters,docs:{...(k=c.parameters)==null?void 0:k.docs,source:{originalSource:`{
  render: args => <div className="flex flex-wrap items-center gap-3">
      {variants.map(variant => <Badge key={variant} {...args} variant={variant} dot>
          {variant}
        </Badge>)}
    </div>
}`,...(D=(C=c.parameters)==null?void 0:C.docs)==null?void 0:D.source}}};const K=["Playground","AllVariants","AllSizes","AllVariantSizeCombinations","WithDot","AllVariantsWithDot"];export{i as AllSizes,o as AllVariantSizeCombinations,l as AllVariants,c as AllVariantsWithDot,n as Playground,d as WithDot,K as __namedExportsOrder,J as default};
