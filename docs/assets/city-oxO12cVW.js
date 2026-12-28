import{k as N,l as X,m as de,n as pe,M as me,a as we,b as ge,o as H,S as xe,p as ye,q as Q,r as ve,s as U,D as Me,H as be,I as Z,t as Ae,u as G,v as Ce,w as Se,x as Pe,V as ee,y as ke,z as De,E as Te,J as _e,e as je,f as ze,K as Fe,L as Re,N as Ie}from"./three-CZ1QWf-W.js";import{l as W,e as Ue}from"./index-DXs6htHf.js";const Be=200;function Le(e,c,t,i,u,n){const o=new N(1800,900,{depthTexture:new de(1800,900),colorSpace:X}),s=new pe,d=new me(new we(2,2),new ge({uniforms:{crop:{value:s},image:{value:o.texture},depthMap:{value:o.depthTexture},clock:n},vertexShader:`uniform vec4 crop;
      varying vec2 sampleAt;
      void main(){
        sampleAt=.5+(position.xy+crop.zw)*crop.xy*.5;
        gl_Position=vec4(position.xy,0.,1.);
      }`,fragmentShader:`uniform sampler2D image,depthMap;
      uniform float clock;
      varying vec2 sampleAt;
      void main(){
        vec4 c=texture2D(image,sampleAt);
        if(c.a<.98){
          float wave=sin(sampleAt.y*620.+clock*1.8+sin(sampleAt.x*133.))
                   + cos(sampleAt.x*466.-clock);
          c.rgb+=(1.-c.a)*vec3(.002,.018,.027)*wave;
        }
        gl_FragColor=vec4(c.rgb,1.);
        gl_FragDepth=texture2D(depthMap,sampleAt).x;
        #include <colorspace_fragment>
      }`}));d.frustumCulled=!1,d.renderOrder=-10,c.add(d);let v,P;function M(){t.position.set(47,-160,147),t.lookAt(-3,-4,0),t.fov=41,t.aspect=1800/900,t.updateProjectionMatrix(),v=t.projectionMatrix.elements[0],P=t.projectionMatrix.elements[5];const p=e.getRenderTarget();d.visible=!1;for(const{mesh:m,simple:w}of i)m.visible=!0,m.geometry=w,m.count=m.instanceMatrix.count;for(const{actor:m}of u)m.visible=!1;try{e.setRenderTarget(o),e.render(c,t)}finally{e.setRenderTarget(p);for(const{mesh:m}of i)m.visible=!1;for(const{actor:m}of u)m.visible=!0;d.visible=!0}}return M(),{bake:M,frame(p,m){t.aspect=p.a,t.fov=(p.mobile?32:25.44)+m*6-p.landmark.w*4,t.updateProjectionMatrix();const w=t.projectionMatrix.elements,_=Math.min(.96,v/w[0]),O=P/w[5];w[0]=v/_;const j=(q,z)=>H.clamp(q,1-1/z,1/z-1);w[8]=j(p.x*.1+p.landmark.x*(p.mobile?.065:.012)+Math.sin(.09*p.t)*.009,_),w[9]=j(p.y*.08+m*.05+p.landmark.y*.014,O),s.set(_,O,w[8],w[9]),t.projectionMatrixInverse.copy(t.projectionMatrix).invert()}}}const K=new U(0,0,1),L=new Ae,te=L.clone();te.setDrawRange(0,30);function T(e,c=!1,t=!1){const i=new Fe(c?.08:.5,.5,1,e).rotateX(Math.PI/2),u=Array.from(i.index.array.slice(0,e*6));for(let n=0;n<(t?1:2);n++){const l=2*(e+1)+e+n*(2*e+1);for(let r=1;r<e-1;r++)u.push(l,l+r+n,l+r+1-n)}return i.setIndex(u),i}const oe=[te,L,T(8,!0,!0),T(8),T(5,!1,!0),T(8,!1,!0)],Oe=[L,T(8),oe[2],L,L];function qe(e,c){const t=new DataView(e);let i=0;return Array.from({length:c},()=>Array.from({length:5},()=>{const u=t.getUint32(i,!0);i+=4;const n=new Int16Array(e,i,u*14);return i+=28*u,n}))}function ae(e,c,t=c,i=0,u=0){const n=e.instanceMatrix.array;for(let l=0,r=u;l<c.length;l+=14,r+=16){const o=Math.abs(c[l+9]-t[l+9])+Math.abs(c[l+10]-t[l+10])>900?0:i;for(let s=0;s<4;s++){const d=l+3*s,v=r+4*s;n[v]=W(c[d],t[d],o)/192,n[v+1]=W(c[d+1],t[d+1],o)/192,n[v+2]=W(c[d+2],t[d+2],o)/192}n[r+15]=1}e.instanceMatrix.needsUpdate=!0}function Ee(e){const c=new je({shininess:32,specular:2238519,shadowSide:ze});return c.onBeforeCompile=t=>{const i=Ie.shadowmap_pars_fragment.replace(/#if defined\( SHADOWMAP_TYPE_PCF \)[\s\S]*?(?=#elif defined\( SHADOWMAP_TYPE_PCF_SOFT \))/,`#if defined( SHADOWMAP_TYPE_PCF )
        vec2 d=vec2(.76)*shadowRadius/shadowMapSize;
        shadow=.2*(texture2DCompare(shadowMap,shadowCoord.xy,shadowCoord.z)
          + texture2DCompare(shadowMap,shadowCoord.xy+d,shadowCoord.z)
          + texture2DCompare(shadowMap,shadowCoord.xy-d,shadowCoord.z)
          + texture2DCompare(shadowMap,shadowCoord.xy+vec2(d.x,-d.y),shadowCoord.z)
          + texture2DCompare(shadowMap,shadowCoord.xy+vec2(-d.x,d.y),shadowCoord.z));
      `);t.fragmentShader=t.fragmentShader.replace("#include <shadowmap_pars_fragment>",i),t.uniforms.uTime=Y,t.uniforms.cursor=ne,t.vertexShader=`attribute float finish; varying float surface; varying vec3 at; varying vec3 piece;
`+t.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      surface=finish;
      at=(instanceMatrix*vec4(position,1.)).xyz;
      piece=position*vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
    `),t.fragmentShader=`uniform float uTime;uniform vec2 cursor;varying float surface; varying vec3 at; varying vec3 piece;
`+t.fragmentShader.replace("#include <opaque_fragment>",`
      if(surface==1.){
        vec2 uv=fract(piece.xy*2.)-.5;
        float d=length(uv);
        outgoingLight*=1.+(.15*smoothstep(.27,.16,d)-.19*smoothstep(.23,.35,d))*(1.-smoothstep(.1,.7,length(fwidth(piece.xy))));
      }
      if(surface==2.){
        float ripple=distance(cursor,at.xy);
        float a=sin(at.y*5.+uTime+sin(at.x*2.))+cos(at.x*3.-uTime)+cos(ripple*3.-uTime*4.)*exp(-ripple*.09)*2.;
        outgoingLight+=vec3(.001,.012,.019)*a+smoothstep(1.93,2.05,a)*.12;
      }
      if(surface==3.)outgoingLight+=vec3(.035,.09,.15)*(.46+.44*sin(dot(at,vec3(1.5,1.2,.26))));
      if(surface==4.)outgoingLight=diffuseColor.rgb*1.5;
      #include <opaque_fragment>
      ${e?"if(surface==2.)gl_FragColor.a=.25;":""}
    `)},c}function Ge(e,c,t){const i=new Uint8Array(e.buffer,e.byteOffset,e.byteLength),u=Oe[c].clone(),n=new Z(u,t,e.length/14),l=new Float32Array(n.count),r=new Q;for(let o=0;o<n.count;o++){const s=o*28+24;n.setColorAt(o,r.setRGB(i[s]/255,i[s+1]/255,i[s+2]/255,X)),l[o]=i[s+3]}return u.setAttribute("finish",new G(l,1)),n.receiveShadow=!0,n.frustumCulled=!1,n.instanceMatrix.setUsage(Re),ae(n,e),n}const Y={value:0},ne={value:new ee};async function He(e,c,t,i,u,n){const l=c,r=new xe,o=new ye(25.44,1,40,600);r.background=new Q(7916512),r.fog=new ve(11526399,222,360),o.up.copy(K);const s=new Me(16774109,2.28);s.position.set(-55,-38,100),s.castShadow=!0,s.shadow.mapSize.setScalar(u===0?1024:2048),s.shadow.bias=-18e-5,s.shadow.normalBias=.08,Object.assign(s.shadow.camera,{left:-102,right:102,bottom:-86,top:86,near:1,far:285}),s.shadow.camera.updateProjectionMatrix();function d(){e.shadowMap.enabled=!0,e.shadowMap.type=n.software?Te:_e,s.shadow.autoUpdate=!1,s.shadow.needsUpdate=!0}d(),r.add(s,new be(15923199,11521535,1.62));const v=Ee(n.software),P=[];for(let a=0;a<l.length;a++){await new Promise(requestAnimationFrame);const{matrix:y,color:k,finish:b,bands:A}=l[a];if(!b.length)continue;const f=new Z(oe[a].clone(),v,0);f.instanceMatrix=new G(y,16),f.instanceColor=new G(k,3),f.geometry.setAttribute("finish",new G(b,1)),f.count=b.length,f.castShadow=f.receiveShadow=!0,f.frustumCulled=!1,r.add(f);for(const C of A)C.bounds=C.cells.map(h=>new Ce(new U(...h.min),new U(...h.max)));const x=f.geometry,g=a===4?T(4,!1,!0):a===2||a===5?T(5,a===2,!0):x;g!==x&&g.setAttribute("finish",x.getAttribute("finish")),P.push({mesh:f,bands:A,full:x,simple:g})}let M;const p=[],m=t.then(a=>{if(!a)return;const y=qe(a,Be);for(const k of[[0,3,4],[1],[2]]){const b=k.map(g=>y[0][g]),A=new Int16Array(b.reduce((g,C)=>g+C.length,0));if(!A.length)continue;let f=0;for(const g of b)A.set(g,f),f+=g.length;const x=Ge(A,k[0],v);r.add(x),p.push({actor:x,channels:k})}M=y,i()}).catch(()=>{});await Promise.race([m,new Promise(a=>setTimeout(a,9e3))]),o.position.set(45,-155,150),o.lookAt(0,0,0),await e.compileAsync(r,o);const w=n.software&&Le(e,r,o,P,p,Y);w&&await e.compileAsync(r,o);const _=new N(192,108),O=e.getRenderTarget();try{e.setRenderTarget(_);for(const{mesh:a,simple:y}of P)a.geometry=y;if(e.render(r,o),!w){for(const{mesh:a,full:y}of P)a.geometry=y;e.render(r,o)}}finally{e.setRenderTarget(O),_.dispose()}const j=new U,q=new Se,z=new U,se=new Pe(K,0),re=[[-50.7,-24,10.54],[52,-30,13],[53,6,26]],$=[...document.querySelectorAll(".spot")],ie=new U,ce=new ee,J=new ke,le=new De,fe=a=>J.intersectsBox(a);let V=!1;function he(a){const{p:y,a:k,x:b,y:A,t:f,mobile:x,landmark:g}=a;Y.value=f;const C=1-Ue(5.6,7,y);if(w)s.shadow.needsUpdate&&w.bake(),w.frame(a,C);else{const h=.31+b*.075+Math.sin(.09*f)*.011-C*.44,S=.733+A*.064+C*.59,F=220+C*70-g.w*34,R=x?32:25.44;(o.aspect!==k||o.fov!==R)&&(o.aspect=k,o.fov=R,o.updateProjectionMatrix()),j.set(b*2-3+g.x*(x?5:1),A*2-4+g.y*(x?4:1)-C*22,0),o.position.set(Math.sin(h)*Math.cos(S),-Math.cos(h)*Math.cos(S),Math.sin(S)).multiplyScalar(F).add(j),o.lookAt(j),o.updateMatrixWorld(),J.setFromProjectionMatrix(le.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse));for(const{mesh:D,bands:I,full:E,simple:ue}of P){D.geometry=a.tier===0||a.h*a.quality<620||a.haze>.75?ue:E;let B=I.length-1;if(!s.shadow.needsUpdate)for(;B>=0&&!I[B].bounds.some(fe);)B--;D.count=B<0?0:I[B].n}}if(q.setFromCamera(ce.set(b*2,-A*2),o),q.ray.intersectPlane(se,z)&&ne.value.set(z.x,z.y),M&&a.haze<.96){const h=f*.119/Math.PI*M.length%M.length,S=Math.floor(h);for(const{actor:F,channels:R}of p){let D=0;for(const I of R){const E=M[S][I];ae(F,E,M[(S+1)%M.length][I],h-S,D),D+=E.length/14*16}}}(x||a.compact)&&V&&(V=!1,$.forEach(h=>{h.style.left="",h.style.top="",h.style.transform=""})),y>6.4&&y<7.8&&!x&&!a.compact&&(V=!0,$.forEach((h,S)=>{const F=ie.fromArray(re[S]).project(o),R=H.clamp((F.x+1)*a.w/2,40,a.w-40),D=H.clamp((1-F.y)*a.h/2,110,a.h-125);h.style.left=h.style.top="0",h.style.transform=`translate3d(${R}px,${D}px,0)`})),e.render(r,o)}return{draw:he,resetShadow:d}}export{He as harbor};
