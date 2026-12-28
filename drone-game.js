const environments = [
  { name: "COASTA MEDITERANEANĂ", difficulty: "ÎNCEPĂTOR", sky: 0x83b9cc, fog: 0x9bbfc1, ground: 0xc4ad83, accent: 0x42d8d0, building: 0xd7c8a9, water: 0x378f9d, style: "beach" },
  { name: "JUNGLA AMAZONIANĂ", difficulty: "ÎNCEPĂTOR", sky: 0x638d79, fog: 0x638d79, ground: 0x3e4a35, accent: 0x70e69a, building: 0x574b36, style: "jungle" },
  { name: "CENTRUL ORAȘULUI", difficulty: "INTERMEDIAR", sky: 0x91afc0, fog: 0x91afc0, ground: 0x434a50, accent: 0x6ce1dc, building: 0x586673, style: "city" },
  { name: "PORTUL LA APUS", difficulty: "INTERMEDIAR", sky: 0xd5a57f, fog: 0xc2a184, ground: 0x555c5b, accent: 0xffca7b, building: 0x72685b, water: 0x4c8790, style: "harbor" },
  { name: "CREASTA ALPINĂ", difficulty: "AVANSAT", sky: 0x9db8c6, fog: 0x9db8c6, ground: 0x69736f, accent: 0xc5efff, building: 0x667276, style: "alpine" },
  { name: "CANIONUL DEȘERTIC", difficulty: "AVANSAT", sky: 0xd79c6d, fog: 0xc78e66, ground: 0x947052, accent: 0xffd08a, building: 0xa57959, style: "canyon" },
  { name: "TUNELUL INDUSTRIAL", difficulty: "EXPERT", sky: 0x39464d, fog: 0x39464d, ground: 0x34383a, accent: 0xffc665, building: 0x656361, style: "tunnel" },
];

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const lerp = (from, to, amount) => from + (to - from) * amount;
const randomBetween = (min, max) => min + Math.random() * (max - min);

function chooseEnvironment(previous) {
  const choices = environments.filter((environment) => environment !== previous);
  return choices[Math.floor(Math.random() * choices.length)];
}

function createGroundTexture(THREE, environment) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const context = canvas.getContext("2d");
  context.fillStyle = `#${environment.ground.toString(16).padStart(6, "0")}`;
  context.fillRect(0, 0, canvas.width, canvas.height);
  for (let dot = 0; dot < 5000; dot += 1) {
    const shade = Math.random() > 0.52 ? 255 : 0;
    const alpha = randomBetween(0.025, 0.11);
    context.fillStyle = `rgba(${shade}, ${shade}, ${shade}, ${alpha})`;
    const size = randomBetween(0.5, 2.4);
    context.fillRect(Math.random() * canvas.width, Math.random() * canvas.height, size, size);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(18, 180);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function createSkyTexture(THREE, environment) {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const context = canvas.getContext("2d");
  const gradient = context.createLinearGradient(0, 0, 0, canvas.height);
  gradient.addColorStop(0, environment.style === "tunnel" ? "#18252c" : "#5389a2");
  gradient.addColorStop(0.62, `#${environment.sky.toString(16).padStart(6, "0")}`);
  gradient.addColorStop(1, `#${environment.fog.toString(16).padStart(6, "0")}`);
  context.fillStyle = gradient;
  context.fillRect(0, 0, canvas.width, canvas.height);
  if (environment.style !== "tunnel") {
    for (let cloud = 0; cloud < 18; cloud += 1) {
      const x = Math.random() * canvas.width;
      const y = randomBetween(55, 285);
      const glow = context.createRadialGradient(x, y, 4, x, y, randomBetween(34, 100));
      glow.addColorStop(0, "rgba(255,255,255,0.12)");
      glow.addColorStop(1, "rgba(255,255,255,0)");
      context.fillStyle = glow;
      context.fillRect(x - 100, y - 100, 200, 200);
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function createFacadeTexture(THREE, environment) {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 512;
  const context = canvas.getContext("2d");
  context.fillStyle = `#${environment.building.toString(16).padStart(6, "0")}`;
  context.fillRect(0, 0, canvas.width, canvas.height);
  for (let y = 12; y < canvas.height; y += 38) {
    for (let x = 10; x < canvas.width; x += 31) {
      const lit = Math.random() > 0.58;
      context.fillStyle = lit ? "#d8c49b" : "#273944";
      context.fillRect(x, y, 17, 24);
      context.fillStyle = lit ? "#fff3cf" : "#608090";
      context.fillRect(x + 2, y + 2, 13, 17);
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export async function mountDroneGame() {
  const section = document.querySelector("#drone-game");
  const shell = document.querySelector(".drone-shell");
  const viewport = document.querySelector("#drone-viewport");
  const canvas = document.querySelector("#drone-canvas");
  const status = document.querySelector("#drone-status");
  const startButton = document.querySelector("#drone-start");
  if (!section || !shell || !viewport || !canvas || !status || !startButton) {
    throw new Error("Structura simulatorului FPV este incompletă.");
  }

  const THREE = await import("three");
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(82, 1, 0.1, 900);
  const hemisphere = new THREE.HemisphereLight(0xc9e9ff, 0x34433d, 2.2);
  scene.add(hemisphere);
  const sun = new THREE.DirectionalLight(0xffe6c1, 3.2);
  sun.position.set(-24, 38, 18);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.camera.left = -48;
  sun.shadow.camera.right = 48;
  sun.shadow.camera.top = 36;
  sun.shadow.camera.bottom = -36;
  sun.shadow.camera.far = 600;
  sun.shadow.bias = -0.00015;
  scene.add(sun);
  scene.add(sun.target);

  let world = new THREE.Group();
  scene.add(world);
  const drone = new THREE.Group();
  scene.add(drone);
  const droneBody = new THREE.Group();
  drone.add(droneBody);
  const reusableGeometry = {
    box: new THREE.BoxGeometry(1, 1, 1),
    cylinder: new THREE.CylinderGeometry(1, 1, 1, 10),
    cone: new THREE.ConeGeometry(1, 1, 8),
    sphere: new THREE.SphereGeometry(1, 12, 8),
    gate: new THREE.TorusGeometry(3.2, 0.14, 14, 56),
    gateGlow: new THREE.TorusGeometry(3.2, 0.045, 8, 56),
    arch: new THREE.TorusGeometry(11, 0.16, 10, 48),
    ground: new THREE.PlaneGeometry(90, 900),
  };
  const droneMaterials = {
    body: new THREE.MeshStandardMaterial({ color: 0x242f3c, metalness: 0.8, roughness: 0.24 }),
    accent: new THREE.MeshStandardMaterial({ color: 0x49f0b0, emissive: 0x16a777, emissiveIntensity: 1.6, metalness: 0.5, roughness: 0.25 }),
    prop: new THREE.MeshStandardMaterial({ color: 0xb9cbd0, metalness: 0.75, roughness: 0.22, transparent: true, opacity: 0.68 }),
  };
  const bodyMesh = new THREE.Mesh(reusableGeometry.box, droneMaterials.body);
  bodyMesh.scale.set(0.85, 0.2, 0.72);
  bodyMesh.castShadow = true;
  droneBody.add(bodyMesh);
  const cameraLens = new THREE.Mesh(
    new THREE.SphereGeometry(0.14, 16, 12),
    new THREE.MeshStandardMaterial({ color: 0x70eaff, emissive: 0x147da0, emissiveIntensity: 1.5, metalness: 0.6, roughness: 0.18 }),
  );
  cameraLens.position.set(0, 0.04, -0.43);
  droneBody.add(cameraLens);
  const propellers = [];
  for (const x of [-1, 1]) {
    for (const z of [-1, 1]) {
      const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.095, 1.23, 8), droneMaterials.body);
      arm.rotation.z = Math.PI / 2;
      arm.rotation.y = Math.PI / 4 * x * z;
      arm.position.set(x * 0.55, 0, z * 0.55);
      droneBody.add(arm);
      const hub = new THREE.Mesh(reusableGeometry.cylinder, droneMaterials.accent);
      hub.scale.set(0.16, 0.1, 0.16);
      hub.position.set(x * 0.92, 0.03, z * 0.92);
      droneBody.add(hub);
      const prop = new THREE.Group();
      prop.position.copy(hub.position);
      for (const side of [-1, 1]) {
        const blade = new THREE.Mesh(reusableGeometry.box, droneMaterials.prop);
        blade.scale.set(0.72, 0.025, 0.12);
        blade.rotation.y = side * 0.1;
        prop.add(blade);
      }
      droneBody.add(prop);
      propellers.push(prop);
    }
  }

  const speedOutput = document.querySelector("#drone-speed");
  const gateOutput = document.querySelector("#drone-gates");
  const timeOutput = document.querySelector("#drone-time");
  const environmentOutput = document.querySelector("#drone-environment");
  const difficultyOutput = document.querySelector("#drone-difficulty");
  const message = document.querySelector("#drone-message");
  const viewButton = document.querySelector("#drone-view-toggle");
  const fullscreenButton = document.querySelector("#drone-fullscreen");
  const newRunButton = document.querySelector("#drone-new-run");
  const accelerationModeButton = document.querySelector("#drone-accel-mode");
  const accelerateButton = document.querySelector("#drone-accelerate");

  let active = true;
  let running = false;
  let thirdPerson = false;
  let manualAcceleration = false;
  let accelerationHeld = false;
  let previousEnvironment;
  let environment;
  let groundPlane;
  let courseMaterials = [];
  let courseGeometries = [];
  let courseTextures = [];
  let gates = [];
  let scenery = [];
  let gateCount = 0;
  let successfulGates = 0;
  let startedAt = 0;
  let elapsedTime = 0;
  let lastFrame = 0;
  let targetX = 0;
  let targetY = 0;
  let baselineBeta;
  let baselineGamma;
  let wakeLock;
  let fallbackFullscreen = false;
  let lastStatus = "";
  const dronePosition = new THREE.Vector3(0, 4.5, 0);
  const cameraLookTarget = new THREE.Vector3();
  const desiredCameraPosition = new THREE.Vector3();

  function setStatus(text) {
    if (text !== lastStatus) {
      status.textContent = text;
      lastStatus = text;
    }
  }

  function makeMaterial(color, options = {}) {
    const materialOptions = {
      color,
      roughness: options.roughness ?? 0.7,
      metalness: options.metalness ?? 0.1,
      emissive: options.emissive ?? 0x000000,
      emissiveIntensity: options.emissiveIntensity ?? 0,
    };
    if (options.map) materialOptions.map = options.map;
    const material = new THREE.MeshStandardMaterial(materialOptions);
    courseMaterials.push(material);
    return material;
  }

  function trackCourseMaterial(group, material) {
    if (!group.userData.courseMaterials) group.userData.courseMaterials = [];
    group.userData.courseMaterials.push(material);
    if (!courseMaterials.includes(material)) courseMaterials.push(material);
  }

  function disposeGroupMaterials(group) {
    for (const material of group.userData.courseMaterials ?? []) {
      material.dispose();
      const index = courseMaterials.indexOf(material);
      if (index >= 0) courseMaterials.splice(index, 1);
    }
  }

  function addMesh(geometry, material, parent, position, scale) {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(position[0], position[1], position[2]);
    mesh.scale.set(scale[0], scale[1], scale[2]);
    mesh.castShadow = false;
    mesh.receiveShadow = false;
    parent.add(mesh);
    return mesh;
  }

  function clearCourse() {
    for (const material of courseMaterials) material.dispose();
    courseMaterials = [];
    for (const geometry of courseGeometries) geometry.dispose();
    courseGeometries = [];
    for (const texture of courseTextures) texture.dispose();
    courseTextures = [];
    scene.remove(world);
    world = new THREE.Group();
    scene.add(world);
    gates = [];
    scenery = [];
  }

  function buildEnvironment() {
    clearCourse();
    const skyTexture = createSkyTexture(THREE, environment);
    const groundTexture = createGroundTexture(THREE, environment);
    courseTextures.push(skyTexture, groundTexture);
    scene.background = skyTexture;
    scene.fog = new THREE.Fog(environment.fog, 95, 390);
    hemisphere.color.setHex(environment.sky);
    const groundMaterial = makeMaterial(0xffffff, { map: groundTexture, roughness: 0.92 });
    groundPlane = addMesh(reusableGeometry.ground, groundMaterial, world, [0, -8, -400], [1, 1, 1]);
    groundPlane.rotation.x = -Math.PI / 2;
    groundPlane.receiveShadow = true;
    const facadeTexture = environment.style === "city" ? createFacadeTexture(THREE, environment) : null;
    if (facadeTexture) courseTextures.push(facadeTexture);
    const waterMaterial = environment.water ? makeMaterial(environment.water, { roughness: 0.27, metalness: 0.28 }) : null;
    world.userData.environmentMaterials = {
      ground: groundMaterial,
      building: makeMaterial(environment.building, { map: facadeTexture, roughness: 0.68 }),
      accent: makeMaterial(environment.accent, { emissive: environment.accent, emissiveIntensity: 0.55 }),
      leaf: makeMaterial(0x35694a, { roughness: 0.8 }),
      leafLight: makeMaterial(0x588c54, { roughness: 0.75 }),
      wood: makeMaterial(0x584b37, { roughness: 0.9 }),
      rock: makeMaterial(environment.building, { roughness: 0.93 }),
      water: waterMaterial,
    };
    if (waterMaterial) {
      const waterSides = environment.style === "beach" ? [1] : [-1, 1];
      for (const side of waterSides) {
        const water = addMesh(reusableGeometry.ground, waterMaterial, world, [side * 62, -7.82, -400], [0.55, 1, 1]);
        water.rotation.x = -Math.PI / 2;
        for (let wave = 0; wave < 23; wave += 1) {
          const ripple = addMesh(reusableGeometry.box, waterMaterial, world, [side * 43, -7.78, -wave * 38], [18, 0.012, 0.12]);
          ripple.castShadow = false;
        }
      }
    }
    if (["city", "harbor", "tunnel"].includes(environment.style)) {
      const laneMaterial = makeMaterial(0xe5d6ad, { roughness: 0.58 });
      for (let marker = 0; marker < 26; marker += 1) {
        const dash = addMesh(reusableGeometry.box, laneMaterial, world, [0, -7.94, -marker * 34], [0.14, 0.025, 5]);
        dash.castShadow = false;
      }
    }
    for (let index = 0; index < 17; index += 1) addGate(index);
  }

  function addPalmTree(parent, x, z, height, materials) {
    const trunk = addMesh(reusableGeometry.cylinder, materials.wood, parent, [x, -8 + height / 2, z], [0.28, height, 0.28]);
    trunk.rotation.z = Math.sign(x) * 0.13;
    trunk.castShadow = true;
    const crownY = -8 + height;
    for (let leaf = 0; leaf < 7; leaf += 1) {
      const frond = addMesh(
        reusableGeometry.box,
        leaf % 2 ? materials.leaf : materials.leafLight,
        parent,
        [x, crownY, z],
        [randomBetween(1.7, 2.8), 0.11, 0.38],
      );
      frond.rotation.y = (Math.PI * 2 * leaf) / 7;
      frond.rotation.z = -0.28;
    }
  }

  function addGate(index) {
    const group = new THREE.Group();
    const x = index === 0 ? 0 : randomBetween(-5.4, 5.4);
    const y = index === 0 ? 4.5 : randomBetween(2.6, 8.5);
    const z = -26 - index * 30;
    group.position.set(x, y, z);
    const gateMaterial = makeMaterial(environment.accent, { metalness: 0.58, roughness: 0.24, emissive: environment.accent, emissiveIntensity: 1.4 });
    const glowMaterial = new THREE.MeshBasicMaterial({ color: environment.accent, transparent: true, opacity: 0.34 });
    trackCourseMaterial(group, gateMaterial);
    trackCourseMaterial(group, glowMaterial);
    const ring = new THREE.Mesh(reusableGeometry.gate, gateMaterial);
    const glow = new THREE.Mesh(reusableGeometry.gateGlow, glowMaterial);
    group.add(ring, glow);
    const markerMaterial = new THREE.MeshBasicMaterial({ color: environment.accent });
    trackCourseMaterial(group, markerMaterial);
    const marker = new THREE.Mesh(reusableGeometry.sphere, markerMaterial);
    marker.scale.setScalar(0.18);
    marker.position.set(0, 0, -0.1);
    group.add(marker);
    world.add(group);
    gates.push({ group, x, y, z, passed: false });

    const props = new THREE.Group();
    props.position.z = z;
    const materials = world.userData.environmentMaterials;
    if (environment.style === "beach" && index % 2 === 0) {
      for (const side of [-1, 1]) addPalmTree(props, side * randomBetween(12, 17), randomBetween(-5, 5), randomBetween(10, 14), materials);
      if (index % 4 === 0) {
        const hut = addMesh(reusableGeometry.box, materials.building, props, [14, -5.8, 0], [3.2, 4.4, 3.8]);
        hut.castShadow = true;
        const roof = addMesh(reusableGeometry.cone, materials.wood, props, [14, -3.3, 0], [3.5, 1.3, 4]);
        roof.castShadow = true;
      }
    } else if (environment.style === "jungle") {
      for (const side of [-1, 1]) {
        const x = side * randomBetween(12, 17);
        const height = randomBetween(17, 24);
        const trunk = addMesh(reusableGeometry.cylinder, materials.wood, props, [x, -8 + height / 2, 0], [randomBetween(0.35, 0.6), height, randomBetween(0.35, 0.6)]);
        trunk.castShadow = true;
        for (let crown = 0; crown < 3; crown += 1) {
          const foliage = addMesh(
            reusableGeometry.sphere,
            crown % 2 ? materials.leaf : materials.leafLight,
            props,
            [x + randomBetween(-1.5, 1.5), -8 + height * 0.79 + crown * 0.5, randomBetween(-2, 2)],
            [randomBetween(2.2, 3.5), randomBetween(2.1, 3.6), randomBetween(2.2, 3.4)],
          );
        }
        for (let fern = 0; fern < 2; fern += 1) {
          const undergrowth = addMesh(reusableGeometry.cone, materials.leaf, props, [x + side * 2, -6.4, randomBetween(-4, 4)], [1.1, 3.4, 1.1]);
          undergrowth.rotation.z = side * 0.2;
        }
      }
    } else if (environment.style === "city") {
      for (const side of [-1, 1]) {
        const height = randomBetween(18, 38);
        const width = randomBetween(6.5, 10);
        const tower = addMesh(reusableGeometry.box, materials.building, props, [side * (11 + width / 2), -8 + height / 2, randomBetween(-3, 3)], [width, height, randomBetween(7, 11)]);
        tower.castShadow = true;
        tower.receiveShadow = true;
        if (index % 3 === 0) {
          const lowerBuilding = addMesh(reusableGeometry.box, materials.building, props, [side * 25, -2.5, -8], [7, 11, 9]);
          lowerBuilding.castShadow = true;
        }
        const streetLight = addMesh(reusableGeometry.cylinder, materials.wood, props, [side * 8, -4.5, 7], [0.1, 7, 0.1]);
        streetLight.castShadow = false;
        const lamp = addMesh(reusableGeometry.box, materials.accent, props, [side * 8, -1.2, 7], [0.65, 0.12, 0.12]);
        lamp.castShadow = false;
      }
    } else if (environment.style === "harbor") {
      for (const side of [-1, 1]) {
        const container = addMesh(reusableGeometry.box, materials.building, props, [side * 14, -5.8, 0], [7, 4.4, 12]);
        container.castShadow = true;
        const craneLeg = addMesh(reusableGeometry.box, materials.wood, props, [side * 24, 0, -2], [0.65, 16, 0.65]);
        craneLeg.castShadow = true;
        const craneArm = addMesh(reusableGeometry.box, materials.wood, props, [side * 18, 7.5, -2], [12, 0.7, 0.7]);
        craneArm.castShadow = true;
        addMesh(reusableGeometry.cylinder, materials.accent, props, [side * 14, 4.5, -2], [0.12, 5.5, 0.12]);
      }
    } else if (environment.style === "alpine") {
      const snow = makeMaterial(0xdce9e8, { roughness: 0.88 });
      trackCourseMaterial(props, snow);
      for (const side of [-1, 1]) {
        const height = randomBetween(20, 32);
        const peakX = side * randomBetween(20, 26);
        const mountain = addMesh(reusableGeometry.cone, materials.rock, props, [peakX, -8 + height / 2, 0], [randomBetween(9, 14), height, randomBetween(8, 12)]);
        mountain.rotation.z = side * 0.08;
        mountain.castShadow = true;
        addMesh(reusableGeometry.cone, snow, props, [peakX - side * 1.5, -8 + height * 0.78, 0], [4.5, 8, 4.5]);
        if (index % 2 === 0) {
          const pine = addMesh(reusableGeometry.cone, materials.leaf, props, [side * 11, -3, 4], [2.1, 10, 2.1]);
          pine.castShadow = true;
        }
      }
    } else if (environment.style === "canyon") {
      for (const side of [-1, 1]) {
        for (let rock = 0; rock < 2; rock += 1) {
          const height = randomBetween(15, 25);
          const formation = addMesh(
            reusableGeometry.cone,
            materials.rock,
            props,
            [side * randomBetween(15, 24), -8 + height / 2, rock * 5 - 2],
            [randomBetween(5, 9), height, randomBetween(5, 10)],
          );
          formation.rotation.z = side * randomBetween(0.04, 0.2);
          formation.castShadow = true;
        }
        const cactus = addMesh(reusableGeometry.cylinder, materials.leaf, props, [side * 10, -5, 7], [0.35, 6, 0.35]);
        cactus.castShadow = true;
        addMesh(reusableGeometry.cylinder, materials.leaf, props, [side * 10 + 0.8, -4.2, 7], [0.25, 2.4, 0.25]).rotation.z = -side * 0.8;
        cactus.castShadow = true;
      }
    } else if (environment.style === "tunnel") {
      const ribMaterial = makeMaterial(environment.building, { metalness: 0.64, roughness: 0.34 });
      trackCourseMaterial(props, ribMaterial);
      const arch = new THREE.Mesh(reusableGeometry.arch, ribMaterial);
      arch.position.set(0, 4.5, 0);
      props.add(arch);
      for (const side of [-1, 1]) {
        const pillar = addMesh(reusableGeometry.box, ribMaterial, props, [side * 10.5, -1.5, 0], [0.7, 13, 0.7]);
        pillar.castShadow = true;
        const safetyLight = addMesh(reusableGeometry.box, materials.accent, props, [side * 10, 3.5, 0], [0.16, 0.18, 1.2]);
        safetyLight.castShadow = false;
      }
    }
    world.add(props);
    scenery.push({ group: props, index });
  }

  function resetRun() {
    if (running) previousEnvironment = environment;
    environment = chooseEnvironment(previousEnvironment);
    environmentOutput.textContent = environment.name;
    difficultyOutput.textContent = environment.difficulty;
    droneBody.visible = thirdPerson;
    dronePosition.set(0, 4.5, 0);
    targetX = 0;
    targetY = 0;
    baselineBeta = undefined;
    baselineGamma = undefined;
    gateCount = 0;
    successfulGates = 0;
    elapsedTime = 0;
    startedAt = performance.now();
    gateOutput.textContent = "0 / 0";
    timeOutput.textContent = "00:00";
    buildEnvironment();
    camera.position.set(0, 5.1, 2);
    message.classList.add("is-hidden");
    running = true;
    setStatus(`${environment.difficulty} · Înclină telefonul pentru a pilota.`);
  }

  function onOrientation(event) {
    if (!Number.isFinite(event.beta) || !Number.isFinite(event.gamma)) return;
    if (baselineBeta === undefined || baselineGamma === undefined) {
      baselineBeta = event.beta;
      baselineGamma = event.gamma;
      setStatus(`${environment?.difficulty ?? "FPV"} · Senzor conectat. Înclină telefonul pentru a pilota.`);
    }
    const pitch = clamp((event.beta - baselineBeta) / 27, -1, 1);
    const roll = clamp((event.gamma - baselineGamma) / 30, -1, 1);
    targetY = -pitch;
    targetX = roll;
  }

  async function startFlight() {
    const orientation = window.DeviceOrientationEvent;
    if (!orientation) {
      setStatus("Acest dispozitiv nu oferă senzor de orientare. Deschide jocul pe un telefon compatibil.");
      return;
    }
    if (typeof orientation.requestPermission === "function") {
      try {
        const permission = await orientation.requestPermission();
        if (permission !== "granted") {
          setStatus("Permite accesul la mișcare în setările browserului pentru a pilota drona.");
          return;
        }
      } catch (error) {
        console.error("Permisiunea senzorului de orientare nu a putut fi cerută.", error);
        setStatus("Nu s-a putut activa senzorul. Verifică permisiunile browserului și încearcă din nou.");
        return;
      }
    }
    window.removeEventListener("deviceorientation", onOrientation);
    window.addEventListener("deviceorientation", onOrientation, { passive: true });
    resetRun();
    if (!("wakeLock" in navigator)) {
      setStatus("Senzor conectat. Blocarea stingerii ecranului nu este disponibilă în acest browser.");
    }
  }

  function isFullscreen() {
    return document.fullscreenElement === shell || document.webkitFullscreenElement === shell || fallbackFullscreen;
  }

  function updateFullscreenButton() {
    const fullscreen = isFullscreen();
    fullscreenButton.setAttribute("aria-pressed", String(fullscreen));
    fullscreenButton.setAttribute("aria-label", fullscreen ? "Ieși din ecranul complet" : "Activează ecranul complet");
    fullscreenButton.textContent = fullscreen ? "⤢" : "⛶";
    if (!fullscreen) releaseWakeLock();
    else requestWakeLock();
    if (!fullscreen && running) setStatus(`${environment.difficulty} · Zbor activ.`);
  }

  async function requestWakeLock() {
    if (!active || !running || !isFullscreen() || !navigator.wakeLock?.request || wakeLock) return;
    try {
      wakeLock = await navigator.wakeLock.request("screen");
      wakeLock.addEventListener("release", () => { wakeLock = undefined; });
      if (!active || !running || !isFullscreen()) {
        releaseWakeLock();
        return;
      }
      setStatus("Ecran complet activ · ecranul va rămâne aprins cât timp browserul permite.");
    } catch (error) {
      console.warn("Blocarea stingerii ecranului nu a fost disponibilă.", error);
      if (!active || !running || !isFullscreen()) return;
      setStatus("Ecran complet activ, dar browserul nu a permis blocarea stingerii ecranului.");
    }
  }

  function releaseWakeLock() {
    if (!wakeLock) return;
    const lock = wakeLock;
    wakeLock = undefined;
    lock.release().catch((error) => console.warn("Blocarea ecranului nu a putut fi eliberată.", error));
  }

  async function toggleFullscreen() {
    if (isFullscreen()) {
      fallbackFullscreen = false;
      if (document.exitFullscreen) await document.exitFullscreen();
      else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
      else shell.classList.remove("is-fullscreen");
      updateFullscreenButton();
      return;
    }
    try {
      if (shell.requestFullscreen) await shell.requestFullscreen();
      else if (shell.webkitRequestFullscreen) shell.webkitRequestFullscreen();
      else {
        fallbackFullscreen = true;
        shell.classList.add("is-fullscreen");
        updateFullscreenButton();
      }
    } catch (error) {
      console.warn("Ecranul complet nu a putut fi activat.", error);
      fallbackFullscreen = true;
      shell.classList.add("is-fullscreen");
      updateFullscreenButton();
    }
  }

  function setThirdPerson(value) {
    thirdPerson = value;
    droneBody.visible = value;
    viewButton.setAttribute("aria-pressed", String(value));
    viewButton.innerHTML = value ? "◎ <span>CAMERĂ DIN SPATE</span>" : "◉ <span>CAMERĂ FPV</span>";
    viewButton.setAttribute("aria-label", value ? "Comută la perspectiva FPV" : "Comută la camera din spate");
  }

  function toggleAccelerationMode() {
    manualAcceleration = !manualAcceleration;
    accelerationHeld = false;
    accelerationModeButton.setAttribute("aria-pressed", String(manualAcceleration));
    accelerationModeButton.textContent = manualAcceleration ? "⚡ ACCELERAȚIE · MANUAL" : "⚡ ACCELERAȚIE · AUTO";
    accelerateButton.hidden = !manualAcceleration;
  }

  function passNextGate() {
    const nextGate = gates.find((gate) => !gate.passed);
    if (!nextGate || dronePosition.z > nextGate.z) return;
    nextGate.passed = true;
    gateCount += 1;
    if (Math.hypot(dronePosition.x - nextGate.x, dronePosition.y - nextGate.y) < 3.2) successfulGates += 1;
    gateOutput.textContent = `${successfulGates} / ${gateCount}`;
    addGate(gateCount + 16);
    const oldestGate = gates.find((gate) => gate.passed);
    if (oldestGate) {
      world.remove(oldestGate.group);
      disposeGroupMaterials(oldestGate.group);
      gates.splice(gates.indexOf(oldestGate), 1);
    }
    const oldScenery = scenery.filter((entry) => entry.index < gateCount - 5);
    for (const entry of oldScenery) {
      world.remove(entry.group);
      disposeGroupMaterials(entry.group);
      scenery.splice(scenery.indexOf(entry), 1);
    }
  }

  function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60).toString().padStart(2, "0");
    const remainder = Math.floor(seconds % 60).toString().padStart(2, "0");
    return `${minutes}:${remainder}`;
  }

  function resize() {
    const bounds = viewport.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    renderer.setSize(bounds.width, bounds.height, false);
    camera.aspect = bounds.width / bounds.height;
    camera.updateProjectionMatrix();
  }

  function animate(now) {
    requestAnimationFrame(animate);
    const delta = Math.min((now - (lastFrame || now)) / 1000, 0.05);
    lastFrame = now;
    if (active && running) {
      elapsedTime = (now - startedAt) / 1000;
      const speed = manualAcceleration ? (accelerationHeld ? 30 : 6) : 19;
      const horizontalTarget = targetX * 9;
      const verticalTarget = 4.5 + targetY * 5.5;
      dronePosition.x = lerp(dronePosition.x, horizontalTarget, 1 - Math.exp(-delta * 2.7));
      dronePosition.y = lerp(dronePosition.y, verticalTarget, 1 - Math.exp(-delta * 2.1));
      dronePosition.z -= speed * delta;
      drone.position.copy(dronePosition);
      drone.rotation.z = -targetX * 0.22;
      drone.rotation.x = targetY * 0.12;
      for (const propeller of propellers) propeller.rotation.y += delta * (manualAcceleration && !accelerationHeld ? 18 : 46);
      sun.position.set(dronePosition.x - 24, dronePosition.y + 38, dronePosition.z + 18);
      sun.target.position.copy(dronePosition);
      passNextGate();
      if (Math.abs(dronePosition.z) > 500) {
        drone.position.z = 0;
        dronePosition.z = 0;
        for (const gate of gates) gate.z += 500, gate.group.position.z = gate.z;
        for (const item of scenery) item.group.position.z += 500;
        groundPlane.position.z = dronePosition.z - 400;
      }
      speedOutput.innerHTML = `${Math.round(speed * 3.6)} <small>KM/H</small>`;
      timeOutput.textContent = formatTime(elapsedTime);
      if (thirdPerson) {
        desiredCameraPosition.set(dronePosition.x, dronePosition.y + 2.7, dronePosition.z + 7);
        camera.position.lerp(desiredCameraPosition, 1 - Math.exp(-delta * 4));
        cameraLookTarget.set(dronePosition.x, dronePosition.y + targetY * 0.5, dronePosition.z - 17);
        camera.lookAt(cameraLookTarget);
      } else {
        desiredCameraPosition.set(dronePosition.x, dronePosition.y + 0.13, dronePosition.z + 0.4);
        camera.position.lerp(desiredCameraPosition, 1 - Math.exp(-delta * 8));
        camera.rotation.set(targetY * 0.035, -targetX * 0.03, -targetX * 0.09);
      }
    }
    if (active) renderer.render(scene, camera);
  }

  startButton.addEventListener("click", startFlight);
  newRunButton.addEventListener("click", () => {
    if (running) resetRun();
    else startFlight();
  });
  viewButton.addEventListener("click", () => setThirdPerson(!thirdPerson));
  fullscreenButton.addEventListener("click", toggleFullscreen);
  accelerationModeButton.addEventListener("click", toggleAccelerationMode);
  accelerateButton.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    accelerationHeld = true;
    accelerateButton.classList.add("is-pressed");
    accelerateButton.setPointerCapture(event.pointerId);
  });
  const releaseAcceleration = () => {
    accelerationHeld = false;
    accelerateButton.classList.remove("is-pressed");
  };
  accelerateButton.addEventListener("pointerup", releaseAcceleration);
  accelerateButton.addEventListener("pointercancel", releaseAcceleration);
  accelerateButton.addEventListener("lostpointercapture", releaseAcceleration);
  document.addEventListener("fullscreenchange", updateFullscreenButton);
  document.addEventListener("webkitfullscreenchange", updateFullscreenButton);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && isFullscreen()) requestWakeLock();
  });
  window.addEventListener("resize", resize);
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(viewport);
  environment = environments[0];
  environmentOutput.textContent = environment.name;
  difficultyOutput.textContent = environment.difficulty;
  buildEnvironment();
  setThirdPerson(false);
  resize();
  requestAnimationFrame(animate);

  return {
    setActive(value) {
      active = value;
      if (!value) releaseWakeLock();
      else if (isFullscreen()) requestWakeLock();
      resize();
    },
  };
}
