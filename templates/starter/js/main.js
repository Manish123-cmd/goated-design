const FRAG_BLOB = `
precision highp float;
uniform vec2 uRes; uniform float uTime; uniform vec2 uMouse; uniform float uScroll;
float h(vec3 p){ p = fract(p * 0.3183099 + .1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float vnoise(vec3 x){ vec3 i = floor(x), f = fract(x); f = f*f*(3.0-2.0*f);
  return mix(mix(mix(h(i), h(i+vec3(1,0,0)), f.x), mix(h(i+vec3(0,1,0)), h(i+vec3(1,1,0)), f.x), f.y),
             mix(mix(h(i+vec3(0,0,1)), h(i+vec3(1,0,1)), f.x), mix(h(i+vec3(0,1,1)), h(i+vec3(1,1,1)), f.x), f.y), f.z); }
float fbm(vec3 p){ float a = .5, s = 0.; for(int i=0;i<3;i++){ s += a * vnoise(p); p *= 2.03; a *= .5; } return s; }
float map(vec3 p){
  float t = uTime * .35;
  vec3 q = p; q.xz *= mat2(cos(t*.4), -sin(t*.4), sin(t*.4), cos(t*.4));
  float d = length(q) - 1.05;
  d += (fbm(q * 1.4 + vec3(0., t, t*.5)) - .5) * (.55 + uScroll * .6);
  return d * .7;
}
vec3 nrm(vec3 p){ vec2 e = vec2(.003, 0.); return normalize(vec3(map(p+e.xyy)-map(p-e.xyy), map(p+e.yxy)-map(p-e.yxy), map(p+e.yyx)-map(p-e.yyx))); }
vec3 studio(vec3 r){
  vec3 c = vec3(.015);
  c += vec3(1.,.98,.95) * pow(max(dot(r, normalize(vec3(.6 + uMouse.x*.6, 1., .8))), 0.), 14.) * 1.6;   // key
  c += vec3(.84, 1., .37) * pow(max(dot(r, normalize(vec3(-1., -.2, -.4))), 0.), 4.) * .9;               // accent rim
  c += vec3(.48, .6, 1.) * pow(max(dot(r, normalize(vec3(.9, -.6, .2))), 0.), 6.) * .35;                  // cool fill
  c += vec3(.12) * exp(-pow((r.y - .25) * 5., 2.));                                                       // softbox band
  return c;
}
void main(){
  vec2 uv = (gl_FragCoord.xy - .5 * uRes) / min(uRes.x, uRes.y);
  uv.x -= (uRes.x > uRes.y ? .38 : 0.);  // sit the blob right of the headline on wide screens
  uv.y += .06;
  vec3 ro = vec3(uMouse.x * .25, uMouse.y * .2 + uScroll * .6, 5.2 + uScroll * 2.2);
  vec3 rd = normalize(vec3(uv, -1.6));
  float d = 0.; bool hit = false;
  for(int i = 0; i < 70; i++){ float s = map(ro + rd * d); if(s < .002){ hit = true; break; } d += s; if(d > 12.) break; }
  vec3 col = vec3(.039, .039, .043);
  col += vec3(.84, 1., .37) * .05 * exp(-length(uv - vec2(.0, .1)) * 2.2);
  if(hit){
    vec3 p = ro + rd * d, n = nrm(p), r = reflect(rd, n);
    float fr = mix(.35, 1., pow(1. - max(dot(n, -rd), 0.), 4.));
    col = studio(r) * fr * 1.7;
    col += pow(max(dot(r, normalize(vec3(.5, 1., 1.))), 0.), 80.) * 1.5;
  }
  col *= 1. - uScroll * .55;
  col = col / (col + .5); col = pow(col, vec3(1. / 2.2));
  col *= smoothstep(1.4, .3, length(uv * vec2(.8, 1.)));
  gl_FragColor = vec4(col, 1.);
}
`;

(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  gsap.registerPlugin(ScrollTrigger, SplitText);

  // smooth scroll
  let lenis;
  if (!reduce) {
    lenis = new Lenis({ lerp: 0.1 });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    document.querySelectorAll('a[href^="#"]').forEach((a) =>
      a.addEventListener("click", (e) => {
        const id = a.getAttribute("href");
        if (id.length < 2) return;
        e.preventDefault();
        lenis.scrollTo(id, { offset: -24 });
      }),
    );
  }

  // hero shader
  const heroGL = (() => {
    const canvas = document.getElementById("hero-canvas");
    const gl = canvas.getContext("webgl", {
      antialias: false,
      powerPreference: "high-performance",
    });
    if (!gl) {
      canvas.classList.add("is-fallback");
      return null;
    }
    const sh = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        console.warn(gl.getShaderInfoLog(s));
        return null;
      }
      return s;
    };
    const vs = sh(gl.VERTEX_SHADER, "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}");
    const fs = sh(gl.FRAGMENT_SHADER, FRAG_BLOB);
    if (!vs || !fs) {
      canvas.classList.add("is-fallback");
      return null;
    }
    const pr = gl.createProgram();
    gl.attachShader(pr, vs);
    gl.attachShader(pr, fs);
    gl.linkProgram(pr);
    gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const u = (n) => gl.getUniformLocation(pr, n);
    const U = { res: u("uRes"), time: u("uTime"), mouse: u("uMouse"), scroll: u("uScroll") };
    const s = {
      mx: 0,
      my: 0,
      tx: 0,
      ty: 0,
      scroll: 0,
      raf: 0,
      visible: true,
      t0: performance.now(),
    };
    const size = () => {
      const dpr = Math.min(devicePixelRatio || 1, innerWidth < 700 ? 1 : 1.5),
        b = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.round(b.width * dpr));
      canvas.height = Math.max(1, Math.round(b.height * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    new ResizeObserver(size).observe(canvas);
    size();
    addEventListener(
      "pointermove",
      (e) => {
        s.tx = (e.clientX / innerWidth) * 2 - 1;
        s.ty = -((e.clientY / innerHeight) * 2 - 1);
      },
      { passive: true },
    );
    const frame = (now) => {
      s.mx += (s.tx - s.mx) * 0.05;
      s.my += (s.ty - s.my) * 0.05;
      gl.uniform2f(U.res, canvas.width, canvas.height);
      gl.uniform1f(U.time, (now - s.t0) / 1000);
      gl.uniform2f(U.mouse, s.mx, s.my);
      gl.uniform1f(U.scroll, s.scroll);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      s.raf = s.visible && !document.hidden && !reduce ? requestAnimationFrame(frame) : 0;
    };
    s.kick = () => {
      if (!s.raf && s.visible && !document.hidden && !reduce) s.raf = requestAnimationFrame(frame);
    };
    new IntersectionObserver(([e]) => {
      s.visible = e.isIntersecting;
      s.kick();
    }).observe(canvas);
    document.addEventListener("visibilitychange", s.kick);
    if (reduce) frame(s.t0 + 3000);
    else s.kick();
    return s;
  })();

  // bento live bits
  const nodes = document.getElementById("nodes");
  for (let i = 0; i < 70; i++) nodes.appendChild(document.createElement("i"));
  const cells = [...nodes.children];
  const blink = () => {
    cells.forEach((c) => c.classList.toggle("on", Math.random() < 0.22));
  };
  blink();
  if (!reduce) setInterval(blink, 900);

  const term = document.getElementById("term");
  const lines = [
    "$ kiln render scene.blend --budget 20",
    "→ packing 214 assets … done",
    "→ 16× L40S in eu-west, us-east",
    "→ frame 1240/1240 ✓  38s  $4.12",
    "<b>✓ delivered to s3://studio/tidal</b>",
  ];
  const full = lines.join("\n");
  if (reduce) term.innerHTML = full;
  else {
    let typed = false;
    ScrollTrigger.create({
      trigger: term,
      start: "top 85%",
      once: true,
      onEnter: () => {
        if (typed) return;
        typed = true;
        const plain = full.replace(/<\/?b>/g, "");
        let i = 0;
        const tick = () => {
          i += 2;
          term.innerHTML =
            plain
              .slice(0, i)
              .replace(
                "✓ delivered to s3://studio/tidal",
                "<b>✓ delivered to s3://studio/tidal</b>",
              ) + '<span class="caret"></span>';
          if (i < plain.length) setTimeout(tick, 28);
        };
        tick();
      },
    });
  }

  // contact sheet tiles
  const sheet = document.getElementById("sheet"),
    sheetCount = document.getElementById("sheet-count");
  const tiles = Array.from({ length: 48 }, (_, i) => {
    const t = document.createElement("div");
    t.className = "frame";
    const x = 20 + ((i * 37) % 60),
      y = 25 + ((i * 53) % 50),
      hue = i % 3;
    t.dataset.bg = `radial-gradient(circle at ${x}% ${y}%, ${hue ? "rgba(215,255,94,.75)" : "rgba(124,156,255,.8)"}, transparent 55%), linear-gradient(${(i * 29) % 180}deg, #1b1f10, #0e1120)`;
    sheet.appendChild(t);
    return t;
  });
  const landTile = (t, i) => {
    t.style.background = t.dataset.bg;
    sheetCount.textContent = `${i + 1} / 48 frames`;
  };
  if (reduce) tiles.forEach(landTile);

  // animated beams
  const beamTweens = [];
  const drawBeams = () => {
    const wrap = document.getElementById("integr"),
      svg = wrap.querySelector(".beams"),
      hub = wrap.querySelector("[data-hub]");
    beamTweens.forEach((t) => t.kill());
    beamTweens.length = 0;
    svg.innerHTML = "";
    if (getComputedStyle(svg).display === "none") return;
    const r = svg.getBoundingClientRect(),
      H = hub.getBoundingClientRect();
    svg.setAttribute("viewBox", `0 0 ${r.width} ${r.height}`);
    wrap.querySelectorAll(".node").forEach((n, i) => {
      const N = n.getBoundingClientRect(),
        left = N.left < H.left;
      const x1 = (left ? N.right : N.left) - r.left,
        y1 = N.top + N.height / 2 - r.top;
      const x2 = (left ? H.left : H.right) - r.left,
        y2 = H.top + H.height / 2 - r.top;
      const cx = (x1 + x2) / 2,
        d = `M${x1},${y1} C${cx},${y1} ${cx},${y2} ${x2},${y2}`;
      const mk = (cls) => {
        const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
        p.setAttribute("d", d);
        p.setAttribute("class", cls);
        svg.appendChild(p);
        return p;
      };
      mk("beam-base");
      const g = mk("beam-glow"),
        L = g.getTotalLength();
      if (reduce) {
        g.style.opacity = 0.5;
        return;
      }
      gsap.set(g, { strokeDasharray: `${L * 0.22} ${L * 2}` });
      beamTweens.push(
        gsap.fromTo(
          g,
          { strokeDashoffset: left ? L * 0.22 : -L },
          {
            strokeDashoffset: left ? -L : L * 0.22,
            duration: 2.2,
            ease: "power1.inOut",
            repeat: -1,
            repeatDelay: 0.4,
            delay: i * 0.35,
          },
        ),
      );
    });
  };
  drawBeams();
  let beamTimer;
  addEventListener("resize", () => {
    clearTimeout(beamTimer);
    beamTimer = setTimeout(drawBeams, 150);
  });

  // spotlight cards
  document.querySelectorAll(".card").forEach((c) =>
    c.addEventListener("pointermove", (e) => {
      const r = c.getBoundingClientRect();
      c.style.setProperty("--mx", e.clientX - r.left + "px");
      c.style.setProperty("--my", e.clientY - r.top + "px");
    }),
  );

  // FAQ height animation
  document.querySelectorAll(".faq__list details").forEach((d) => {
    const ans = d.querySelector(".ans");
    d.querySelector("summary").addEventListener("click", (e) => {
      if (reduce) return;
      e.preventDefault();
      if (d.open)
        gsap.to(ans, {
          height: 0,
          duration: 0.45,
          ease: "power3.inOut",
          onComplete: () => {
            d.open = false;
            gsap.set(ans, { clearProps: "height" });
            ScrollTrigger.refresh();
          },
        });
      else {
        d.open = true;
        gsap.from(ans, {
          height: 0,
          duration: 0.55,
          ease: "expo.out",
          onComplete: () => ScrollTrigger.refresh(),
        });
      }
    });
  });

  // motion
  const mm = gsap.matchMedia();
  mm.add(
    { motion: "(prefers-reduced-motion: no-preference)", desktop: "(min-width: 901px)" },
    (ctx) => {
      const { motion, desktop } = ctx.conditions;
      if (!motion) {
        gsap.set("[data-reveal]", { opacity: 1 });
        tiles.forEach(landTile);
        document
          .querySelectorAll(".bar__fill")
          .forEach((b) => gsap.set(b, { scaleX: b.dataset.w }));
        document
          .querySelectorAll("[data-count]")
          .forEach(
            (el) =>
              (el.textContent = new Intl.NumberFormat("en", {
                maximumFractionDigits: el.dataset.decimals | 0,
              }).format(el.dataset.count)),
          );
        return;
      }

      const intro = gsap.timeline({ defaults: { ease: "expo.out" } });
      SplitText.create(".hero__title", {
        type: "chars,words,lines",
        mask: "lines",
        autoSplit: true,
        onSplit(self) {
          return gsap.from(self.chars, {
            yPercent: 115,
            rotate: 8,
            duration: 1.2,
            ease: "expo.out",
            stagger: 0.028,
            delay: 0.15,
          });
        },
      });
      intro
        .from("#hero-canvas", { opacity: 0, scale: 1.12, duration: 2, ease: "power2.out" }, 0)
        .from(
          "[data-hero-fade]",
          {
            y: 24,
            opacity: 0,
            filter: "blur(10px)",
            duration: 1,
            stagger: 0.08,
            clearProps: "filter",
          },
          0.55,
        )
        .from(".chip", { y: 30, opacity: 0, scale: 0.9, duration: 1, stagger: 0.12 }, 0.9);

      gsap.utils
        .toArray(".chip")
        .forEach((c, i) =>
          gsap.to(c, {
            yPercent: i ? 14 : -14,
            duration: 3.4 + i,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
          }),
        );
      const chipMovers = gsap.utils
        .toArray("[data-depth]")
        .map((el) => ({
          el,
          d: +el.dataset.depth,
          x: gsap.quickTo(el, "x", { duration: 1, ease: "power3" }),
          y: gsap.quickTo(el, "y", { duration: 1, ease: "power3" }),
        }));
      const onMove = (e) => {
        const nx = e.clientX / innerWidth - 0.5,
          ny = e.clientY / innerHeight - 0.5;
        chipMovers.forEach((m) => {
          m.x(nx * m.d * 40);
          m.y(ny * m.d * 40);
        });
      };
      addEventListener("pointermove", onMove);

      ScrollTrigger.create({
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: true,
        onUpdate: (self) => {
          if (heroGL) heroGL.scroll = self.progress;
        },
      });
      gsap.to(".hero__grid", {
        yPercent: -18,
        opacity: 0.2,
        ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
      });

      const nav = document.querySelector(".nav");
      ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => {
          nav.classList.toggle("is-compact", self.scroll() > 80);
          nav.classList.toggle("is-hidden", self.direction === 1 && self.scroll() > 600);
        },
      });

      document.querySelectorAll("[data-magnetic]").forEach((el) => {
        const x = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3" }),
          y = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3" });
        el.addEventListener("pointermove", (e) => {
          const r = el.getBoundingClientRect();
          x((e.clientX - r.left - r.width / 2) * 0.3);
          y((e.clientY - r.top - r.height / 2) * 0.35);
        });
        el.addEventListener("pointerleave", () => {
          x(0);
          y(0);
        });
      });

      document.querySelectorAll(".marquee__track").forEach((track) => {
        [...track.children].forEach((n) => {
          const c = n.cloneNode(true);
          c.setAttribute("aria-hidden", "true");
          track.appendChild(c);
        });
        const t = gsap.to(track, { xPercent: -50, duration: 36, ease: "none", repeat: -1 });
        track.addEventListener("mouseenter", () => gsap.to(t, { timeScale: 0.15, duration: 0.6 }));
        track.addEventListener("mouseleave", () => gsap.to(t, { timeScale: 1, duration: 0.6 }));
        ScrollTrigger.create({
          onUpdate: (self) => {
            const v = gsap.utils.clamp(-3, 3, self.getVelocity() / 600);
            gsap.to(t, { timeScale: 1 + Math.abs(v), duration: 0.3, overwrite: true });
          },
        });
      });

      SplitText.create(".manifesto", {
        type: "words",
        onSplit: (s) =>
          gsap.fromTo(
            s.words,
            { opacity: 0.14 },
            {
              opacity: 1,
              stagger: 0.1,
              ease: "none",
              scrollTrigger: {
                trigger: ".manifesto",
                start: "top 80%",
                end: "bottom 40%",
                scrub: true,
              },
            },
          ),
      });

      gsap.utils
        .toArray(".blur-in")
        .forEach((el) =>
          SplitText.create(el, {
            type: "words",
            onSplit: (s) =>
              gsap.from(s.words, {
                opacity: 0,
                y: 14,
                filter: "blur(10px)",
                duration: 0.8,
                ease: "power3.out",
                stagger: 0.03,
                scrollTrigger: { trigger: el, start: "top 88%" },
              }),
          }),
        );

      gsap.fromTo(
        ".device",
        { rotateX: 24, scale: 1.04, transformPerspective: 1200 },
        {
          rotateX: 0,
          scale: 1,
          ease: "none",
          scrollTrigger: { trigger: ".device", start: "top 95%", end: "top 25%", scrub: true },
        },
      );
      gsap.set(tiles, { opacity: 0.35 });
      ScrollTrigger.create({
        trigger: sheet,
        start: "top 70%",
        once: true,
        onEnter: () =>
          tiles.forEach((t, i) =>
            gsap.to(t, {
              opacity: 1,
              duration: 0.4,
              delay: i * 0.045 + Math.random() * 0.2,
              onStart: () => landTile(t, i),
            }),
          ),
      });
      const words = gsap.utils.toArray(".rotate-word");
      const rot = gsap.timeline({ repeat: -1 });
      words.forEach((w, i) => {
        const next = words[(i + 1) % words.length];
        rot
          .to(
            w,
            { yPercent: -100, opacity: 0, filter: "blur(6px)", duration: 0.5, ease: "power3.in" },
            "+=1.8",
          )
          .fromTo(
            next,
            { yPercent: 100, opacity: 0, filter: "blur(6px)" },
            { yPercent: 0, opacity: 1, filter: "blur(0px)", duration: 0.6, ease: "power3.out" },
            "<0.1",
          );
      });

      document.querySelectorAll("[data-tilt]").forEach((el) => {
        gsap.set(el, { transformPerspective: 900 });
        const rx = gsap.quickTo(el, "rotateX", { duration: 0.6, ease: "power3" }),
          ry = gsap.quickTo(el, "rotateY", { duration: 0.6, ease: "power3" });
        el.addEventListener("pointermove", (e) => {
          const r = el.getBoundingClientRect();
          ry(((e.clientX - r.left) / r.width - 0.5) * 10);
          rx(-((e.clientY - r.top) / r.height - 0.5) * 10);
        });
        el.addEventListener("pointerleave", () => {
          rx(0);
          ry(0);
        });
      });

      gsap.utils.toArray(".qtrack").forEach((track, i) => {
        [...track.children].forEach((n) => {
          const c = n.cloneNode(true);
          c.setAttribute("aria-hidden", "true");
          track.appendChild(c);
        });
        const t =
          i === 1
            ? gsap.fromTo(
                track,
                { yPercent: -50 },
                { yPercent: 0, duration: 46, ease: "none", repeat: -1 },
              )
            : gsap.to(track, { yPercent: -50, duration: 38 + i * 10, ease: "none", repeat: -1 });
        track.addEventListener("mouseenter", () => gsap.to(t, { timeScale: 0.1, duration: 0.5 }));
        track.addEventListener("mouseleave", () => gsap.to(t, { timeScale: 1, duration: 0.5 }));
      });

      gsap.utils
        .toArray("[data-split]")
        .forEach((el) =>
          SplitText.create(el, {
            type: "lines",
            mask: "lines",
            autoSplit: true,
            onSplit: (s) =>
              gsap.from(s.lines, {
                yPercent: 105,
                duration: 1,
                ease: "power4.out",
                stagger: 0.09,
                scrollTrigger: { trigger: el, start: "top 86%" },
              }),
          }),
        );

      gsap.set("[data-reveal]", { y: 48, opacity: 0 });
      ScrollTrigger.batch("[data-reveal]", {
        start: "top 90%",
        onEnter: (els) =>
          gsap.to(els, {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out",
            stagger: 0.1,
            overwrite: true,
          }),
      });

      document
        .querySelectorAll(".bar__fill")
        .forEach((b, i) =>
          gsap.to(b, {
            scaleX: b.dataset.w,
            duration: 1.6,
            ease: "expo.out",
            delay: i * 0.1,
            scrollTrigger: { trigger: b.closest(".card"), start: "top 80%" },
          }),
        );
      const line = document.querySelector(".chart .line");
      const len = line.getTotalLength();
      gsap.fromTo(
        line,
        { strokeDasharray: len, strokeDashoffset: len },
        {
          strokeDashoffset: 0,
          duration: 1.8,
          ease: "power2.inOut",
          scrollTrigger: { trigger: line, start: "top 85%" },
        },
      );
      gsap.from(".chart .area", {
        opacity: 0,
        duration: 1.2,
        delay: 0.6,
        scrollTrigger: { trigger: line, start: "top 85%" },
      });

      if (desktop) {
        const steps = gsap.utils.toArray(".step");
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: ".steps",
            start: "top top",
            end: () => "+=" + steps.length * 80 + "%",
            scrub: 0.7,
            pin: true,
            anticipatePin: 1,
          },
        });
        steps.forEach((s, i) => {
          if (!i) return;
          const at = i - 0.45;
          tl.fromTo(
            s,
            { yPercent: 40, opacity: 0, rotateX: -12 },
            { yPercent: 0, opacity: 1, rotateX: 0, duration: 0.45 },
            at,
          ).to(steps[i - 1], { scale: 0.92, opacity: 0, filter: "blur(6px)", duration: 0.45 }, at);
        });
        tl.to({}, { duration: 0.45 }); // final hold
        tl.fromTo(
          ".steps__progress i",
          { scaleX: 0 },
          { scaleX: 1, ease: "none", duration: tl.duration() },
          0,
        );
        gsap.set(".steps__stack", { perspective: 1200 });
      } else {
        gsap.set(".steps__progress i", { scaleX: 1 });
      }

      gsap.utils.toArray("[data-count]").forEach((el) => {
        const end = parseFloat(el.dataset.count),
          o = { v: 0 },
          fmt = new Intl.NumberFormat("en", {
            minimumFractionDigits: el.dataset.decimals | 0,
            maximumFractionDigits: el.dataset.decimals | 0,
          });
        gsap.to(o, {
          v: end,
          duration: 2,
          ease: "power2.out",
          onUpdate: () => (el.textContent = fmt.format(o.v)),
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
        });
      });

      const track = document.querySelector(".h-track");
      const dist = () => Math.max(0, track.scrollWidth - innerWidth);
      const hTween = gsap.to(track, {
        x: () => -dist(),
        ease: "none",
        scrollTrigger: {
          trigger: ".h-section",
          start: "top top",
          end: () => "+=" + dist(),
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
      gsap.utils
        .toArray(".h-card__art")
        .forEach((art) =>
          gsap.fromTo(
            art,
            { xPercent: -8 },
            {
              xPercent: 8,
              ease: "none",
              scrollTrigger: {
                trigger: art.parentElement,
                containerAnimation: hTween,
                start: "left right",
                end: "right left",
                scrub: true,
              },
            },
          ),
        );

      SplitText.create(".wordmark", {
        type: "chars",
        onSplit: (s) =>
          gsap.from(s.chars, {
            yPercent: 100,
            duration: 1.2,
            ease: "expo.out",
            stagger: 0.06,
            scrollTrigger: { trigger: ".footer", start: "top 60%" },
          }),
      });

      return () => removeEventListener("pointermove", onMove);
    },
  );

  document.fonts && document.fonts.ready.then(() => ScrollTrigger.refresh());
  window.__goated = { lenis, heroGL };
})();
