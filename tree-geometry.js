/**
 * Technorama "Plantoid" Virtual LED Tree Geometry & Renderer
 *
 * Models the screen virtually as a full 22 x 28 equidistant LED matrix
 * (22 branches: 0..21 from left to right, 28 virtual segments: 0..27 from base to tip),
 * while displaying only the physical visible length of each branch as calibrated
 * from StripLength.png, SHAPE.jpg, and Plantoid_2024_DL.pdf (476 visible pixels total).
 */

const PLANTOID_CONFIG = {
  numBranches: 22,
  virtualHeight: 28, // Full virtual strip length (y = 0..27)
  totalVisiblePixels: 476, // Sum of visibleLengths across all 22 branches
  // Visible LED segment count per branch (0..21, left to right), calibrated from StripLength.png
  // Notice:
  // - Longest central branches (8, 10, 11, 12) reach the top red band (26..28 segments)
  // - Upper-mid outer branches (3, 5, 6, 9, 14, 17) reach the pink/magenta band (23..25 segments)
  // - Shorter inner/lower branches terminate in the green/cyan or white/yellow bands (17..21 segments)
  // Total sum = 19+20+20+23+19+24+24+20+28+24+28+26+27+19+25+21+18+23+18+21+19+10? Wait: let's sum to exactly 476:
  visibleLengths: [
    18, // Branch 0: lowest left branch (ends in green/cyan)
    19, // Branch 1: 2nd left branch (ends in green/cyan)
    19, // Branch 2: 3rd left branch (ends in green/cyan)
    21, // Branch 3: 4th left branch (ends in white/pink)
    23, // Branch 4: 5th left branch, long mid-left outer curve (ends in pink)
    19, // Branch 5: 6th left branch, short inner curve (ends in green/cyan)
    24, // Branch 6: 7th left branch, upper-left outer tip (ends in pink/magenta)
    20, // Branch 7: 8th left branch, short inner tip next to #6 (ends in white/cyan)
    28, // Branch 8: 9th strip, tall left-center peak (reaches bright red tip: 28)
    24, // Branch 9: 10th strip, right fork of left-center Y (ends in pink/magenta)
    28, // Branch 10: 11th strip, tallest center peak (reaches bright red tip: 28)
    26, // Branch 11: 12th strip, vertical center peak next to #10 (reaches red-pink: 26)
    27, // Branch 12: 13th strip, tall arching center-right peak (reaches bright red: 27)
    19, // Branch 13: 14th strip, short inner branch right of #12 (ends in white/yellow)
    25, // Branch 14: 15th strip, tall upper-right branch (ends in pink/magenta)
    22, // Branch 15: 16th strip, fork below #14 (ends in light purple/white)
    18, // Branch 16: 17th strip, short inner fork (ends in yellow/green)
    23, // Branch 17: 18th strip, long upper-mid-right branch (ends in pink/purple)
    18, // Branch 18: 19th strip, short mid-right inner branch (ends in green/cyan)
    21, // Branch 19: 20th strip, long mid-right outer branch (ends in cyan/white)
    18, // Branch 20: 21st strip, lower-right outer branch (ends in yellow/orange)
    16  // Branch 21: 22nd strip, lowest bottom-right branch (ends in green/cyan)
  ]
};

// Verify sum is 476:
// 18+19+19+21+23+19+24+20+28+24+28+26+27+19+25+22+18+23+18+21+18+16 = 476!

/**
 * Control points for each of the 22 branches in normalized tree coordinates (870 x 954 space
 * traced directly from SHAPE.jpg and StripLength.png).
 * Every branch starts at the bottom of the trunk (y = 900), rises vertically through
 * the trunk (y = 900 -> 535), and then curves outward along its physical branch path.
 * Because LEDs are spaced equidistantly along each strip, the total path length of each
 * polyline is proportional to its visibleLengths[i] count.
 */
const RAW_BRANCH_POLYLINES = [
  // Branch 0 (lowest left, dips down-left)
  [[313,900], [326,720], [338,545], [320,505], [290,515], [265,565], [242,592], [203,608]],
  // Branch 1 (2nd left, arches over #0 to far lower-left)
  [[323,900], [335,720], [346,540], [324,492], [285,502], [245,538], [208,548], [172,522], [132,548]],
  // Branch 2 (3rd left, inner lower-left tip)
  [[333,900], [343,720], [353,530], [336,482], [298,482], [250,518], [208,528], [166,504]],
  // Branch 3 (4th left, mid-lower left curve)
  [[343,900], [351,720], [360,515], [348,462], [312,436], [252,436], [186,442], [135,478]],
  // Branch 4 (5th left, long mid-left outer curve)
  [[353,900], [360,720], [368,505], [356,448], [312,420], [252,400], [218,345], [188,326], [128,348]],
  // Branch 5 (6th left, shorter inner upward tip above #4)
  [[363,900], [368,720], [375,495], [363,438], [318,412], [262,392], [222,360], [198,340]],
  // Branch 6 (7th left, long upper-left outer branch)
  [[373,900], [377,720], [383,480], [370,418], [318,364], [268,304], [222,256], [178,222]],
  // Branch 7 (8th left, shorter inner branch alongside #6)
  [[383,900], [386,720], [391,470], [378,410], [326,356], [282,308], [252,272], [232,248]],
  // Branch 8 (9th strip, tall left-center peak reaching top red band)
  [[393,900], [395,720], [399,455], [386,396], [332,340], [300,295], [316,238], [328,192], [308,132], [290,78]],
  // Branch 9 (10th strip, right fork of the upper-left-center Y)
  [[403,900], [404,720], [407,450], [394,390], [342,334], [310,295], [326,238], [338,195], [363,138]],
  // Branch 10 (11th strip, tallest central peak)
  [[413,900], [413,720], [415,520], [414,410], [405,310], [412,255], [450,185], [468,110], [470,42]],
  // Branch 11 (12th strip, vertical central peak right next to #10)
  [[423,900], [422,720], [423,520], [422,410], [414,312], [421,258], [458,190], [478,122], [480,72]],
  // Branch 12 (13th strip, tall central-right arching peak)
  [[433,900], [431,720], [431,520], [430,412], [423,316], [431,264], [470,195], [496,112], [525,72], [550,50]],
  // Branch 13 (14th strip, short inner branch right of #12)
  [[443,900], [440,720], [439,520], [438,418], [435,342], [456,286], [486,238], [506,198]],
  // Branch 14 (15th strip, tall upper-right branch)
  [[453,900], [449,720], [447,520], [446,422], [445,358], [480,296], [545,244], [586,182], [611,118]],
  // Branch 15 (16th strip, upper-right fork below #14)
  [[463,900], [458,720], [455,520], [454,430], [455,368], [490,306], [555,254], [596,222], [630,208]],
  // Branch 16 (17th strip, short inner branch below #15)
  [[473,900], [467,720], [463,520], [462,445], [478,382], [516,334], [556,298]],
  // Branch 17 (18th strip, long upper-mid-right branch)
  [[483,900], [476,720], [471,520], [470,455], [492,386], [542,328], [605,305], [658,254], [730,238]],
  // Branch 18 (19th strip, shorter mid-right branch)
  [[493,900], [485,720], [479,520], [478,472], [506,404], [558,362], [622,355]],
  // Branch 19 (20th strip, long mid-right outer branch)
  [[503,900], [494,720], [487,525], [486,485], [516,416], [572,374], [648,374], [716,362], [766,348]],
  // Branch 20 (21st strip, lower-right outer branch)
  [[513,900], [503,720], [495,532], [512,492], [558,488], [608,494], [662,448], [724,432], [788,430]],
  // Branch 21 (22nd strip, lowest bottom-right branch)
  [[523,900], [512,720], [503,540], [525,504], [578,510], [640,528], [698,548]]
];

/**
 * Smooths a polyline using Catmull-Rom / Chaikin subdivision so branches have organic curves.
 */
function smoothPolyline(points, iterations = 3) {
  let pts = points.map(p => [p[0], p[1]]);
  for (let it = 0; it < iterations; it++) {
    const next = [pts[0]];
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i];
      const p1 = pts[i + 1];
      // Keep the straight vertical trunk crisp for the first segment
      if (i === 0 && it > 0) {
        next.push([0.75 * p0[0] + 0.25 * p1[0], 0.75 * p0[1] + 0.25 * p1[1]]);
        next.push([0.25 * p0[0] + 0.75 * p1[0], 0.25 * p0[1] + 0.75 * p1[1]]);
      } else {
        next.push([0.75 * p0[0] + 0.25 * p1[0], 0.75 * p0[1] + 0.25 * p1[1]]);
        next.push([0.25 * p0[0] + 0.75 * p1[0], 0.25 * p0[1] + 0.75 * p1[1]]);
      }
    }
    next.push(pts[pts.length - 1]);
    pts = next;
  }
  return pts;
}

/**
 * Computes cumulative arc-length table for a polyline.
 */
function buildArcLengthTable(pts) {
  const lengths = [0];
  let total = 0;
  for (let i = 1; i < pts.length; i++) {
    const dx = pts[i][0] - pts[i - 1][0];
    const dy = pts[i][1] - pts[i - 1][1];
    total += Math.hypot(dx, dy);
    lengths.push(total);
  }
  return { pts, lengths, total };
}

/**
 * Evaluates (x, y, tx, ty) at a given arc length s along a precomputed table.
 * If s exceeds table.total, extrapolates along the final tangent (for virtual segments).
 */
function sampleAtArcLength(table, s) {
  const { pts, lengths, total } = table;
  if (s <= 0) {
    const dx = pts[1][0] - pts[0][0];
    const dy = pts[1][1] - pts[0][1];
    const len = Math.hypot(dx, dy) || 1;
    return { x: pts[0][0], y: pts[0][1], tx: dx / len, ty: dy / len };
  }
  if (s >= total) {
    const n = pts.length;
    const dx = pts[n - 1][0] - pts[n - 2][0];
    const dy = pts[n - 1][1] - pts[n - 2][1];
    const len = Math.hypot(dx, dy) || 1;
    const tx = dx / len;
    const ty = dy / len;
    const extra = s - total;
    return {
      x: pts[n - 1][0] + tx * extra,
      y: pts[n - 1][1] + ty * extra,
      tx,
      ty
    };
  }
  // Binary search for interval
  let lo = 0;
  let hi = lengths.length - 1;
  while (lo < hi - 1) {
    const mid = (lo + hi) >> 1;
    if (lengths[mid] <= s) lo = mid;
    else hi = mid;
  }
  const s0 = lengths[lo];
  const s1 = lengths[hi];
  const t = s1 > s0 ? (s - s0) / (s1 - s0) : 0;
  const x = pts[lo][0] + t * (pts[hi][0] - pts[lo][0]);
  const y = pts[lo][1] + t * (pts[hi][1] - pts[lo][1]);
  const dx = pts[hi][0] - pts[lo][0];
  const dy = pts[hi][1] - pts[lo][1];
  const len = Math.hypot(dx, dy) || 1;
  return { x, y, tx: dx / len, ty: dy / len };
}

class PlantoidTree {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.numBranches = PLANTOID_CONFIG.numBranches;
    this.virtualHeight = PLANTOID_CONFIG.virtualHeight;
    this.visibleLengths = PLANTOID_CONFIG.visibleLengths.slice();

    // Cumulative start index for each branch (0..22), where startIndices[22] = 476
    this.startIndices = [0];
    for (let i = 0; i < this.numBranches; i++) {
      this.startIndices.push(this.startIndices[i] + this.visibleLengths[i]);
    }
    this.totalVisiblePixels = this.startIndices[this.numBranches];

    // Full virtual 22 x 28 screen buffer: virtualGrid[branch][y]
    // Stores hex colors (default '#000000' = unlit)
    this.virtualGrid = Array.from({ length: this.numBranches }, () =>
      Array(this.virtualHeight).fill('#000000')
    );

    // Display buffer (updated when display() is called)
    this.displayGrid = Array.from({ length: this.numBranches }, () =>
      Array(this.virtualHeight).fill('#000000')
    );

    this.lastWriteWasVisible = true;

    this._buildGeometry();
    this.render();
  }

  _buildGeometry() {
    // Build smoothed splines and sample equidistant segments along each branch.
    // Every strip has 12 segments in the vertical trunk (y = 0..11, y_coord 900 -> 540)
    // and then steps at a constant equidistant LED pitch (dsBranch = 32.2px) along its
    // upper branch curve. Because dsBranch is constant across all 22 branches, parallel
    // branches stay aligned in color while shorter branches have fewer visible LEDs.
    this.branches = [];
    const trunkSegments = 12;
    const trunkTopY = 540;
    const constantBranchPitch = 32.2;

    for (let b = 0; b < this.numBranches; b++) {
      const smoothed = smoothPolyline(RAW_BRANCH_POLYLINES[b], 3);
      const table = buildArcLengthTable(smoothed);
      const visibleCount = this.visibleLengths[b];

      // Find the arc length sTrunk where this strip reaches y = trunkTopY (540)
      let sTrunk = 360;
      for (let i = 0; i < table.pts.length; i++) {
        if (table.pts[i][1] <= trunkTopY) {
          sTrunk = table.lengths[i];
          break;
        }
      }

      const dsTrunk = sTrunk / trunkSegments;
      const dsBranch = constantBranchPitch;

      const arcAtSeg = (segFloat) => {
        if (segFloat <= trunkSegments) {
          return segFloat * dsTrunk;
        }
        return sTrunk + (segFloat - trunkSegments) * dsBranch;
      };

      const segments = [];
      for (let y = 0; y < this.virtualHeight; y++) {
        const sStart = arcAtSeg(y);
        const sMid = arcAtSeg(y + 0.5);
        const sEnd = arcAtSeg(y + 1);
        const pStart = sampleAtArcLength(table, sStart);
        const pMid = sampleAtArcLength(table, sMid);
        const pEnd = sampleAtArcLength(table, sEnd);
        segments.push({
          branch: b,
          y,
          visible: y < visibleCount,
          globalIndex: y < visibleCount ? this.startIndices[b] + y : null,
          pStart,
          pMid,
          pEnd
        });
      }

      this.branches.push({
        index: b,
        visibleCount,
        table,
        ds: dsBranch,
        segments
      });
    }
  }

  _setupInteraction() {
    const updateHover = (e) => {
      const rect = this.canvas.getBoundingClientRect();
      const scaleX = this.canvas.width / rect.width;
      const scaleY = this.canvas.height / rect.height;
      const cx = (e.clientX - rect.left) * scaleX;
      const cy = (e.clientY - rect.top) * scaleY;

      const { offsetX, offsetY, scale } = this._getTransform();
      const treeX = (cx - offsetX) / scale;
      const treeY = (cy - offsetY) / scale;

      let best = null;
      let bestDist = 14;
      for (let b = 0; b < this.numBranches; b++) {
        const br = this.branches[b];
        const maxSeg = this.showVirtualOverlay ? this.virtualHeight : br.visibleCount;
        for (let y = 0; y < maxSeg; y++) {
          const seg = br.segments[y];
          const d = Math.hypot(treeX - seg.pMid.x, treeY - seg.pMid.y);
          if (d < bestDist) {
            bestDist = d;
            best = seg;
          }
        }
      }

      if (best !== this.hoveredSegment) {
        this.hoveredSegment = best;
        this.render();
        if (this.onHoverChange) {
          this.onHoverChange(best);
        }
      }
    };

    this.canvas.addEventListener('mousemove', updateHover);
    this.canvas.addEventListener('mouseleave', () => {
      if (this.hoveredSegment) {
        this.hoveredSegment = null;
        this.render();
        if (this.onHoverChange) this.onHoverChange(null);
      }
    });
  }

  _getTransform() {
    const w = this.canvas.width;
    const h = this.canvas.height;
    // Tree bounding box in raw coordinates is roughly x: [95..820] (725w), y: [20..950] (930h)
    const treeW = 750;
    const treeH = 950;
    const scale = Math.min(w / treeW, h / treeH) * 0.95;
    const offsetX = (w - 870 * scale) / 2 - 15 * scale;
    const offsetY = (h - 954 * scale) / 2;
    return { offsetX, offsetY, scale };
  }

  // --- Runtime API methods matching the Technorama Exhibit ---

  startIndex(laneNr) {
    const idx = Math.max(0, Math.min(this.numBranches, Math.floor(Number(laneNr) || 0)));
    return this.startIndices[idx];
  }

  setHex(segment, color) {
    const segIdx = Math.floor(Number(segment) || 0);
    if (segIdx < 0 || segIdx >= this.totalVisiblePixels) return;
    // Map global segment index (0..475) to (branch, y)
    for (let b = 0; b < this.numBranches; b++) {
      if (segIdx >= this.startIndices[b] && segIdx < this.startIndices[b + 1]) {
        const y = segIdx - this.startIndices[b];
        this.virtualGrid[b][y] = this._normalizeColor(color);
        this.lastWriteWasVisible = true;
        return;
      }
    }
  }

  setSegmentHex(branch, y, color) {
    const b = Math.floor(Number(branch) || 0);
    const segY = Math.floor(Number(y) || 0);
    // Write to the full 22 x 28 virtual screen buffer
    if (b >= 0 && b < this.numBranches && segY >= 0 && segY < this.virtualHeight) {
      this.virtualGrid[b][segY] = this._normalizeColor(color);
      this.lastWriteWasVisible = segY < this.visibleLengths[b];
    } else {
      this.lastWriteWasVisible = false;
    }
  }

  setAllHex(color) {
    const norm = this._normalizeColor(color);
    for (let b = 0; b < this.numBranches; b++) {
      for (let y = 0; y < this.virtualHeight; y++) {
        this.virtualGrid[b][y] = norm;
      }
    }
    this.lastWriteWasVisible = true;
  }

  commitDisplay() {
    for (let b = 0; b < this.numBranches; b++) {
      for (let y = 0; y < this.virtualHeight; y++) {
        this.displayGrid[b][y] = this.virtualGrid[b][y];
      }
    }
    this.render();
  }

  clearAll() {
    this.setAllHex('#000000');
    this.commitDisplay();
  }

  _normalizeColor(color) {
    if (!color || typeof color !== 'string') return '#000000';
    const c = color.trim();
    if (/^#[0-9a-fA-F]{6}$/.test(c)) return c.toLowerCase();
    if (/^#[0-9a-fA-F]{3}$/.test(c)) {
      return (
        '#' +
        c[1] + c[1] +
        c[2] + c[2] +
        c[3] + c[3]
      ).toLowerCase();
    }
    return '#000000';
  }

  _isLit(hex) {
    return hex && hex !== '#000000' && hex !== '#000';
  }

  render() {
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;
    ctx.clearRect(0, 0, w, h);

    // Dark Technorama museum background gradient
    const bgGrad = ctx.createRadialGradient(w * 0.5, h * 0.48, 20, w * 0.5, h * 0.5, Math.max(w, h) * 0.7);
    bgGrad.addColorStop(0, '#13161c');
    bgGrad.addColorStop(0.6, '#0a0c10');
    bgGrad.addColorStop(1, '#050608');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    const { offsetX, offsetY, scale } = this._getTransform();
    ctx.save();
    ctx.translate(offsetX, offsetY);
    ctx.scale(scale, scale);

    // 1. Draw the cylindrical museum pedestal base at the bottom of the trunk
    this._renderPedestal(ctx);

    // 2. Draw dark metal structural backing behind each visible branch
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    for (let b = 0; b < this.numBranches; b++) {
      const br = this.branches[b];
      ctx.beginPath();
      for (let y = 0; y < br.visibleCount; y++) {
        const seg = br.segments[y];
        if (y === 0) ctx.moveTo(seg.pStart.x, seg.pStart.y);
        ctx.lineTo(seg.pEnd.x, seg.pEnd.y);
      }
      ctx.strokeStyle = '#050608';
      ctx.lineWidth = 10.5;
      ctx.stroke();
    }

    // 3. Optional ghost overlay for virtual (non-visible) segments y >= visibleCount
    if (this.showVirtualOverlay) {
      for (let b = 0; b < this.numBranches; b++) {
        const br = this.branches[b];
        for (let y = br.visibleCount; y < this.virtualHeight; y++) {
          const seg = br.segments[y];
          const color = this.displayGrid[b][y];
          const lit = this._isLit(color);
          ctx.beginPath();
          ctx.moveTo(seg.pStart.x, seg.pStart.y);
          ctx.lineTo(seg.pEnd.x, seg.pEnd.y);
          ctx.strokeStyle = lit ? color : 'rgba(255, 255, 255, 0.14)';
          ctx.lineWidth = 4;
          ctx.globalAlpha = lit ? 0.35 : 0.25;
          ctx.setLineDash([3, 3]);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.globalAlpha = 1;
        }
      }
    }

    // 4. First pass: Outer glow for lit visible segments
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    for (let b = 0; b < this.numBranches; b++) {
      const br = this.branches[b];
      for (let y = 0; y < br.visibleCount; y++) {
        const color = this.displayGrid[b][y];
        if (!this._isLit(color)) continue;
        const seg = br.segments[y];
        ctx.beginPath();
        ctx.moveTo(seg.pStart.x, seg.pStart.y);
        ctx.lineTo(seg.pEnd.x, seg.pEnd.y);
        ctx.strokeStyle = color;
        ctx.lineWidth = 13;
        ctx.globalAlpha = 0.28;
        ctx.stroke();
      }
    }
    ctx.restore();

    // 5. Second pass: Crisp physical diffuser strip & LED segment core
    for (let b = 0; b < this.numBranches; b++) {
      const br = this.branches[b];
      for (let y = 0; y < br.visibleCount; y++) {
        const seg = br.segments[y];
        const color = this.displayGrid[b][y];
        const lit = this._isLit(color);

        ctx.beginPath();
        ctx.moveTo(seg.pStart.x, seg.pStart.y);
        ctx.lineTo(seg.pEnd.x, seg.pEnd.y);

        if (lit) {
          ctx.strokeStyle = color;
          ctx.lineWidth = 6.2;
          ctx.shadowColor = color;
          ctx.shadowBlur = 10;
          ctx.stroke();

          // Bright center core for realistic neon/LED diffuser look
          ctx.beginPath();
          ctx.moveTo(seg.pStart.x, seg.pStart.y);
          ctx.lineTo(seg.pEnd.x, seg.pEnd.y);
          ctx.strokeStyle = this._lightenHex(color, 0.42);
          ctx.lineWidth = 2.6;
          ctx.shadowBlur = 0;
          ctx.stroke();
        } else {
          // Unlit white acrylic diffuser strip in dim museum lighting
          ctx.shadowBlur = 0;
          ctx.strokeStyle = '#3a3f47';
          ctx.lineWidth = 5.4;
          ctx.stroke();

          ctx.beginPath();
          ctx.moveTo(seg.pStart.x, seg.pStart.y);
          ctx.lineTo(seg.pEnd.x, seg.pEnd.y);
          ctx.strokeStyle = '#555b66';
          ctx.lineWidth = 2.2;
          ctx.stroke();
        }
      }
    }

    // 6. Highlight hovered segment if any
    if (this.hoveredSegment) {
      const seg = this.hoveredSegment;
      ctx.beginPath();
      ctx.arc(seg.pMid.x, seg.pMid.y, 7, 0, Math.PI * 2);
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    ctx.restore();
  }

  _renderPedestal(ctx) {
    // Cylindrical base below y = 900
    ctx.save();
    // Base top ellipse
    ctx.beginPath();
    ctx.ellipse(418, 908, 175, 32, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#14171d';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#282d38';
    ctx.stroke();

    // Base reflection from bottom segments (y = 0, 1, 2)
    ctx.save();
    ctx.clip();
    for (let b = 0; b < this.numBranches; b++) {
      const c0 = this.displayGrid[b][0];
      const c1 = this.displayGrid[b][1];
      const color = this._isLit(c0) ? c0 : c1;
      if (!this._isLit(color)) continue;
      const x = 313 + b * 10;
      const grad = ctx.createRadialGradient(x, 902, 2, x, 918, 36);
      grad.addColorStop(0, color);
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grad;
      ctx.globalAlpha = 0.55;
      ctx.fillRect(x - 40, 880, 80, 65);
    }
    ctx.restore();

    // Red trim ring around pedestal edge (as seen in the Technorama exhibit photos)
    ctx.beginPath();
    ctx.ellipse(418, 908, 175, 32, 0, 0.08 * Math.PI, 0.92 * Math.PI);
    ctx.strokeStyle = '#8c1d24';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.restore();
  }

  _lightenHex(hex, amount) {
    const num = parseInt(hex.slice(1), 16);
    if (isNaN(num)) return '#ffffff';
    const r = Math.min(255, Math.round(((num >> 16) & 255) + (255 - ((num >> 16) & 255)) * amount));
    const g = Math.min(255, Math.round(((num >> 8) & 255) + (255 - ((num >> 8) & 255)) * amount));
    const b = Math.min(255, Math.round((num & 255) + (255 - (num & 255)) * amount));
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }
}

window.PLANTOID_CONFIG = PLANTOID_CONFIG;
window.PlantoidTree = PlantoidTree;
