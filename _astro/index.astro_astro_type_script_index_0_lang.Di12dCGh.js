var e=Math.PI*2,t=(e,t)=>e.map((e,n)=>e+t[n]),n=(e,t)=>e.map((e,n)=>e-t[n]),r=(e,t)=>e.map(e=>e*t),i=e=>r(e,1/Math.hypot(...e)),a=([e,t,n],[r,i,a])=>[t*a-n*i,n*r-e*a,e*i-t*r],o=([e,t,n],r)=>[e*Math.cos(r)-t*Math.sin(r),e*Math.sin(r)+t*Math.cos(r),n];function s(s){let c=s?[e=>o([1.4*Math.cos(e)-.78,1.4*Math.sin(e)*.81,1.4*Math.sin(e)*.586],.57),e=>o([1.4*Math.cos(e)+.78,1.4*Math.sin(e)*.586,-1.4*Math.sin(e)*.81],.57)]:[e=>o([Math.sin(e)+2*Math.sin(2*e),Math.cos(e)-2*Math.cos(2*e)-.16,-1.11*Math.sin(3*e)],-.34)],l=s?.478:.817,u=[],d=[],f=s?240:480,p=c.flatMap(t=>Array.from({length:48},(n,r)=>t(e*r/48)));for(let o of c){let c=u.length/11;for(let m=0;m<=f;m++){let h=m*e/f,g=o(h),_=i(n(o(h+.001),o(h-.001))),v=i(a(_,[0,0,1])),y=a(_,v);for(let n=0;n<=72;n++){let i=n*e/72,a=t(r(v,Math.cos(i)),r(y,Math.sin(i))),o=t(g,r(a,l)),b=0;for(let e of p){let t=e[0]-o[0],n=e[1]-o[1],r=e[2]-o[2],i=t*t+n*n+r*r;b+=Math.max(t*a[0]+n*a[1]+r*a[2],0)*l**2/(i*Math.sqrt(i))}let x=1/(1+b*(s?.36:.74));if(u.push(...r(o,s?.368:.238),...a,..._,h*(s?68:166),x),m<f&&n<72){let e=c+m*73+n,t=e+72+1;d.push(e,e+1,t,t,e+1,t+1)}}}}return[new Float32Array(u),new Uint16Array(d)]}var c=`#version 300 es
precision highp float;
layout(location=0) in vec3 pos;
layout(location=1) in vec3 norm;
layout(location=2) in vec3 tangent;
layout(location=3) in vec2 info;
uniform vec2 angle;
out vec3 n,t,p;
out vec2 data;
mat2 rot(float a){ return mat2(cos(a),sin(a),-sin(a),cos(a)); }
vec3 turn(vec3 v){
  v.yz=rot(angle.y)*v.yz;
  v.xz=rot(angle.x)*v.xz;
  return v;
}
void main(){
  n=turn(norm);t=turn(tangent);p=turn(pos);data=info;
  gl_Position=vec4(p.xy,-p.z,1.-p.z*.09);
}`,l=`#version 300 es
precision highp float;
in vec3 n,t,p;
in vec2 data;
uniform float team;
out vec4 color;
float stripe(float x,float center,float width){return exp(-pow(abs(x-center)/width,2.));}
void main(){
  vec3 eye=normalize(vec3(0.,0.,5.)-p);
  float ribs=cos(data.x);
  float amount=mix(.19,.115,team)*(1.-smoothstep(.6,3.4,fwidth(data.x)));
  vec3 N=normalize(n+t*amount*sin(data.x)*(.7+.3*ribs));
  vec3 r=reflect(-eye,N);
  float h=dot(r,normalize(vec3(.36,1.,-.28)));
  float x=dot(r,normalize(vec3(1.,-.25,.4)));
  float edge=pow(1.-abs(dot(eye,N)),2.6);
  vec3 tint=mix(vec3(.48,.26,1.),vec3(.25,.52,1.),team);
  vec3 rim=mix(vec3(1.,.35,.72),vec3(.76,.47,1.),team);
  vec3 c=vec3(.068,.07,.094)+vec3(.25,.26,.31)*(.5+.5*h);
  c+=vec3(.54,.55,.61)*stripe(h,.45,.33);
  c+=vec3(.54,.57,.65)*stripe(h,.42,.088);
  c+=vec3(.37,.39,.46)*stripe(h,-.56,.21);
  c+=tint*(.61*stripe(h,-.36,.18)+.26*stripe(x,.78,.3));
  c+=rim*.72*stripe(h,-.2,.055)*smoothstep(-.8,.75,x);
  c+=vec3(.83,.86,.93)*stripe(x,-.79,.085);
  c+=tint*.65*stripe(x,-.56,.14);
  c+=vec3(.85,.89,.98)*stripe(x,.63,.055);
  c+=vec3(.57,.6,.64)*stripe(h,-.75,.06);
  c=mix(c,vec3(.86,.91,1.),edge*.68);
  c*=mix(.22,1.,pow(data.y,1.26))*(.95+.05*ribs);
  c+=.014*(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5);
  color=vec4(c,1.);
}`;function u(e){let t=e.getContext(`webgl2`,{alpha:!0,antialias:!0,preserveDrawingBuffer:!0});if(!t)return;let n=t.createProgram();for(let[e,r]of[[t.VERTEX_SHADER,c],[t.FRAGMENT_SHADER,l]]){let i=t.createShader(e);if(t.shaderSource(i,r),t.compileShader(i),!t.getShaderParameter(i,t.COMPILE_STATUS))return;t.attachShader(n,i)}if(t.linkProgram(n),!t.getProgramParameter(n,t.LINK_STATUS))return;t.useProgram(n),t.enable(t.DEPTH_TEST);let r=new Map,i=t.getUniformLocation(n,`angle`),a=t.getUniformLocation(n,`team`);return(n,o=0,c=0)=>{if(!r.has(n)){let[e,i]=s(n),a=t.createVertexArray();t.bindVertexArray(a),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,e,t.STATIC_DRAW),[3,3,3,2].forEach((e,n)=>{t.enableVertexAttribArray(n),t.vertexAttribPointer(n,e,t.FLOAT,!1,44,n*12)}),t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ELEMENT_ARRAY_BUFFER,i,t.STATIC_DRAW),r.set(n,{vao:a,count:i.length})}let{vao:l,count:u}=r.get(n);t.bindVertexArray(l),t.viewport(0,0,e.width,e.height),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT),t.uniform2f(i,o,c),t.uniform1f(a,Number(n)),t.drawElements(t.TRIANGLES,u,t.UNSIGNED_SHORT,0)}}var d=document.querySelector(`.showroom`),f=d.querySelector(`.show-stage`),p=f.querySelector(`canvas`),m=[...d.querySelectorAll(`[data-switch]`)],h=matchMedia(`(prefers-reduced-motion:reduce)`),g,_,v,y=0,b=0,x=0,S=0,C,w=!1;function T(){v=0,_&&!p.hidden&&(x+=(y-x)*.13,S+=(b-S)*.13,_(g===`team`,x,S),Math.abs(y-x)+Math.abs(b-S)>.001&&(v=requestAnimationFrame(T)))}function E(e,t){y=e,b=t,v||=requestAnimationFrame(T)}function D(){let e=f.querySelector(`[data-gallery=`+g+`] img.show-sculpt`);if(p.hidden=!0,!e||(e.hidden=!1,h.matches)||!(_??=u(p)))return;let t=Math.min(Math.ceil(e.getBoundingClientRect().width*Math.max(1.6,devicePixelRatio)),1480);t!==0&&(p.width!==t&&(p.width=p.height=t),x=S=y=b=0,p.hidden=!1,T(),e.hidden=!0)}function O(){let e=location.hash.endsWith(`#team`)?`team`:`personal`;if(g===e)return;let t=g;if(g=d.dataset.mode=e,m.forEach(e=>{e.dataset.switch===g?e.setAttribute(`aria-current`,`page`):e.removeAttribute(`aria-current`)}),D(),h.matches||!t)return;let n=g===`personal`?1:-1,r={duration:700,easing:`cubic-bezier(.17,.76,.24,1)`};f.querySelector(`[data-gallery=`+g+`]`).animate([{clipPath:n>0?`inset(0 100% 0 0)`:`inset(0 0 0 100%)`},{clipPath:`inset(0)`}],r),p.hidden||p.animate([{translate:n*15+`% 0`,rotate:n*14+`deg`,scale:.7},{translate:`0 0`,rotate:`0deg`,scale:1}],r),d.querySelector(`.show-title[data-gallery=`+g+`]`).animate([{transform:`translateY(18px)`,clipPath:`inset(0 0 100%)`},{transform:`none`,clipPath:`inset(0)`}],r)}O(),window.addEventListener(`hashchange`,O),h.addEventListener(`change`,D),new ResizeObserver(D).observe(f),p.addEventListener(`webglcontextlost`,()=>{p.hidden=!0,f.querySelectorAll(`img.show-sculpt`).forEach(e=>e.hidden=!1),_=null}),f.addEventListener(`pointermove`,e=>{if(e.pointerType!==`mouse`||p.hidden)return;let t=f.getBoundingClientRect();E(((e.clientX-t.left)/t.width-.5)*.54,((e.clientY-t.top)/t.height-.5)*.43)}),f.addEventListener(`pointerleave`,()=>E(0,0)),f.addEventListener(`pointerdown`,e=>{e.isPrimary&&!e.target.closest(`.reel`)&&(C=[e.clientX,e.clientY])}),f.addEventListener(`pointercancel`,()=>C=null),f.addEventListener(`pointerup`,e=>{if(!C)return;let t=e.clientX-C[0],n=e.clientY-C[1];C=null,Math.abs(t)>48&&Math.abs(t)>Math.abs(n)*1.3&&(w=!0,m[Number(g===`personal`)].click(),setTimeout(()=>w=!1,350))}),f.addEventListener(`click`,e=>{w&&e.preventDefault()}),document.addEventListener(`keydown`,e=>{if(e.target.closest(`video`)||e.ctrlKey||e.altKey||e.metaKey||![`ArrowLeft`,`ArrowRight`].includes(e.key)||f.getBoundingClientRect().bottom<0)return;e.preventDefault();let t=m[Number(g===`personal`)];t.focus({preventScroll:!0}),t.click()});