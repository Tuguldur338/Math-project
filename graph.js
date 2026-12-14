const canvas = $("board");
const ctx = canvas.getContext("2d");
const equationInput = $("list");
const lineNumbers = $("line-numbers");
const coordinateReadout = $("cursor-coordinates");
const lineMeasureContext = document.createElement("canvas").getContext("2d");
const colors = ["#d6336c", "#1c7ed6", "#e8590c", "#7048e8", "#2b8a3e"];
let view = { x: 0, y: 0, scale: 40 };
let items = [];
let intersections = [];
let hoveredIntersection = null;
let drawLineMode = false;
let lineStart = null;
let linePreview = null;
let W = 0;
let H = 0;

const sx = (x) => W / 2 + (x - view.x) * view.scale;
const sy = (y) => H / 2 - (y - view.y) * view.scale;
const wx = (px) => view.x + (px - W / 2) / view.scale;
const wy = (py) => view.y - (py - H / 2) / view.scale;

function updateLineNumbers() {
  const style = window.getComputedStyle(equationInput);
  const contentWidth =
    equationInput.clientWidth -
    parseFloat(style.paddingLeft) -
    parseFloat(style.paddingRight);
  lineMeasureContext.font = style.font;
  const visualLines = [];
  equationInput.value.split("\n").forEach((line, index) => {
    let currentLine = "";
    for (const character of line) {
      if (
        currentLine &&
        lineMeasureContext.measureText(currentLine + character).width >
          contentWidth
      ) {
        visualLines.push(index + 1);
        currentLine = character;
      } else {
        currentLine += character;
      }
    }
    visualLines.push(index + 1);
  });
  lineNumbers.textContent = visualLines.join("\n");
  lineNumbers.scrollTop = equationInput.scrollTop;
  const equationCount = equationInput.value
    .split("\n")
    .filter((line) => line.trim()).length;
  $("equation-count").textContent =
    `${equationCount} equation${equationCount === 1 ? "" : "s"}`;
}

const equationDialog = $("equation-dialog");
const deleteLinePanel = $("delete-line-panel");
const deleteWholePanel = $("delete-whole-panel");

function refreshDeleteLineList() {
  const list = $("delete-line-list");
  list.textContent = "";
  const lines = equationInput.value.split("\n");
  const nonEmptyLines = lines
    .map((text, index) => ({ text, index }))
    .filter(({ text }) => text.trim());

  if (!nonEmptyLines.length) {
    const empty = document.createElement("li");
    empty.textContent = "There are no equations to remove.";
    list.append(empty);
    return;
  }

  nonEmptyLines.forEach(({ text, index }) => {
    const item = document.createElement("li");
    const expression = document.createElement("span");
    expression.textContent = superscriptPowers(text.trim());
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "danger-button";
    remove.textContent = `Delete line ${index + 1}`;
    remove.setAttribute(
      "aria-label",
      `Delete line ${index + 1}: ${text.trim()}`,
    );
    remove.onclick = () => {
      lines.splice(index, 1);
      equationInput.value = lines.join("\n");
      load();
      refreshDeleteLineList();
    };
    item.append(expression, remove);
    list.append(item);
  });
}

function showDeleteLineOptions() {
  deleteLinePanel.hidden = false;
  deleteWholePanel.hidden = true;
  refreshDeleteLineList();
}

function showDeleteWholeOptions() {
  deleteLinePanel.hidden = true;
  deleteWholePanel.hidden = false;
}

function load() {
  $("legend").textContent = "";
  items = [];
  equationInput.value
    .split("\n")
    .filter((text) => text.trim())
    .forEach((text, i) => {
      const li = document.createElement("li");
      const color = colors[i % colors.length];
      li.style.color = color;
      li.textContent = superscriptPowers(text);
      try {
        const match = text.match(/^\s*(?:y|f\(x\))\s*=(.*)$/);
        let source = null;
        if (match && !/\by\b/.test(match[1])) source = match[1];
        else if (!/=|\by\b/.test(text)) source = text;
        const f = compileEquation(source ?? text);
        items.push({ f, color, explicit: source !== null });
      } catch (error) {
        li.textContent += " (check this line: " + error.message + ")";
      }
      $("legend").append(li);
    });
  hoveredIntersection = null;
  updateLineNumbers();
  draw();
}

function line(x1, y1, x2, y2) {
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
}

function drawGrid() {
  const ink = getComputedStyle(document.body).color;
  const raw = 80 / view.scale;
  const power = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 5, 10].find((factor) => factor * power >= raw) * power;
  ctx.fillStyle = ctx.strokeStyle = ink;
  ctx.font = "12px sans-serif";
  ctx.lineWidth = 1;
  ctx.globalAlpha = 0.18;
  ctx.beginPath();
  const xs = [];
  const ys = [];
  for (let n = Math.ceil(wx(0) / step); n * step <= wx(W); n++) {
    xs.push(n * step);
    line(sx(n * step), 0, sx(n * step), H);
  }
  for (let n = Math.ceil(wy(H) / step); n * step <= wy(0); n++) {
    ys.push(n * step);
    line(0, sy(n * step), W, sy(n * step));
  }
  ctx.stroke();
  ctx.globalAlpha = 1;
  ctx.beginPath();
  line(sx(0), 0, sx(0), H);
  line(0, sy(0), W, sy(0));
  ctx.stroke();
  xs.forEach((value) =>
    ctx.fillText(
      formatCoordinate(value),
      sx(value) + 3,
      Math.min(H - 4, Math.max(12, sy(0) + 14)),
    ),
  );
  ys.filter((value) => value).forEach((value) =>
    ctx.fillText(
      formatCoordinate(value),
      Math.min(W - 40, Math.max(3, sx(0) + 4)),
      sy(value) - 3,
    ),
  );
}

function drawExplicit(f) {
  let last = null;
  for (let px = 0; px <= W; px += 0.5) {
    const y = f(wx(px));
    const py = sy(y);
    if (!isFinite(y)) {
      last = null;
      continue;
    }
    if (last === null || Math.abs(py - last) > H) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
    last = py;
  }
}

function drawImplicit(f) {
  const spacing = 4;
  const columns = Math.ceil(W / spacing);
  const rows = Math.ceil(H / spacing);
  let above = Array.from({ length: columns + 1 }, (_, i) =>
    f(wx(i * spacing), wy(0)),
  );
  for (let j = 1; j <= rows; j++) {
    const below = Array.from({ length: columns + 1 }, (_, i) =>
      f(wx(i * spacing), wy(j * spacing)),
    );
    for (let i = 0; i < columns; i++) {
      const corners = [
        [i * spacing, (j - 1) * spacing, above[i]],
        [(i + 1) * spacing, (j - 1) * spacing, above[i + 1]],
        [(i + 1) * spacing, j * spacing, below[i + 1]],
        [i * spacing, j * spacing, below[i]],
      ];
      if (!corners.every((corner) => isFinite(corner[2]))) continue;
      const hits = [];
      for (let k = 0; k < 4; k++) {
        const [ax, ay, av] = corners[k];
        const [bx, by, bv] = corners[(k + 1) % 4];
        if (av > 0 !== bv > 0) {
          const t = av / (av - bv);
          hits.push([ax + (bx - ax) * t, ay + (by - ay) * t]);
        }
      }
      for (let k = 0; k + 1 < hits.length; k += 2) {
        line(...hits[k], ...hits[k + 1]);
      }
    }
    above = below;
  }
}

function addIntersection(x, y, first, second) {
  if (!isFinite(x) || !isFinite(y)) return;
  const px = sx(x);
  const py = sy(y);
  if (px < -10 || px > W + 10 || py < -10 || py > H + 10) return;
  if (
    intersections.some(
      (point) => Math.hypot(sx(point.x) - px, sy(point.y) - py) < 8,
    )
  ) {
    return;
  }
  intersections.push({ x, y, first, second });
}

function bisectRoot(left, right, f) {
  let leftValue = f(left);
  const rightValue = f(right);
  if (
    !isFinite(leftValue) ||
    !isFinite(rightValue) ||
    leftValue * rightValue > 0
  ) {
    return null;
  }
  for (let i = 0; i < 50; i++) {
    const middle = (left + right) / 2;
    const middleValue = f(middle);
    if (!isFinite(middleValue)) return null;
    if (Math.abs(middleValue) < 1e-9) return middle;
    if (leftValue * middleValue <= 0) {
      right = middle;
    } else {
      left = middle;
      leftValue = middleValue;
    }
  }
  return (left + right) / 2;
}

function solveTwoResiduals(firstResidual, secondResidual, seedX, seedY) {
  let x = seedX;
  let y = seedY;
  for (let i = 0; i < 25; i++) {
    const first = firstResidual(x, y);
    const second = secondResidual(x, y);
    if (!isFinite(first) || !isFinite(second)) return null;
    if (Math.abs(first) < 1e-7 && Math.abs(second) < 1e-7) return { x, y };

    const dx = Math.max(1e-6, Math.abs(x) * 1e-7);
    const dy = Math.max(1e-6, Math.abs(y) * 1e-7);
    const a11 =
      (firstResidual(x + dx, y) - firstResidual(x - dx, y)) / (2 * dx);
    const a12 =
      (firstResidual(x, y + dy) - firstResidual(x, y - dy)) / (2 * dy);
    const a21 =
      (secondResidual(x + dx, y) - secondResidual(x - dx, y)) / (2 * dx);
    const a22 =
      (secondResidual(x, y + dy) - secondResidual(x, y - dy)) / (2 * dy);
    const determinant = a11 * a22 - a12 * a21;
    if (!isFinite(determinant) || Math.abs(determinant) < 1e-10) return null;
    x -= (first * a22 - second * a12) / determinant;
    y -= (a11 * second - a21 * first) / determinant;
  }
  const first = firstResidual(x, y);
  const second = secondResidual(x, y);
  return isFinite(first) &&
    isFinite(second) &&
    Math.abs(first) < 1e-5 &&
    Math.abs(second) < 1e-5
    ? { x, y }
    : null;
}

function calculateIntersections() {
  intersections = [];
  for (let i = 0; i < items.length; i++) {
    for (let j = i + 1; j < items.length; j++) {
      const a = items[i];
      const b = items[j];

      if (a.explicit && b.explicit) {
        const difference = (x) => a.f(x) - b.f(x);
        let previousX = wx(0);
        let previousValue = difference(previousX);
        for (let px = 2; px <= W; px += 2) {
          const x = wx(px);
          const value = difference(x);
          if (
            isFinite(previousValue) &&
            isFinite(value) &&
            previousValue * value <= 0
          ) {
            const root = bisectRoot(previousX, x, difference);
            if (root !== null) addIntersection(root, a.f(root), i, j);
          }
          previousX = x;
          previousValue = value;
        }
      } else if (a.explicit || b.explicit) {
        const explicit = a.explicit ? a : b;
        const implicit = a.explicit ? b : a;
        const difference = (x) => {
          const y = explicit.f(x);
          return isFinite(y) ? implicit.f(x, y) : NaN;
        };
        let previousX = wx(0);
        let previousValue = difference(previousX);
        for (let px = 2; px <= W; px += 2) {
          const x = wx(px);
          const value = difference(x);
          if (
            isFinite(previousValue) &&
            isFinite(value) &&
            previousValue * value <= 0
          ) {
            const root = bisectRoot(previousX, x, difference);
            if (root !== null) addIntersection(root, explicit.f(root), i, j);
          }
          previousX = x;
          previousValue = value;
        }
      } else {
        for (let px = 0; px <= W; px += 24) {
          for (let py = 0; py <= H; py += 24) {
            const point = solveTwoResiduals(
              (x, y) => a.f(x, y),
              (x, y) => b.f(x, y),
              wx(px),
              wy(py),
            );
            if (point) addIntersection(point.x, point.y, i, j);
          }
        }
      }
    }
  }
}

function formatCoordinate(value) {
  if (Math.abs(value) < 1e-10) return "0";
  return Number(value.toPrecision(3)).toString();
}

function drawIntersections() {
  const placedLabels = [];
  intersections.forEach((point, index) => {
    const px = sx(point.x);
    const py = sy(point.y);
    const hovered = hoveredIntersection === index;

    ctx.beginPath();
    ctx.arc(px, py, hovered ? 7 : 5, 0, Math.PI * 2);
    ctx.fillStyle = "#07111f";
    ctx.fill();
    ctx.lineWidth = hovered ? 3 : 2.5;
    ctx.strokeStyle = hovered ? "#fff7ae" : "#74e6c1";
    ctx.stroke();

    const label = `(${formatCoordinate(point.x)}, ${formatCoordinate(point.y)})`;
    ctx.font = hovered
      ? "700 13px 'DM Sans', sans-serif"
      : "600 11px 'DM Sans', sans-serif";
    ctx.textBaseline = "middle";
    const boxWidth = ctx.measureText(label).width + 14;
    const boxHeight = 22;
    const candidates = [
      [px + 11, py - 30],
      [px + 11, py + 30],
      [px - boxWidth - 11, py - 30],
      [px - boxWidth - 11, py + 30],
    ].map(([x, centerY]) => ({
      x: Math.max(6, Math.min(W - boxWidth - 6, x)),
      y: Math.max(17, Math.min(H - 17, centerY)),
    }));
    const overlaps = (candidate) =>
      placedLabels.filter(
        (placed) =>
          Math.abs(candidate.x - placed.x) < boxWidth + 4 &&
          Math.abs(candidate.y - placed.y) < boxHeight + 4,
      ).length;
    const position = candidates.reduce((best, candidate) =>
      overlaps(candidate) < overlaps(best) ? candidate : best,
    );
    const boxX = position.x;
    const boxY = position.y;
    placedLabels.push({ x: boxX, y: boxY, width: boxWidth });

    ctx.fillStyle = hovered
      ? "rgba(116, 230, 193, 0.96)"
      : "rgba(7, 17, 31, 0.88)";
    ctx.strokeStyle = hovered ? "#dffff3" : "rgba(116, 230, 193, 0.7)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(boxX, boxY - 11, boxWidth, 22, 6);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = hovered ? "#07111f" : "#edf6ff";
    ctx.fillText(label, boxX + 8, boxY);
  });
}

function drawLinePreview() {
  if (!lineStart || !linePreview) return;
  ctx.save();
  ctx.beginPath();
  ctx.setLineDash([8, 6]);
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = "#fff7ae";
  line(sx(lineStart.x), sy(lineStart.y), linePreview.x, linePreview.y);
  ctx.stroke();
  ctx.restore();
}

function render() {
  const dpr = window.devicePixelRatio || 1;
  W = canvas.clientWidth;
  H = canvas.clientHeight;
  if (!W || !H) return;
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  drawGrid();
  items.forEach(({ f, color, explicit }) => {
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    if (explicit) drawExplicit(f);
    else drawImplicit(f);
    ctx.stroke();
  });
  drawIntersections();
  drawLinePreview();
}

function draw() {
  W = canvas.clientWidth;
  H = canvas.clientHeight;
  if (!W || !H) return;
  calculateIntersections();
  if (hoveredIntersection !== null && !intersections[hoveredIntersection]) {
    hoveredIntersection = null;
  }
  render();
}

function zoom(factor, px = W / 2, py = H / 2) {
  const x = wx(px);
  const y = wy(py);
  view.scale = Math.min(1e5, Math.max(0.01, view.scale * factor));
  view.x = x - (px - W / 2) / view.scale;
  view.y = y + (py - H / 2) / view.scale;
  hoveredIntersection = null;
  draw();
}

function formatEquationNumber(value) {
  const rounded = Number(value.toPrecision(8));
  return Object.is(rounded, -0) ? "0" : String(rounded);
}

function lineEquation(start, end, horizontalPixelDistance) {
  if (Math.abs(horizontalPixelDistance) < 3) {
    return `x = ${formatEquationNumber((start.x + end.x) / 2)}`;
  }

  const slope = (end.y - start.y) / (end.x - start.x);
  const intercept = start.y - slope * start.x;
  const slopeText =
    Math.abs(slope - 1) < 1e-10
      ? "x"
      : Math.abs(slope + 1) < 1e-10
        ? "-x"
        : Math.abs(slope) < 1e-10
          ? ""
          : `${formatEquationNumber(slope)}x`;

  if (!slopeText) return `y = ${formatEquationNumber(intercept)}`;
  if (Math.abs(intercept) < 1e-10) return `y = ${slopeText}`;
  const sign = intercept > 0 ? "+" : "-";
  return `y = ${slopeText} ${sign} ${formatEquationNumber(Math.abs(intercept))}`;
}

function finishLine(event) {
  if (!lineStart) return;
  const start = lineStart;
  const end = { x: wx(event.offsetX), y: wy(event.offsetY) };
  const equation = lineEquation(start, end, event.offsetX - start.px);
  const moved = Math.hypot(event.offsetX - start.px, event.offsetY - start.py);
  lineStart = null;
  linePreview = null;
  if (moved < 4) {
    $("pos").textContent = "Drag farther to draw a line.";
    render();
    return;
  }

  const existing = equationInput.value.trimEnd();
  equationInput.value = existing ? `${existing}\n${equation}` : equation;
  load();
  $("pos").textContent =
    `Added ${equation}. Draw another line or turn off the line tool.`;
}

let drag = null;
canvas.onpointerdown = (event) => {
  if (event.button !== 0) return;
  if (drawLineMode) {
    hoveredIntersection = null;
    lineStart = {
      x: wx(event.offsetX),
      y: wy(event.offsetY),
      px: event.offsetX,
      py: event.offsetY,
    };
    linePreview = { x: event.offsetX, y: event.offsetY };
    canvas.setPointerCapture(event.pointerId);
    render();
    return;
  }
  drag = event;
  canvas.style.cursor = "crosshair";
  canvas.setPointerCapture(event.pointerId);
};
canvas.onpointerup = (event) => {
  if (lineStart) {
    finishLine(event);
    return;
  }
  drag = null;
  canvas.style.cursor = hoveredIntersection === null ? "crosshair" : "pointer";
};
canvas.onpointercancel = () => {
  drag = null;
  lineStart = null;
  linePreview = null;
  canvas.style.cursor = "crosshair";
  render();
};
canvas.onpointerleave = () => {
  if (!drag && !lineStart) {
    coordinateReadout.textContent = "Move over the graph to see x and y";
    if (hoveredIntersection !== null) {
      hoveredIntersection = null;
      canvas.style.cursor = "crosshair";
      render();
    }
  }
};
canvas.onpointermove = (event) => {
  if (lineStart) {
    linePreview = { x: event.offsetX, y: event.offsetY };
    coordinateReadout.textContent = `x = ${formatCoordinate(wx(event.offsetX))}   y = ${formatCoordinate(wy(event.offsetY))}`;
    render();
    return;
  }
  if (drag) {
    view.x -= (event.clientX - drag.clientX) / view.scale;
    view.y += (event.clientY - drag.clientY) / view.scale;
    drag = event;
    hoveredIntersection = null;
    draw();
    coordinateReadout.textContent = `x = ${formatCoordinate(wx(event.offsetX))}   y = ${formatCoordinate(wy(event.offsetY))}`;
    return;
  }

  coordinateReadout.textContent = `x = ${formatCoordinate(wx(event.offsetX))}   y = ${formatCoordinate(wy(event.offsetY))}`;
  let nearest = null;
  let nearestDistance = 13;
  intersections.forEach((point, index) => {
    const distance = Math.hypot(
      event.offsetX - sx(point.x),
      event.offsetY - sy(point.y),
    );
    if (distance <= nearestDistance) {
      nearestDistance = distance;
      nearest = index;
    }
  });
  if (nearest !== hoveredIntersection) {
    hoveredIntersection = nearest;
    if (nearest === null) {
      canvas.style.cursor = "crosshair";
    } else {
      canvas.style.cursor = "pointer";
      const point = intersections[nearest];
      coordinateReadout.textContent = `Intersection · x = ${formatCoordinate(point.x)}, y = ${formatCoordinate(point.y)}`;
    }
    render();
  }
};
canvas.addEventListener(
  "wheel",
  (event) => {
    event.preventDefault();
    zoom(event.deltaY < 0 ? 1.15 : 1 / 1.15, event.offsetX, event.offsetY);
  },
  { passive: false },
);
equationInput.addEventListener("input", updateLineNumbers);
equationInput.addEventListener("scroll", () => {
  lineNumbers.scrollTop = equationInput.scrollTop;
});
document.querySelectorAll("[data-add-equation]").forEach((button) => {
  button.addEventListener("click", () => {
    const current = equationInput.value.trimEnd();
    equationInput.value = current
      ? `${current}\n${button.dataset.addEquation}`
      : button.dataset.addEquation;
    load();
    equationInput.focus();
    equationInput.setSelectionRange(
      equationInput.value.length,
      equationInput.value.length,
    );
  });
});
$("draw").onclick = load;
$("line-tool").onclick = (event) => {
  drawLineMode = !drawLineMode;
  event.currentTarget.setAttribute("aria-pressed", String(drawLineMode));
  event.currentTarget.textContent = drawLineMode
    ? "Line tool on"
    : "Draw a line";
  $("pos").textContent = drawLineMode
    ? "Line tool: drag between two points to add an equation."
    : "Drag to move. Scroll or use the buttons to zoom.";
};
$("clear-equations").onclick = () => {
  showDeleteLineOptions();
  equationDialog.showModal();
};
$("delete-line-mode").onclick = showDeleteLineOptions;
$("delete-whole-mode").onclick = showDeleteWholeOptions;
$("cancel-delete-whole").onclick = showDeleteLineOptions;
$("confirm-delete-whole").onclick = () => {
  equationInput.value = "";
  load();
  equationDialog.close();
};
$("close-dialog").onclick = $("cancel-dialog").onclick = () => {
  equationDialog.close();
};
$("in").onclick = () => zoom(1.4);
$("out").onclick = () => zoom(1 / 1.4);
$("reset").onclick = () => {
  view = { x: 0, y: 0, scale: 40 };
  hoveredIntersection = null;
  draw();
};
window.onresize = draw;
window.addEventListener("resize", updateLineNumbers);

const shared = new URLSearchParams(location.search).get("eq");
if (shared) equationInput.value = shared;
enableSuperscriptInput(equationInput);
updateLineNumbers();
load();
