import{j as e}from"./jsx-runtime-Cf8x2fCZ.js";import{r as w}from"./index-BioFo8Zg.js";import{c as de}from"./utils-DaT-yT0k.js";import"./index-yBjzXJbu.js";const b=w.forwardRef(({className:p,id:se,label:E,helperText:I,errorMessage:u,leftIcon:g,rightIcon:h,isError:oe=!1,disabled:te,...ne},le)=>{const ce=w.useId(),r=se??ce,y=`${r}-helper`,j=`${r}-error`,v=oe||!!u,x=!!u,N=!x&&!!I,ie=x?j:N?y:void 0;return e.jsxs("div",{className:"w-full",children:[E&&e.jsx("label",{htmlFor:r,className:"mb-1.5 block text-sm font-medium text-gray-900",children:E}),e.jsxs("div",{className:"relative",children:[g&&e.jsx("span",{className:"pointer-events-none absolute left-3 top-1/2 flex -translate-y-1/2 items-center text-gray-400",children:g}),e.jsx("input",{ref:le,id:r,disabled:te,"aria-invalid":v||void 0,"aria-describedby":ie,className:de("flex h-10 w-full rounded-md border bg-white px-3 py-2 text-sm text-gray-900 transition-colors placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",v?"border-red-500 focus-visible:ring-red-500":"border-gray-300 focus-visible:ring-blue-500",g&&"pl-9",h&&"pr-9",p),...ne}),h&&e.jsx("span",{className:"pointer-events-none absolute right-3 top-1/2 flex -translate-y-1/2 items-center text-gray-400",children:h})]}),x&&e.jsx("p",{id:j,className:"mt-1.5 text-sm text-red-600",children:u}),N&&e.jsx("p",{id:y,className:"mt-1.5 text-sm text-gray-500",children:I})]})});b.displayName="Input";b.__docgenInfo={description:"",methods:[],displayName:"Input",props:{label:{required:!1,tsType:{name:"string"},description:""},helperText:{required:!1,tsType:{name:"string"},description:""},errorMessage:{required:!1,tsType:{name:"string"},description:""},leftIcon:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},rightIcon:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},isError:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}}}};const he={title:"Components/Input",component:b,parameters:{layout:"centered"},tags:["autodocs"],args:{placeholder:"Enter text"},decorators:[p=>e.jsx("div",{className:"w-72",children:e.jsx(p,{})})]},a={args:{label:"Email"}},s={args:{label:"Email",helperText:"가입에 사용할 이메일 주소를 입력하세요."}},o={args:{label:"Email",isError:!0,errorMessage:"올바른 이메일 형식이 아닙니다.",defaultValue:"not-an-email"}},t={args:{label:"Email",helperText:"가입에 사용할 이메일 주소를 입력하세요.",errorMessage:"올바른 이메일 형식이 아닙니다."}},f=()=>e.jsx("svg",{className:"h-4 w-4",viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:e.jsx("path",{d:"M4 6h16v12H4V6Zm0 0 8 7 8-7",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})}),ae=()=>e.jsx("svg",{className:"h-4 w-4",viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:e.jsx("path",{d:"M5 13l4 4L19 7",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})}),n={args:{label:"Email",leftIcon:e.jsx(f,{})}},l={args:{label:"Email",rightIcon:e.jsx(ae,{})}},c={args:{label:"Email",leftIcon:e.jsx(f,{}),rightIcon:e.jsx(ae,{})}},i={args:{label:"Email",leftIcon:e.jsx(f,{}),isError:!0,errorMessage:"올바른 이메일 형식이 아닙니다."}},d={args:{label:"Email",disabled:!0,defaultValue:"disabled@example.com"}},m={args:{}};var R,T,W;a.parameters={...a.parameters,docs:{...(R=a.parameters)==null?void 0:R.docs,source:{originalSource:`{
  args: {
    label: 'Email'
  }
}`,...(W=(T=a.parameters)==null?void 0:T.docs)==null?void 0:W.source}}};var k,M,S;s.parameters={...s.parameters,docs:{...(k=s.parameters)==null?void 0:k.docs,source:{originalSource:`{
  args: {
    label: 'Email',
    helperText: '가입에 사용할 이메일 주소를 입력하세요.'
  }
}`,...(S=(M=s.parameters)==null?void 0:M.docs)==null?void 0:S.source}}};var L,B,q;o.parameters={...o.parameters,docs:{...(L=o.parameters)==null?void 0:L.docs,source:{originalSource:`{
  args: {
    label: 'Email',
    isError: true,
    errorMessage: '올바른 이메일 형식이 아닙니다.',
    defaultValue: 'not-an-email'
  }
}`,...(q=(B=o.parameters)==null?void 0:B.docs)==null?void 0:q.source}}};var C,H,V;t.parameters={...t.parameters,docs:{...(C=t.parameters)==null?void 0:C.docs,source:{originalSource:`{
  args: {
    label: 'Email',
    helperText: '가입에 사용할 이메일 주소를 입력하세요.',
    errorMessage: '올바른 이메일 형식이 아닙니다.'
  }
}`,...(V=(H=t.parameters)==null?void 0:H.docs)==null?void 0:V.source}}};var _,A,D;n.parameters={...n.parameters,docs:{...(_=n.parameters)==null?void 0:_.docs,source:{originalSource:`{
  args: {
    label: 'Email',
    leftIcon: <MailIcon />
  }
}`,...(D=(A=n.parameters)==null?void 0:A.docs)==null?void 0:D.source}}};var P,$,F;l.parameters={...l.parameters,docs:{...(P=l.parameters)==null?void 0:P.docs,source:{originalSource:`{
  args: {
    label: 'Email',
    rightIcon: <CheckIcon />
  }
}`,...(F=($=l.parameters)==null?void 0:$.docs)==null?void 0:F.source}}};var O,Z,z;c.parameters={...c.parameters,docs:{...(O=c.parameters)==null?void 0:O.docs,source:{originalSource:`{
  args: {
    label: 'Email',
    leftIcon: <MailIcon />,
    rightIcon: <CheckIcon />
  }
}`,...(z=(Z=c.parameters)==null?void 0:Z.docs)==null?void 0:z.source}}};var G,J,K;i.parameters={...i.parameters,docs:{...(G=i.parameters)==null?void 0:G.docs,source:{originalSource:`{
  args: {
    label: 'Email',
    leftIcon: <MailIcon />,
    isError: true,
    errorMessage: '올바른 이메일 형식이 아닙니다.'
  }
}`,...(K=(J=i.parameters)==null?void 0:J.docs)==null?void 0:K.source}}};var Q,U,X;d.parameters={...d.parameters,docs:{...(Q=d.parameters)==null?void 0:Q.docs,source:{originalSource:`{
  args: {
    label: 'Email',
    disabled: true,
    defaultValue: 'disabled@example.com'
  }
}`,...(X=(U=d.parameters)==null?void 0:U.docs)==null?void 0:X.source}}};var Y,ee,re;m.parameters={...m.parameters,docs:{...(Y=m.parameters)==null?void 0:Y.docs,source:{originalSource:`{
  args: {}
}`,...(re=(ee=m.parameters)==null?void 0:ee.docs)==null?void 0:re.source}}};const xe=["Playground","WithHelperText","WithError","ErrorReplacesHelperText","WithLeftIcon","WithRightIcon","WithBothIcons","WithIconsAndError","Disabled","NoLabel"];export{d as Disabled,t as ErrorReplacesHelperText,m as NoLabel,a as Playground,c as WithBothIcons,o as WithError,s as WithHelperText,i as WithIconsAndError,n as WithLeftIcon,l as WithRightIcon,xe as __namedExportsOrder,he as default};
