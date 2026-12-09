import{r as e}from"./rolldown-runtime.XKyaHtl9.js";import{A as t,C as n,D as r,E as i,M as a,O as o,S as s,T as c,_ as l,a as u,b as d,c as f,d as p,f as m,g as h,h as g,i as _,j as v,k as y,l as b,m as x,n as S,o as C,p as w,r as T,s as E,t as D,u as O,v as k,w as A,x as j,y as M}from"./particleInteractionYield.BrOaJ3pM.js";var N=e(C(),1),P=(e,t,n,r,i)=>(e-t)*(i-r)/(n-t)+r,F=class{constructor(e){this.scene=e,this.renderer=e.renderer,this.gl=this.gl,this.camera=e.camera,this.lastTime=0,this.everRendered=!1,this.ringPos=new t(0,0),this.cursorPos=new t(0,0),this.colorScheme=e.theme===`dark`?0:1,this.particleScale=this.scene.renderer.domElement.width/this.scene.pixelRatio/2e3*this.scene.particlesScale,this.createPoints(),this.init()}createPoints(){let e=!!(this.scene.isSlowConnection||this.scene.prefersReducedMotion||typeof window<`u`&&(typeof window.__agyIsSlowConnection==`function`&&window.__agyIsSlowConnection()||window.matchMedia&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches)),t=e?Math.min(this.scene.density,110):this.scene.density,n=new N.default({shape:[500,500],minDistance:P(t,0,300,10,2),maxDistance:P(t,0,300,11,3),tries:e?12:20}).fill();this.pointsData=[];for(let e=0;e<n.length;e++)this.pointsData.push(n[e][0]-250,n[e][1]-250);this.count=this.pointsData.length/2}createDataTexturePosition(){let e=new Float32Array(this.length*4);for(let t=0;t<this.count;t++){let n=t*4;e[n+0]=this.pointsData[t*2+0]*(1/250),e[n+1]=this.pointsData[t*2+1]*(1/250),e[n+2]=0,e[n+3]=0}let t=new g(e,this.size,this.size,c,h);return t.needsUpdate=!0,t}createRenderTarget(){return new a(this.size,this.size,{wrapS:r,wrapT:r,minFilter:d,magFilter:d,texture:this.posTex,format:c,type:l,depthBuffer:!1,stencilBuffer:!1})}init(){this.size=256,this.length=this.size*this.size,this.posTex=this.createDataTexturePosition(),this.rt1=this.createRenderTarget(),this.rt2=this.createRenderTarget(),this.renderer.setRenderTarget(this.rt1),this.renderer.setClearColor(0,0),this.renderer.clear(),this.renderer.setRenderTarget(this.rt2),this.renderer.setClearColor(0,0),this.renderer.clear(),this.renderer.setRenderTarget(null),this.noise=new u,this.simScene=new o,this.simCamera=new j(-1,1,1,-1,0,1),this.simMaterial=new y({uniforms:{uPosition:{value:this.posTex},uPosRefs:{value:this.posTex},uRingPos:{value:new t(0,0)},uRingRadius:{value:.2},uDeltaTime:{value:0},uRingWidth:{value:.05},uRingWidth2:{value:.015},uRingDisplacement:{value:this.scene.ringDisplacement},uTime:{value:0}},vertexShader:`
                void main() {
                    gl_Position = vec4(position, 1.0);
                }
            `,fragmentShader:`
                precision highp float;
                uniform sampler2D uPosition;
                uniform sampler2D uPosRefs;
                uniform vec2 uRingPos;
                uniform float uTime;
                uniform float uDeltaTime;
                uniform float uRingRadius;

                uniform float uRingWidth;
                uniform float uRingWidth2;
                uniform float uRingDisplacement;

                ${E.noise}

                void main() {

                    vec2 simTexCoords = gl_FragCoord.xy / vec2(${this.size.toFixed(1)}, ${this.size.toFixed(1)});
                    vec4 pFrame = texture2D(uPosition, simTexCoords);
                    // float pTime = pFrame.w - uDeltaTime;

                    float scale = pFrame.z;
                    float velocity = pFrame.w;
                    vec2 refPos = texture2D(uPosRefs, simTexCoords).xy;

                    float time = uTime * .5;
                    vec2 curentPos = refPos;

                    vec2 pos = pFrame.xy;
                    pos *= .8;

                    float dist = distance(curentPos.xy, uRingPos);
                    float noise0 = snoise(vec3(curentPos.xy * .2 + vec2(18.4924, 72.9744), time * 0.5));
                    float dist1 = distance(curentPos.xy + (noise0 * .005), uRingPos);


                    float t = smoothstep(uRingRadius - (uRingWidth * 2.), uRingRadius, dist) - smoothstep(uRingRadius, uRingRadius + uRingWidth, dist1);
                    float t2 = smoothstep(uRingRadius - (uRingWidth2 * 2.), uRingRadius, dist) - smoothstep(uRingRadius, uRingRadius + uRingWidth2, dist1);
                    float t3 = smoothstep(uRingRadius + uRingWidth2, uRingRadius, dist);

                    t = pow(t, 2.);
                    t2 = pow(t2, 3.);

                    t += t2 * 3.;
                    t += t3 * .4;
                    t += snoise(vec3(curentPos.xy * 30. + vec2(11.4924, 12.9744), time * 0.5)) * t3 * .5;

                    float nS = snoise(vec3(curentPos.xy * 2. + vec2(18.4924, 72.9744), time * 0.5));
                    t += pow((nS + 1.5) * .5, 2.) * .6;

                    // Mid scale noise
                    float noise1 = snoise(vec3(curentPos.xy * 4. + vec2(88.494, 32.4397), time * 0.35));
                    float noise2 = snoise(vec3(curentPos.xy * 4. + vec2(50.904, 120.947), time * 0.35));

                    // Close scale noise
                    float noise3 = snoise(vec3(curentPos.xy * 20. + vec2(18.4924, 72.9744), time * .5));
                    float noise4 = snoise(vec3(curentPos.xy * 20. + vec2(50.904, 120.947), time * .5));

                    // Far scale noise
                    // float noise5 = snoise(vec3(curentPos.xy * .5 + vec2(89.4924, 12.9744), time * 0.1));
                    // float noise6 = snoise(vec3(curentPos.xy * .5 + vec2(70.904, 120.947), time * 0.1));

                    vec2 disp = vec2(noise1, noise2) * .03;
                    disp += vec2(noise3, noise4) * .005;
                    // disp += vec2(noise5, noise6) * .05;

                    // Sin wave
                    disp.x += sin((refPos.x * 20.) + (time * 4.)) * .02 * clamp(dist, 0., 1.);
                    disp.y += cos((refPos.y * 20.) + (time * 3.)) * .02 * clamp(dist, 0., 1.);

                    pos -= (uRingPos - (curentPos + disp)) * pow(t2, .75) * uRingDisplacement;

                    // Add min scale
                    // t += .25;


                    // Add scale
                    float scaleDiff = t - scale;
                    scaleDiff *= .2;
                    scale += scaleDiff;


                    // Final position
                    vec2 finalPos = curentPos + disp + (pos * .25);

                    velocity *= .5;
                    velocity += scale * .25;

                    vec4 frame = vec4(finalPos, scale, velocity);

                    gl_FragColor = frame;

                }
            `});let e=new k(new n(2,2),this.simMaterial);this.simScene.add(e);let r=new p,i=new Float32Array(this.count*2),a=new Float32Array(this.count*3),s=new Float32Array(this.count*4);for(let e=0;e<this.count;e++){let t=e%this.size,n=Math.floor(e/this.size);i[e*2]=t/this.size,i[e*2+1]=n/this.size}for(let e=0;e<this.count;e++)s[e*4]=Math.random(),s[e*4+1]=Math.random(),s[e*4+2]=Math.random(),s[e*4+3]=Math.random();r.setAttribute(`position`,new O(a,3)),r.setAttribute(`uv`,new O(i,2)),r.setAttribute(`seeds`,new O(s,4)),this.renderMaterial=new y({uniforms:{uPosition:{value:this.posTex},uTime:{value:0},uColor1:{value:new w(this.scene.colorControls.color1)},uColor2:{value:new w(this.scene.colorControls.color2)},uColor3:{value:new w(this.scene.colorControls.color3)},uAlpha:{value:1},uRingPos:{value:new t(0,0)},uRez:{value:new t(this.scene.renderer.domElement.width,this.scene.renderer.domElement.height)},uParticleScale:{value:this.particleScale},uPixelRatio:{value:this.scene.pixelRatio},uColorScheme:{value:this.colorScheme}},vertexShader:`
                precision highp float;
                attribute vec4 seeds;

                uniform sampler2D uPosition;
                uniform float uTime;
                uniform float uParticleScale;
                uniform float uPixelRatio;
                uniform int uColorScheme;

                varying vec4 vSeeds;
                varying float vVelocity;
                varying vec2 vLocalPos;
                varying vec2 vScreenPos;
                varying float vScale;

                void main() {

                    vec4 pos = texture2D(uPosition, uv);
                    vSeeds = seeds;

                    vVelocity = pos.w;
                    vScale = pos.z;
                    vLocalPos = pos.xy;
                    vec4 viewSpace  = modelViewMatrix * vec4(vec3(pos.xy, 0.), 1.0);

                    gl_Position = projectionMatrix * viewSpace;
                    vScreenPos = gl_Position.xy;

                    gl_PointSize = ((vScale * 7.) * (uPixelRatio * 0.5) * uParticleScale);

                }
            `,fragmentShader:`
                precision highp float;

                varying vec4 vSeeds;
                varying vec2 vScreenPos;
                varying vec2 vLocalPos;
                varying float vScale;
                varying float vVelocity;

                uniform vec3 uColor1;
                uniform vec3 uColor2;
                uniform vec3 uColor3;

                uniform vec2 uRingPos;
                uniform vec2 uRez;

                uniform float uAlpha;
                uniform float uTime;

                uniform int uColorScheme;

                ${E.noise}

                #define PI 3.1415926535897932384626433832795

                float sdRoundBox( in vec2 p, in vec2 b, in vec4 r )
                {
                    r.xy = (p.x>0.0)?r.xy : r.zw;
                    r.x  = (p.y>0.0)?r.x  : r.y;
                    vec2 q = abs(p)-b+r.x;
                    return min(max(q.x,q.y),0.0) + length(max(q,0.0)) - r.x;
                }

                // rotate uv by angle
                vec2 rotate(vec2 v, float a) {
                    float s = sin(a);
                    float c = cos(a);
                    mat2 m = mat2(c, s, -s, c);
                    return m * v;
                }

                void main() {

                    float uBorderSize = 0.2;
                    vec2 center = vec2(.48, .4);
                    float ratio = uRez.x / uRez.y;

                    // Noise
                    float noiseAngle = snoise(vec3(vLocalPos * 10. + vec2(18.4924, 72.9744), uTime * .85));
                    float noiseColor = snoise(vec3(vLocalPos * 2. + vec2(74.664, 91.556), uTime * .5));
                    noiseColor = (noiseColor + 1.) * .5;

                    // get angle between
                    float angle = atan(vLocalPos.y - uRingPos.y, vLocalPos.x - uRingPos.x);

                    vec2 uv = gl_PointCoord.xy;
                    uv -= vec2(0.5);
                    uv.y *= -1.;
                    uv = rotate(uv, -angle + (noiseAngle * .5));

                    vec2 tuv = vScreenPos;
                    tuv = rotate(tuv, uTime * 1.);
                    tuv.y *= 1./ratio;
                    tuv += .5;

                    float h = 0.8; // adjust position of middleColor
                    float progress = smoothstep(0., .75, pow(noiseColor, 2.));
                    vec3 col = mix(mix(uColor1, uColor2, progress/h), mix(uColor2, uColor3, (progress - h)/(1.0 - h)), step(h, progress));
                    vec3 color = col;

                    float dist = sqrt(dot(uv, uv));

                    float dr = .5;
                    float t = smoothstep(dr+(uBorderSize + .0001), dr-uBorderSize, dist);
                    t = clamp(t, 0., 1.);

                    float rounded = sdRoundBox(uv, vec2(0.5, 0.2), vec4(.25));
                    rounded = smoothstep(.1, 0., rounded);

                    float a = uAlpha * rounded * smoothstep(0.1, 0.2, vScale);

                    if(a < 0.01){
                        discard;
                    }

                    color = clamp(color, 0., 1.);
                    color = mix(color, color * clamp(vVelocity, 0., 1.), float(uColorScheme));

                    gl_FragColor = vec4(color, clamp(a, 0., 1.));

                    #ifdef SRGB_TRANSFER
                        gl_FragColor = sRGBTransferOETF( gl_FragColor );
                    #endif

                }
            `,transparent:!0,depthTest:!1,depthWrite:!1}),this.mesh=new A(r,this.renderMaterial),this.mesh.position.set(0,0,0),this.mesh.scale.set(5,5,5),this.scene.scene.add(this.mesh),this.isOffscreen=!1;let c=this.scene&&this.scene.options&&this.scene.options.container||this.renderer&&this.renderer.domElement;typeof IntersectionObserver<`u`&&c&&(this.visibilityObserver=new IntersectionObserver(e=>{for(let t of e)this.isOffscreen=!t.isIntersecting},{rootMargin:`100px`}),this.visibilityObserver.observe(c))}resize(){this.renderMaterial.uniforms.uRez.value=new t(this.scene.renderer.domElement.width,this.scene.renderer.domElement.height),this.renderMaterial.uniforms.uPixelRatio.value=this.scene.pixelRatio}update(){if(this.isOffscreen&&this.everRendered){this.skippedFrame=!0,this.didUpdate=!1,this.lastTime=this.scene.clock.getElapsedTime();return}let e=typeof window<`u`&&window.innerWidth<=768;if((e||this.scene.isSlowConnection||typeof document<`u`&&(document.documentElement.dataset.connection===`slow`||document.documentElement.dataset.connection===`save-data`)||typeof window<`u`&&typeof window.__agyIsSlowConnection==`function`&&window.__agyIsSlowConnection())