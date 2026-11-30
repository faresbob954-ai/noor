/* NOOR — 3D scene: iridescent displaced sphere + rings + particles */
(function () {
  var canvas = document.getElementById('bg');
  if (!canvas || !window.THREE) return;
  var still = /(\?|&)still=1/.test(location.search);
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
  } catch (e) {
    canvas.style.display = 'none';
    document.body.classList.add('scene-off');
    return;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight, false);

  var scene = new THREE.Scene();
  var camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.set(0, 0, 6.0);

  var group = new THREE.Group();
  group.position.set(0, 1.34, 0);
  scene.add(group);

  /* ---- simplex noise (Ashima) ---- */
  var NOISE = [
    'vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}',
    'vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}',
    'vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}',
    'vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}',
    'float snoise(vec3 v){',
    ' const vec2 C=vec2(1.0/6.0,1.0/3.0); const vec4 D=vec4(0.0,0.5,1.0,2.0);',
    ' vec3 i=floor(v+dot(v,C.yyy)); vec3 x0=v-i+dot(i,C.xxx);',
    ' vec3 g=step(x0.yzx,x0.xyz); vec3 l=1.0-g; vec3 i1=min(g.xyz,l.zxy); vec3 i2=max(g.xyz,l.zxy);',
    ' vec3 x1=x0-i1+C.xxx; vec3 x2=x0-i2+C.yyy; vec3 x3=x0-D.yyy;',
    ' i=mod289(i);',
    ' vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));',
    ' float n_=0.142857142857; vec3 ns=n_*D.wyz-D.xzx;',
    ' vec4 j=p-49.0*floor(p*ns.z*ns.z); vec4 x_=floor(j*ns.z); vec4 y_=floor(j-7.0*x_);',
    ' vec4 x=x_*ns.x+ns.yyyy; vec4 y=y_*ns.x+ns.yyyy; vec4 h=1.0-abs(x)-abs(y);',
    ' vec4 b0=vec4(x.xy,y.xy); vec4 b1=vec4(x.zw,y.zw);',
    ' vec4 s0=floor(b0)*2.0+1.0; vec4 s1=floor(b1)*2.0+1.0; vec4 sh=-step(h,vec4(0.0));',
    ' vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy; vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;',
    ' vec3 p0=vec3(a0.xy,h.x); vec3 p1=vec3(a0.zw,h.y); vec3 p2=vec3(a1.xy,h.z); vec3 p3=vec3(a1.zw,h.w);',
    ' vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));',
    ' p0*=norm.x; p1*=norm.y; p2*=norm.z; p3*=norm.w;',
    ' vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0); m=m*m;',
    ' return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));',
    '}'
  ].join('\n');

  var uniforms = {
    uTime: { value: 0 },
    uAmp: { value: 0.13 },
    uFreq: { value: 1.15 }
  };

  var vert = NOISE + '\n' +
    'uniform float uTime; uniform float uAmp; uniform float uFreq;\n' +
    'varying vec3 vNormal; varying vec3 vView; varying float vD;\n' +
    'void main(){\n' +
    '  vec3 p = position;\n' +
    '  float n1 = snoise(p * uFreq + vec3(0.0, 0.0, uTime * 0.22));\n' +
    '  float n2 = snoise(p * (uFreq * 2.4) + vec3(uTime * 0.13, 0.0, 0.0));\n' +
    '  float d = n1 * 0.68 + n2 * 0.32;\n' +
    '  p += normalize(normal) * d * uAmp;\n' +
    '  vec4 mv = modelViewMatrix * vec4(p, 1.0);\n' +
    '  vNormal = normalize(normalMatrix * normal);\n' +
    '  vView = -mv.xyz;\n' +
    '  vD = d;\n' +
    '  gl_Position = projectionMatrix * mv;\n' +
    '}';

  var frag = [
    'varying vec3 vNormal; varying vec3 vView; varying float vD;',
    'void main(){',
    '  vec3 N = normalize(vNormal);',
    '  vec3 V = normalize(vView);',
    '  float f = pow(1.0 - clamp(dot(N, V), 0.0, 1.0), 2.6);',
    '  vec3 c1 = vec3(0.353, 0.784, 0.980);',
    '  vec3 c2 = vec3(0.749, 0.353, 0.949);',
    '  vec3 c3 = vec3(1.000, 0.216, 0.373);',
    '  float t = clamp(0.5 + 0.5 * N.y + vD * 0.55, 0.0, 1.0);',
    '  vec3 tint = mix(c1, c2, t);',
    '  vec3 col = mix(vec3(0.012, 0.014, 0.030), tint, 0.42);',
    '  col += tint * f * 1.55;',
    '  col += c3 * smoothstep(0.72, 1.0, f) * 0.65;',
    '  vec3 L = normalize(vec3(0.45, 0.75, 0.55));',
    '  float spec = pow(max(dot(reflect(-V, N), L), 0.0), 28.0);',
    '  col += vec3(spec) * 0.35;',
    '  float a = 0.34 + f * 0.66;',
    '  gl_FragColor = vec4(col, clamp(a, 0.0, 1.0));',
    '}'
  ].join('\n');

  var core = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.80, 24),
    new THREE.ShaderMaterial({
      uniforms: uniforms, vertexShader: vert, fragmentShader: frag,
      transparent: true, depthWrite: false, blending: THREE.NormalBlending
    })
  );
  group.add(core);

  /* soft inner glow (backside, additive) for volume */
  var glow = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.78, 24),
    new THREE.ShaderMaterial({
      uniforms: uniforms, vertexShader: vert, fragmentShader: [
        'varying vec3 vNormal; varying vec3 vView; varying float vD;',
        'void main(){',
        '  vec3 N = normalize(vNormal);',
        '  vec3 V = normalize(vView);',
        '  float f = pow(1.0 - clamp(dot(N, V), 0.0, 1.0), 1.4);',
        '  vec3 col = mix(vec3(0.35, 0.55, 1.0), vec3(0.85, 0.35, 1.0), clamp(0.5 + 0.5 * N.y, 0.0, 1.0));',
        '  gl_FragColor = vec4(col * (0.5 + f), 0.16 + f * 0.30);',
        '}'
      ].join('\n'),
      transparent: true, depthWrite: false, side: THREE.BackSide,
      blending: THREE.AdditiveBlending
    })
  );
  glow.scale.setScalar(1.02);
  group.add(glow);

  var ringMat1 = new THREE.MeshBasicMaterial({ color: 0xbf5af2, transparent: true, opacity: 0.65, blending: THREE.AdditiveBlending, depthWrite: false });
  var ringMat2 = new THREE.MeshBasicMaterial({ color: 0x5ac8fa, transparent: true, opacity: 0.45, blending: THREE.AdditiveBlending, depthWrite: false });
  var ring1 = new THREE.Mesh(new THREE.TorusGeometry(1.55, 0.004, 8, 260), ringMat1);
  var ring2 = new THREE.Mesh(new THREE.TorusGeometry(1.85, 0.0032, 8, 260), ringMat2);
  ring1.rotation.set(1.02, 0.28, 0.32);
  ring2.rotation.set(1.38, -0.45, 0.15);
  group.add(ring1, ring2);

  /* ---- particles ---- */
  var COUNT = 1500;
  var pos = new Float32Array(COUNT * 3);
  for (var i = 0; i < COUNT; i++) {
    var r = 2.3 + Math.pow(Math.random(), 0.6) * 5.2;
    var th = Math.random() * Math.PI * 2;
    var ph = Math.acos(2 * Math.random() - 1);
    pos[i * 3] = r * Math.sin(ph) * Math.cos(th);
    pos[i * 3 + 1] = r * Math.cos(ph) * 0.7;
    pos[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th);
  }
  var pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  var pMat = new THREE.PointsMaterial({ color: 0xa8d8ff, size: 0.014, transparent: true, opacity: 0.55, sizeAttenuation: true, depthWrite: false });
  var points = new THREE.Points(pGeo, pMat);
  group.add(points);

  /* ---- interaction ---- */
  var mx = 0, my = 0, tmx = 0, tmy = 0, scrollP = 0, scrollT = 0, active = true;
  window.addEventListener('pointermove', function (e) {
    tmx = (e.clientX / window.innerWidth) * 2 - 1;
    tmy = (e.clientY / window.innerHeight) * 2 - 1;
  }, { passive: true });

  function baseScale() {
    return Math.max(0.62, Math.min(1, window.innerWidth / 900));
  }
  window.addEventListener('resize', function () {
    var w = window.innerWidth, h = window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  });

  window.NOOR_SCENE = {
    setScroll: function (p) { scrollT = Math.max(0, Math.min(1, p)); },
    setActive: function (v) { active = v; }
  };

  var clock = new THREE.Clock();
  function frame() {
    requestAnimationFrame(frame);
    if (!active) return;
    var t = still ? 6.0 : clock.getElapsedTime();
    uniforms.uTime.value = t;
    scrollP += (scrollT - scrollP) * 0.06;
    mx += (tmx - mx) * 0.05;
    my += (tmy - my) * 0.05;

    group.rotation.y = t * 0.09 + scrollP * 1.9 + mx * 0.25;
    group.rotation.x = my * 0.16 + scrollP * 0.22;
    group.rotation.z = mx * 0.06;
    group.position.y = 1.34 + Math.sin(t * 0.55) * 0.04 - scrollP * 0.34;
    var s = baseScale() * (1 + scrollP * 0.10);
    group.scale.setScalar(s);
    camera.position.z = 6.0 - scrollP * 1.1;

    ring1.rotation.z = 0.15 + t * 0.06;
    ring2.rotation.z = 0.4 - t * 0.045;
    points.rotation.y = -t * 0.02;

    renderer.render(scene, camera);
  }
  if (still) { uniforms.uTime.value = 6.0; group.rotation.y = 0.6; }
  if (/(\?|&)debug=1/.test(location.search)) {
    try {
      var gl = renderer.getContext();
      var px = new Uint8Array(4);
      gl.readPixels(Math.floor(canvas.width / 2), Math.floor(canvas.height / 2), 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
      document.title = 'calls=' + renderer.info.render.calls + ' tris=' + renderer.info.render.triangles +
        ' px=' + px.join(',') + ' cw=' + canvas.width + ' ch=' + canvas.height +
        ' progs=' + (renderer.info.programs || []).length +
        ' err=' + ((renderer.info.programs || []).map(function(p){return p.diagnostics ? 'BAD' : 'ok';}).join('|'));
    } catch (e) { document.title = 'dbg err ' + e.message; }
  }
  else frame();
})();
