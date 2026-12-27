const THREE_CDN = "https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js";

const routes = [
  { name: "AUTOSTRADĂ AURIE", sky: 0xaec8d0, fog: 0xaec8d0, ground: 0x74856c, hill: 0x657763, road: 0x35393a, tree: "broadleaf" },
  { name: "PĂDURE SECULARĂ", sky: 0x9fbab6, fog: 0x9fbab6, ground: 0x435f4e, hill: 0x496c54, road: 0x303737, tree: "pine" },
  { name: "PAS ALPIN", sky: 0xaec2d1, fog: 0xaec2d1, ground: 0x727c79, hill: 0x63767d, road: 0x393c3e, tree: "rock" },
  { name: "IARNĂ LINIȘTITĂ", sky: 0xc7d8e0, fog: 0xc7d8e0, ground: 0xdce5e5, hill: 0xabbcc4, road: 0x42494c, tree: "snow-pine" },
  { name: "COASTA PACIFICULUI", sky: 0xb5d5db, fog: 0xb5d5db, ground: 0xd3c49e, hill: 0x829b85, road: 0x414140, tree: "palm" },
];

const carColors = [0x252b31, 0xd8d8d4, 0x273f4d, 0x84908c, 0x9b4b37, 0xb5a16e];
const trafficStyles = ["sedan", "hatchback", "suv"];

export async function mountCarGame() {
  const view = document.querySelector("#drive-viewport");
  const canvas = document.querySelector("#drive-canvas");
  const status = document.querySelector("#car-game-status");
  const gameSection = view?.closest(".game");
  const gameShell = view?.closest(".drive-shell");
  const startButton = document.querySelector("#car-start-button");
  if (!view || !canvas || !startButton || !gameSection || !gameShell) {
    throw new Error("Structura jocului de condus este incompletă.");
  }

  const THREE = await import(THREE_CDN).catch((error) => {
    status.textContent = "Motorul 3D nu s-a putut încărca. Verifică conexiunea și reîncarcă pagina.";
    throw error;
  });
  status.textContent = "";

  const speedOutput = document.querySelector("#car-speed");
  const distanceOutput = document.querySelector("#car-distance");
  const bestOutput = document.querySelector("#car-best");
  const biomeOutput = document.querySelector("#car-biome");
  const message = document.querySelector("#car-message");
  const messageTitle = document.querySelector("#car-message-title");
  const messageCopy = document.querySelector("#car-message-copy");
  const pauseButton = document.querySelector("#car-pause-button");
  const viewButton = document.querySelector("#car-view-toggle");
  const fullscreenButton = document.querySelector("#car-fullscreen-toggle");
  const routeButton = document.querySelector("#car-route-button");
  const steeringModeButton = document.querySelector("#car-steering-mode");
  const touchButtons = view.querySelectorAll("[data-steer]");
  const steerHint = view.querySelector(".steer-hint");
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(66, 1, 0.1, 650);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const hemiLight = new THREE.HemisphereLight(0xe6f0f4, 0x40443b, 2.15);
  scene.add(hemiLight);
  const sun = new THREE.DirectionalLight(0xffedcf, 3.3);
  sun.position.set(-34, 58, 28);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.camera.left = -28;
  sun.shadow.camera.right = 28;
  sun.shadow.camera.top = 24;
  sun.shadow.camera.bottom = -18;
  sun.shadow.camera.near = 1;
  sun.shadow.camera.far = 120;
  sun.shadow.bias = -0.0002;
  scene.add(sun);

  const paintEnvironment = createPaintEnvironment();
  scene.environment = paintEnvironment;
  scene.environmentIntensity = 0.55;
  const plateCanvas = document.createElement("canvas");
  plateCanvas.width = 256;
  plateCanvas.height = 64;
  const plateContext = plateCanvas.getContext("2d");
  plateContext.fillStyle = "#e9e8df";
  plateContext.fillRect(0, 0, plateCanvas.width, plateCanvas.height);
  plateContext.fillStyle = "#174a83";
  plateContext.fillRect(0, 0, 35, plateCanvas.height);
  plateContext.fillStyle = "#fff";
  plateContext.font = "bold 20px Arial, sans-serif";
  plateContext.textAlign = "center";
  plateContext.textBaseline = "middle";
  plateContext.fillText("RO", 17, 32);
  plateContext.fillStyle = "#172126";
  plateContext.font = "bold 34px Arial, sans-serif";
  plateContext.fillText("B 09 RUT", 146, 33);
  const licensePlateTexture = new THREE.CanvasTexture(plateCanvas);
  licensePlateTexture.colorSpace = THREE.SRGBColorSpace;
  const licensePlateMaterial = new THREE.MeshBasicMaterial({
    map: licensePlateTexture,
    side: THREE.DoubleSide,
  });

  let detailedCarTemplate;
  status.textContent = "Se încarcă modelul 3D al mașinii...";
  let dracoLoader;
  let ktx2Loader;
  try {
    const [{ GLTFLoader }, { DRACOLoader }, { KTX2Loader }] = await Promise.all([
      import("three/addons/loaders/GLTFLoader.js"),
      import("three/addons/loaders/DRACOLoader.js"),
      import("three/addons/loaders/KTX2Loader.js"),
    ]);
    dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath("https://cdn.jsdelivr.net/npm/three@0.180.0/examples/jsm/libs/draco/");
    ktx2Loader = new KTX2Loader();
    ktx2Loader.setTranscoderPath("https://cdn.jsdelivr.net/npm/three@0.180.0/examples/jsm/libs/basis/");
    ktx2Loader.detectSupport(renderer);
    const loader = new GLTFLoader()
      .setDRACOLoader(dracoLoader)
      .setKTX2Loader(ktx2Loader);
    const gltf = await loader.loadAsync("/assets/car-concept/CarConcept.gltf");
    const model = new THREE.Group();
    model.add(gltf.scene);
    model.traverse((object) => {
      if (object.name === "License Plate" || object.name === "InteriorSteeringEmblem") {
        object.userData.alwaysHidden = true;
        object.visible = false;
      }
    });
    model.rotation.y = Math.PI;
    model.updateMatrixWorld(true);
    const initialBounds = new THREE.Box3().setFromObject(model);
    const dimensions = initialBounds.getSize(new THREE.Vector3());
    if (!dimensions.x || !dimensions.y || !dimensions.z) {
      throw new Error("Modelul auto nu are dimensiuni valide.");
    }
    const modelScale = Math.min(2.05 / dimensions.x, 1.2 / dimensions.y, 4.2 / dimensions.z);
    model.scale.setScalar(modelScale);
    model.updateMatrixWorld(true);
    const centeredBounds = new THREE.Box3().setFromObject(model);
    const center = centeredBounds.getCenter(new THREE.Vector3());
    model.position.set(-center.x, -centeredBounds.min.y, -center.z);
    detailedCarTemplate = model;
  } catch (error) {
    dracoLoader?.dispose();
    ktx2Loader?.dispose();
    status.textContent = "Modelul auto detaliat nu s-a putut încărca. Verifică conexiunea și încearcă din nou.";
    throw error;
  }
  dracoLoader.dispose();
  ktx2Loader.dispose();
  status.textContent = "";

  const player = createCar(0xc34c34, true);
  player.position.set(0, 0.02, 0);
  scene.add(player);
  const traffic = [];
  const laneMarks = [];
  const decorations = [];
  let laneMarkMesh;
  let treeParts = [];
  const movingMatrix = new THREE.Matrix4();
  const decorationPosition = new THREE.Vector3();
  const decorationRotation = new THREE.Quaternion();
  const decorationEuler = new THREE.Euler();
  const decorationScale = new THREE.Vector3();
  const decorationMatrix = new THREE.Matrix4();
  const decorationPartMatrix = new THREE.Matrix4();
  let routeGroup;
  let routeIndex = Math.floor(Math.random() * routes.length);
  let bestDistance = Number(localStorage.getItem("car-game-best-distance")) || 0;
  let distance = 0;
  let elapsed = 0;
  let spawnTimer = 1.25;
  let steer = 0;
  let gameRunning = false;
  let gamePaused = false;
  let screenWakeLock = null;
  let wakeLockRequest = null;
  let firstPerson = false;
  let steeringMode = "touch";
  let tiltPermissionGranted = typeof window.DeviceOrientationEvent?.requestPermission !== "function";
  let tiltNeutral = null;
  let tiltTarget = 0;
  let tiltInput = 0;
  let animationFrame = 0;
  let disposed = false;
  let lastFrame = performance.now();
  const pressedKeys = new Set();
  const pointerDirections = new Map();
  let roadTexture;
  let roadMaterial;

  bestOutput.innerHTML = `${bestDistance.toFixed(2)} <small>KM</small>`;
  camera.position.set(0, 4.9, 9.8);
  camera.lookAt(0, 0.7, -22);

  function material(color, roughness = 0.8, metalness = 0) {
    return new THREE.MeshStandardMaterial({ color, roughness, metalness });
  }

  function addMesh(parent, geometry, meshMaterial, position, castShadow = false) {
    const mesh = new THREE.Mesh(geometry, meshMaterial);
    mesh.position.set(...position);
    mesh.castShadow = castShadow;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  }

  function createPaintEnvironment() {
    const environmentCanvas = document.createElement("canvas");
    environmentCanvas.width = 512;
    environmentCanvas.height = 256;
    const context = environmentCanvas.getContext("2d");
    const sky = context.createLinearGradient(0, 0, 0, environmentCanvas.height);
    sky.addColorStop(0, "#d9e6eb");
    sky.addColorStop(0.38, "#8da5ad");
    sky.addColorStop(0.48, "#f3f0df");
    sky.addColorStop(0.54, "#69756c");
    sky.addColorStop(1, "#202725");
    context.fillStyle = sky;
    context.fillRect(0, 0, environmentCanvas.width, environmentCanvas.height);
    const softbox = context.createLinearGradient(30, 0, 215, 0);
    softbox.addColorStop(0, "rgba(255,255,255,0)");
    softbox.addColorStop(0.5, "rgba(255,255,255,0.9)");
    softbox.addColorStop(1, "rgba(255,255,255,0)");
    context.fillStyle = softbox;
    context.fillRect(30, 56, 185, 42);
    context.fillRect(300, 76, 150, 22);
    const environment = new THREE.CanvasTexture(environmentCanvas);
    environment.mapping = THREE.EquirectangularReflectionMapping;
    environment.colorSpace = THREE.SRGBColorSpace;
    return environment;
  }

  function updateDecoration(decoration) {
    decorationPosition.set(decoration.x, -0.12, decoration.z);
    decorationRotation.setFromEuler(decorationEuler.set(0, decoration.rotation, 0));
    decorationScale.setScalar(decoration.scale);
    decorationMatrix.compose(decorationPosition, decorationRotation, decorationScale);
    treeParts.forEach((part) => {
      decorationPartMatrix.multiplyMatrices(decorationMatrix, part.localMatrix);
      part.mesh.setMatrixAt(decoration.index, decorationPartMatrix);
    });
  }

  function createDetailedCar(color) {
    const car = new THREE.Group();
    const model = detailedCarTemplate.clone(true);
    const wheelGroups = [];
    const frontWheelNodes = [];
    const paintMaterials = [];
    const wheelNames = new Set(["WheelFrontL", "WheelFrontR", "WheelRearL", "WheelRearR"]);
    const cockpitPartNames = new Set([
      "BodyDoorLWindow",
      "BodyDoorLWindowGasket",
      "BodyDoorRWindow",
      "BodyDoorRWindowGasket",
      "BodyPillars",
      "BodyRearwindow",
      "BodyWindshield",
      "BodyWindshieldGasket",
      "BodyWindshieldWipers",
      "BodyWindshieldWipersBase",
      "BodyWindowsRearSides",
    ]);

    model.traverse((object) => {
      if (object.isMesh) {
        object.userData.cockpitVisible = object.name.startsWith("Interior")
          || cockpitPartNames.has(object.name);
        const recolor = (source) => {
          const instance = source.clone();
          if (instance.name.startsWith("Paint")) {
            instance.color.setHex(color);
            paintMaterials.push(instance);
          }
          return instance;
        };
        object.material = Array.isArray(object.material)
          ? object.material.map(recolor)
          : recolor(object.material);
      }
      if (wheelNames.has(object.name)) {
        wheelGroups.push(object);
        if (object.name.startsWith("WheelFront")) frontWheelNodes.push(object);
      }
    });

    const frontWheels = frontWheelNodes.map((wheel) => {
      const parent = wheel.parent;
      const pivot = new THREE.Group();
      pivot.position.copy(wheel.position);
      parent.add(pivot);
      parent.remove(wheel);
      wheel.position.set(0, 0, 0);
      pivot.add(wheel);
      return pivot;
    });
    car.add(model);
    car.userData.paint = paintMaterials[0];
    car.userData.wheels = wheelGroups;
    car.userData.frontWheels = frontWheels;
    car.userData.setFirstPerson = (enabled) => {
      model.traverse((object) => {
        if (object.isMesh) {
          object.visible = !object.userData.alwaysHidden
            && (!enabled || object.userData.cockpitVisible);
        }
      });
      wheelGroups.forEach((wheel) => { wheel.visible = !enabled; });
    };
    return car;
  }

  function createCar(color, isPlayer = false, style = "coupe") {
    if (isPlayer) return createDetailedCar(color);
    const car = new THREE.Group();
    const roofHeight = style === "suv" ? 1.57 : style === "hatchback" ? 1.48 : style === "sedan" ? 1.43 : 1.37;
    const roofFront = style === "suv" ? 0.27 : 0.08;
    const roofRear = style === "suv" ? -0.8 : style === "hatchback" ? -0.76 : style === "sedan" ? -0.68 : -0.46;
    const bodyWidth = style === "suv" ? 1.82 : 1.72;
    const paint = new THREE.MeshPhysicalMaterial({
      color,
      roughness: isPlayer ? 0.22 : 0.3,
      metalness: isPlayer ? 0.68 : 0.42,
      clearcoat: 1,
      clearcoatRoughness: 0.13,
      envMapIntensity: 0.72,
    });
    const glass = new THREE.MeshPhysicalMaterial({
      color: 0x15242a,
      roughness: 0.12,
      metalness: 0.38,
      clearcoat: 1,
      side: THREE.DoubleSide,
    });
    const rubber = material(0x17191a, 0.88);
    const rim = material(isPlayer ? 0xd6d1c8 : 0xc2c6c5, 0.24, 0.88);
    const darkTrim = material(0x171b1c, 0.55, 0.2);
    const chrome = material(0xaeb6b5, 0.22, 0.88);
    const headlampMaterial = new THREE.MeshStandardMaterial({
      color: 0xfff1cc,
      emissive: 0xffd98c,
      emissiveIntensity: isPlayer ? 2.8 : 1.3,
      roughness: 0.2,
    });
    const tailLamp = new THREE.MeshPhysicalMaterial({
      color: 0x9b1720,
      emissive: 0x8d0713,
      emissiveIntensity: isPlayer ? 1.35 : 0.75,
      roughness: 0.18,
      metalness: 0.12,
      clearcoat: 1,
      clearcoatRoughness: 0.08,
    });

    const frontRoofZ = -roofFront;
    const rearRoofZ = -roofRear;
    const rearGlassStart = Math.max(1.05, rearRoofZ + 0.29);
    const bodySections = [
      [-2.07, 0.12, 0.43, 0.56],
      [-1.98, 0.55, 0.39, 0.66],
      [-1.75, 0.84, 0.38, 0.75],
      [-1.55, 0.93, 0.42, 0.8],
      [-1.4, 0.95, 0.62, 0.83],
      [-1.27, 0.95, 0.77, 0.84],
      [-1.14, 0.95, 0.62, 0.84],
      [-0.98, 0.94, 0.4, 0.85],
      [-0.72, 0.88, 0.4, 0.91],
      [-0.52, 0.82, 0.4, 1.05],
      [frontRoofZ - 0.15, 0.72, 0.39, roofHeight - 0.18],
      [frontRoofZ, 0.64, 0.39, roofHeight],
      [rearRoofZ, 0.64, 0.39, roofHeight],
      [rearRoofZ + 0.14, 0.72, 0.4, roofHeight - 0.12],
      [rearGlassStart, 0.9, 0.46, 0.88],
      [rearGlassStart + 0.12, 0.94, 0.58, 0.82],
      [1.27, 0.95, 0.76, 0.82],
      [1.4, 0.94, 0.58, 0.84],
      [1.56, 0.92, 0.4, 0.9],
      [1.84, 0.84, 0.39, 0.86],
      [2.04, 0.78, 0.4, 0.82],
    ];
    const radialSegments = 24;
    const bodyPositions = [];
    const bodyIndices = [];
    bodySections.forEach(([z, width, bottom, top]) => {
      for (let segment = 0; segment < radialSegments; segment += 1) {
        const angle = (segment / radialSegments) * Math.PI * 2;
        bodyPositions.push(
          width * Math.sin(angle),
          bottom + ((top - bottom) * (1 + Math.cos(angle))) / 2,
          z,
        );
      }
    });
    for (let section = 0; section < bodySections.length - 1; section += 1) {
      for (let segment = 0; segment < radialSegments; segment += 1) {
        const current = section * radialSegments + segment;
        const next = section * radialSegments + ((segment + 1) % radialSegments);
        const forward = current + radialSegments;
        const forwardNext = next + radialSegments;
        bodyIndices.push(current, forward, next, next, forward, forwardNext);
      }
    }
    const startCap = bodyPositions.length / 3;
    bodyPositions.push(0, (bodySections[0][2] + bodySections[0][3]) / 2, bodySections[0][0]);
    const endCap = bodyPositions.length / 3;
    const lastSection = bodySections[bodySections.length - 1];
    bodyPositions.push(0, (lastSection[2] + lastSection[3]) / 2, lastSection[0]);
    for (let segment = 0; segment < radialSegments; segment += 1) {
      bodyIndices.push(startCap, (segment + 1) % radialSegments, segment);
      const endRing = (bodySections.length - 1) * radialSegments;
      bodyIndices.push(endCap, endRing + segment, endRing + ((segment + 1) % radialSegments));
    }
    const bodyGeometry = new THREE.BufferGeometry();
    bodyGeometry.setAttribute("position", new THREE.Float32BufferAttribute(bodyPositions, 3));
    bodyGeometry.setIndex(bodyIndices);
    bodyGeometry.computeVertexNormals();
    addMesh(car, bodyGeometry, paint, [0, 0, 0], true);

    function addGlassScreen(points) {
      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute("position", new THREE.Float32BufferAttribute(points.flat(), 3));
      geometry.setIndex([0, 1, 2, 2, 1, 3]);
      geometry.computeVertexNormals();
      addMesh(car, geometry, glass, [0, 0, 0]);
    }

    for (const side of [-1, 1]) {
      const sidePane = (points) => addGlassScreen(points.map(([x, y, z]) => [x * side, y, z]));
      const windowCenterZ = (frontRoofZ + rearRoofZ) / 2;
      sidePane([
        [0.91, 0.94, -0.66],
        [0.92, 0.94, windowCenterZ - 0.04],
        [0.69, roofHeight - 0.02, frontRoofZ + 0.04],
        [0.69, roofHeight - 0.02, windowCenterZ - 0.05],
      ]);
      sidePane([
        [0.92, 0.94, windowCenterZ + 0.04],
        [0.9, 0.94, 1.04],
        [0.69, roofHeight - 0.02, windowCenterZ + 0.05],
        [0.69, roofHeight - 0.02, rearRoofZ + 0.02],
      ]);
      addMesh(
        car,
        new THREE.BoxGeometry(0.04, 0.45, 0.055),
        darkTrim,
        [side * 0.76, roofHeight - 0.29, windowCenterZ],
      );

      const mirror = addMesh(car, new THREE.SphereGeometry(0.12, 12, 8), paint, [side * 0.98, 1.02, -0.42], true);
      mirror.scale.set(0.85, 0.55, 1.2);
      addMesh(car, new THREE.BoxGeometry(0.018, 0.34, 0.025), darkTrim, [side * (bodyWidth / 2 + 0.065), 0.99, 0.08]);
      addMesh(car, new THREE.BoxGeometry(0.12, 0.025, 0.025), chrome, [side * (bodyWidth / 2 + 0.068), 0.86, 0.48]);
      addMesh(car, new THREE.BoxGeometry(0.07, 0.11, 1.35), darkTrim, [side * 0.88, 0.43, 0.02]);
    }

    addGlassScreen([
      [-0.82, 0.98, -0.64],
      [0.82, 0.98, -0.64],
      [-0.55, roofHeight + 0.025, frontRoofZ + 0.02],
      [0.55, roofHeight + 0.025, frontRoofZ + 0.02],
    ]);
    addGlassScreen([
      [-0.76, 0.86, 1.23],
      [0.76, 0.86, 1.23],
      [-0.56, roofHeight + 0.035, rearRoofZ + 0.08],
      [0.56, roofHeight + 0.035, rearRoofZ + 0.08],
    ]);

    const interior = material(0x171d20, 0.78);
    addMesh(car, new THREE.BoxGeometry(1.15, 0.12, 1.25), interior, [0, 0.85, 0.05]);
    for (const side of [-1, 1]) {
      addMesh(car, new THREE.BoxGeometry(0.4, 0.28, 0.36), interior, [side * 0.32, 0.98, 0.17]);
      addMesh(car, new THREE.BoxGeometry(0.4, 0.44, 0.13), interior, [side * 0.32, 1.24, 0.31]);
      addMesh(car, new THREE.BoxGeometry(0.42, 0.05, 0.09), interior, [side * 0.32, 1.48, 0.31]);
    }
    addMesh(car, new THREE.BoxGeometry(1.18, 0.12, 0.18), darkTrim, [0, 0.98, -0.55]);

    const wheelGroups = [];
    const frontWheels = [];
    const tireGeometry = new THREE.CylinderGeometry(0.38, 0.38, 0.28, 32);
    const discGeometry = new THREE.CylinderGeometry(0.265, 0.265, 0.025, 24);
    const rimGeometry = new THREE.TorusGeometry(0.235, 0.018, 8, 24);
    const spokeGeometry = new THREE.BoxGeometry(0.04, 0.22, 0.055);
    for (const side of [-1, 1]) {
      for (const axle of [-1, 1]) {
        const wheel = new THREE.Group();
        wheel.position.set(side * 0.99, 0.39, axle * 1.27);
        car.add(wheel);
        wheelGroups.push(wheel);
        if (axle === -1) frontWheels.push(wheel);
        const tire = addMesh(wheel, tireGeometry, rubber, [0, 0, 0], true);
        tire.rotation.z = Math.PI / 2;
        const brakeDisc = addMesh(wheel, discGeometry, chrome, [side * 0.105, 0, 0]);
        brakeDisc.rotation.z = Math.PI / 2;
        const rimFace = addMesh(wheel, new THREE.CylinderGeometry(0.225, 0.225, 0.025, 24), rim, [side * 0.16, 0, 0]);
        rimFace.rotation.z = Math.PI / 2;
        const rimRing = addMesh(wheel, rimGeometry, rim, [side * 0.177, 0, 0]);
        rimRing.rotation.y = Math.PI / 2;
        const hub = addMesh(wheel, new THREE.CylinderGeometry(0.07, 0.07, 0.04, 16), chrome, [side * 0.18, 0, 0]);
        hub.rotation.z = Math.PI / 2;
        const spokes = new THREE.InstancedMesh(spokeGeometry, rim, 5);
        const spokeMatrix = new THREE.Matrix4();
        const spokeRotation = new THREE.Quaternion();
        const spokeScale = new THREE.Vector3(1, 1, 1);
        for (let index = 0; index < 5; index += 1) {
          const angle = (index / 5) * Math.PI * 2;
          spokeRotation.setFromEuler(new THREE.Euler(angle, 0, 0));
          spokeMatrix.compose(
            new THREE.Vector3(side * 0.17, Math.cos(angle) * 0.105, Math.sin(angle) * 0.105),
            spokeRotation,
            spokeScale,
          );
          spokes.setMatrixAt(index, spokeMatrix);
        }
        wheel.add(spokes);
        addMesh(wheel, new THREE.BoxGeometry(0.07, 0.13, 0.17), material(isPlayer ? 0xb8352c : 0x555858), [side * 0.08, 0.03, 0.16]);
      }
    }

    const tailHousing = material(0x202325, 0.35, 0.42);
    for (const side of [-1, 1]) {
      const headlight = addMesh(car, new THREE.SphereGeometry(1, 16, 10), headlampMaterial, [side * 0.58, 0.68, -1.98]);
      headlight.scale.set(0.24, 0.085, 0.055);
      addMesh(car, new THREE.BoxGeometry(0.31, 0.025, 0.025), headlampMaterial, [side * 0.58, 0.57, -2.02]);
      const lamp = new THREE.Group();
      lamp.position.set(side * 0.035, 0, 2.035);
      lamp.scale.x = side;
      car.add(lamp);

      const bezelShape = new THREE.Shape();
      bezelShape.moveTo(0, 0.76);
      bezelShape.quadraticCurveTo(0.34, 0.78, 0.72, 0.86);
      bezelShape.quadraticCurveTo(0.8, 0.86, 0.8, 0.79);
      bezelShape.lineTo(0.75, 0.67);
      bezelShape.quadraticCurveTo(0.38, 0.73, 0, 0.68);
      bezelShape.closePath();
      const bezelGeometry = new THREE.ExtrudeGeometry(bezelShape, {
        depth: 0.045,
        bevelEnabled: true,
        bevelSegments: 2,
        bevelSize: 0.012,
        bevelThickness: 0.012,
      });
      addMesh(lamp, bezelGeometry, tailHousing, [0, 0, 0]);

      const lensShape = new THREE.Shape();
      lensShape.moveTo(0.025, 0.755);
      lensShape.quadraticCurveTo(0.34, 0.775, 0.69, 0.835);
      lensShape.quadraticCurveTo(0.75, 0.835, 0.75, 0.785);
      lensShape.lineTo(0.71, 0.695);
      lensShape.quadraticCurveTo(0.36, 0.745, 0.025, 0.7);
      lensShape.closePath();
      const lensGeometry = new THREE.ExtrudeGeometry(lensShape, {
        depth: 0.018,
        bevelEnabled: true,
        bevelSegments: 2,
        bevelSize: 0.006,
        bevelThickness: 0.006,
      });
      addMesh(lamp, lensGeometry, tailLamp, [0, 0, 0.05]);
    }
    addMesh(car, new THREE.BoxGeometry(0.65, 0.14, 0.06), darkTrim, [0, 0.53, -2.03]);
    addMesh(car, new THREE.BoxGeometry(0.62, 0.16, 0.04), darkTrim, [0, 0.55, 2.075]);
    const plate = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 0.12), licensePlateMaterial);
    plate.position.set(0, 0.55, 2.101);
    car.add(plate);
    addMesh(car, new THREE.BoxGeometry(0.055, 0.22, 0.08), darkTrim, [0, 0.42, 1.98]);

    for (const side of [-1, 1]) {
      const exhaust = addMesh(car, new THREE.CylinderGeometry(0.065, 0.065, 0.07, 12), chrome, [side * 0.5, 0.38, 2.04]);
      exhaust.rotation.x = Math.PI / 2;
    }

    if (isPlayer) {
      for (const side of [-1, 1]) {
        addMesh(car, new THREE.BoxGeometry(0.055, 0.18, 0.09), paint, [side * 0.48, 0.91, 1.66], true);
      }
      addMesh(car, new THREE.BoxGeometry(1.2, 0.08, 0.2), paint, [0, 1.02, 1.72], true);
    }

    car.userData.paint = paint;
    car.userData.wheels = wheelGroups;
    car.userData.frontWheels = frontWheels;
    return car;
  }

  function clearRoute() {
    if (!routeGroup) return;
    scene.remove(routeGroup);
    routeGroup.traverse((object) => {
      if (object.isMesh) {
        object.geometry.dispose();
        if (Array.isArray(object.material)) object.material.forEach((entry) => entry.dispose());
        else object.material.dispose();
      }
    });
    routeGroup = null;
    decorations.length = 0;
    laneMarks.length = 0;
    laneMarkMesh = null;
    treeParts = [];
  }

  function makeRoadTexture() {
    const textureCanvas = document.createElement("canvas");
    textureCanvas.width = 256;
    textureCanvas.height = 512;
    const context = textureCanvas.getContext("2d");
    context.fillStyle = "#363a3a";
    context.fillRect(0, 0, 256, 512);
    for (let i = 0; i < 9000; i += 1) {
      const shade = Math.floor(Math.random() * 48) + 75;
      context.fillStyle = `rgba(${shade},${shade},${shade},${Math.random() * 0.12})`;
      context.fillRect(Math.random() * 256, Math.random() * 512, Math.random() * 2 + 0.5, Math.random() * 2 + 0.5);
    }
    roadTexture = new THREE.CanvasTexture(textureCanvas);
    roadTexture.colorSpace = THREE.SRGBColorSpace;
    roadTexture.wrapS = THREE.RepeatWrapping;
    roadTexture.wrapT = THREE.RepeatWrapping;
    roadTexture.repeat.set(1, 42);
    roadTexture.anisotropy = renderer.capabilities.getMaxAnisotropy();
  }

  function makeTree(type, groundColor) {
    const group = new THREE.Group();
    const trunkMat = material(type === "palm" ? 0x72513a : 0x564637);
    const green = material(type === "broadleaf" ? 0x416548 : type === "palm" ? 0x466d4b : 0x315541);
    const snow = material(0xe9f0ef, 0.82);
    const trunk = addMesh(group, new THREE.CylinderGeometry(0.12, 0.23, type === "palm" ? 3.6 : 2.7, 7), trunkMat, [0, 1.35, 0], true);
    if (type === "pine" || type === "snow-pine") {
      [1.55, 2.15, 2.68].forEach((height, index) => {
        const radius = 1.18 - index * 0.22;
        addMesh(group, new THREE.ConeGeometry(radius, 1.8 - index * 0.18, 7), green, [0, height, 0], true);
        if (type === "snow-pine") {
          addMesh(group, new THREE.ConeGeometry(radius * 0.73, 1.25 - index * 0.12, 7), snow, [0, height + 0.11, 0], true);
        }
      });
    } else if (type === "palm") {
      trunk.rotation.z = -0.11;
      for (let i = 0; i < 6; i += 1) {
        const leaf = addMesh(group, new THREE.ConeGeometry(0.23, 2.3, 5), green, [0, 3.1, 0], true);
        leaf.rotation.z = Math.PI / 2;
        leaf.rotation.y = (i / 6) * Math.PI * 2;
        leaf.position.x = Math.cos(leaf.rotation.y) * 0.75;
        leaf.position.z = Math.sin(leaf.rotation.y) * 0.75;
      }
    } else {
      const foliage = material(type === "rock" ? groundColor : 0x557b53);
      const canopy = addMesh(group, new THREE.IcosahedronGeometry(1.35, 1), foliage, [0, 2.45, 0], true);
      canopy.scale.set(0.92, 1.05, 0.9);
      if (type === "rock") {
        canopy.geometry.dispose();
        canopy.geometry = new THREE.DodecahedronGeometry(1.25, 0);
        canopy.scale.set(1.4, 1.2, 1.15);
      }
    }
    return group;
  }

  function makeRoute(index) {
    clearRoute();
    const route = routes[index];
    routeGroup = new THREE.Group();
    scene.add(routeGroup);
    scene.background = new THREE.Color(route.sky);
    scene.fog = new THREE.Fog(route.fog, 70, 310);
    hemiLight.color.setHex(route.sky);
    sun.color.setHex(index === 3 ? 0xe4edf2 : 0xffedcf);
    const groundMat = material(route.ground, 1);
    const ground = addMesh(routeGroup, new THREE.PlaneGeometry(1000, 700), groundMat, [0, -0.23, -180]);
    ground.rotation.x = -Math.PI / 2;

    if (index === 4) {
      const sea = addMesh(routeGroup, new THREE.PlaneGeometry(460, 380), material(0x478d9a, 0.36, 0.12), [-270, -0.17, -155]);
      sea.rotation.x = -Math.PI / 2;
      const shore = addMesh(routeGroup, new THREE.PlaneGeometry(22, 380), material(0xd1bd8c), [-19, -0.16, -5]);
      shore.rotation.x = -Math.PI / 2;
    }

    const hillMat = material(route.hill);
    for (let i = 0; i < 15; i += 1) {
      const side = i % 2 === 0 ? -1 : 1;
      const distance = 28 + Math.random() * 100;
      const hill = addMesh(
        routeGroup,
        new THREE.ConeGeometry(index === 2 ? 18 + Math.random() * 18 : 15 + Math.random() * 22, index === 2 ? 32 + Math.random() * 42 : 14 + Math.random() * 30, 7),
        hillMat,
        [side * distance, index === 2 ? 12 : 4, -185 - Math.random() * 170],
        true,
      );
      hill.rotation.y = Math.random() * Math.PI;
      if (index === 2 || index === 3) {
        addMesh(routeGroup, new THREE.ConeGeometry(10 + Math.random() * 10, 18 + Math.random() * 20, 7), material(0xdde4e4), [hill.position.x, hill.position.y + 16, hill.position.z], true);
      }
    }

    if (!roadTexture) makeRoadTexture();
    roadMaterial = new THREE.MeshStandardMaterial({ map: roadTexture, color: route.road, roughness: 0.91 });
    const asphalt = addMesh(routeGroup, new THREE.PlaneGeometry(11.5, 700), roadMaterial, [0, -0.11, -180]);
    asphalt.rotation.x = -Math.PI / 2;

    const edgeMaterial = material(index === 3 ? 0xe6e8e6 : 0xcac2ad, 0.8);
    for (const side of [-1, 1]) {
      const shoulder = addMesh(routeGroup, new THREE.BoxGeometry(0.27, 0.025, 700), edgeMaterial, [side * 5.62, -0.075, -180]);
      shoulder.receiveShadow = true;
      const rail = addMesh(routeGroup, new THREE.BoxGeometry(0.13, 0.13, 700), material(index === 3 ? 0xc4cdd0 : 0x9c9b91, 0.4, 0.55), [side * 6.3, 0.43, -180]);
      rail.castShadow = true;
    }

    laneMarkMesh = new THREE.InstancedMesh(
      new THREE.BoxGeometry(0.11, 0.018, 5.2),
      material(0xf0e4c4, 0.65),
      72,
    );
    laneMarkMesh.receiveShadow = true;
    const laneMatrix = new THREE.Matrix4();
    let laneIndex = 0;
    for (const x of [-1.9, 1.9]) {
      for (let i = 0; i < 36; i += 1) {
        const z = -i * 8 - 3;
        laneMarks.push({ index: laneIndex, x, z });
        laneMatrix.makeTranslation(x, -0.065, z);
        laneMarkMesh.setMatrixAt(laneIndex, laneMatrix);
        laneIndex += 1;
      }
    }
    laneMarkMesh.instanceMatrix.needsUpdate = true;
    routeGroup.add(laneMarkMesh);

    if (index === 0) {
      for (const side of [-1, 1]) {
        for (let i = 0; i < 5; i += 1) {
          const post = addMesh(routeGroup, new THREE.BoxGeometry(0.15, 0.7, 0.12), material(0xeee6d4), [side * 7.2, 0.26, -22 - i * 37]);
          addMesh(routeGroup, new THREE.BoxGeometry(0.19, 0.13, 0.14), material(0xb85d4a), [side * 7.2, 0.51, -22 - i * 37]);
          post.castShadow = true;
        }
      }
    }

    const tree = makeTree(route.tree, route.hill);
    treeParts = tree.children.map((part) => {
      part.updateMatrix();
      const mesh = new THREE.InstancedMesh(part.geometry, part.material, 84);
      mesh.castShadow = true;
      mesh.receiveShadow = false;
      routeGroup.add(mesh);
      return { mesh, localMatrix: part.matrix.clone() };
    });

    let decorationIndex = 0;
    for (const side of [-1, 1]) {
      for (let i = 0; i < 42; i += 1) {
        const decoration = {
          index: decorationIndex,
          side,
          x: side * (8.7 + Math.random() * 10),
          z: -i * 7.2 - Math.random() * 5,
          scale: 0.72 + Math.random() * 1.45,
          rotation: Math.random() * Math.PI * 2,
        };
        updateDecoration(decoration);
        decorations.push(decoration);
        decorationIndex += 1;
      }
    }
    treeParts.forEach((part) => { part.mesh.instanceMatrix.needsUpdate = true; });

    biomeOutput.textContent = route.name;
  }

  function resetRun() {
    traffic.forEach((car) => {
      scene.remove(car.object);
      car.object.traverse((object) => {
        if (object.isMesh) {
          object.geometry.dispose();
          if (Array.isArray(object.material)) object.material.forEach((entry) => entry.dispose());
          else object.material.dispose();
        }
      });
    });
    traffic.length = 0;
    distance = 0;
    elapsed = 0;
    spawnTimer = 1.1;
    steer = 0;
    player.position.x = 0;
    player.rotation.y = 0;
    updateHud(108);
  }

  function showMessage(title, copy, buttonText) {
    messageTitle.textContent = title;
    messageCopy.textContent = copy;
    startButton.innerHTML = `${buttonText} <span aria-hidden="true">→</span>`;
    message.classList.remove("is-hidden");
  }

  const screenWakeLockWarning = "Browserul nu permite menținerea ecranului activ. Dezactivează temporar blocarea automată din setările telefonului.";

  function releaseScreenWakeLock() {
    const wakeLock = screenWakeLock;
    screenWakeLock = null;
    if (wakeLock && !wakeLock.released) {
      wakeLock.release().catch((error) => {
        console.warn("Nu s-a putut elibera blocarea ecranului.", error);
      });
    }
  }

  async function requestScreenWakeLock() {
    if (screenWakeLock && !screenWakeLock.released) return;
    if (wakeLockRequest) return wakeLockRequest;
    if (!("wakeLock" in navigator)) {
      status.textContent = screenWakeLockWarning;
      return;
    }

    wakeLockRequest = Promise.resolve()
      .then(() => navigator.wakeLock.request("screen"))
      .then((wakeLock) => {
        if (!gameRunning || gamePaused || disposed || document.hidden) {
          return wakeLock.release();
        }
        screenWakeLock = wakeLock;
        if (status.textContent === screenWakeLockWarning) status.textContent = "";
        wakeLock.addEventListener("release", () => {
          if (screenWakeLock === wakeLock) screenWakeLock = null;
        });
        return undefined;
      })
      .catch((error) => {
        console.warn("Browserul nu a permis menținerea ecranului activ.", error);
        status.textContent = screenWakeLockWarning;
      })
      .finally(() => {
        wakeLockRequest = null;
      });
    return wakeLockRequest;
  }

  function beginDrive() {
    resetRun();
    gamePaused = false;
    gameRunning = true;
    void requestScreenWakeLock();
    lastFrame = performance.now();
    message.classList.add("is-hidden");
    pauseButton.hidden = false;
    pauseButton.setAttribute("aria-label", "Pauzează cursa");
  }

  function updateHud(speed) {
    speedOutput.innerHTML = `${Math.round(speed)} <small>KM/H</small>`;
    distanceOutput.innerHTML = `${distance.toFixed(2)} <small>KM</small>`;
  }

  function saveBestDistance() {
    if (distance <= bestDistance) return false;
    bestDistance = distance;
    localStorage.setItem("car-game-best-distance", bestDistance.toFixed(2));
    bestOutput.innerHTML = `${bestDistance.toFixed(2)} <small>KM</small>`;
    return true;
  }

  function addTraffic() {
    const lane = [-3.55, 0, 3.55][Math.floor(Math.random() * 3)];
    if (traffic.some((car) => car.object.position.z < -75 && Math.abs(car.object.position.x - lane) < 2.5)) return;
    const color = carColors[Math.floor(Math.random() * carColors.length)];
    const style = trafficStyles[Math.floor(Math.random() * trafficStyles.length)];
    const vehicle = createCar(color, false, style);
    vehicle.scale.setScalar(0.91 + Math.random() * 0.12);
    vehicle.position.set(lane, 0, -112 - Math.random() * 26);
    scene.add(vehicle);
    traffic.push({ object: vehicle, factor: 1.08 + Math.random() * 0.24 });
  }

  function finishDrive() {
    gameRunning = false;
    gamePaused = false;
    releaseScreenWakeLock();
    pauseButton.hidden = true;
    const record = saveBestDistance();
    messageCopy.textContent = `Ai parcurs ${distance.toFixed(2)} km. ${record ? "Un nou record personal!" : "Drumul te așteaptă din nou."}`;
    showMessage("Cursa s-a încheiat.", messageCopy.textContent, "Condu din nou");
  }

  function togglePause() {
    if (!gameRunning) return;
    gamePaused = !gamePaused;
    if (gamePaused) {
      releaseScreenWakeLock();
      showMessage("Ia o pauză.", "Drumul te așteaptă aici.", "Continuă cursa");
      pauseButton.setAttribute("aria-label", "Reia cursa");
    } else {
      void requestScreenWakeLock();
      message.classList.add("is-hidden");
      pauseButton.setAttribute("aria-label", "Pauzează cursa");
      lastFrame = performance.now();
    }
  }

  function toggleView() {
    firstPerson = !firstPerson;
    if (player.userData.setFirstPerson) player.userData.setFirstPerson(firstPerson);
    else player.visible = !firstPerson;
    viewButton.setAttribute("aria-pressed", String(firstPerson));
    viewButton.setAttribute("aria-label", firstPerson
      ? "Comută la perspectiva din spate"
      : "Comută la perspectiva întâi");
    viewButton.innerHTML = firstPerson
      ? "◉ <span>PERSOANA I</span>"
      : "◎ <span>CAMERĂ DIN SPATE</span>";
  }

  function currentFullscreenElement() {
    return document.fullscreenElement || document.webkitFullscreenElement || null;
  }

  async function lockPortraitOrientation() {
    if (currentFullscreenElement() !== gameShell) return;
    const orientation = screen.orientation;
    if (!orientation || typeof orientation.lock !== "function") {
      status.textContent = "Acest browser nu permite blocarea orientării în ecran complet.";
      return;
    }

    try {
      await orientation.lock("portrait");
      if (currentFullscreenElement() !== gameShell) orientation.unlock?.();
    } catch (error) {
      if (currentFullscreenElement() === gameShell) {
        console.warn("Orientarea portret nu a putut fi blocată.", error);
        status.textContent = "Dispozitivul nu a permis blocarea orientării în ecran complet.";
      }
    }
  }

  function unlockOrientation() {
    const orientation = screen.orientation;
    if (orientation && typeof orientation.unlock === "function") orientation.unlock();
    if (status.textContent.includes("blocarea orientării")) status.textContent = "";
  }

  function updateFullscreenButton() {
    const isNativeFullscreen = currentFullscreenElement() === gameShell;
    const isFullscreen = gameShell.classList.contains("is-fullscreen") || isNativeFullscreen;
    if (!isNativeFullscreen) unlockOrientation();
    fullscreenButton.setAttribute("aria-pressed", String(isFullscreen));
    fullscreenButton.setAttribute("aria-label", isFullscreen
      ? "Ieși din ecranul complet"
      : "Activează ecranul complet");
    fullscreenButton.title = isFullscreen ? "Ieși din ecranul complet" : "Activează ecranul complet";
    fullscreenButton.textContent = isFullscreen ? "⤢" : "⛶";
  }

  async function toggleFullscreen() {
    const isNativeFullscreen = currentFullscreenElement() === gameShell;
    if (isNativeFullscreen) {
      const exit = document.exitFullscreen || document.webkitExitFullscreen;
      if (!exit) {
        status.textContent = "Browserul nu permite ieșirea din ecranul complet. Apasă Esc.";
        return;
      }
      try {
        await exit.call(document);
      } catch (error) {
        console.warn("Browserul nu a permis ieșirea din ecranul complet.", error);
        status.textContent = "Nu s-a putut închide ecranul complet. Apasă Esc pentru a ieși.";
      }
      return;
    }

    if (gameShell.classList.contains("is-fullscreen")) {
      gameShell.classList.remove("is-fullscreen");
      status.textContent = "";
      updateFullscreenButton();
      return;
    }

    const request = gameShell.requestFullscreen || gameShell.webkitRequestFullscreen;
    if (!request) {
      gameShell.classList.add("is-fullscreen");
      status.textContent = "Browserul nu oferă ecran complet nativ; jocul ocupă fereastra disponibilă.";
      updateFullscreenButton();
      return;
    }

    try {
      await request.call(gameShell);
      if (currentFullscreenElement() !== gameShell) {
        gameShell.classList.add("is-fullscreen");
        status.textContent = "Ecranul complet nativ nu este disponibil; jocul ocupă fereastra.";
      } else {
        status.textContent = "";
        await lockPortraitOrientation();
      }
      updateFullscreenButton();
    } catch (error) {
      console.warn("Browserul nu a permis activarea ecranului complet nativ.", error);
      gameShell.classList.add("is-fullscreen");
      status.textContent = "Modul nativ nu este disponibil; jocul s-a extins pe ecran.";
      updateFullscreenButton();
    }
  }

  function newRoute() {
    saveBestDistance();
    const nextRoute = (routeIndex + 1 + Math.floor(Math.random() * (routes.length - 1))) % routes.length;
    routeIndex = nextRoute;
    makeRoute(routeIndex);
    gameRunning = false;
    gamePaused = false;
    releaseScreenWakeLock();
    pauseButton.hidden = true;
    resetRun();
    showMessage("Alege un alt peisaj.", "Un drum nou te așteaptă.", "Pornește la drum");
  }

  function currentSteer() {
    let direction = 0;
    if (pressedKeys.has("ArrowLeft") || pressedKeys.has("a") || pressedKeys.has("A")) direction -= 1;
    if (pressedKeys.has("ArrowRight") || pressedKeys.has("d") || pressedKeys.has("D")) direction += 1;
    for (const value of pointerDirections.values()) direction += value;
    if (steeringMode === "tilt") direction += tiltInput;
    return Math.max(-1, Math.min(1, direction));
  }

  function onDeviceOrientation(event) {
    if (!Number.isFinite(event.gamma)) {
      steeringMode = "touch";
      window.removeEventListener("deviceorientation", onDeviceOrientation);
      steeringModeButton.setAttribute("aria-pressed", "false");
      steeringModeButton.setAttribute("aria-label", "Activează virarea prin înclinarea telefonului");
      steeringModeButton.innerHTML = "↔ <span>TACTILĂ</span>";
      view.classList.remove("is-tilt-steering");
      steerHint.textContent = "VIREAZĂ";
      tiltTarget = 0;
      tiltInput = 0;
      tiltNeutral = null;
      status.textContent = "Senzorul de orientare nu transmite date. Poți vira folosind butoanele tactile.";
      return;
    }
    if (tiltNeutral === null) {
      tiltNeutral = event.gamma;
      steerHint.textContent = "ÎNCLINĂ STÂNGA / DREAPTA";
      status.textContent = "Înclină ușor telefonul spre stânga sau dreapta ca să virezi.";
      return;
    }
    const angle = event.gamma - tiltNeutral;
    const deadZone = 3;
    tiltTarget = Math.sign(angle) * Math.min(Math.max(Math.abs(angle) - deadZone, 0) / 22, 1);
  }

  function setTouchSteering() {
    steeringMode = "touch";
    window.removeEventListener("deviceorientation", onDeviceOrientation);
    tiltNeutral = null;
    tiltTarget = 0;
    tiltInput = 0;
    pointerDirections.clear();
    touchButtons.forEach((button) => button.classList.remove("is-pressed"));
    view.classList.remove("is-tilt-steering");
    steeringModeButton.setAttribute("aria-pressed", "false");
    steeringModeButton.setAttribute("aria-label", "Activează virarea prin înclinarea telefonului");
    steeringModeButton.innerHTML = "↔ <span>TACTILĂ</span>";
    steerHint.textContent = "VIREAZĂ";
    status.textContent = "";
  }

  async function enableTiltSteering(requestPermission = true) {
    const orientation = window.DeviceOrientationEvent;
    if (!orientation) {
      status.textContent = "Telefonul sau browserul nu oferă senzor de orientare. Folosește butoanele tactile.";
      return false;
    }

    steeringModeButton.disabled = true;
    try {
      if (requestPermission && !tiltPermissionGranted && typeof orientation.requestPermission === "function") {
        const permission = await orientation.requestPermission();
        if (permission !== "granted") {
          status.textContent = "Accesul la senzorul de orientare a fost refuzat. Poți folosi butoanele tactile.";
          return false;
        }
        tiltPermissionGranted = true;
      }
      steeringMode = "tilt";
      tiltNeutral = null;
      tiltTarget = 0;
      tiltInput = 0;
      pointerDirections.clear();
      touchButtons.forEach((button) => button.classList.remove("is-pressed"));
      view.classList.add("is-tilt-steering");
      steeringModeButton.setAttribute("aria-pressed", "true");
      steeringModeButton.setAttribute("aria-label", "Revino la virarea tactilă");
      steeringModeButton.innerHTML = "↔ <span>ÎNCLINARE</span>";
      steerHint.textContent = "ȚINE TELEFONUL DREPT";
      status.textContent = "Ține telefonul drept pentru calibrare.";
      window.addEventListener("deviceorientation", onDeviceOrientation);
      return true;
    } catch (error) {
      console.error("Nu s-a putut activa senzorul de orientare.", error);
      status.textContent = "Nu s-a putut activa senzorul de orientare. Verifică permisiunile telefonului.";
      return false;
    } finally {
      steeringModeButton.disabled = false;
    }
  }

  async function toggleSteeringMode() {
    if (steeringMode === "tilt") {
      setTouchSteering();
      return;
    }
    await enableTiltSteering();
  }

  async function startDriveFromButton() {
    if (steeringMode === "tilt" && !tiltPermissionGranted) {
      const enabled = await enableTiltSteering();
      if (!enabled) {
        setTouchSteering();
        status.textContent = "Virarea prin înclinare nu a putut fi activată. Poți folosi butoanele tactile.";
      }
    }
    beginDrive();
  }

  function onKeyDown(event) {
    if (view.closest(".game").hidden) return;
    if (["ArrowLeft", "ArrowRight", "a", "A", "d", "D", " "].includes(event.key)) event.preventDefault();
    pressedKeys.add(event.key);
    if (!event.repeat && (event.key === "v" || event.key === "V")) toggleView();
    if (event.key === "Escape") {
      if (gameShell.classList.contains("is-fullscreen")) {
        gameShell.classList.remove("is-fullscreen");
        status.textContent = "";
        updateFullscreenButton();
      } else if (fullscreenButton.getAttribute("aria-pressed") === "true") {
        event.preventDefault();
        toggleFullscreen();
      } else {
        togglePause();
      }
    }
  }

  function onKeyUp(event) {
    pressedKeys.delete(event.key);
  }

  touchButtons.forEach((button) => {
    button.addEventListener("pointerdown", (event) => {
      event.preventDefault();
      button.setPointerCapture(event.pointerId);
      pointerDirections.set(event.pointerId, button.dataset.steer === "left" ? -1 : 1);
      button.classList.add("is-pressed");
    });
    const release = (event) => {
      pointerDirections.delete(event.pointerId);
      if (button.hasPointerCapture(event.pointerId)) button.releasePointerCapture(event.pointerId);
      const direction = button.dataset.steer === "left" ? -1 : 1;
      if (!Array.from(pointerDirections.values()).includes(direction)) button.classList.remove("is-pressed");
    };
    button.addEventListener("pointerup", release);
    button.addEventListener("pointercancel", release);
    button.addEventListener("lostpointercapture", release);
  });

  steeringModeButton.addEventListener("click", toggleSteeringMode);
  startButton.addEventListener("click", startDriveFromButton);
  pauseButton.addEventListener("click", togglePause);
  viewButton.addEventListener("click", toggleView);
  fullscreenButton.addEventListener("click", toggleFullscreen);
  routeButton.addEventListener("click", newRoute);
  document.addEventListener("fullscreenchange", updateFullscreenButton);
  document.addEventListener("webkitfullscreenchange", updateFullscreenButton);
  window.addEventListener("keydown", onKeyDown);
  window.addEventListener("keyup", onKeyUp);
  window.addEventListener("blur", () => {
    pressedKeys.clear();
    pointerDirections.clear();
    touchButtons.forEach((button) => button.classList.remove("is-pressed"));
    if (steeringMode === "tilt") {
      tiltNeutral = null;
      tiltTarget = 0;
      tiltInput = 0;
      steerHint.textContent = "ȚINE TELEFONUL DREPT";
    }
  });

  function resize() {
    const width = Math.max(1, view.clientWidth);
    const height = Math.max(1, view.clientHeight);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  }

  const resizeObserver = new ResizeObserver(resize);
  const sectionObserver = new MutationObserver(() => {
    if (!gameSection.hidden && !animationFrame && !disposed) {
      lastFrame = performance.now();
      animationFrame = window.requestAnimationFrame(animate);
    }
  });
  resizeObserver.observe(view);
  sectionObserver.observe(gameSection, { attributes: true, attributeFilter: ["hidden"] });
  if (window.matchMedia("(pointer: coarse)").matches && window.DeviceOrientationEvent) {
    void enableTiltSteering(false);
  }
  makeRoute(routeIndex);
  resize();

  function animate(now) {
    if (disposed) return;
    if (gameSection.hidden) {
      lastFrame = now;
      animationFrame = 0;
      return;
    }
    animationFrame = window.requestAnimationFrame(animate);
    const dt = Math.min((now - lastFrame) / 1000, 0.05);
    lastFrame = now;
    tiltInput += (tiltTarget - tiltInput) * Math.min(dt * 8, 1);

    if (gameRunning && !gamePaused) {
      elapsed += dt;
      const speed = 108 + Math.min(elapsed * 3.5, 132);
      distance += (speed / 3600) * dt;
      updateHud(speed);
      steer = currentSteer();
      player.position.x = THREE.MathUtils.clamp(player.position.x + steer * dt * 7.1, -4.05, 4.05);
      player.rotation.y += ((-steer * 0.12) - player.rotation.y) * Math.min(dt * 5, 1);

      const worldSpeed = (speed / 3.6) * 0.44;
      player.userData.frontWheels.forEach((wheel) => { wheel.rotation.y = -steer * 0.16; });
      player.userData.wheels.forEach((wheel) => { wheel.rotation.x -= (worldSpeed * dt) / 0.38; });
      laneMarks.forEach((mark) => {
        mark.z += worldSpeed * dt;
        if (mark.z > 14) mark.z -= 288;
        movingMatrix.makeTranslation(mark.x, -0.065, mark.z);
        laneMarkMesh.setMatrixAt(mark.index, movingMatrix);
      });
      laneMarkMesh.instanceMatrix.needsUpdate = true;
      decorations.forEach((decoration) => {
        decoration.z += worldSpeed * dt;
        if (decoration.z > 24) {
          decoration.z -= 310 + Math.random() * 20;
          decoration.x = decoration.side * (8.7 + Math.random() * 10);
        }
        updateDecoration(decoration);
      });
      treeParts.forEach((part) => { part.mesh.instanceMatrix.needsUpdate = true; });

      spawnTimer -= dt;
      if (spawnTimer <= 0) {
        addTraffic();
        spawnTimer = Math.max(0.68, 1.48 - elapsed * 0.006) + Math.random() * 0.62;
      }

      for (let i = traffic.length - 1; i >= 0; i -= 1) {
        const other = traffic[i];
        other.object.position.z += worldSpeed * other.factor * dt;
        other.object.userData.wheels.forEach((wheel) => {
          wheel.rotation.x += (worldSpeed * other.factor * dt) / 0.38;
        });
        if (Math.abs(other.object.position.x - player.position.x) < 1.65
          && Math.abs(other.object.position.z - player.position.z) < 3.25) {
          finishDrive();
          break;
        }
        if (other.object.position.z > 16) {
          scene.remove(other.object);
          other.object.traverse((object) => {
            if (object.isMesh) {
              object.geometry.dispose();
              if (Array.isArray(object.material)) object.material.forEach((entry) => entry.dispose());
              else object.material.dispose();
            }
          });
          traffic.splice(i, 1);
        }
      }
    }

    if (firstPerson) {
      camera.position.set(player.position.x, 0.86, 0.18);
      camera.lookAt(player.position.x, 0.78, -32);
    } else {
      const desired = new THREE.Vector3(player.position.x * 0.58, 4.7, 9.7);
      camera.position.lerp(desired, 1 - Math.pow(0.0008, dt));
      camera.lookAt(player.position.x * 0.18, 0.72, -22);
    }
    renderer.render(scene, camera);
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden && gameRunning && !gamePaused) togglePause();
  });
  animationFrame = window.requestAnimationFrame(animate);

  return () => {
    disposed = true;
    releaseScreenWakeLock();
    window.cancelAnimationFrame(animationFrame);
    resizeObserver.disconnect();
    sectionObserver.disconnect();
    window.removeEventListener("keydown", onKeyDown);
    window.removeEventListener("keyup", onKeyUp);
    fullscreenButton.removeEventListener("click", toggleFullscreen);
    document.removeEventListener("fullscreenchange", updateFullscreenButton);
    document.removeEventListener("webkitfullscreenchange", updateFullscreenButton);
    window.removeEventListener("deviceorientation", onDeviceOrientation);
    renderer.dispose();
    roadTexture?.dispose();
  };
}
