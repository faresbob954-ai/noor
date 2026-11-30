// بيانات المشاريع — مقروءة من GitHub API بتاريخ 2026-11-30
const CATS = [{"id": "run", "label": "تشغيل الموديلات"}, {"id": "chat", "label": "محادثة"}, {"id": "agents", "label": "وكلاء وأتمتة"}, {"id": "media", "label": "صور وفيديو"}, {"id": "voice", "label": "صوت"}, {"id": "know", "label": "معرفة وتصميم"}];
const PROJECTS = [
 {
  "name": "firecrawl",
  "repo": "firecrawl/firecrawl",
  "url": "https://github.com/firecrawl/firecrawl",
  "stars": 212965,
  "lic": "AGPL-3.0",
  "cat": "know",
  "ar": "بيحوّل أي موقع لبيانات نظيفة تصلح لوكيل أو RAG، بدل ما تكتب سكرابنج.",
  "home": "https://firecrawl.dev",
  "updated": "2026-11-29",
  "lang": "TypeScript"
 },
 {
  "name": "n8n",
  "repo": "n8n-io/n8n",
  "url": "https://github.com/n8n-io/n8n",
  "stars": 212487,
  "lic": "مخصصة",
  "cat": "agents",
  "ar": "أتمتة ٤٠٠+ خدمة، وجوه الووركفلو خطوات ذكاء اصطناعي. هو اللي بيوصّل المنظومة ببعضها.",
  "home": "https://n8n.io",
  "updated": "2026-11-29",
  "lang": "TypeScript"
 },
 {
  "name": "ollama",
  "repo": "ollama/ollama",
  "url": "https://github.com/ollama/ollama",
  "stars": 188534,
  "lic": "MIT",
  "cat": "run",
  "ar": "شغّل موديلات كبيرة زي Qwen و DeepSeek و Gemma بأمر واحد على جهازك، من غير إنترنت ومن غير حساب.",
  "home": "https://ollama.com",
  "updated": "2026-11-29",
  "lang": "Go"
 },
 {
  "name": "stable-diffusion-webui",
  "repo": "AUTOMATIC1111/stable-diffusion-webui",
  "url": "https://github.com/AUTOMATIC1111/stable-diffusion-webui",
  "stars": 165416,
  "lic": "AGPL-3.0",
  "cat": "media",
  "ar": "واجهة Stable Diffusion الكلاسيكية: بسيطة، مليانة إضافات، ولسه شغالة.",
  "home": "",
  "updated": "2026-03-02",
  "lang": "Python"
 },
 {
  "name": "dify",
  "repo": "langgenius/dify",
  "url": "https://github.com/langgenius/dify",
  "stars": 162119,
  "lic": "مخصصة",
  "cat": "agents",
  "ar": "بناء وكلاء و RAG بالسحب والإفلات، وتنزيلهم على سيرفرك في دقايق.",
  "home": "https://dify.ai",
  "updated": "2026-11-29",
  "lang": "Python"
 },
 {
  "name": "open-webui",
  "repo": "open-webui/open-webui",
  "url": "https://github.com/open-webui/open-webui",
  "stars": 159821,
  "lic": "مخصصة",
  "cat": "chat",
  "ar": "واجهة شات كاملة زي ChatGPT، متوصلة بموديلاتك المحلية ومعاها RAG ومستخدمين وصلاحيات.",
  "home": "https://openwebui.com",
  "updated": "2026-11-27",
  "lang": "Svelte"
 },
 {
  "name": "langflow",
  "repo": "langflow-ai/langflow",
  "url": "https://github.com/langflow-ai/langflow",
  "stars": 157020,
  "lic": "MIT",
  "cat": "agents",
  "ar": "محرر بصري لسلاسل الوكلاء، وتصدير أي سلسلة كـ API.",
  "home": "http://www.langflow.org",
  "updated": "2026-11-30",
  "lang": "Python"
 },
 {
  "name": "ComfyUI",
  "repo": "Comfy-Org/ComfyUI",
  "url": "https://github.com/Comfy-Org/ComfyUI",
  "stars": 149240,
  "lic": "GPL-3.0",
  "cat": "media",
  "ar": "أقوى محرك توليد صور وفيديو بالعُقد، وبيشتغل محليًا على كارتك.",
  "home": "https://www.comfy.org/",
  "updated": "2026-11-30",
  "lang": "Python"
 },
 {
  "name": "MoneyPrinterTurbo",
  "repo": "harry0703/MoneyPrinterTurbo",
  "url": "https://github.com/harry0703/MoneyPrinterTurbo",
  "stars": 146568,
  "lic": "MIT",
  "cat": "media",
  "ar": "فيديو قصير من فكرة واحدة: سكربت وصوت ومونتاج أوتوماتيك.",
  "home": "",
  "updated": "2026-11-29",
  "lang": "Python"
 },
 {
  "name": "llama.cpp",
  "repo": "ggml-org/llama.cpp",
  "url": "https://github.com/ggml-org/llama.cpp",
  "stars": 136643,
  "lic": "MIT",
  "cat": "run",
  "ar": "المحرك الأخف للاستدلال: بيشغّل الموديلات على المعالج وعلى الموبايل كمان.",
  "home": "https://llama.app",
  "updated": "2026-11-30",
  "lang": "C++"
 },
 {
  "name": "browser-use",
  "repo": "browser-use/browser-use",
  "url": "https://github.com/browser-use/browser-use",
  "stars": 122352,
  "lic": "MIT",
  "cat": "agents",
  "ar": "وكيل بيفتح المتصفح ويدوس ويكتب وينفذ مهمة كاملة بدل منك.",
  "home": "https://browser-use.com",
  "updated": "2026-11-30",
  "lang": "Python"
 },
 {
  "name": "VoiceStudio",
  "repo": "debpalash/VoiceStudio",
  "url": "https://github.com/debpalash/VoiceStudio",
  "stars": 120333,
  "lic": "AGPL-3.0",
  "cat": "voice",
  "ar": "بديل ElevenLabs محلي: استنساخ صوت، دبلجة فيديو، تفريغ، وكتب صوتية.",
  "home": "https://voicestudio.sh",
  "updated": "2026-11-30",
  "lang": "Python"
 },
 {
  "name": "open-design",
  "repo": "nexu-io/open-design",
  "url": "https://github.com/nexu-io/open-design",
  "stars": 110217,
  "lic": "Apache-2.0",
  "cat": "know",
  "ar": "مساحة تصميم بالوكلاء: مواقع وموشن وعروض وبروتوتايب من وصف واحد.",
  "home": "https://open-design.ai",
  "updated": "2026-11-29",
  "lang": "TypeScript"
 },
 {
  "name": "OpenMontage",
  "repo": "OpenMontageInc/OpenMontage",
  "url": "https://github.com/OpenMontageInc/OpenMontage",
  "stars": 84288,
  "lic": "AGPL-3.0",
  "cat": "media",
  "ar": "استوديو إنتاج فيديو بالوكلاء: ١٢ خط إنتاج و٧٠٠+ ملف معرفة إنتاجية.",
  "home": "https://www.openmontage.video/",
  "updated": "2026-11-16",
  "lang": "Python"
 },
 {
  "name": "unsloth",
  "repo": "unslothai/unsloth",
  "url": "https://github.com/unslothai/unsloth",
  "stars": 80507,
  "lic": "Apache-2.0",
  "cat": "run",
  "ar": "تشغيل وتدريب الموديلات على كارت شاشة واحد بذاكرة أقل وسرعة أعلى.",
  "home": "https://unsloth.ai/docs",
  "updated": "2026-11-30",
  "lang": "Python"
 },
 {
  "name": "whisper.cpp",
  "repo": "ggml-org/whisper.cpp",
  "url": "https://github.com/ggml-org/whisper.cpp",
  "stars": 55670,
  "lic": "MIT",
  "cat": "voice",
  "ar": "تفريغ أي صوت لنص على جهازك، سريع، وبدون أي API.",
  "home": "",
  "updated": "2026-11-26",
  "lang": "C++"
 },
 {
  "name": "LocalAI",
  "repo": "mudler/LocalAI",
  "url": "https://github.com/mudler/LocalAI",
  "stars": 50616,
  "lic": "MIT",
  "cat": "run",
  "ar": "بديل OpenAI على جهازك: نفس شكل الـ API، بس من غير فاتورة ولا بيانات بتطلع بره.",
  "home": "https://localai.io",
  "updated": "2026-11-29",
  "lang": "Go"
 },
 {
  "name": "langgraph",
  "repo": "langchain-ai/langgraph",
  "url": "https://github.com/langchain-ai/langgraph",
  "stars": 45582,
  "lic": "MIT",
  "cat": "agents",
  "ar": "إطار لبناء وكلاء طويلين النفس، بحالة وذاكرة وإعادة محاولة.",
  "home": "https://docs.langchain.com/oss/python/langgraph/",
  "updated": "2026-11-29",
  "lang": "Python"
 },
 {
  "name": "ChatTTS",
  "repo": "2noise/ChatTTS",
  "url": "https://github.com/2noise/ChatTTS",
  "stars": 40048,
  "lic": "AGPL-3.0",
  "cat": "voice",
  "ar": "صوت حواري طبيعي، بيقرأ العربي والإنجليزي بلهجة مفهومة.",
  "home": "https://2noise.com",
  "updated": "2026-04-10",
  "lang": "Python"
 },
 {
  "name": "diffusers",
  "repo": "huggingface/diffusers",
  "url": "https://github.com/huggingface/diffusers",
  "stars": 34988,
  "lic": "Apache-2.0",
  "cat": "media",
  "ar": "مكتبة بايثون لكل موديلات الصور والفيديو والصوت، مرجع لأي مبرمج.",
  "home": "https://huggingface.co/docs/diffusers",
  "updated": "2026-11-29",
  "lang": "Python"
 }
];
const META = { pulled: '2026-11-30', totalStars: 2435414, count: 20 };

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

/* NOOR — UI */
(function () {
  var qs = new URLSearchParams(location.search);
  var STILL = qs.get('still') === '1';
  if (STILL) document.documentElement.classList.add('still');

  function fmt(n) {
    if (n >= 1000) {
      var k = n / 1000;
      var s = k >= 100 ? k.toFixed(0) : k.toFixed(1);
      return s.replace(/\.0$/, '') + 'k';
    }
    return String(n);
  }
  var catLabel = {};
  CATS.forEach(function (c) { catLabel[c.id] = c.label; });

  /* ---------- cards ---------- */
  var grid = document.getElementById('grid');
  var chips = document.getElementById('chips');
  var q = document.getElementById('q');
  var empty = document.getElementById('empty');
  var state = { cat: 'all', term: '' };

  function cardEl(p, i) {
    var a = document.createElement('a');
    a.className = 'card';
    a.href = p.url;
    a.target = '_blank';
    a.rel = 'noopener';
    a.setAttribute('data-cat', p.cat);
    a.setAttribute('data-name', (p.name + ' ' + p.repo).toLowerCase());
    a.style.transitionDelay = (i % 3) * 55 + 'ms';
    a.innerHTML =
      '<div class="card-top"><span class="card-cat">' + catLabel[p.cat] + '</span>' +
      '<span class="star">★ ' + fmt(p.stars) + '</span></div>' +
      '<h3 class="card-name">' + p.name + ' <span class="arrow">↗</span></h3>' +
      '<p>' + p.ar + '</p>' +
      '<div class="card-meta"><span>آخر تحديث ' + p.updated + '</span><span class="lic">' + p.lic + '</span></div>';
    a.addEventListener('pointermove', function (e) {
      var r = a.getBoundingClientRect();
      a.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      a.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
    return a;
  }

  PROJECTS.forEach(function (p, i) { grid.appendChild(cardEl(p, i)); });
  var cards = [].slice.call(grid.children);

  function chip(id, label) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'chip' + (id === 'all' ? ' on' : '');
    b.textContent = label;
    b.addEventListener('click', function () {
      state.cat = id;
      [].forEach.call(chips.children, function (c) { c.classList.remove('on'); });
      b.classList.add('on');
      apply();
    });
    return b;
  }
  chips.appendChild(chip('all', 'الكل'));
  CATS.forEach(function (c) { chips.appendChild(chip(c.id, c.label)); });

  function apply() {
    var shown = 0;
    cards.forEach(function (c) {
      var okCat = state.cat === 'all' || c.getAttribute('data-cat') === state.cat;
      var okTerm = !state.term || c.getAttribute('data-name').indexOf(state.term) > -1;
      var ok = okCat && okTerm;
      c.style.display = ok ? '' : 'none';
      if (ok) { shown++; c.classList.add('in'); }
    });
    empty.hidden = shown > 0;
    reveal();
  }
  q.addEventListener('input', function () {
    state.term = q.value.trim().toLowerCase();
    apply();
  });

  /* ---------- layers ---------- */
  var LAYERS = [
    { n: '01', name: 'Ollama', tag: 'التشغيل', role: 'بيشغّل الموديلات على الجهاز وبيقدّم API محلي لكل اللي فوقه.' },
    { n: '02', name: 'Open WebUI', tag: 'الواجهة', role: 'شات كامل بالمستخدمين والصلاحيات، متوصل بالموديلات المحلية.' },
    { n: '03', name: 'Firecrawl', tag: 'المعرفة', role: 'بيحوّل أي موقع أو مستند لبيانات نظيفة تغذي الوكلاء.' },
    { n: '04', name: 'Dify', tag: 'الوكلاء', role: 'سيناريوهات و RAG بالسحب والإفلات، وتصديرهم API.' },
    { n: '05', name: 'n8n', tag: 'الأتمتة', role: 'اللي بيربط المنظومة بالعالم: إيميل، شيتس، واتساب، 400+ خدمة.' },
    { n: '06', name: 'ComfyUI', tag: 'الصورة', role: 'توليد صور وفيديو بسلسلة عُقد على كارت الشاشة.' },
    { n: '07', name: 'VoiceStudio + whisper.cpp', tag: 'الصوت', role: 'استنساخ صوت ودبلجة وتفريغ، كله محلي وبدون API.' }
  ];
  var layers = document.getElementById('layers');
  LAYERS.forEach(function (l) {
    var d = document.createElement('div');
    d.className = 'layer';
    d.innerHTML = '<span class="num">' + l.n + '</span>' +
      '<span class="l-name">' + l.name + ' <small>' + l.tag + '</small></span>' +
      '<span class="l-role">' + l.role + '</span>';
    layers.appendChild(d);
  });

  /* ---------- reveal (scroll-driven; works even if IO is throttled) ---------- */
  var rvs = [].slice.call(document.querySelectorAll('.rv'));
  function reveal() {
    var vh = window.innerHeight || 800;
    for (var i = 0; i < rvs.length; i++) {
      if (!rvs[i].classList.contains('in') && rvs[i].getBoundingClientRect().top < vh * 0.94) rvs[i].classList.add('in');
    }
    for (var j = 0; j < cards.length; j++) {
      if (cards[j].style.display === 'none') continue;
      if (!cards[j].classList.contains('in') && cards[j].getBoundingClientRect().top < vh * 0.96) {
        cards[j].classList.add('in');
      }
    }
    if (statsEl && !counted && statsEl.getBoundingClientRect().top < vh * 0.85) runCounters();
  }
  var statsEl = document.querySelector('.stats');

  /* ---------- counters ---------- */
  var counted = false;
  function runCounters() {
    if (counted) return;
    counted = true;
    if (STILL) {
      [].forEach.call(document.querySelectorAll('.stat b'), function (el) {
        el.textContent = parseFloat(el.getAttribute('data-count')).toFixed(parseInt(el.getAttribute('data-decimals') || '0', 10)) + (el.getAttribute('data-suffix') || '');
      });
      return;
    }
    [].forEach.call(document.querySelectorAll('.stat b'), function (el) {
      var target = parseFloat(el.getAttribute('data-count'));
      var dec = parseInt(el.getAttribute('data-decimals') || '0', 10);
      var suf = el.getAttribute('data-suffix') || '';
      var t0 = performance.now(), dur = 1500;
      function tick(now) {
        var p = Math.min(1, (now - t0) / dur);
        var e = 1 - Math.pow(1 - p, 3);
        el.textContent = (target * e).toFixed(dec) + suf;
        if (p < 1) requestAnimationFrame(tick);
        else el.textContent = target.toFixed(dec) + suf;
      }
      requestAnimationFrame(tick);
    });
  }


  /* ---------- beats + scene scroll ---------- */
  var beats = document.getElementById('beats');
  var beatEls = [].slice.call(document.querySelectorAll('.beat'));
  var dots = [].slice.call(document.querySelectorAll('.dot'));
  var lastIdx = -1;
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    var nav = document.getElementById('nav');
    if (y > 30) nav.classList.add('solid'); else nav.classList.remove('solid');

    var r = beats.getBoundingClientRect();
    var total = beats.offsetHeight - window.innerHeight;
    var p = Math.max(0, Math.min(1, -r.top / Math.max(1, total)));

    if (window.NOOR_SCENE) window.NOOR_SCENE.setScroll(p);

    var idx = Math.min(3, Math.floor(p * 4.0 + 0.12));
    if (idx !== lastIdx) {
      lastIdx = idx;
      beatEls.forEach(function (b, i) { b.classList.toggle('is-on', i === idx); });
      dots.forEach(function (d, i) { d.classList.toggle('is-on', i === idx); });
    }
    var off = r.bottom < window.innerHeight * 0.35;
    document.body.classList.toggle('scene-off', off);
    if (window.NOOR_SCENE) window.NOOR_SCENE.setActive(!off);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  reveal();
  window.addEventListener('scroll', reveal, { passive: true });
  window.addEventListener('resize', reveal);

  /* ---------- copy ---------- */
  var copyBtn = document.getElementById('copy');
  copyBtn.addEventListener('click', function () {
    var txt = document.getElementById('cmd').innerText;
    var done = function () {
      copyBtn.textContent = 'تم النسخ';
      setTimeout(function () { copyBtn.textContent = 'نسخ'; }, 1600);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(done, fallback);
    } else fallback();
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = txt; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); done(); } catch (e) {}
      document.body.removeChild(ta);
    }
  });

  /* ---------- debug: section offsets ---------- */
  if (qs.get('info') === '1') {
    var offs = {};
    ['top', 'beats', 'projects', 'stack', 'run'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) offs[id] = Math.round(el.getBoundingClientRect().top + window.scrollY);
    });
    offs.total = document.body.scrollHeight;
    document.title = JSON.stringify(offs);
  }

  /* ---------- screenshot helper ---------- */
  var y = qs.get('y');
  if (y) {
    [].forEach.call(document.querySelectorAll('.rv, .card'), function (el) { el.classList.add('in'); });
    document.documentElement.style.scrollBehavior = 'auto';
    setTimeout(function () { window.scrollTo(0, parseInt(y, 10)); onScroll(); }, 60);
  }
  if (STILL) {
    [].forEach.call(document.querySelectorAll('.rv, .card'), function (el) { el.classList.add('in'); });
  }
})();
