// Ce qui pousse ou traîne par terre : de vraies images calculées sur leur motte, toujours là, à l'écart du passage et loin des bords
import * as T from 'three';
import TA from './c/tailles.js';
// [quoi, x, y] : les pousses de chaque lieu, toujours au même endroit ; cueillies, elles repoussent le lendemain
export const COINS={
 maison_ext:[['champignons',-2.77,-3.74],['herbes',4.61,-1.46],['baton',.19,-4.28],['kaki',7.05,2.19],['herbes',3.96,-4.01]],
 peche:[['crabe',-.23,-1.22],['herbes',-5.8,-3.9],['lotus',2.81,-2.23],['champignons',7.92,-2.44]],
 bois1:[['champignons',-.9,-1.03],['chataignes',-4.76,-3.04],['champignons',1.89,-2.1],['prunes',5.25,-2],['chataignes',1.7,2.62]],
 bois2:[['champignons',-7.46,-1.1],['bambou',-3.9,-3.37],['chataignes',8.57,-1.49],['bambou',4.49,-2.73],['champignons',-3.6,1.89]],
 chemin:[['herbes',-8.16,-2.83],['kaki',-3.56,-1.79],['piment',-2.04,-4.77],['mandarine',.5,-.72],['herbes',3.45,.27]],
 foret:[['champignons',7.85,7.11],['miel',-.65,-1.08],['champignons',-.13,3.44],['herbes',4.6,-3.4]],
 riviere:[['crabe',4.9,-2.6],['lotus',4.01,-3.94],['champignons',7,-3.4]],
 cascade:[['bambou',-7.48,.81],['herbes',4.3,-2.39],['crabe',8.3,-3.26]],
 a_etang:[['lotus',-3.62,-3.15],['prunes',-7.1,-2.4],['herbes',1.29,-3.46],['crabe',-8.65,5.68]],
 animaux:[['peche',-.08,.05],['prunes',-4.3,-1.07],['chataignes',.64,-1.78]],
 magie1:[['champignons',4.37,-.25],['champignons',-3.61,-1.21],['herbes',-1.75,.83]],
 sanctuaire:[['champignons',5.75,-1.35],['radis',-2.62,-1.83],['herbes',.83,.76],['champignons',-8.09,-1.37]],
 mort1:[['champignons',2.9,-.9]],mort2:[['champignons',2.67,-2.87]]};
const GROS={rizsac:1,lanterne:1,plume:1.1,poisson:1.2,bol:1.25};
export const PL=new T.PlaneGeometry(1,1),TX={},LD=new T.TextureLoader();
export const aTaille=k=>!!TA[k];
const image=k=>TX[k]||=(()=>{const t=LD.load('c/'+k+'.webp');t.colorSpace=T.NoColorSpace;t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;t.anisotropy=4;return t})();
export const prepare=L=>L.forEach(k=>TA[k]&&image(k));
// la motte fait face à l'image du décor ; elle garde ses propres couleurs, juste un peu plus claires ou plus sombres selon l'endroit
export const VS=`uniform vec2 tai,anc;varying vec2 u;void main(){u=uv;vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.);float e=length(modelMatrix[0].xyz);p.xy+=(uv-vec2(anc.x,anc.y))*tai*e;vec4 c=projectionMatrix*p;float av=mix(.42,.05,smoothstep(0.,anc.y+.25,uv.y));vec4 q=projectionMatrix*vec4(p.xy,p.z+av,1.);gl_Position=vec4(c.xy,q.z/q.w*c.w,c.w);}`;
export const TON=`vec3 ton(vec3 c){c*=1.12*ex*ec;float l=dot(c,vec3(.25,.65,.10));c=max(mix(vec3(l),c,.80),0.)*vec3(.93,.90,.87);vec3 x=c*(1.+c*.10)/(1.+c*.62);c=mix(1.-exp(-c*1.45),x*1.18,.5);c=pow(clamp(c,0.,1.),vec3(1./2.2));return mix(c,c*c*(3.-2.*c),.18);}`;
const FS=`uniform sampler2D im;uniform float cl,op,ex,ec;uniform vec3 te;varying vec2 u;
${TON}
void main(){vec4 t=texture2D(im,u);float a=t.a*op;if(a<.02)discard;vec3 v=clamp(t.rgb*te*pow(cl,1./2.2),0.,.94),c=pow(v,vec3(2.2));for(int i=0;i<5;i++)c*=pow((v+.006)/(ton(c)+.006),vec3(1.7));gl_FragColor=vec4(c*a,a);}`;
export function pousse(k,cu){const q=TA[k];if(!q)return null;
  const G_=GROS[k]||1.32,m=new T.Mesh(PL,new T.ShaderMaterial({vertexShader:VS,fragmentShader:FS,transparent:true,depthWrite:true,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneMinusSrcAlphaFactor,uniforms:{im:{value:image(k)},tai:{value:new T.Vector2(q[0]*G_,q[1]*G_)},anc:{value:new T.Vector2(q[2],q[3])},cl:{value:1},op:{value:1},te:{value:new T.Vector3(1,1,1)},ex:cu.ex,ec:cu.ec}}));
  m.frustumCulled=false;m.renderOrder=3;m.userData.r=Math.min(.36,q[0]*G_*.20);return m}
// posée au sol, éclairée comme l'endroit
export function plante(m,l,x,y){m.position.set(x,l.haut(x,y,0),-y);m.userData.x=x;m.userData.y=y;m.material.uniforms.cl.value=Math.max(.78,Math.min(1.5,.62+.52*l.clair(x,y)));return m}
