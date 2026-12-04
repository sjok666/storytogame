import * as THREE from "./vendor/three.module.js";

const COLORS = {
  character: "#edc16d",
  location: "#73c7c1",
  item: "#c8a5ee",
  topic: "#f0a968",
  concept: "#ff7b78",
  event: "#ff7b78"
};
const LABELS = {
  character: window.Casefile.html("People."),
  location: window.Casefile.html("Locations"),
  item: window.Casefile.html("Object"),
  topic: window.Casefile.html("Topic / Presentation"),
  concept: window.Casefile.html("Concept"),
  event: window.Casefile.html("Original scene")
};
const RADIUS = 252;
const host = document.getElementById("network");
const labelLayer = document.getElementById("star-labels");
const emptyState = document.getElementById("star-empty");
const legend = document.getElementById("star-legend");
let renderer;
let scene;
let camera;
let globe;
let nodeRecords = [];
let edgeRecords = [];
let pickables = [];
let hovered = null;
let selected = null;
let drag = null;
let lastFrame = 0;
let resizeObserver;
let nodeLabels = new Map();
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();

function colorOf(type) {
  return COLORS[type] || "#e5e2db";
}

// 用黄金角将不同类型的实体均匀铺到球面，搜索和筛选时不重新排位。
function fibonacciSphere(index, count, radius) {
  const y = 1 - ((index + 0.5) / count) * 2;
  const ring = Math.sqrt(Math.max(0, 1 - y * y));
  const angle = index * Math.PI * (3 - Math.sqrt(5));
  return new THREE.Vector3(Math.cos(angle) * ring, y, Math.sin(angle) * ring).multiplyScalar(radius);
}

function stableOrder(id) {
  let hash = 2166136261;
  for (const character of String(id)) hash = Math.imul(hash ^ character.charCodeAt(0), 16777619) >>> 0;
  return hash;
}

function makeMarkerTexture(node) {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const context = canvas.getContext("2d");
  const color = colorOf(node.type);
  const image = new Image();
  const finish = function () {
    context.clearRect(0, 0, 128, 128);
    context.save();
    context.beginPath();
    context.arc(64, 64, 55, 0, Math.PI * 2);
    context.clip();
    context.fillStyle = "#10131a";
    context.fillRect(0, 0, 128, 128);
    if (image.complete && image.naturalWidth) {
      const scale = Math.max(110 / image.naturalWidth, 110 / image.naturalHeight);
      const width = image.naturalWidth * scale;
      const height = image.naturalHeight * scale;
      context.drawImage(image, 64 - width / 2, 64 - height / 2, width, height);
    } else {
      context.fillStyle = color;
      context.font = "42px Georgia, serif";
      context.textAlign = "center";
      context.textBaseline = "middle";
      context.fillText(Array.from(node.name || "?")[0], 64, 65);
    }
    context.restore();
    context.beginPath();
    context.arc(64, 64, 57, 0, Math.PI * 2);
    context.strokeStyle = color;
    context.lineWidth = 5;
    context.stroke();
    texture.needsUpdate = true;
  };
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  finish();
  if (node.portrait) {
    image.onload = finish;
    image.onerror = finish;
    image.src = new URL(node.portrait, location.href).href;
  }
  return texture;
}

function addBackgroundStars() {
  let seed = 94173;
  const random = function () {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  const positions = [];
  const colors = [];
  for (let i = 0; i < 1100; i += 1) {
    const z = random() * 2 - 1;
    const angle = random() * Math.PI * 2;
    const radius = 820 + random() * 1550;
    const ring = Math.sqrt(1 - z * z);
    positions.push(Math.cos(angle) * ring * radius, z * radius, Math.sin(angle) * ring * radius);
    const tint = random();
    const color = new THREE.Color(tint > 0.82 ? "#e9c982" : tint > 0.48 ? "#b9d1e0" : "#a2a6b6");
    colors.push(color.r, color.g, color.b);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  const stars = new THREE.Points(geometry, new THREE.PointsMaterial({
    size: 1.35,
    sizeAttenuation: false,
    vertexColors: true,
    transparent: true,
    opacity: 0.72,
    depthWrite: false
  }));
  scene.add(stars);
}

function addGlobeShell() {
  const shellGeometry = new THREE.SphereGeometry(RADIUS, 28, 18);
  const shell = new THREE.Mesh(shellGeometry, new THREE.MeshBasicMaterial({
    color: "#55717c",
    wireframe: true,
    transparent: true,
    opacity: 0.055,
    depthWrite: false
  }));
  globe.add(shell);
}

function makeEdges(nodes, relations) {
  const byId = new Map(nodes.map(function (node) { return [node.id, node]; }));
  const edges = [];
  (relations || []).forEach(function (relation) {
    if (byId.has(relation.source) && byId.has(relation.target)) {
      edges.push({ source: relation.source, target: relation.target, scene: false });
    }
  });
  const people = nodes.filter(function (node) { return node.type === "character"; });
  nodes.filter(function (node) { return node.rawScene; }).forEach(function (sceneNode) {
    (sceneNode.participants || []).forEach(function (name) {
      const person = people.find(function (candidate) {
        return candidate.name === name || candidate.name.indexOf(name) >= 0 || name.indexOf(candidate.name) >= 0;
      });
      if (person) edges.push({ source: person.id, target: sceneNode.id, scene: true });
    });
  });
  return edges;
}

function addRelationArc(edge, positions) {
  const start = positions.get(edge.source);
  const end = positions.get(edge.target);
  if (!start || !end) return;
  const mid = start.clone().add(end).normalize().multiplyScalar(RADIUS * 1.015);
  const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
  const geometry = new THREE.BufferGeometry().setFromPoints(curve.getPoints(14));
  const material = new THREE.LineBasicMaterial({
    color: edge.scene ? "#6ebdb9" : "#d5a65d",
    transparent: true,
    opacity: edge.scene ? 0.075 : 0.12,
    depthWrite: false
  });
  const line = new THREE.Line(geometry, material);
  line.userData.edge = edge;
  globe.add(line);
  edgeRecords.push({ object: line, edge: edge, baseOpacity: material.opacity });
}

function addNode(node, position) {
  let marker;
  if (node.type === "character") {
    const material = new THREE.SpriteMaterial({ map: makeMarkerTexture(node), transparent: true, depthWrite: false });
    marker = new THREE.Sprite(material);
    marker.scale.set(36, 36, 1);
  } else {
    const radius = node.type === "event" ? 5.2 : 6.5;
    marker = new THREE.Mesh(
      new THREE.SphereGeometry(radius, 12, 10),
      new THREE.MeshBasicMaterial({ color: colorOf(node.type) })
    );
  }
  marker.position.copy(position);
  marker.userData.node = node;
  globe.add(marker);
  pickables.push(marker);
  const record = { node: node, marker: marker, position: position, visible: true };
  nodeRecords.push(record);
  const label = document.createElement("span");
  label.className = "star-label";
  label.dataset.kind = node.type;
  label.textContent = node.name;
  label.hidden = true;
  labelLayer.appendChild(label);
  nodeLabels.set(node.id, label);
}

function addLegend(nodes) {
  legend.replaceChildren();
  const types = Array.from(new Set(nodes.map(function (node) { return node.type; })));
  types.forEach(function (type) {
    const item = document.createElement("span");
    const dot = document.createElement("i");
    dot.style.setProperty("--star-color", colorOf(type));
    item.appendChild(dot);
    item.appendChild(document.createTextNode(LABELS[type] || type));
    legend.appendChild(item);
  });
}

function makeGraph(data) {
  nodeRecords.forEach(function (record) {
    globe.remove(record.marker);
    if (record.marker.material.map) record.marker.material.map.dispose();
    record.marker.material.dispose();
    if (record.marker.geometry) record.marker.geometry.dispose();
  });
  edgeRecords.forEach(function (record) {
    globe.remove(record.object);
    record.object.geometry.dispose();
    record.object.material.dispose();
  });
  nodeLabels.forEach(function (label) { label.remove(); });
  nodeLabels.clear();
  nodeRecords = [];
  edgeRecords = [];
  pickables = [];
  hovered = null;
  selected = null;

  const nodes = data.nodes || [];
  const positions = new Map();
  // 按稳定 ID 哈希交错不同类型，避免输入数据按类型排序后在球面形成色带。
  const layoutOrder = nodes.slice().sort(function (a, b) { return stableOrder(a.id) - stableOrder(b.id); });
  layoutOrder.forEach(function (node, index) {
    positions.set(node.id, fibonacciSphere(index, nodes.length, RADIUS));
  });
  nodes.forEach(function (node) { addNode(node, positions.get(node.id)); });
  makeEdges(nodes, data.relations).forEach(function (edge) { addRelationArc(edge, positions); });
  addLegend(nodes);
  applyVisibility(data.visibleIds || nodes.map(function (node) { return node.id; }));
}

function applyVisibility(visibleIds) {
  const visible = new Set(visibleIds);
  nodeRecords.forEach(function (record) {
    record.visible = visible.has(record.node.id);
    record.marker.visible = record.visible;
    const label = nodeLabels.get(record.node.id);
    if (label && !record.visible) label.hidden = true;
  });
  edgeRecords.forEach(function (record) {
    record.object.visible = visible.has(record.edge.source) && visible.has(record.edge.target);
  });
  emptyState.hidden = visible.size > 0;
  if (hovered && !visible.has(hovered.node.id)) setHovered(null);
  if (selected && !visible.has(selected.node.id)) selected = null;
}

function setHovered(record) {
  hovered = record;
}

function pick(event) {
  const bounds = renderer.domElement.getBoundingClientRect();
  pointer.x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
  pointer.y = -((event.clientY - bounds.top) / bounds.height) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);
  const visible = pickables.filter(function (object) { return object.visible; });
  const hit = raycaster.intersectObjects(visible, false)[0];
  return hit ? nodeRecords.find(function (record) { return record.marker === hit.object; }) : null;
}

function selectNode(record, openProfile) {
  if (!record) return;
  selected = record;
  window.dispatchEvent(new CustomEvent("knowledge-graph:select", { detail: record.node.id }));
  edgeRecords.forEach(function (item) {
    const attached = item.edge.source === record.node.id || item.edge.target === record.node.id;
    item.object.material.opacity = attached ? 0.92 : item.baseOpacity;
    item.object.material.color.set(attached ? "#f5d48d" : (item.edge.scene ? "#6ebdb9" : "#d5a65d"));
  });
  nodeRecords.forEach(function (item) {
    if (item.marker.isSprite) item.marker.scale.setScalar(item === record ? 42 : 36);
    else item.marker.scale.setScalar(item === record ? 1.8 : 1);
  });
  if (openProfile && record.node.type === "character" && window.openCharacterProfile) {
    window.openCharacterProfile(record.node);
  }
}

function updateLabels() {
  const zoomed = camera.position.z < RADIUS * 3.15;
  const candidates = [];
  nodeRecords.forEach(function (record) {
    const label = nodeLabels.get(record.node.id);
    if (label) label.hidden = true;
    if (!record.visible) return;
    const world = record.marker.getWorldPosition(new THREE.Vector3());
    // 相机位于 +Z；只给球体朝向观察者的一侧加标签，避免背面文字穿透球面。
    const facing = world.z / Math.max(world.length(), 1);
    const isActive = selected === record || hovered === record;
    if (facing < 0.12 || !(zoomed || isActive)) return;
    const projected = world.project(camera);
    if (projected.z >= 1 || projected.z <= -1 || Math.abs(projected.x) > 1.08 || Math.abs(projected.y) > 1.08) return;
    candidates.push({ record: record, label: label, world: world, projected: projected, active: isActive, facing: facing });
  });
  // 人物姓名优先；近距离最多展示 18 个标签，并用估算文本框做碰撞剔除。
  candidates.sort(function (a, b) {
    return Number(b.active) - Number(a.active) || Number(b.record.node.type === "character") - Number(a.record.node.type === "character") || b.facing - a.facing;
  });
  const occupied = [];
  candidates.slice(0, 32).forEach(function (item) {
    const x = ((item.projected.x + 1) * 0.5 * host.clientWidth);
    const y = ((1 - item.projected.y) * 0.5 * host.clientHeight);
    const width = Math.min(180, Math.max(48, Array.from(item.record.node.name || "").length * 12 + 18));
    const box = { left: x - width / 2, right: x + width / 2, top: y - 31, bottom: y - 5 };
    if (!item.active && occupied.length >= 18) return;
    if (!item.active && occupied.some(function (other) {
      return box.left < other.right + 5 && box.right > other.left - 5 && box.top < other.bottom + 4 && box.bottom > other.top - 4;
    })) return;
    item.label.hidden = false;
    item.label.style.left = x + "px";
    item.label.style.top = y + "px";
    occupied.push(box);
  });
}

function resize() {
  if (!renderer) return;
  const width = Math.max(1, host.clientWidth);
  const height = Math.max(1, host.clientHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.setSize(width, height, false);
  camera.aspect = width / height;
  camera.fov = 45;
  camera.position.z = Math.max(RADIUS * 2.25, (height / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))) * RADIUS) / (0.43 * Math.min(width, height)));
  camera.updateProjectionMatrix();
}

function animate(time) {
  requestAnimationFrame(animate);
  const delta = lastFrame ? Math.min(time - lastFrame, 48) : 16;
  lastFrame = time;
  if (!drag && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) globe.rotation.y += delta * 0.000035;
  globe.updateMatrixWorld(true);
  updateLabels();
  renderer.render(scene, camera);
}

function init() {
  if (renderer || !host) return;
  try {
    scene = new THREE.Scene();
    scene.background = new THREE.Color("#080a0f");
    camera = new THREE.PerspectiveCamera(45, 1, 0.1, 6000);
    camera.position.set(0, 0, 760);
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, preserveDrawingBuffer: true, powerPreference: "low-power" });
    renderer.domElement.setAttribute("aria-label", window.Casefile.html("A rotating whole book of knowledge astrologers"));
    renderer.domElement.setAttribute("role", "application");
    renderer.domElement.setAttribute("tabindex", "0");
    renderer.domElement.title = window.Casefile.html("The book's map of the stars.");
    host.prepend(renderer.domElement);
    globe = new THREE.Group();
    globe.rotation.set(0.13, 0.32, 0);
    scene.add(globe);
    addBackgroundStars();
    addGlobeShell();
    host.classList.remove("no-webgl");
    resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(host);
    resize();
    document.getElementById("star-reset").addEventListener("click", function () {
      globe.rotation.set(0.13, 0.32, 0);
      camera.position.z = Math.max(RADIUS * 2.25, 760);
      resize();
    });
    renderer.domElement.addEventListener("pointerdown", function (event) {
      drag = { id: event.pointerId, x: event.clientX, y: event.clientY, moved: false };
      renderer.domElement.setPointerCapture(event.pointerId);
    });
    renderer.domElement.addEventListener("pointermove", function (event) {
      if (drag && drag.id === event.pointerId) {
        const dx = event.clientX - drag.x;
        const dy = event.clientY - drag.y;
        if (Math.abs(dx) + Math.abs(dy) > 3) drag.moved = true;
        globe.rotation.y += dx * 0.005;
        globe.rotation.x = THREE.MathUtils.clamp(globe.rotation.x + dy * 0.005, -1.25, 1.25);
        drag.x = event.clientX;
        drag.y = event.clientY;
      } else {
        const next = pick(event);
        if (next !== hovered) setHovered(next);
      }
    });
    renderer.domElement.addEventListener("pointerup", function (event) {
      if (!drag || drag.id !== event.pointerId) return;
      if (!drag.moved) selectNode(pick(event), true);
      drag = null;
    });
    renderer.domElement.addEventListener("pointercancel", function () { drag = null; });
    renderer.domElement.addEventListener("wheel", function (event) {
      event.preventDefault();
      camera.position.z = THREE.MathUtils.clamp(camera.position.z + event.deltaY * 0.7, RADIUS * 2.25, 3200);
    }, { passive: false });
    renderer.domElement.addEventListener("keydown", function (event) {
      const visible = nodeRecords.filter(function (record) { return record.visible; });
      if (!visible.length) return;
      const current = visible.indexOf(selected);
      if (["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp"].includes(event.key)) {
        event.preventDefault();
        const step = event.key === "ArrowRight" || event.key === "ArrowDown" ? 1 : -1;
        selectNode(visible[(current + step + visible.length) % visible.length]);
      } else if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        if (selected) selectNode(selected, true);
      }
    });
    window.addEventListener("knowledge-graph:render", function (event) {
      if (event.detail && event.detail.nodes) makeGraph(event.detail);
    });
    host.classList.remove("no-webgl");
    if (window.__knowledgeGraphStarData) makeGraph(window.__knowledgeGraphStarData);
    requestAnimationFrame(animate);
  } catch (error) {
    host.classList.add("no-webgl");
    console.error(window.Casefile.html("Initialization of knowledge spectroscopy failed"), error);
  }
}

init();
