import Matter from 'matter-js';

const { Engine, Bodies, Body, Composite, Constraint, Mouse, MouseConstraint, Events, Query } = Matter;

const LETTERS = 'SIAVASH'.split('');
const FARSI_TEXT = 'سیاوش';

// Physics tuning
const SPRING_STIFFNESS = 0.005;
const SPRING_DAMPING = 0.05;
const DRAG_SPRING_STIFFNESS = 0.0005; // reduced while dragging
const RESTITUTION = 0.6;
const FRICTION_AIR = 0.04;
const FRICTION_AIR_MOBILE = 0.06;
const SPRING_STIFFNESS_MOBILE = 0.008;
const MAX_DELTA = 50;

export function initHeroToy() {
  const section = document.getElementById('hero');
  const canvas = document.getElementById('hero-canvas');
  if (!section || !canvas) return;

  // Reduced motion — show static fallback, no physics
  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (motionQuery.matches) {
    section.classList.add('hero--active', 'hero--reduced');
    return;
  }

  // Wait for fonts before measuring letters
  document.fonts.ready.then(() => {
    const toy = setup(section, canvas);
    if (!toy) return;

    // Handle reduced motion toggle mid-session
    motionQuery.addEventListener('change', (e) => {
      if (e.matches) {
        toy.destroy();
        section.classList.add('hero--reduced');
      }
    });
  });
}

function setup(section, canvas) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  // Activate hero first so canvas is display:block and measurable
  section.classList.add('hero--active');

  const isMobile = window.innerWidth < 768;

  // Size canvas for HiDPI
  let dims = sizeCanvas(canvas, ctx);

  // Read CSS custom properties once
  const styles = readStyles();

  // Create engine with zero gravity
  const engine = Engine.create({ gravity: { x: 0, y: 0 } });

  // Create letter bodies and spring constraints
  let letterData = createLetterBodies(ctx, engine, dims, styles, isMobile);

  // Set up mouse/touch interaction
  const { mouseConstraint, cleanup: cleanupMouse } = setupInteraction(canvas, engine, letterData);

  // Adjust spring stiffness during drag
  setupDragFeel(mouseConstraint, letterData);

  // Handle touch passthrough for scrolling on mobile
  setupTouchPassthrough(canvas, letterData);

  // Start render loop
  const loop = startLoop(engine, () => {
    render(ctx, dims.width, dims.height, letterData, styles);
  });

  // Resize handling
  let resizeTimer;
  function onResize() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      dims = sizeCanvas(canvas, ctx);
      const newMobile = window.innerWidth < 768;
      letterData = rebuildPositions(ctx, engine, letterData, dims, styles, newMobile);
    }, 250);
  }
  window.addEventListener('resize', onResize);

  return {
    destroy() {
      loop.stop();
      window.removeEventListener('resize', onResize);
      cleanupMouse();
      Engine.clear(engine);
    }
  };
}

// --- Canvas sizing ---

function sizeCanvas(canvas, ctx) {
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  canvas.width = rect.width * dpr;
  canvas.height = rect.height * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { width: rect.width, height: rect.height };
}

// --- Style reading ---

function readStyles() {
  const root = getComputedStyle(document.documentElement);
  return {
    toyFill: root.getPropertyValue('--toy-fill').trim() || '#1C1917',
    toyShadow: root.getPropertyValue('--toy-shadow').trim() || 'rgba(28,25,23,0.07)',
    farsiColor: 'rgba(28, 25, 23, 0.04)',
  };
}

// --- Letter body creation ---

function computeFontSize(canvasWidth) {
  // Match --text-hero: clamp(3rem, 2rem + 5vw, 8rem)
  const vw = canvasWidth / 100;
  const computed = 32 + 5 * vw;
  return Math.max(48, Math.min(computed, 128));
}

function measureLetter(ctx, letter, fontSize) {
  ctx.font = `700 ${fontSize}px 'Space Grotesk', sans-serif`;
  const metrics = ctx.measureText(letter);
  const width = metrics.actualBoundingBoxLeft + metrics.actualBoundingBoxRight;
  const height = metrics.actualBoundingBoxAscent + metrics.actualBoundingBoxDescent;
  return { width: width + 8, height: height + 8 }; // padding for collision
}

function createLetterBodies(ctx, engine, dims, styles, isMobile) {
  const fontSize = computeFontSize(dims.width);
  const letterSpacing = fontSize * 0.78;
  const totalWidth = LETTERS.length * letterSpacing;
  const startX = (dims.width - totalWidth) / 2 + letterSpacing / 2;
  const centerY = dims.height * 0.42;

  const airFriction = isMobile ? FRICTION_AIR_MOBILE : FRICTION_AIR;
  const springStiff = isMobile ? SPRING_STIFFNESS_MOBILE : SPRING_STIFFNESS;

  const bodies = [];
  const constraints = [];
  const homePositions = [];

  LETTERS.forEach((letter, i) => {
    const x = startX + i * letterSpacing;
    const y = centerY;
    const size = measureLetter(ctx, letter, fontSize);

    const body = Bodies.rectangle(x, y, size.width, size.height, {
      restitution: RESTITUTION,
      friction: 0.1,
      frictionAir: airFriction,
      chamfer: { radius: 4 },
      label: `${letter}${i}`,
    });

    // Store render data on body
    body.letterChar = letter;
    body.letterFontSize = fontSize;

    const constraint = Constraint.create({
      pointA: { x, y },
      bodyB: body,
      pointB: { x: 0, y: 0 },
      stiffness: springStiff,
      damping: SPRING_DAMPING,
      length: 0,
    });

    bodies.push(body);
    constraints.push(constraint);
    homePositions.push({ x, y });
  });

  Composite.add(engine.world, [...bodies, ...constraints]);

  return { bodies, constraints, homePositions, fontSize };
}

// --- Rebuild on resize ---

function rebuildPositions(ctx, engine, letterData, dims, styles, isMobile) {
  const fontSize = computeFontSize(dims.width);
  const letterSpacing = fontSize * 0.78;
  const totalWidth = LETTERS.length * letterSpacing;
  const startX = (dims.width - totalWidth) / 2 + letterSpacing / 2;
  const centerY = dims.height * 0.42;

  const airFriction = isMobile ? FRICTION_AIR_MOBILE : FRICTION_AIR;
  const springStiff = isMobile ? SPRING_STIFFNESS_MOBILE : SPRING_STIFFNESS;

  letterData.bodies.forEach((body, i) => {
    const x = startX + i * letterSpacing;
    const y = centerY;

    // Update body position and size
    Body.setPosition(body, { x, y });
    Body.setVelocity(body, { x: 0, y: 0 });
    Body.setAngularVelocity(body, 0);
    Body.setAngle(body, 0);
    body.frictionAir = airFriction;
    body.letterFontSize = fontSize;

    // Update constraint anchor
    letterData.constraints[i].pointA.x = x;
    letterData.constraints[i].pointA.y = y;
    letterData.constraints[i].stiffness = springStiff;

    // Update home position
    letterData.homePositions[i] = { x, y };
  });

  letterData.fontSize = fontSize;
  return letterData;
}

// --- Mouse/touch interaction ---

function setupInteraction(canvas, engine, letterData) {
  const mouse = Mouse.create(canvas);
  mouse.pixelRatio = window.devicePixelRatio || 1;

  // Remove Matter.js default wheel listener — it calls preventDefault() and blocks page scrolling
  canvas.removeEventListener('wheel', mouse.mousewheel);

  const mouseConstraint = MouseConstraint.create(engine, {
    mouse,
    constraint: {
      stiffness: 0.2,
      render: { visible: false },
    },
  });

  Composite.add(engine.world, mouseConstraint);

  return {
    mouseConstraint,
    cleanup() {
      Composite.remove(engine.world, mouseConstraint);
    },
  };
}

// --- Drag feel: reduce spring while dragging ---

function setupDragFeel(mouseConstraint, letterData) {
  let draggedBodyIndex = -1;
  const isMobile = window.innerWidth < 768;
  const baseStiffness = isMobile ? SPRING_STIFFNESS_MOBILE : SPRING_STIFFNESS;

  Events.on(mouseConstraint, 'startdrag', (e) => {
    const idx = letterData.bodies.indexOf(e.body);
    if (idx !== -1) {
      draggedBodyIndex = idx;
      letterData.constraints[idx].stiffness = DRAG_SPRING_STIFFNESS;
    }
  });

  Events.on(mouseConstraint, 'enddrag', () => {
    if (draggedBodyIndex !== -1) {
      letterData.constraints[draggedBodyIndex].stiffness = baseStiffness;
      draggedBodyIndex = -1;
    }
  });
}

// --- Touch passthrough for scrolling ---

function setupTouchPassthrough(canvas, letterData) {
  canvas.addEventListener('touchstart', (e) => {
    if (e.touches.length !== 1) return;

    const touch = e.touches[0];
    const rect = canvas.getBoundingClientRect();
    const x = touch.clientX - rect.left;
    const y = touch.clientY - rect.top;

    // Check if touch is near any letter body
    const hitBodies = Query.point(letterData.bodies, { x, y });
    if (hitBodies.length === 0) {
      // Not touching a letter — allow scroll
      return;
    }

    // Touching a letter — prevent scroll so drag works
    e.preventDefault();
  }, { passive: false });
}

// --- Render loop ---

function startLoop(engine, renderFn) {
  let lastTime = 0;
  let running = true;

  function tick(timestamp) {
    if (!running) return;

    const delta = lastTime ? timestamp - lastTime : 16.667;
    lastTime = timestamp;

    Engine.update(engine, Math.min(delta, MAX_DELTA));
    renderFn();

    requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);

  // Pause when tab not visible
  function onVisibility() {
    if (document.hidden) {
      running = false;
    } else {
      running = true;
      lastTime = 0;
      requestAnimationFrame(tick);
    }
  }
  document.addEventListener('visibilitychange', onVisibility);

  return {
    stop() {
      running = false;
      document.removeEventListener('visibilitychange', onVisibility);
    }
  };
}

// --- Custom canvas renderer ---

function render(ctx, width, height, letterData, styles) {
  ctx.clearRect(0, 0, width, height);

  // Farsi watermark (static, behind everything)
  drawFarsiWatermark(ctx, width, height);

  // Letter bodies
  letterData.bodies.forEach((body) => {
    ctx.save();
    ctx.translate(body.position.x, body.position.y);
    ctx.rotate(body.angle);

    ctx.font = `700 ${body.letterFontSize}px 'Space Grotesk', sans-serif`;
    ctx.fillStyle = styles.toyFill;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    ctx.shadowColor = styles.toyShadow;
    ctx.shadowOffsetX = 2;
    ctx.shadowOffsetY = 2;
    ctx.shadowBlur = 8;

    ctx.fillText(body.letterChar, 0, 0);
    ctx.restore();
  });
}

function drawFarsiWatermark(ctx, width, height) {
  const farsiSize = Math.max(80, Math.min(width * 0.35, 280));
  ctx.save();
  ctx.font = `400 ${farsiSize}px 'Vazirmatn', sans-serif`;
  ctx.fillStyle = 'rgba(28, 25, 23, 0.04)';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.direction = 'rtl';
  ctx.fillText(FARSI_TEXT, width * 0.52, height * 0.40);
  ctx.restore();
}
