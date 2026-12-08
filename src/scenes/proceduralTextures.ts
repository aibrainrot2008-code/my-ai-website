import * as THREE from 'three';

const textureCache = new Map<string, THREE.CanvasTexture>();

function makeCanvas(size = 512): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  return [canvas, ctx];
}

function finalizeColorTexture(canvas: HTMLCanvasElement, repeatX = 3, repeatY = 3): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

export function getOakFloorTexture(): THREE.CanvasTexture {
  const key = 'oak-floor';
  if (textureCache.has(key)) return textureCache.get(key)!;
  const [canvas, ctx] = makeCanvas(512);
  ctx.fillStyle = '#B89772';
  ctx.fillRect(0, 0, 512, 512);

  const planks = 6;
  const plankH = 512 / planks;
  for (let i = 0; i < planks; i++) {
    const y = i * plankH;
    const toneShift = ((i * 37) % 18) - 9;
    ctx.fillStyle = `rgb(${182 + toneShift}, ${149 + toneShift}, ${112 + toneShift})`;
    ctx.fillRect(0, y, 512, plankH - 2);

    // Subtle wood grain fibers
    ctx.strokeStyle = 'rgba(92, 66, 42, 0.14)';
    ctx.lineWidth = 1;
    for (let g = 0; g < 18; g++) {
      const gy = y + 4 + (g * (plankH - 8)) / 18;
      ctx.beginPath();
      ctx.moveTo(0, gy);
      ctx.bezierCurveTo(170, gy + Math.sin(g + i) * 3, 340, gy - Math.cos(g) * 3, 512, gy);
      ctx.stroke();
    }
    // Plank seam
    ctx.fillStyle = 'rgba(58, 42, 28, 0.35)';
    ctx.fillRect(0, y + plankH - 2, 512, 2);
    const jointX = ((i * 193 + 90) % 420) + 40;
    ctx.fillRect(jointX, y, 2, plankH);
  }

  const tex = finalizeColorTexture(canvas, 3, 3);
  textureCache.set(key, tex);
  return tex;
}

export function getTravertineTexture(): THREE.CanvasTexture {
  const key = 'travertine';
  if (textureCache.has(key)) return textureCache.get(key)!;
  const [canvas, ctx] = makeCanvas(512);
  ctx.fillStyle = '#DDD0BE';
  ctx.fillRect(0, 0, 512, 512);

  // Horizontal sedimentary travertine veining
  for (let i = 0; i < 95; i++) {
    const y = (i * 512) / 95;
    const alpha = 0.05 + ((i * 13) % 10) * 0.012;
    ctx.fillStyle = i % 3 === 0 ? `rgba(170, 152, 128, ${alpha})` : `rgba(244, 238, 228, ${alpha})`;
    ctx.fillRect(0, y, 512, 2 + (i % 4));
  }

  // Subtle tile joints
  ctx.strokeStyle = 'rgba(110, 96, 80, 0.18)';
  ctx.lineWidth = 2;
  ctx.strokeRect(1, 1, 254, 254);
  ctx.strokeRect(256, 1, 255, 254);
  ctx.strokeRect(1, 256, 254, 255);
  ctx.strokeRect(256, 256, 255, 255);

  const tex = finalizeColorTexture(canvas, 3, 3);
  textureCache.set(key, tex);
  return tex;
}

export function getTerrazzoTexture(): THREE.CanvasTexture {
  const key = 'terrazzo';
  if (textureCache.has(key)) return textureCache.get(key)!;
  const [canvas, ctx] = makeCanvas(512);
  ctx.fillStyle = '#D2C8B9';
  ctx.fillRect(0, 0, 512, 512);

  const chipColors = ['#8F8475', '#B9AC99', '#6B705C', '#EFE9DF', '#52463B', '#B08D57'];
  for (let i = 0; i < 420; i++) {
    const x = (i * 73) % 512;
    const y = ((i * 139 + (i % 7) * 29) % 512);
    const r = 2 + (i % 7);
    ctx.fillStyle = chipColors[i % chipColors.length];
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + r * 1.4, y + r * 0.4);
    ctx.lineTo(x + r * 0.7, y + r * 1.3);
    ctx.closePath();
    ctx.fill();
  }

  const tex = finalizeColorTexture(canvas, 3, 3);
  textureCache.set(key, tex);
  return tex;
}

export function getConcreteTexture(): THREE.CanvasTexture {
  const key = 'concrete';
  if (textureCache.has(key)) return textureCache.get(key)!;
  const [canvas, ctx] = makeCanvas(512);
  ctx.fillStyle = '#A8A198';
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 600; i++) {
    const x = (i * 97) % 512;
    const y = (i * 151) % 512;
    const rad = 12 + (i % 28);
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,250,242,0.03)' : 'rgba(58,50,42,0.035)';
    ctx.beginPath();
    ctx.arc(x, y, rad, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = finalizeColorTexture(canvas, 2, 2);
  textureCache.set(key, tex);
  return tex;
}

export function getBoucleTexture(): THREE.CanvasTexture {
  const key = 'boucle';
  if (textureCache.has(key)) return textureCache.get(key)!;
  const [canvas, ctx] = makeCanvas(256);
  ctx.fillStyle = '#EAE4DA';
  ctx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 4) {
    for (let x = 0; x < 256; x += 4) {
      const shade = 216 + ((x * 11 + y * 17) % 28);
      ctx.fillStyle = `rgb(${shade}, ${shade - 5}, ${shade - 12})`;
      ctx.fillRect(x, y, 3, 3);
    }
  }
  const tex = finalizeColorTexture(canvas, 5, 5);
  textureCache.set(key, tex);
  return tex;
}

export function getCanvasArtTexture(): THREE.CanvasTexture {
  const key = 'canvas-art';
  if (textureCache.has(key)) return textureCache.get(key)!;
  const [canvas, ctx] = makeCanvas(512);
  ctx.fillStyle = '#EDE6DB';
  ctx.fillRect(0, 0, 512, 512);

  // Warm minimalist sculptural geometry composition
  ctx.fillStyle = '#D5C6B1';
  ctx.beginPath();
  ctx.arc(210, 260, 145, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#2A211B';
  ctx.beginPath();
  ctx.moveTo(270, 110);
  ctx.bezierCurveTo(380, 140, 410, 320, 300, 405);
  ctx.bezierCurveTo(230, 380, 210, 220, 270, 110);
  ctx.fill();

  ctx.strokeStyle = '#B08D57';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(280, 260, 170, Math.PI * 0.15, Math.PI * 1.15);
  ctx.stroke();

  const tex = finalizeColorTexture(canvas, 1, 1);
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  textureCache.set(key, tex);
  return tex;
}

export function getFloorTextureById(
  id: 'oak' | 'marble' | 'travertine' | 'terrazzo' | 'concrete',
): THREE.CanvasTexture {
  switch (id) {
    case 'oak':
      return getOakFloorTexture();
    case 'marble':
    case 'travertine':
      return getTravertineTexture();
    case 'terrazzo':
      return getTerrazzoTexture();
    case 'concrete':
      return getConcreteTexture();
  }
}
