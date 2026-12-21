uniform sampler2D paintMap;
uniform sampler2D detailMap;
varying vec3 vPosition;
varying vec3 vNormal;
varying vec3 vView;
varying vec2 vUv;
varying float vPart;

float band(float y, float center, float width){
  float d = (y-center)/width;
  return exp(-d*d);
}

void main() {
  vec3 p = vPosition;
  vec3 N = normalize(vNormal);
  vec3 V = normalize(vView);
  if (dot(N,V) < 0.) N *= -1.;
  vec3 R = reflect(-V,N);
  float fresnel = pow(1.0-clamp(dot(N,V),0.,1.),3.8);
  vec3 amber = vec3(1.,.665,.31);
  vec3 pale = vec3(1.,.866,.63);
  vec3 silver = vec3(.7,.8,1.);
  vec3 map = texture2D(detailMap,vUv).rgb;
  vec3 base = vec3(.044,.045,.052);
  float gold = 0.;
  float emission = 0.;
  float trim = 0.;
  float glass = 0.;
  if (vPart>.5 && vPart<1.5) {
    vec2 st = (vec2(p.x,-p.y)+vec2(23.,9.))/vec2(40.,12.5);
    if (p.z<-.03 && p.y>1.29 && p.y<2.38 && p.x>1.2 && p.x<10.32)
      st.x = (34.52-p.x)/40.;
    vec3 paint = texture2D(paintMap,st).rgb;
    gold = smoothstep(.13,.82,paint.r);
    glass = step(paint.r,.03);
    base = paint*.69;
    emission = smoothstep(.65,.88,paint.r)*step(.62,p.y)*step(p.y,1.12)*step(p.x,11.6);
  } else if (vPart>2.5) {
    gl_FragColor = vec4(pow(map,vec3(.52))*.68*pale,1.);
    return;
  } else if (vPart>1.5) {
    gold = smoothstep(4.1,4.16,p.x) + band(p.x,3.78,.038) + band(p.x,1.06,.085);
    trim = smoothstep(.65,.68,1.-p.x);
    if(p.x<.36) base = vec3(.13);
  } else {
    base = (.06+map.r*.19)*silver;
    float span = abs(p.z);
    if(span>15.7) {
      base = vec3(.027);
      gold = smoothstep(17.29,17.75,span)+band(span,17.05,.068);
    }
    trim = abs(N.y)<.24 ? .25 : .0;
  }
  // An analytic studio sky over a warm cloud deck, with a long sunset rim.
  float h = R.y + .09*R.x;
  float key = clamp(dot(N,normalize(vec3(.62,1.,-.4))),0.,1.);
  float rim = clamp(dot(N,normalize(vec3(.38,.27,-.82))),0.,1.);
  float sun = max(dot(R,normalize(vec3(.64,.25,-.8))),0.);
  vec3 sky = silver*(.035+.14*max(0.,h));
  sky += pale*(.54*band(h,.2,.15)+.11*band(h,.065,.045));
  sky += amber*(.35*band(h,-.38,.15)+.10*band(h,-.24,.034));
  sky += pale*(.22*band(h,-.81,.07));
  sky += vec3(1.,.95,.84)*(.69*band(h,.82,.135)+.24*band(h,.94,.02));
  sky += amber*(pow(sun,18.)*1.25 + pow(sun,90.)*.8);
  float brightness = .28+.65*key+.32*max(N.z,0.);
  vec3 color = base*brightness + sky*(.34 + .93*fresnel + .65*trim);
  color += pale*(.79*pow(rim,3.)+.37*fresnel*key);
  color += key*.1*vec3(.93,.88,.85);
  color += .21*pow(max(dot(R, normalize(vec3(.67,.7,.03))),0.),16.)*pale;
  color = mix(color, vec3(.045,.058,.08) + sky*.17 + band(p.y,1.43,.075)*vec3(.09,.08,.068),glass);
  if (vPart>.5 && vPart<1.5 && p.x>14.) {
    color += smoothstep(14.,15.9,p.x)*(.45+.5*key)*fresnel*amber;
  }
  vec3 metal = vec3(1.,.72,.36)*(.57+.26*key+sky.r*.82) + sky*pale*.35;
  color = mix(color, metal,clamp(gold,0.,1.));
  color += emission*vec3(.32,.31,.31);
  gl_FragColor = vec4(color,1.);
}