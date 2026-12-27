const levels = [
  ...[
    [7, 7], [8, 7], [7, 9], [9, 8], [8, 9],
    [9, 9], [10, 8], [8, 10], [10, 9], [9, 10],
  ].map(([columns, rows]) => ({ columns, rows, difficulty: "ÎNCEPĂTOR", braid: 0.15 })),
  ...[
    [10, 11], [11, 10], [11, 12], [12, 11], [12, 13],
    [13, 12], [13, 14], [14, 13], [14, 15], [15, 14],
  ].map(([columns, rows]) => ({ columns, rows, difficulty: "AVANSAT", braid: 0.1 })),
  ...[
    [15, 16], [16, 15], [16, 17], [17, 16], [17, 18],
    [18, 17], [18, 19], [19, 18], [19, 20], [20, 19],
  ].map(([columns, rows]) => ({ columns, rows, difficulty: "EXPERT", braid: 0.06 })),
];

const directions = [
  { name: "north", column: 0, row: -1, opposite: "south" },
  { name: "east", column: 1, row: 0, opposite: "west" },
  { name: "south", column: 0, row: 1, opposite: "north" },
  { name: "west", column: -1, row: 0, opposite: "east" },
];

function shuffle(items) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled;
}

function createMaze(columns, rows, braid) {
  const cells = Array.from({ length: rows }, () => Array.from({ length: columns }, () => ({
    north: true,
    east: true,
    south: true,
    west: true,
    visited: false,
  })));
  const stack = [[0, 0]];
  cells[0][0].visited = true;

  while (stack.length) {
    const [column, row] = stack[stack.length - 1];
    const neighbors = shuffle(directions.filter((direction) => {
      const nextColumn = column + direction.column;
      const nextRow = row + direction.row;
      return nextColumn >= 0 && nextColumn < columns
        && nextRow >= 0 && nextRow < rows
        && !cells[nextRow][nextColumn].visited;
    }));

    if (!neighbors.length) {
      stack.pop();
      continue;
    }

    const direction = neighbors[0];
    const nextColumn = column + direction.column;
    const nextRow = row + direction.row;
    cells[row][column][direction.name] = false;
    cells[nextRow][nextColumn][direction.opposite] = false;
    cells[nextRow][nextColumn].visited = true;
    stack.push([nextColumn, nextRow]);
  }

  for (let row = 0; row < rows; row += 1) {
    for (let column = 0; column < columns; column += 1) {
      if (column < columns - 1 && cells[row][column].east && Math.random() < braid) {
        cells[row][column].east = false;
        cells[row][column + 1].west = false;
      }
      if (row < rows - 1 && cells[row][column].south && Math.random() < braid) {
        cells[row][column].south = false;
        cells[row + 1][column].north = false;
      }
    }
  }
  return cells;
}

export async function mountMazeGame() {
  const section = document.querySelector("#maze-game");
  const viewport = document.querySelector("#maze-viewport");
  const canvas = document.querySelector("#maze-canvas");
  const status = document.querySelector("#maze-status");
  if (!section || !viewport || !canvas || !status) {
    throw new Error("Structura jocului de labirint este incompletă.");
  }

  const THREE = await import("three");
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: false,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x10192a);
  scene.fog = new THREE.Fog(0x10192a, 25, 70);
  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
  const ambient = new THREE.HemisphereLight(0xc9e7ff, 0x20243d, 2.2);
  scene.add(ambient);
  const keyLight = new THREE.DirectionalLight(0xffdfae, 3.2);
  keyLight.position.set(-9, 18, 11);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.camera.left = -22;
  keyLight.shadow.camera.right = 22;
  keyLight.shadow.camera.top = 22;
  keyLight.shadow.camera.bottom = -22;
  keyLight.shadow.bias = -0.0003;
  scene.add(keyLight);

  const board = new THREE.Group();
  scene.add(board);
  const levelGroup = new THREE.Group();
  board.add(levelGroup);
  const wallHeight = 0.8;
  const wallThickness = 0.14;
  const cellSize = 1.25;
  const ballRadius = 0.34;
  const wallClearance = ballRadius + wallThickness / 2;
  const wallMaterial = new THREE.MeshStandardMaterial({
    color: 0x93a9c5,
    emissive: 0x243650,
    emissiveIntensity: 0.3,
    metalness: 0.2,
    roughness: 0.34,
  });
  const sideMaterial = new THREE.MeshStandardMaterial({
    color: 0x30435f,
    metalness: 0.36,
    roughness: 0.34,
  });
  const floorMaterial = new THREE.MeshStandardMaterial({
    color: 0x23344e,
    metalness: 0.18,
    roughness: 0.58,
  });
  const gridMaterial = new THREE.MeshBasicMaterial({ color: 0x628db5, transparent: true, opacity: 0.34 });
  const wallXGeometry = new THREE.BoxGeometry(cellSize, wallHeight, wallThickness);
  const wallZGeometry = new THREE.BoxGeometry(wallThickness, wallHeight, cellSize);
  const ballMaterial = new THREE.MeshStandardMaterial({
    color: 0xffc45b,
    metalness: 0.76,
    roughness: 0.2,
    emissive: 0x9a6000,
    emissiveIntensity: 0.75,
  });
  const ball = new THREE.Mesh(new THREE.SphereGeometry(ballRadius, 32, 24), ballMaterial);
  ball.castShadow = true;
  ball.receiveShadow = true;
  board.add(ball);

  const goalMaterial = new THREE.MeshStandardMaterial({
    color: 0x5df4d0,
    emissive: 0x0b947a,
    emissiveIntensity: 1.3,
    metalness: 0.45,
    roughness: 0.22,
  });
  const goal = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.055, 12, 36), goalMaterial);
  goal.rotation.x = Math.PI / 2;
  goal.position.y = 0.08;
  board.add(goal);
  const goalLight = new THREE.PointLight(0x38f2c7, 1.9, 3.5);
  goalLight.position.y = 0.7;
  board.add(goalLight);

  const levelOutput = document.querySelector("#maze-level");
  const difficultyOutput = document.querySelector("#maze-difficulty");
  const timeOutput = document.querySelector("#maze-time");
  const overlay = document.querySelector("#maze-overlay");
  const overlayTitle = document.querySelector("#maze-overlay-title");
  const overlayCopy = document.querySelector("#maze-overlay-copy");
  const startButton = document.querySelector("#maze-start-button");
  const nextButton = document.querySelector("#maze-next-button");
  const restartButton = document.querySelector("#maze-restart-button");
  const fullscreenButton = document.querySelector("#maze-fullscreen");
  const shell = viewport.closest(".maze-shell");

  let order = shuffle(levels);
  let levelIndex = 0;
  let maze;
  let boardWidth = 0;
  let boardDepth = 0;
  let ballX = 0;
  let ballZ = 0;
  let velocityX = 0;
  let velocityZ = 0;
  let sensorNeutral;
  let sensorInputX = 0;
  let sensorInputZ = 0;
  let sensorEnabled = false;
  let sensorCalibrationResolver;
  let sensorCalibrationTimeout;
  let active = false;
  let started = false;
  let starting = false;
  let completed = false;
  let elapsed = 0;
  let animationFrame = 0;
  let fullscreenResizeFrame = 0;
  let wakeLock;
  let wakeLockRequest;
  let disposed = false;
  let lastFrame = performance.now();
  let lastTimeUpdate = 0;
  let lastShadowUpdate = 0;

  function clearBoard() {
    for (const child of levelGroup.children) {
      if (child.geometry && child.geometry !== wallXGeometry && child.geometry !== wallZGeometry) {
        child.geometry.dispose();
      }
    }
    levelGroup.clear();
  }

  function addWall(column, row, edge) {
    const centerX = column * cellSize - boardWidth / 2 + cellSize / 2;
    const centerZ = row * cellSize - boardDepth / 2 + cellSize / 2;
    const mesh = new THREE.Mesh(edge === "east" || edge === "west" ? wallZGeometry : wallXGeometry, wallMaterial);
    if (edge === "north") mesh.position.set(centerX, wallHeight / 2, centerZ - cellSize / 2);
    if (edge === "south") mesh.position.set(centerX, wallHeight / 2, centerZ + cellSize / 2);
    if (edge === "east") mesh.position.set(centerX + cellSize / 2, wallHeight / 2, centerZ);
    if (edge === "west") mesh.position.set(centerX - cellSize / 2, wallHeight / 2, centerZ);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    levelGroup.add(mesh);
  }

  function buildLevel() {
    const descriptor = order[levelIndex];
    maze = createMaze(descriptor.columns, descriptor.rows, descriptor.braid);
    boardWidth = descriptor.columns * cellSize;
    boardDepth = descriptor.rows * cellSize;
    levelOutput.textContent = `${levelIndex + 1} / ${levels.length}`;
    difficultyOutput.textContent = descriptor.difficulty;
    difficultyOutput.dataset.difficulty = descriptor.difficulty.toLowerCase();
    clearBoard();

    const base = new THREE.Mesh(
      new THREE.BoxGeometry(boardWidth + 0.55, 0.34, boardDepth + 0.55),
      sideMaterial,
    );
    base.position.y = -0.19;
    base.receiveShadow = true;
    levelGroup.add(base);

    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(boardWidth, boardDepth),
      floorMaterial,
    );
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    levelGroup.add(floor);

    for (let column = 0; column <= descriptor.columns; column += 1) {
      const line = new THREE.Mesh(
        new THREE.BoxGeometry(0.012, 0.009, boardDepth),
        gridMaterial,
      );
      line.position.set(column * cellSize - boardWidth / 2, 0.012, 0);
      levelGroup.add(line);
    }
    for (let row = 0; row <= descriptor.rows; row += 1) {
      const line = new THREE.Mesh(
        new THREE.BoxGeometry(boardWidth, 0.009, 0.012),
        gridMaterial,
      );
      line.position.set(0, 0.012, row * cellSize - boardDepth / 2);
      levelGroup.add(line);
    }

    for (let row = 0; row < descriptor.rows; row += 1) {
      for (let column = 0; column < descriptor.columns; column += 1) {
        const cell = maze[row][column];
        if (row === 0 && cell.north) addWall(column, row, "north");
        if (column === 0 && cell.west) addWall(column, row, "west");
        if (cell.east) addWall(column, row, "east");
        if (cell.south) addWall(column, row, "south");
      }
    }

    ballX = -boardWidth / 2 + cellSize / 2;
    ballZ = -boardDepth / 2 + cellSize / 2;
    velocityX = 0;
    velocityZ = 0;
    ball.position.set(ballX, ballRadius + 0.01, ballZ);
    goal.position.set(boardWidth / 2 - cellSize / 2, 0.08, boardDepth / 2 - cellSize / 2);
    goalLight.position.set(goal.position.x, 0.72, goal.position.z);
    board.rotation.set(0, 0, 0);
    elapsed = 0;
    timeOutput.textContent = "00:00";

    resizeRenderer();
    renderer.render(scene, camera);
  }

  function fitCamera() {
    if (!boardWidth || !boardDepth) return;
    const aspect = Math.max(viewport.clientWidth / Math.max(viewport.clientHeight, 1), 0.01);
    const verticalFovTangent = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const horizontalFovTangent = verticalFovTangent * aspect;
    const directionLength = Math.hypot(1.3, 0.72);
    const sinElevation = 1.3 / directionLength;
    const cosElevation = 0.72 / directionLength;
    const halfWidth = boardWidth / 2 + 0.275;
    const halfDepth = boardDepth / 2 + 0.275;
    const nearestDepthOffset = halfDepth * cosElevation + wallHeight * sinElevation;
    const projectedHalfHeight = halfDepth * sinElevation + wallHeight * cosElevation;
    const viewDistance = Math.max(
      halfWidth / horizontalFovTangent + nearestDepthOffset,
      projectedHalfHeight / verticalFovTangent + nearestDepthOffset,
    );
    const distance = Math.max(12, (viewDistance / directionLength) * 1.05);
    camera.position.set(0, distance * 1.3, distance * 0.72);
    camera.lookAt(0, 0, 0);
    camera.far = distance * 4;
    const cameraDistance = camera.position.length();
    scene.fog.near = cameraDistance * 0.9;
    scene.fog.far = cameraDistance * 1.8;
    camera.updateProjectionMatrix();
  }

  function resizeRenderer() {
    const width = Math.max(1, viewport.clientWidth);
    const height = Math.max(1, viewport.clientHeight);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    fitCamera();
    if (!started) renderer.render(scene, camera);
  }

  function setOverlay(title, copy, buttonText) {
    overlayTitle.textContent = title;
    overlayCopy.textContent = copy;
    startButton.innerHTML = `${buttonText} <span aria-hidden="true">→</span>`;
    overlay.hidden = false;
  }

  function updateTime() {
    const seconds = Math.floor(elapsed);
    timeOutput.textContent = `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
  }

  async function requestWakeLock() {
    if (!active || !started || document.visibilityState !== "visible") return;
    if (!("wakeLock" in navigator)) {
      status.textContent = "Acest browser nu permite menținerea ecranului activ. Jocul poate continua normal.";
      return;
    }
    if (wakeLock || wakeLockRequest) return;
    let request;
    try {
      request = navigator.wakeLock.request("screen");
      wakeLockRequest = request;
      const lock = await request;
      if (!active || !started || document.visibilityState !== "visible") {
        await lock.release();
        return;
      }
      wakeLock = lock;
      lock.addEventListener("release", () => {
        wakeLock = undefined;
        if (active && started && document.visibilityState === "visible") requestWakeLock();
      }, { once: true });
    } catch (error) {
      console.warn("Ecranul nu a putut fi menținut activ.", error);
      status.textContent = "Nu s-a putut bloca stingerea automată a ecranului. Verifică permisiunile browserului.";
    } finally {
      if (wakeLockRequest === request) wakeLockRequest = undefined;
    }
  }

  function releaseWakeLock() {
    const currentLock = wakeLock;
    wakeLock = undefined;
    if (currentLock) currentLock.release().catch((error) => {
      console.warn("Blocarea ecranului nu a putut fi eliberată corect.", error);
    });
  }

  function setSensorEnabled(enabled) {
    sensorEnabled = enabled;
    sensorNeutral = undefined;
    sensorInputX = 0;
    sensorInputZ = 0;
    if (enabled) {
      window.addEventListener("devicemotion", onDeviceMotion);
      status.textContent = "Se activează și se calibrează accelerometrul. Ține telefonul nemișcat.";
    } else {
      window.removeEventListener("devicemotion", onDeviceMotion);
      status.textContent = "";
      finishSensorCalibration(false);
    }
  }

  function finishSensorCalibration(isCalibrated) {
    if (!sensorCalibrationResolver) return;
    const resolve = sensorCalibrationResolver;
    sensorCalibrationResolver = undefined;
    window.clearTimeout(sensorCalibrationTimeout);
    sensorCalibrationTimeout = undefined;
    resolve(isCalibrated);
  }

  function onDeviceMotion(event) {
    const gravity = event.accelerationIncludingGravity;
    if (!gravity || !Number.isFinite(gravity.x) || !Number.isFinite(gravity.y)) {
      const wasStarted = started;
      setSensorEnabled(false);
      status.textContent = "Accelerometrul nu transmite date. Jocul nu poate continua fără senzor.";
      finishSensorCalibration(false);
      if (wasStarted) {
        started = false;
        releaseWakeLock();
        setOverlay("Accelerometrul nu mai răspunde.", "Apasă continuă pentru reactivarea automată a senzorului.", "Continuă");
      }
      return;
    }
    if (!sensorNeutral) {
      sensorNeutral = { x: gravity.x, y: gravity.y };
      status.textContent = "Accelerometrul este calibrat. Înclină ușor telefonul.";
      finishSensorCalibration(true);
      return;
    }
    const deadZone = 0.75;
    const sensitivity = 3.2;
    const normalize = (value) => Math.sign(value) * Math.min(Math.max(Math.abs(value) - deadZone, 0) / sensitivity, 1);
    sensorInputX = -normalize(gravity.x - sensorNeutral.x);
    sensorInputZ = -normalize(sensorNeutral.y - gravity.y);
  }

  function waitForSensorCalibration() {
    if (sensorNeutral) return Promise.resolve(true);
    return new Promise((resolve) => {
      sensorCalibrationResolver = resolve;
      sensorCalibrationTimeout = window.setTimeout(() => {
        setSensorEnabled(false);
        status.textContent = "Nu s-au primit date de la accelerometru. Verifică permisiunea și încearcă din nou.";
        finishSensorCalibration(false);
      }, 5000);
    });
  }

  async function enableSensor() {
    if (sensorEnabled) return waitForSensorCalibration();
    const motion = window.DeviceMotionEvent;
    if (!motion) {
      status.textContent = "Acest dispozitiv sau browser nu oferă accelerometru; bila nu poate fi controlată.";
      return false;
    }
    try {
      if (typeof motion.requestPermission === "function") {
        const permission = await motion.requestPermission();
        if (permission !== "granted") {
          status.textContent = "Accesul la accelerometru a fost refuzat. Permite accesul pentru a juca.";
          return false;
        }
      }
      if (!active) return false;
      setSensorEnabled(true);
      return await waitForSensorCalibration();
    } catch (error) {
      console.error("Nu s-a putut activa accelerometrul.", error);
      status.textContent = "Accelerometrul nu a putut fi activat. Verifică permisiunile telefonului.";
      return false;
    }
  }

  function cellIndex(position, count, extent) {
    return Math.max(0, Math.min(count - 1, Math.floor((position + extent / 2) / cellSize)));
  }

  function moveX(nextX) {
    const row = cellIndex(ballZ, maze.length, boardDepth);
    const direction = Math.sign(nextX - ballX);
    let column = cellIndex(ballX, maze[0].length, boardWidth);

    while (direction > 0 && column < maze[0].length) {
      const boundary = -boardWidth / 2 + (column + 1) * cellSize;
      if (maze[row][column].east) {
        if (nextX >= boundary - wallClearance) {
          nextX = boundary - wallClearance;
          velocityX = 0;
        }
        break;
      }
      if (nextX < boundary) break;
      column += 1;
    }

    while (direction < 0 && column >= 0) {
      const boundary = -boardWidth / 2 + column * cellSize;
      if (maze[row][column].west) {
        if (nextX <= boundary + wallClearance) {
          nextX = boundary + wallClearance;
          velocityX = 0;
        }
        break;
      }
      if (nextX > boundary) break;
      column -= 1;
    }

    ballX = Math.max(-boardWidth / 2 + wallClearance, Math.min(boardWidth / 2 - wallClearance, nextX));
  }

  function moveZ(nextZ) {
    const column = cellIndex(ballX, maze[0].length, boardWidth);
    const direction = Math.sign(nextZ - ballZ);
    let row = cellIndex(ballZ, maze.length, boardDepth);

    while (direction > 0 && row < maze.length) {
      const boundary = -boardDepth / 2 + (row + 1) * cellSize;
      if (maze[row][column].south) {
        if (nextZ >= boundary - wallClearance) {
          nextZ = boundary - wallClearance;
          velocityZ = 0;
        }
        break;
      }
      if (nextZ < boundary) break;
      row += 1;
    }

    while (direction < 0 && row >= 0) {
      const boundary = -boardDepth / 2 + row * cellSize;
      if (maze[row][column].north) {
        if (nextZ <= boundary + wallClearance) {
          nextZ = boundary + wallClearance;
          velocityZ = 0;
        }
        break;
      }
      if (nextZ > boundary) break;
      row -= 1;
    }

    ballZ = Math.max(-boardDepth / 2 + wallClearance, Math.min(boardDepth / 2 - wallClearance, nextZ));
  }

  function finishLevel() {
    completed = true;
    started = false;
    releaseWakeLock();
    nextButton.hidden = false;
    if (levelIndex === levels.length - 1) {
      setOverlay("Ai cucerit toate labirinturile!", "30 de niveluri completate. Vrei să încerci o nouă serie?", "Reia seria");
    } else {
      setOverlay("Ai găsit portalul!", "Următorul labirint te așteaptă.", "Următorul nivel");
    }
    startButton.hidden = true;
    nextButton.focus();
  }

  function animate(now) {
    if (!active || disposed) return;
    animationFrame = 0;
    if (!started) {
      renderer.render(scene, camera);
      return;
    }
    animationFrame = window.requestAnimationFrame(animate);
    const delta = Math.min((now - lastFrame) / 1000, 0.05);
    lastFrame = now;
    goal.rotation.y += delta * 0.8;
    goalMaterial.emissiveIntensity = 1.05 + Math.sin(now / 310) * 0.35;
    if (now - lastShadowUpdate > 250) {
      renderer.shadowMap.needsUpdate = true;
      lastShadowUpdate = now;
    }

    if (started && !completed) {
      elapsed += delta;
      const targetX = sensorInputX;
      const targetZ = sensorInputZ;
      velocityX = (velocityX + targetX * 5.2 * delta) * Math.exp(-2.7 * delta);
      velocityZ = (velocityZ + targetZ * 5.2 * delta) * Math.exp(-2.7 * delta);
      velocityX = Math.max(-3.2, Math.min(3.2, velocityX));
      velocityZ = Math.max(-3.2, Math.min(3.2, velocityZ));
      moveX(ballX + velocityX * delta);
      moveZ(ballZ + velocityZ * delta);
      ball.position.set(ballX, ballRadius + 0.01 + Math.abs(velocityX + velocityZ) * 0.012, ballZ);
      ball.rotation.x += velocityZ * delta / ballRadius;
      ball.rotation.z -= velocityX * delta / ballRadius;
      board.rotation.z += (targetX * -0.055 - board.rotation.z) * Math.min(delta * 4, 1);
      board.rotation.x += (targetZ * 0.055 - board.rotation.x) * Math.min(delta * 4, 1);
      if (now - lastTimeUpdate > 250) {
        updateTime();
        lastTimeUpdate = now;
      }
      const finalColumn = maze[0].length - 1;
      const finalRow = maze.length - 1;
      if (cellIndex(ballX, maze[0].length, boardWidth) === finalColumn
        && cellIndex(ballZ, maze.length, boardDepth) === finalRow) {
        finishLevel();
      }
    } else {
      board.rotation.z += (0 - board.rotation.z) * 0.04;
      board.rotation.x += (0 - board.rotation.x) * 0.04;
    }
    renderer.render(scene, camera);
  }

  async function beginLevel() {
    if (starting || started) return;
    if (completed) {
      levelIndex += 1;
      if (levelIndex >= levels.length) {
        order = shuffle(levels);
        levelIndex = 0;
      }
      completed = false;
      nextButton.hidden = true;
      startButton.hidden = false;
      buildLevel();
      setOverlay("Un nou labirint te așteaptă.", "Înclină telefonul pentru a ghida bila spre portal.", "Pornește nivelul");
      return;
    }
    starting = true;
    startButton.disabled = true;
    const originalLabel = startButton.innerHTML;
    startButton.textContent = "Se activează accelerometrul…";
    const sensorReady = await enableSensor();
    starting = false;
    startButton.disabled = false;
    startButton.innerHTML = originalLabel;
    if (!sensorReady) return;
    overlay.hidden = true;
    started = true;
    status.textContent = "";
    requestWakeLock();
    lastFrame = performance.now();
    if (active && !animationFrame) {
      animationFrame = window.requestAnimationFrame(animate);
    }
  }

  function restartLevel() {
    completed = false;
    started = false;
    nextButton.hidden = true;
    startButton.hidden = false;
    buildLevel();
    setOverlay("Încearcă din nou.", "Ghidează bila prin pereți și ajungi la portalul verde.", "Pornește nivelul");
    releaseWakeLock();
  }

  function isMazeFullscreen() {
    return document.fullscreenElement === shell || document.webkitFullscreenElement === shell;
  }

  async function lockPortraitOrientation() {
    if (!isMazeFullscreen()) return;
    const orientation = screen.orientation;
    if (!orientation || typeof orientation.lock !== "function") {
      status.textContent = "Acest browser nu permite blocarea orientării în ecran complet.";
      return;
    }

    try {
      await orientation.lock("portrait");
      if (!isMazeFullscreen()) orientation.unlock?.();
    } catch (error) {
      if (isMazeFullscreen()) {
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

  function setFullscreenState() {
    const isFullscreen = isMazeFullscreen();
    fullscreenButton.setAttribute("aria-pressed", String(isFullscreen));
    fullscreenButton.setAttribute("aria-label", isFullscreen ? "Ieși din ecranul complet" : "Activează ecranul complet");
    if (!isFullscreen) unlockOrientation();

    window.cancelAnimationFrame(animationFrame);
    animationFrame = 0;
    scheduleRendererResize();
  }

  function scheduleRendererResize() {
    window.cancelAnimationFrame(fullscreenResizeFrame);
    fullscreenResizeFrame = window.requestAnimationFrame(() => {
      fullscreenResizeFrame = window.requestAnimationFrame(() => {
        fullscreenResizeFrame = 0;
        resizeRenderer();
        if (active && started && !animationFrame) {
          lastFrame = performance.now();
          animationFrame = window.requestAnimationFrame(animate);
        }
      });
    });
  }

  async function toggleFullscreen() {
    try {
      const currentFullscreenElement = document.fullscreenElement || document.webkitFullscreenElement;
      if (currentFullscreenElement === shell) {
        const exitFullscreen = document.exitFullscreen || document.webkitExitFullscreen;
        if (!exitFullscreen) throw new Error("Ieșirea din ecranul complet nu este disponibilă.");
        await exitFullscreen.call(document);
      } else {
        const requestFullscreen = shell.requestFullscreen || shell.webkitRequestFullscreen;
        if (!requestFullscreen) throw new Error("Ecranul complet nu este disponibil în acest browser.");
        await requestFullscreen.call(shell);
        await lockPortraitOrientation();
      }
    } catch (error) {
      console.warn("Ecranul complet nu este disponibil.", error);
      status.textContent = "Ecranul complet nu este disponibil în acest browser.";
    }
  }

  function onVisibilityChange() {
    if (document.visibilityState !== "visible") {
      window.cancelAnimationFrame(animationFrame);
      animationFrame = 0;
      releaseWakeLock();
    } else if (active && started) {
      requestWakeLock();
      lastFrame = performance.now();
      if (!animationFrame) animationFrame = window.requestAnimationFrame(animate);
    }
  }

  function setActive(isActive) {
    if (active === isActive) return;
    active = isActive;
    if (active) {
      lastFrame = performance.now();
      if (started) {
        animationFrame = window.requestAnimationFrame(animate);
        requestWakeLock();
      } else {
        renderer.render(scene, camera);
      }
      return;
    }
    if (started) {
      started = false;
      setOverlay("Nivelul este pus pe pauză.", "Apasă continuă pentru reactivarea automată a accelerometrului.", "Continuă");
    }
    window.cancelAnimationFrame(animationFrame);
    animationFrame = 0;
    releaseWakeLock();
    if (sensorEnabled) setSensorEnabled(false);
  }

  startButton.addEventListener("click", beginLevel);
  nextButton.addEventListener("click", beginLevel);
  restartButton.addEventListener("click", restartLevel);
  fullscreenButton.addEventListener("click", toggleFullscreen);
  document.addEventListener("fullscreenchange", setFullscreenState);
  document.addEventListener("webkitfullscreenchange", setFullscreenState);
  document.addEventListener("visibilitychange", onVisibilityChange);
  window.addEventListener("resize", scheduleRendererResize);
  window.addEventListener("orientationchange", scheduleRendererResize);

  const resizeObserver = new ResizeObserver(resizeRenderer);
  resizeObserver.observe(viewport);
  buildLevel();
  return {
    setActive,
    destroy() {
      disposed = true;
      setActive(false);
      window.cancelAnimationFrame(fullscreenResizeFrame);
      fullscreenResizeFrame = 0;
      resizeObserver.disconnect();
      window.removeEventListener("devicemotion", onDeviceMotion);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      document.removeEventListener("fullscreenchange", setFullscreenState);
      document.removeEventListener("webkitfullscreenchange", setFullscreenState);
      window.removeEventListener("resize", scheduleRendererResize);
      window.removeEventListener("orientationchange", scheduleRendererResize);
      renderer.dispose();
    },
  };
}
