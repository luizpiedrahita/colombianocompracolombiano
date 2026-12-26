/* Efectos de la lista «Hecho en Colombia»: tela 3D en la portada, aparición al bajar y tarjetas que se inclinan.
   Inspiración: tejidos geométricos colombianos (trenza de caña flecha y kanaas wayuu), en los colores de la lista. Sin bandera. */
(() => {
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches && !/[?&]mover/.test(location.search);
  const debil = (navigator.deviceMemory && navigator.deviceMemory < 2) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 3);

  // ---------- Tela: dibujo del tejido en un lienzo ----------
  function tejido(W = 1024, H = 640) {
    const c = document.createElement('canvas'); c.width = W; c.height = H;
    const g = c.getContext('2d');
    const AZUL = '#0b1f8c', HONDO = '#06124f', ORO = '#f5b301', ROJO = '#e3261b', CREMA = '#fff6e0';
    g.fillStyle = HONDO; g.fillRect(0, 0, W, H);
    const banda = (y, h, fondo, linea, paso, alto, grosor) => {
      g.fillStyle = fondo; g.fillRect(0, y, W, h);
      g.strokeStyle = linea; g.lineWidth = grosor; g.lineJoin = 'miter';
      g.beginPath();
      for (let x = -paso; x <= W + paso; x += paso) {
        g.lineTo(x, y + h / 2 - alto / 2); g.lineTo(x + paso / 2, y + h / 2 + alto / 2);
      }
      g.stroke();
    };
    const rombos = (y, h, color, centro, paso) => {
      for (let x = paso / 2; x < W + paso; x += paso) {
        g.fillStyle = color; g.beginPath();
        g.moveTo(x, y); g.lineTo(x + h / 2, y + h / 2); g.lineTo(x, y + h); g.lineTo(x - h / 2, y + h / 2); g.closePath(); g.fill();
        g.fillStyle = centro; const r = h / 5; g.fillRect(x - r / 2, y + h / 2 - r / 2, r, r);
      }
    };
    // Bandas alternas, como un tejido hecho a mano
    let y = 0;
    const filas = [
      () => banda(y, 46, AZUL, ORO, 46, 26, 6),
      () => rombos(y + 4, 56, ROJO, CREMA, 76),
      () => banda(y, 30, HONDO, CREMA, 30, 14, 4),
      () => banda(y, 60, ORO, HONDO, 60, 34, 9),
      () => rombos(y + 4, 44, AZUL, ORO, 60),
      () => banda(y, 30, HONDO, ROJO, 30, 14, 4),
    ];
    const altos = [46, 64, 30, 60, 52, 30];
    let i = 0;
    while (y < H) { filas[i % filas.length](); y += altos[i % altos.length] + 6; i++; }
    // Hilo: textura fina para que se sienta tela
    g.globalAlpha = .08; g.fillStyle = '#000';
    for (let k = 0; k < H; k += 3) g.fillRect(0, k, W, 1);
    for (let k = 0; k < W; k += 3) g.fillRect(k, 0, 1, H);
    g.globalAlpha = 1;
    return c;
  }

  const hero = document.querySelector('.hero, .head');
  if (hero) {
    hero.style.position = 'relative'; hero.style.overflow = 'hidden';
    const capa = document.createElement('div');
    capa.className = 'tela3d'; capa.setAttribute('aria-hidden', 'true');
    capa.style.cssText = 'position:absolute;inset:0;z-index:0;pointer-events:none;opacity:.55;overflow:hidden';
    const velo = document.createElement('div');
    velo.style.cssText = 'position:absolute;inset:0;z-index:0;pointer-events:none;background:linear-gradient(90deg,#0b1f8cf2 0%,#0b1f8cd9 38%,#0b1f8c66 70%,#0b1f8c33 100%)';
    hero.prepend(velo); hero.prepend(capa);
    hero.querySelectorAll(':scope > .wrap').forEach(w => { w.style.position = 'relative'; w.style.zIndex = 1; });

    const plano = () => { // Versión quieta: la tela como imagen
      capa.style.background = `url(${tejido().toDataURL('image/jpeg', .85)}) center/cover`;
      capa.style.transform = 'perspective(900px) rotateY(-14deg) rotateX(6deg) scale(1.15)';
    };

    const conWebGL = () => {
      try { const t = document.createElement('canvas'); return !!(t.getContext('webgl') || t.getContext('experimental-webgl')); } catch (e) { return false; }
    };

    if (quieto || debil || !conWebGL()) { plano(); }
    else {
      const s = document.createElement('script');
      s.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
      s.onerror = plano;
      s.onload = () => {
        try {
          const T = window.THREE;
          const r = new T.WebGLRenderer({ antialias: true, alpha: true });
          r.setPixelRatio(Math.min(devicePixelRatio, 1.75));
          capa.appendChild(r.domElement);
          r.domElement.style.cssText = 'width:100%;height:100%;display:block';
          const escena = new T.Scene();
          const cam = new T.PerspectiveCamera(38, 1, .1, 100); cam.position.set(0, 0, 6.2);
          const tex = new T.CanvasTexture(tejido()); tex.anisotropy = 4;
          tex.wrapS = tex.wrapT = T.RepeatWrapping;
          const geo = new T.PlaneGeometry(7.2, 4.5, 90, 56);
          const mat = new T.ShaderMaterial({
            uniforms: { mapa: { value: tex }, t: { value: 0 }, mx: { value: 0 }, my: { value: 0 } },
            vertexShader: `
              uniform float t, mx, my; varying vec2 vUv; varying float vLuz;
              float ola(vec2 p){ return .22*sin(p.x*1.6 + t*1.25) + .12*sin(p.y*2.3 + t*1.7 + p.x*.8) + .05*sin(p.x*4.1 - t*2.1); }
              void main(){
                vUv = uv; vec3 p = position;
                float amarre = smoothstep(-3.6, -1.2, p.x);       // el borde izquierdo queda quieto, como amarrado
                float z = ola(p.xy + vec2(mx, my)) * amarre;
                float e = .03;
                float dx = (ola(p.xy + vec2(e,0.) + vec2(mx,my)) - ola(p.xy - vec2(e,0.) + vec2(mx,my))) * amarre / (2.*e);
                float dy = (ola(p.xy + vec2(0.,e) + vec2(mx,my)) - ola(p.xy - vec2(0.,e) + vec2(mx,my))) * amarre / (2.*e);
                vec3 n = normalize(vec3(-dx, -dy, 1.));
                vLuz = .55 + .45*dot(n, normalize(vec3(-.5, .6, 1.)));
                p.z += z;
                gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.);
              }`,
            fragmentShader: `
              uniform sampler2D mapa; varying vec2 vUv; varying float vLuz;
              void main(){ vec4 c = texture2D(mapa, vUv); gl_FragColor = vec4(c.rgb * vLuz, 1.); }`,
            side: T.DoubleSide
          });
          const tela = new T.Mesh(geo, mat);
          tela.rotation.set(-.16, -.42, .06); tela.position.set(1.4, 0, 0);
          escena.add(tela);
          const medir = () => {
            const w = hero.clientWidth, h = hero.clientHeight;
            r.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
            tela.position.x = w < 820 ? .4 : 1.4; tela.scale.setScalar(w < 820 ? 1.25 : 1);
          };
          medir(); addEventListener('resize', medir);
          let visible = true, mx = 0, my = 0;
          new IntersectionObserver(e => visible = e[0].isIntersecting).observe(hero);
          addEventListener('pointermove', e => { mx = (e.clientX / innerWidth - .5) * .8; my = (e.clientY / innerHeight - .5) * .5; }, { passive: true });
          const t0 = performance.now();
          const ciclo = now => {
            requestAnimationFrame(ciclo);
            if (!visible || document.hidden) return;
            mat.uniforms.t.value = (now - t0) / 1000;
            mat.uniforms.mx.value += (mx - mat.uniforms.mx.value) * .05;
            mat.uniforms.my.value += (my - mat.uniforms.my.value) * .05;
            r.render(escena, cam);
          };
          requestAnimationFrame(ciclo);
        } catch (e) { plano(); }
      };
      document.head.appendChild(s);
    }
  }

  // ---------- Aparecer al bajar ----------
  const css = document.createElement('style');
  css.textContent = `.rv{opacity:0;transform:translateY(26px);transition:opacity .7s ease,transform .7s cubic-bezier(.2,.7,.2,1)}.rv.in{opacity:1;transform:none}
  .tilt{transition:transform .25s ease;transform-style:preserve-3d;will-change:transform}
  @media (prefers-reduced-motion:reduce){.rv{opacity:1;transform:none}}`;
  document.head.appendChild(css);
  if (!quieto) {
    const piezas = document.querySelectorAll('section h2, .card, .row, .p, .st, .missing, details, .pic');
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    piezas.forEach((el, i) => { if (el.closest('.hero')) return; el.classList.add('rv'); el.style.transitionDelay = (i % 4) * 70 + 'ms'; io.observe(el); });
    // Seguridad: si algo no se observó, que se vea igual
    setTimeout(() => piezas.forEach(el => el.classList.add('in')), 6000);
  }

  // ---------- Tarjetas que se inclinan (con mouse; en celular, leve al tocar) ----------
  if (!quieto && matchMedia('(hover:hover)').matches) {
    const sel = '.card, .p, .photo';
    document.addEventListener('pointermove', e => {
      const el = e.target.closest(sel); if (!el) return;
      el.classList.add('tilt');
      const b = el.getBoundingClientRect();
      const x = (e.clientX - b.left) / b.width - .5, y = (e.clientY - b.top) / b.height - .5;
      el.style.transform = `perspective(700px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateZ(6px)`;
    }, { passive: true });
    document.addEventListener('pointerout', e => { const el = e.target.closest(sel); if (el && !el.contains(e.relatedTarget)) el.style.transform = ''; });
  }
})();
/* Chat web de Electo: un solo archivo para todas las páginas. */
(()=>{const s=document.createElement('script');s.src='/chat.js?v=1';s.async=true;document.head.appendChild(s)})();
