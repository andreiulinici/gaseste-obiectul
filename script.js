import { riddles } from "./riddles.js";

const items = [
  ["🐱", "Pisică", "Miau! Îi place să toarcă."],
  ["🍎", "Măr", "E gustos și crește în pom."],
  ["🚗", "Mașină", "Vrum-vrum! Merge pe șosea."],
  ["🐶", "Cățel", "Ham-ham! E un prieten jucăuș."],
  ["🍌", "Banană", "E galbenă și tare bună."],
  ["🦋", "Fluture", "Are aripi colorate și zboară."],
  ["☀️", "Soare", "Ne încălzește ziua."],
  ["🐘", "Elefant", "E mare și are o trompă lungă."],
  ["🐰", "Iepuraș", "Are urechi lungi și îi place să țopăie."],
  ["🐴", "Cal", "Poate galopa și face i-ha-ha."],
  ["🐮", "Vacă", "Ne dă lapte și spune muuu."],
  ["🐷", "Purceluș", "E roz și spune groh-groh."],
  ["🐑", "Oaie", "Are lână moale și spune bee."],
  ["🐔", "Găină", "Face ouă și cotcodăcește."],
  ["🦆", "Rățușcă", "Înoată în apă și face mac-mac."],
  ["🐸", "Broscuță", "Sare și îi place să stea lângă apă."],
  ["🐟", "Pește", "Înoată în apă cu înotătoarele."],
  ["🐢", "Țestoasă", "Poartă o căsuță tare în spate."],
  ["🐵", "Maimuță", "Se leagănă prin copaci."],
  ["🦁", "Leu", "Este regele animalelor și rage tare."],
  ["🐯", "Tigru", "Are dungi și lăbuțe puternice."],
  ["🐻", "Urs", "E mare și păros, îi place mierea."],
  ["🐼", "Panda", "E alb-negru și ronțăie bambus."],
  ["🦒", "Girafă", "Are un gât foarte, foarte lung."],
  ["🦓", "Zebră", "Are dungi albe și negre."],
  ["🦊", "Vulpe", "Are o coadă stufoasă și roșcată."],
  ["🐨", "Koala", "Stă în copac și mănâncă frunze."],
  ["🐧", "Pinguin", "Merge legănat și iubește frigul."],
  ["🦉", "Bufniță", "Are ochi mari și zboară noaptea."],
  ["🐦", "Pasăre", "Are pene și ciripește."],
  ["🐝", "Albinuță", "Zumzăie și face miere."],
  ["🐞", "Buburuză", "E mică, roșie și are buline."],
  ["🐌", "Melc", "Se mișcă încet și poartă o cochilie."],
  ["🕷️", "Păianjen", "Are opt piciorușe și țese o pânză."],
  ["🐳", "Balenă", "Este uriașă și trăiește în mare."],
  ["🐬", "Delfin", "Înoată repede și sare din apă."],
  ["🐙", "Caracatiță", "Are opt brațe și locuiește în mare."],
  ["🦀", "Crab", "Merge într-o parte și are clești."],
  ["🦈", "Rechin", "Este un pește mare cu mulți dinți."],
  ["🐚", "Scoică", "Se găsește pe plajă, lângă mare."],
  ["🍉", "Pepene", "E mare, verde pe dinafară și roșu înăuntru."],
  ["🍓", "Căpșună", "E mică, roșie și are semințe."],
  ["🍊", "Portocală", "E rotundă și plină de suc."],
  ["🍐", "Pară", "E dulce și are formă de clopoțel."],
  ["🍑", "Piersică", "E pufoasă și are un sâmbure mare."],
  ["🍒", "Cireșe", "Sunt mici, roșii și cresc câte două."],
  ["🍇", "Struguri", "Cresc într-un ciorchine."],
  ["🍍", "Ananas", "Are coajă țepoasă și un moț verde."],
  ["🍋", "Lămâie", "E galbenă și acrișoară."],
  ["🌽", "Porumb", "Are boabe galbene și crește pe tulpină."],
  ["🥕", "Morcov", "E portocaliu și îl ronțăie iepurașii."],
  ["🍅", "Roșie", "E rotundă, roșie și crește în grădină."],
  ["🥦", "Broccoli", "Arată ca un copăcel verde."],
  ["🍄", "Ciupercă", "Are picioruș și o pălărie rotundă."],
  ["🍞", "Pâine", "O mâncăm la masă, cu unt sau gem."],
  ["🧀", "Brânză", "E galbenă și are uneori găurele."],
  ["🎂", "Tort", "Are lumânări și îl mâncăm de ziua cuiva."],
  ["🍪", "Biscuit", "E dulce și merge bine cu lapte."],
  ["🍦", "Înghețată", "E rece și se topește la soare."],
  ["🍕", "Pizza", "Are blat rotund și multă brânză."],
  ["🥛", "Lapte", "E alb și îl bem din pahar."],
  ["🥚", "Ou", "E mic și are coajă."],
  ["⚽", "Minge", "O rostogolim și o lovim cu piciorul."],
  ["🧸", "Ursuleț", "E moale și bun de îmbrățișat."],
  ["🪁", "Zmeu", "Zboară pe cer când bate vântul."],
  ["🎈", "Balon", "Plutește în aer și e colorat."],
  ["🪆", "Păpușă", "Ne place să ne jucăm cu ea."],
  ["🧱", "Cuburi", "Le punem unul peste altul ca să construim."],
  ["📕", "Carte", "Are pagini și povești frumoase."],
  ["✏️", "Creion", "Cu el desenăm și scriem."],
  ["✂️", "Foarfecă", "Taie hârtia cu două lame."],
  ["🎒", "Ghiozdan", "Îl purtăm în spate și punem lucruri în el."],
  ["🕒", "Ceas", "Ne arată cât este ora."],
  ["🔑", "Cheie", "Cu ea deschidem ușa."],
  ["☂️", "Umbrelă", "Ne ține de ploaie."],
  ["👒", "Pălărie", "O punem pe cap când e soare."],
  ["👟", "Pantof", "Îl purtăm în picior când ieșim afară."],
  ["🧦", "Șosetă", "O punem pe picior, sub pantof."],
  ["👕", "Tricou", "Îl purtăm pe noi când e cald."],
  ["👓", "Ochelari", "Îi punem pe nas ca să vedem mai bine."],
  ["🪥", "Periuță", "Cu ea ne spălăm dinții."],
  ["🧼", "Săpun", "Face spumă când ne spălăm pe mâini."],
  ["🛏️", "Pat", "În el dormim noaptea."],
  ["🪑", "Scaun", "Pe el ne așezăm."],
  ["🏠", "Casă", "Aici locuim împreună."],
  ["🌳", "Copac", "Are trunchi, ramuri și frunze."],
  ["🌷", "Floare", "E colorată și miroase frumos."],
  ["☁️", "Nor", "Plutește pe cer și poate aduce ploaie."],
  ["🌈", "Curcubeu", "Are multe culori și apare după ploaie."],
  ["⭐", "Stea", "Strălucește pe cer noaptea."],
  ["🌙", "Lună", "O vedem pe cer când se face seară."],
  ["🔥", "Foc", "Este fierbinte și luminează."],
  ["⛄", "Om de zăpadă", "Îl facem afară când ninge."],
  ["⛰️", "Munte", "E înalt și urcăm pe potecă."],
  ["⛵", "Barcă", "Plutește pe apă."],
  ["🚂", "Tren", "Merge pe șine și are multe vagoane."],
  ["✈️", "Avion", "Zboară sus, printre nori."],
  ["🚌", "Autobuz", "Duce mulți oameni prin oraș."],
  ["🚚", "Camion", "Cară lucruri mari pe șosea."],
  ["🚜", "Tractor", "Ajută oamenii să lucreze pe câmp."],
];

const rounds = items.map((item, index) => {
  const choices = [
    item[1],
    items[(index + 1) % items.length][1],
    items[(index + 2) % items.length][1],
  ];
  const answerPosition = index % choices.length;
  choices.push(...choices.splice(0, answerPosition));
  return { object: item[0], answer: item[1], hint: item[2], choices };
});

const picture = document.querySelector("#picture");
const object = document.querySelector("#object");
const veil = document.querySelector("#veil");
const progressFill = document.querySelector("#progress-fill");
const revealButton = document.querySelector("#reveal-button");
const revealHint = document.querySelector("#reveal-hint");
const feedback = document.querySelector("#feedback");
const feedbackIcon = document.querySelector("#feedback-icon");
const feedbackText = document.querySelector("#feedback-text");
const answers = document.querySelector("#answers");
const nextButton = document.querySelector("#next-button");
const roundCount = document.querySelector("#round-count");
const scoreElement = document.querySelector("#score");
const celebration = document.querySelector("#celebration");
const soundToggle = document.querySelector("#sound-toggle");
const soundIcon = document.querySelector("#sound-icon");

let roundIndex = 0;
let score = 0;
let revealPercent = 0;
let solved = false;
let soundEnabled = false;
let audioContext;

function playTone(frequency, duration = 0.13) {
  if (!soundEnabled) return;
  audioContext ??= new window.AudioContext();
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();
  oscillator.type = "sine";
  oscillator.frequency.value = frequency;
  gain.gain.setValueAtTime(0.08, audioContext.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + duration);
  oscillator.connect(gain);
  gain.connect(audioContext.destination);
  oscillator.start();
  oscillator.stop(audioContext.currentTime + duration);
}

function showRound() {
  const round = rounds[roundIndex];
  roundCount.textContent = `${roundIndex + 1} / ${rounds.length}`;
  object.textContent = round.object;
  picture.classList.add("is-resetting");
  picture.classList.remove("is-revealed", "is-solved");
  picture.style.setProperty("--reveal", "0%");
  window.requestAnimationFrame(() => {
    window.requestAnimationFrame(() => picture.classList.remove("is-resetting"));
  });
  progressFill.style.width = "0%";
  revealPercent = 0;
  solved = false;
  revealButton.disabled = false;
  revealButton.setAttribute("aria-label", "Descoperă puțin din imagine");
  revealHint.innerHTML = '<span aria-hidden="true">👀</span> Apasă să descoperi!';
  feedback.className = "feedback";
  feedbackIcon.textContent = "💭";
  feedbackText.textContent = "Ce crezi că se ascunde?";
  nextButton.hidden = true;
  answers.hidden = false;
  answers.replaceChildren(...round.choices.map((choice) => {
    const button = document.createElement("button");
    button.className = "answer";
    button.type = "button";
    button.dataset.choice = choice;
    button.innerHTML = `<span class="answer-emoji" aria-hidden="true">${getEmoji(choice)}</span><span>${choice}</span>`;
    button.addEventListener("click", () => chooseAnswer(button, choice));
    return button;
  }));
}

function getEmoji(choice) {
  return items.find((item) => item[1] === choice)[0];
}

function revealMore() {
  if (solved) return;
  revealPercent = Math.min(100, revealPercent + 24);
  picture.classList.add("is-revealed");
  picture.style.setProperty("--reveal", `${revealPercent}%`);
  progressFill.style.width = `${revealPercent}%`;
  revealButton.setAttribute("aria-label", revealPercent === 100 ? "Imaginea este descoperită" : "Descoperă mai mult din imagine");
  playTone(480 + revealPercent * 2);
}

function chooseAnswer(button, choice) {
  if (solved) return;
  const round = rounds[roundIndex];
  if (choice === round.answer) {
    solved = true;
    score += 1;
    scoreElement.textContent = score;
    picture.classList.add("is-solved");
    revealPercent = 100;
    progressFill.style.width = "100%";
    revealButton.disabled = true;
    button.classList.add("selected-correct");
    feedback.className = "feedback correct";
    feedbackIcon.textContent = "🎉";
    feedbackText.textContent = `Bravo! Este ${round.answer.toLowerCase()}! ${round.hint}`;
    answers.querySelectorAll(".answer").forEach((answerButton) => {
      answerButton.disabled = true;
      if (answerButton !== button) answerButton.classList.add("muted");
    });
    nextButton.hidden = false;
    nextButton.innerHTML = roundIndex === rounds.length - 1
      ? 'Ai terminat! Joacă din nou <span aria-hidden="true">↻</span>'
      : 'Următorul joc <span aria-hidden="true">→</span>';
    playTone(660, 0.18);
    window.setTimeout(() => playTone(880, 0.22), 110);
    celebrate();
    return;
  }

  button.classList.add("selected-wrong");
  feedback.className = "feedback wrong";
  feedbackIcon.textContent = "🌱";
  feedbackText.textContent = "Mai încearcă! Apasă pe imagine ca să vezi mai mult.";
  button.disabled = true;
  playTone(260, 0.2);
  window.setTimeout(() => {
    button.classList.remove("selected-wrong");
    button.classList.add("muted");
  }, 420);
}

function celebrate() {
  const colors = ["#ffca65", "#9d83eb", "#ff8e9d", "#75ceb0", "#71b9e8"];
  for (let index = 0; index < 24; index += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti";
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.background = colors[index % colors.length];
    piece.style.animationDelay = `${Math.random() * 0.35}s`;
    piece.style.setProperty("--drift", `${Math.random() * 120 - 60}px`);
    celebration.append(piece);
    window.setTimeout(() => piece.remove(), 1800);
  }
}

{
  const difficultyNames = [
    "",
    "ÎNCĂLZIRE",
    "ATENȚIE",
    "LOGICĂ",
    "INTUIȚIE",
    "EXPERT",
    "FORMALĂ",
    "CUNOAȘTERE",
    "ȘTIINȚĂ",
    "FILOSOFIE",
    "MAESTRU",
  ];
  const difficultyElement = document.querySelector("#riddle-difficulty");
  const roundElement = document.querySelector("#riddle-round-count");
  const clueElement = document.querySelector("#riddle-clue");
  const form = document.querySelector("#riddle-form");
  const answerInput = document.querySelector("#riddle-answer");
  const submitButton = document.querySelector("#riddle-submit");
  const giveUpButtonElement = document.querySelector("#riddle-give-up");
  const feedbackElement = document.querySelector("#riddle-feedback");
  const feedbackIconElement = document.querySelector("#riddle-feedback-icon");
  const feedbackTextElement = document.querySelector("#riddle-feedback-text");
  const nextButtonElement = document.querySelector("#riddle-next-button");
  let riddleDeck = [];
  let riddleIndex = 0;
  let riddleCompleted = false;

  function shuffle(values) {
    const shuffled = [...values];
    for (let index = shuffled.length - 1; index > 0; index -= 1) {
      const swapIndex = Math.floor(Math.random() * (index + 1));
      [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
    }
    return shuffled;
  }

  function createRiddleDeck() {
    const difficulties = [...new Set(riddles.map(([difficulty]) => difficulty))]
      .sort((first, second) => first - second);
    return difficulties.flatMap((difficulty) => (
      shuffle(riddles.filter((riddle) => riddle[0] === difficulty))
    ));
  }

  function normalizeAnswer(value) {
    return value.trim().toLocaleLowerCase("ro-RO")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/\s+/g, " ");
  }

  function showRiddle() {
    const [difficulty, answer, clue] = riddleDeck[riddleIndex];
    difficultyElement.textContent = `NIVELUL ${difficulty} · ${difficultyNames[difficulty]}`;
    roundElement.textContent = `${riddleIndex + 1} / ${riddleDeck.length}`;
    clueElement.textContent = clue;
    answerInput.value = "";
    answerInput.disabled = false;
    submitButton.disabled = false;
    form.hidden = false;
    riddleCompleted = false;
    giveUpButtonElement.hidden = false;
    feedbackElement.className = "feedback riddle-feedback";
    feedbackIconElement.textContent = "🤔";
    feedbackTextElement.textContent = "Gândește-te bine și introdu un singur cuvânt sau o expresie.";
    nextButtonElement.hidden = true;
    nextButtonElement.innerHTML = riddleIndex === riddleDeck.length - 1
      ? `Ai rezolvat toate cele ${riddleDeck.length}! Joacă din nou <span aria-hidden="true">↻</span>`
      : 'Următoarea ghicitoare <span aria-hidden="true">→</span>';
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (riddleCompleted) return;

    const [, answer] = riddleDeck[riddleIndex];
    if (normalizeAnswer(answerInput.value) !== normalizeAnswer(answer)) {
      feedbackElement.className = "feedback wrong riddle-feedback";
      feedbackIconElement.textContent = "🧩";
      feedbackTextElement.textContent = "Nu încă. Caută o altă perspectivă și încearcă din nou.";
      answerInput.select();
      playTone(260, 0.2);
      return;
    }

    riddleCompleted = true;
    score += 1;
    scoreElement.textContent = score;
    answerInput.disabled = true;
    submitButton.disabled = true;
    giveUpButtonElement.hidden = true;
    feedbackElement.className = "feedback correct riddle-feedback";
    feedbackIconElement.textContent = "🎉";
    feedbackTextElement.textContent = `Exact! Răspunsul este „${answer}”.`;
    nextButtonElement.hidden = false;
    playTone(660, 0.18);
    window.setTimeout(() => playTone(880, 0.22), 110);
    celebrate();
  });

  giveUpButtonElement.addEventListener("click", () => {
    if (riddleCompleted) return;

    const [, answer] = riddleDeck[riddleIndex];
    riddleCompleted = true;
    answerInput.disabled = true;
    submitButton.disabled = true;
    giveUpButtonElement.hidden = true;
    feedbackElement.className = "feedback riddle-feedback";
    feedbackIconElement.textContent = "💡";
    feedbackTextElement.textContent = `Răspunsul era „${answer}”.`;
    nextButtonElement.hidden = false;
  });

  nextButtonElement.addEventListener("click", () => {
    riddleIndex += 1;
    if (riddleIndex === riddleDeck.length) {
      riddleDeck = createRiddleDeck();
      riddleIndex = 0;
    }
    showRiddle();
    answerInput.focus();
  });

  riddleDeck = createRiddleDeck();
  showRiddle();
}

{
  const scenes = [
    {
      name: "GRĂDINA CU FLORI",
      hint: "Printre flori, insecte și prieteni mici.",
      color: "#eaf5df",
      targets: [["🍓", "Căpșună"], ["🐞", "Buburuză"], ["🌷", "Floare"], ["🐝", "Albinuță"], ["🐰", "Iepuraș"], ["🥕", "Morcov"], ["🦋", "Fluture"], ["🐌", "Melc"]],
      objects: ["🌷", "🌼", "🌻", "🌹", "🌸", "🌺", "🍀", "🌿", "🌱", "🍃", "🌳", "🐝", "🐞", "🦋", "🐌", "🐛", "🐜", "🐸", "🐰", "🐦", "🥕", "🍎"],
    },
    {
      name: "PE PLAJĂ",
      hint: "Caută printre scoici și vietățile mării.",
      color: "#e2f5fa",
      targets: [["🐚", "Scoică"], ["🦀", "Crab"], ["🐙", "Caracatiță"], ["🐬", "Delfin"], ["🐟", "Pește"], ["🐳", "Balenă"], ["🦈", "Rechin"], ["⛵", "Barcă"]],
      objects: ["🐚", "🦀", "🐙", "🐟", "🐠", "🐡", "🐬", "🐳", "🦈", "🪼", "🪸", "🌊", "🏖️", "☀️", "🪣", "🩴", "🦆", "🪁", "🦭", "🐢", "⛵", "🪸"],
    },
    {
      name: "PICNIC ÎN PARC",
      hint: "Printre bunătăți, jucării și lucruri de picnic.",
      color: "#fff2dc",
      targets: [["🍎", "Măr"], ["🍌", "Banană"], ["🍉", "Pepene"], ["🍪", "Biscuit"], ["🧸", "Ursuleț"], ["⚽", "Minge"], ["🎈", "Balon"], ["🍕", "Pizza"]],
      objects: ["🍎", "🍌", "🍉", "🍓", "🍊", "🍇", "🍪", "🧁", "🍕", "🥪", "🧺", "🧸", "⚽", "🎈", "🪁", "🌳", "🌼", "🐶", "🐜", "🧃", "🥕", "🧀"],
    },
    {
      name: "CAMERA CU JUCĂRII",
      hint: "O mulțime de jucării s-au amestecat prin cameră.",
      color: "#f2eaff",
      targets: [["🧸", "Ursuleț"], ["🎈", "Balon"], ["🪁", "Zmeu"], ["🪆", "Păpușă"], ["🧱", "Cuburi"], ["⚽", "Minge"], ["📕", "Carte"], ["🚂", "Tren"]],
      objects: ["🧸", "🎈", "🪁", "🪆", "🧱", "⚽", "🏀", "🪀", "🧩", "🚂", "🚗", "🚌", "📕", "✏️", "🎨", "🪇", "🪅", "🎲", "🐻", "🐱", "🧃", "⭐"],
    },
    {
      name: "ZI AGITATĂ ÎN ORAȘ",
      hint: "Privește printre clădiri, vehicule și trecători.",
      color: "#e9f0ff",
      targets: [["🚗", "Mașină"], ["🚌", "Autobuz"], ["🚂", "Tren"], ["✈️", "Avion"], ["🏠", "Casă"], ["🕒", "Ceas"], ["🔑", "Cheie"], ["☂️", "Umbrelă"]],
      objects: ["🚗", "🚕", "🚙", "🚌", "🚎", "🚲", "🚂", "🚚", "🚜", "✈️", "🚦", "🏠", "🏢", "🏪", "🌳", "🚶", "🛴", "🛹", "☂️", "🐈", "🕒", "🔑"],
    },
  ];
  const targetObject = document.querySelector("#search-target-object");
  const targetName = document.querySelector("#search-target-name");
  const sceneName = document.querySelector("#search-scene-name");
  const sceneHint = document.querySelector("#search-scene-hint");
  const searchGrid = document.querySelector("#search-grid");
  const searchFeedback = document.querySelector("#search-feedback");
  const searchFeedbackIcon = document.querySelector("#search-feedback-icon");
  const searchFeedbackText = document.querySelector("#search-feedback-text");
  const searchNextButton = document.querySelector("#search-next-button");
  let previousScene = sessionStorage.getItem("gaseste-obiectul-search-scene");
  let previousTarget = sessionStorage.getItem("gaseste-obiectul-search-target");

  function startSearchRound() {
    const availableScenes = scenes.filter((scene) => scene.name !== previousScene);
    const scene = availableScenes[Math.floor(Math.random() * availableScenes.length)] || scenes[0];
    const availableTargets = scene.targets.filter((target) => target[0] !== previousTarget);
    const target = availableTargets[Math.floor(Math.random() * availableTargets.length)] || scene.targets[0];
    const objects = Array.from({ length: 43 }, () => {
      const choices = scene.objects.filter((emoji) => emoji !== target[0]);
      return choices[Math.floor(Math.random() * choices.length)];
    });
    objects.push(target[0]);
    for (let index = objects.length - 1; index > 0; index -= 1) {
      const swapIndex = Math.floor(Math.random() * (index + 1));
      [objects[index], objects[swapIndex]] = [objects[swapIndex], objects[index]];
    }
    previousScene = scene.name;
    previousTarget = target[0];
    sessionStorage.setItem("gaseste-obiectul-search-scene", previousScene);
    sessionStorage.setItem("gaseste-obiectul-search-target", target[0]);

    targetObject.textContent = target[0];
    targetName.textContent = target[1];
    sceneName.textContent = scene.name;
    sceneHint.textContent = scene.hint;
    searchGrid.style.setProperty("--scene-light", scene.color);
    searchFeedback.className = "feedback";
    searchFeedbackIcon.textContent = "👀";
    searchFeedbackText.textContent = "Unde se ascunde?";
    searchNextButton.hidden = true;
    searchGrid.replaceChildren(...objects.map((emoji, index) => {
      const button = document.createElement("button");
      button.className = "search-object";
      button.type = "button";
      button.textContent = emoji;
      button.setAttribute("aria-label", `Obiect ${index + 1}: ${emoji}`);
      button.addEventListener("click", () => {
        if (searchNextButton.hidden === false) return;
        if (emoji === target[0]) {
          button.classList.add("is-found");
          searchGrid.querySelectorAll(".search-object").forEach((objectButton) => {
            objectButton.disabled = true;
            if (objectButton !== button) objectButton.classList.add("is-missed");
          });
          score += 1;
          scoreElement.textContent = score;
          searchFeedback.className = "feedback correct";
          searchFeedbackIcon.textContent = "🎉";
          searchFeedbackText.textContent = `Bravo! Ai găsit ${target[1].toLocaleLowerCase("ro-RO")}!`;
          searchNextButton.hidden = false;
          playTone(660, 0.18);
          window.setTimeout(() => playTone(880, 0.22), 110);
          celebrate();
        } else {
          button.disabled = true;
          button.classList.add("is-missed");
          searchFeedback.className = "feedback wrong";
          searchFeedbackIcon.textContent = "🌱";
          searchFeedbackText.textContent = "Nu chiar! Mai caută prin scenă.";
          playTone(260, 0.2);
        }
      });
      return button;
    }));
  }

  searchNextButton.addEventListener("click", startSearchRound);
  startSearchRound();
}

revealButton.addEventListener("click", revealMore);
nextButton.addEventListener("click", () => {
  roundIndex = (roundIndex + 1) % rounds.length;
  if (roundIndex === 0) score = 0;
  scoreElement.textContent = score;
  showRound();
});

{
  const alphabet = [
    { letter: "A", example: "avion", emoji: "✈️" },
    { letter: "Ă", example: "măr", emoji: "🍎", phrase: "Ă ca în măr", spoken: "Litera ă, ca în cuvântul măr." },
    { letter: "Â", example: "cântec", emoji: "🎵", phrase: "Â ca în cântec", spoken: "Litera â, ca în cuvântul cântec." },
    { letter: "B", example: "balon", emoji: "🎈" },
    { letter: "C", example: "casă", emoji: "🏠" },
    { letter: "D", example: "dinozaur", emoji: "🦖" },
    { letter: "E", example: "elefant", emoji: "🐘" },
    { letter: "F", example: "fluture", emoji: "🦋" },
    { letter: "G", example: "girafă", emoji: "🦒" },
    { letter: "H", example: "haină", emoji: "👕" },
    { letter: "I", example: "iepuraș", emoji: "🐰" },
    { letter: "Î", example: "înghețată", emoji: "🍦" },
    { letter: "J", example: "jucărie", emoji: "🧸" },
    { letter: "K", example: "kiwi", emoji: "🥝" },
    { letter: "L", example: "leu", emoji: "🦁" },
    { letter: "M", example: "măr", emoji: "🍎" },
    { letter: "N", example: "nor", emoji: "☁️" },
    { letter: "O", example: "oaie", emoji: "🐑" },
    { letter: "P", example: "pisică", emoji: "🐱" },
    { letter: "Q", example: "quasar", emoji: "🌟" },
    { letter: "R", example: "rață", emoji: "🦆" },
    { letter: "S", example: "soare", emoji: "☀️" },
    { letter: "Ș", example: "șarpe", emoji: "🐍" },
    { letter: "T", example: "tren", emoji: "🚂" },
    { letter: "Ț", example: "țestoasă", emoji: "🐢" },
    { letter: "U", example: "urs", emoji: "🐻" },
    { letter: "V", example: "vulpe", emoji: "🦊" },
    { letter: "W", example: "weekend", emoji: "📅" },
    { letter: "X", example: "xilofon", emoji: "🎼" },
    { letter: "Y", example: "yo-yo", emoji: "🪀" },
    { letter: "Z", example: "zebră", emoji: "🦓" },
  ].map((item) => {
    const phrase = item.phrase || `${item.letter} de la ${item.example[0].toLocaleUpperCase("ro-RO")}${item.example.slice(1)}`;
    return { ...item, phrase, spoken: item.spoken || `${phrase}.` };
  });

  const gameTabs = document.querySelectorAll(".game-tab");
  const gameViews = document.querySelectorAll("section.game");
  const appFooter = document.querySelector("footer");
  const mazeMediaQuery = window.matchMedia("(max-width: 760px) and (hover: none)");
  const droneMediaQuery = window.matchMedia("(pointer: coarse) and (hover: none)");
  const isGameAvailable = (game) => (
    (game !== "maze-game" || mazeMediaQuery.matches)
    && (game !== "drone-game" || droneMediaQuery.matches)
  );
  const availableGameTabs = Array.from(gameTabs).filter((tab) => (
    isGameAvailable(tab.dataset.game)
  ));
  const savedGame = localStorage.getItem("gaseste-obiectul-current-game");
  const initialPath = location.pathname.replace(/\/+$/, "");
  const pathGameCandidate = initialPath.endsWith("/car-game-pro") ? "car-game-pro"
    : initialPath.endsWith("/drone-fpv-challenge") ? "drone-game" : null;
  const pathGame = isGameAvailable(pathGameCandidate) ? pathGameCandidate : null;
  const currentGame = pathGame || (availableGameTabs.some((tab) => tab.dataset.game === savedGame)
    ? savedGame
    : availableGameTabs[0].dataset.game);
  if (location.protocol !== "file:" && initialPath.endsWith("/drone-fpv-challenge") && !droneMediaQuery.matches) {
    history.replaceState({ game: currentGame }, "", "/");
  } else if (location.protocol !== "file:"
    && !Array.from(gameTabs).some((tab) => tab.dataset.game === history.state?.game)) {
    history.replaceState({ game: currentGame }, "", location.href);
  }
  const alphabetRoundCount = document.querySelector("#alphabet-round-count");
  const alphabetLetterList = document.querySelector("#alphabet-letter-list");
  const letterPicture = document.querySelector("#letter-picture");
  const letterPhrase = document.querySelector("#letter-phrase");
  const speakButton = document.querySelector("#speak-button");
  const letterAnswers = document.querySelector("#letter-answers");
  const alphabetFeedback = document.querySelector("#alphabet-feedback");
  const alphabetFeedbackIcon = document.querySelector("#alphabet-feedback-icon");
  const alphabetFeedbackText = document.querySelector("#alphabet-feedback-text");
  const alphabetNextButton = document.querySelector("#alphabet-next-button");
  const offlineVoice = document.querySelector("#offline-voice-status");
  const offlineVoiceContainer = document.querySelector(".offline-voice");
  const offlineRetryButton = document.querySelector("#offline-retry");

  let alphabetRoundIndex = 0;
  let alphabetSolved = false;
  let speechRequestId = 0;
  let audioContext;
  let activeAudioSource;
  let offlinePreparation;
  let piperSessionPromise;
  let piperWarmupPromise;
  const piperVoiceId = "ro_RO-mihai-medium";
  let carGamePromise;
  let mazeGamePromise;
  let mazeGameController;
  let droneGamePromise;
  let droneGameController;
  let activeGame = currentGame;

  gameTabs.forEach((tab) => {
    const isActive = tab.dataset.game === currentGame;
    tab.classList.toggle("is-active", isActive);
    tab.setAttribute("aria-pressed", String(isActive));
  });
  gameViews.forEach((view) => {
    view.hidden = view.id !== currentGame;
  });
  appFooter.hidden = currentGame === "car-game-pro" || currentGame === "maze-game" || currentGame === "drone-game";
  localStorage.setItem("gaseste-obiectul-current-game", currentGame);

  if ("serviceWorker" in navigator && location.protocol !== "file:") {
    let activeController = navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      const newController = navigator.serviceWorker.controller;
      if (activeController && newController !== activeController) {
        window.location.reload();
      }
      activeController = newController;
    }, { once: true });

    navigator.serviceWorker.register("./service-worker.js", { updateViaCache: "none" })
      .then(() => navigator.serviceWorker.ready)
      .then((registration) => {
        if (!navigator.serviceWorker.controller) {
          registration.active?.postMessage({ type: "CLAIM_CLIENTS" });
        }
      })
      .catch((error) => {
        console.error("Nu s-a putut pregăti jocul pentru folosire offline.", error);
      });
  }

  function unlockAudioPlayback() {
    const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextConstructor) return;
    audioContext ||= new AudioContextConstructor();
    if (audioContext.state === "suspended") {
      audioContext.resume().catch((error) => {
        console.warn("Browserul nu a permis activarea redării audio.", error);
      });
    }
  }

  function cancelLetterSpeech() {
    speechRequestId += 1;
    activeAudioSource?.stop();
    activeAudioSource = undefined;
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  }

  function loadCarGame() {
    if (carGamePromise) return;
    carGamePromise = import("./car-game.js")
      .then(({ mountCarGame }) => mountCarGame())
      .catch((error) => {
        console.error("Jocul de condus 3D nu a putut fi pornit.", error);
        const status = document.querySelector("#car-game-status");
        if (status && !status.textContent) {
          status.textContent = "Jocul 3D nu a putut porni. Verifică conexiunea și încearcă din nou.";
        }
        carGamePromise = undefined;
      });
  }

  function loadMazeGame() {
    if (mazeGamePromise) return;
    mazeGamePromise = import("./maze-game.js")
      .then(({ mountMazeGame }) => mountMazeGame())
      .then((controller) => {
        mazeGameController = controller;
        controller.setActive(activeGame === "maze-game");
      })
      .catch((error) => {
        console.error("Jocul de labirint 3D nu a putut fi pornit.", error);
        const status = document.querySelector("#maze-status");
        if (status && !status.textContent) {
          status.textContent = "Labirintul 3D nu a putut porni. Verifică conexiunea și încearcă din nou.";
        }
        mazeGamePromise = undefined;
      });
  }

  function loadDroneGame() {
    if (droneGamePromise) return;
    droneGamePromise = import("./drone-game.js")
      .then(({ mountDroneGame }) => mountDroneGame())
      .then((controller) => {
        droneGameController = controller;
        controller.setActive(activeGame === "drone-game");
      })
      .catch((error) => {
        console.error("Simulatorul FPV 3D nu a putut fi pornit.", error);
        const status = document.querySelector("#drone-status");
        if (status && !status.textContent) {
          status.textContent = "Simulatorul 3D nu a putut porni. Verifică conexiunea și încearcă din nou.";
        }
        droneGamePromise = undefined;
      });
  }

  function selectGame(game) {
    const selectedTab = Array.from(gameTabs).find((tab) => tab.dataset.game === game);
    if (!selectedTab || !isGameAvailable(game)) return;
    activeGame = game;
    localStorage.setItem("gaseste-obiectul-current-game", game);
    gameTabs.forEach((tab) => {
      const isActive = tab === selectedTab;
      tab.classList.toggle("is-active", isActive);
      tab.setAttribute("aria-pressed", String(isActive));
    });
    gameViews.forEach((view) => {
      view.hidden = view.id !== game;
    });
    appFooter.hidden = game === "car-game-pro" || game === "maze-game" || game === "drone-game";

    if (game === "car-game-pro") loadCarGame();
    if (game === "maze-game") loadMazeGame();
    if (game === "drone-game") loadDroneGame();
    mazeGameController?.setActive(game === "maze-game");
    droneGameController?.setActive(game === "drone-game");
    if (game === "alphabet-game") {
      prepareOfflineVoice();
      unlockAudioPlayback();
      speakLetter();
    } else {
      cancelLetterSpeech();
    }
  }

  function updateGameRoute(game) {
    if (location.protocol === "file:") return;
    const path = game === "car-game-pro" ? "/car-game-pro"
      : game === "drone-game" ? "/drone-fpv-challenge" : "/";
    if (location.pathname !== path) history.pushState({ game }, "", path);
    else history.replaceState({ game }, "", location.href);
  }

  mazeMediaQuery.addEventListener("change", (event) => {
    if (!event.matches && activeGame === "maze-game") {
      selectGame("puzzle-game");
      updateGameRoute("puzzle-game");
    }
  });
  droneMediaQuery.addEventListener("change", (event) => {
    if (!event.matches && activeGame === "drone-game") {
      selectGame("puzzle-game");
      updateGameRoute("puzzle-game");
    }
  });

  async function waitForServiceWorkerControl() {
    if (navigator.serviceWorker?.controller) return true;
    if (!navigator.serviceWorker) return false;

    try {
      const registration = await Promise.race([
        navigator.serviceWorker.ready,
        new Promise((resolve) => window.setTimeout(() => resolve(null), 3000)),
      ]);
      if (!registration) return false;
      registration.active?.postMessage({ type: "CLAIM_CLIENTS" });
    } catch (error) {
      console.warn("Service worker-ul nu a putut fi activat pentru cache offline.", error);
      return false;
    }

    return new Promise((resolve) => {
      const timeout = window.setTimeout(() => {
        navigator.serviceWorker.removeEventListener("controllerchange", onControllerChange);
        resolve(Boolean(navigator.serviceWorker.controller));
      }, 3000);
      function onControllerChange() {
        window.clearTimeout(timeout);
        navigator.serviceWorker.removeEventListener("controllerchange", onControllerChange);
        resolve(true);
      }
      navigator.serviceWorker.addEventListener("controllerchange", onControllerChange, { once: true });
    });
  }

  async function getPiperSession() {
    if (!navigator.storage?.getDirectory) {
      throw new Error("Acest browser nu permite păstrarea modelului vocal offline.");
    }

    const hasOfflineController = await waitForServiceWorkerControl();
    if (!hasOfflineController) {
      console.info("Modelul vocal va fi încărcat online; service worker-ul nu controlează această pagină încă.");
    }
    if (!piperSessionPromise) {
      piperSessionPromise = import("@mintplex-labs/piper-tts-web")
        .then(({ TtsSession }) => TtsSession.create({
          voiceId: piperVoiceId,
          progress: ({ loaded, total }) => {
            const loadedMegabytes = Math.round(loaded / 1024 / 1024);
            const totalMegabytes = total ? Math.round(total / 1024 / 1024) : 63;
            setOfflineVoiceStatus(loaded >= total && total
              ? "Modelul vocal a fost descărcat; se pregătește motorul offline…"
              : `Se descarcă modelul vocal… ${loadedMegabytes} din ${totalMegabytes} MB`);
          },
        }))
        .catch((error) => {
          piperSessionPromise = undefined;
          throw error;
        });
    }
    return piperSessionPromise;
  }

  function warmupPiper() {
    if (!piperWarmupPromise) {
      piperWarmupPromise = getPiperSession()
        .then((session) => {
          setOfflineVoiceStatus("Se pregătește motorul de pronunțare pentru folosire offline…");
          return session.predict(alphabet[0].spoken);
        })
        .catch((error) => {
          piperWarmupPromise = undefined;
          throw error;
        });
    }
    return piperWarmupPromise;
  }

  function setOfflineVoiceStatus(message, failed = false, retry = false) {
    offlineVoiceContainer.hidden = false;
    offlineVoice.textContent = message;
    offlineVoiceContainer.classList.toggle("is-error", failed);
    offlineRetryButton.hidden = !retry;
  }

  async function prepareOfflineVoice() {
    if (offlinePreparation) return offlinePreparation;

    offlinePreparation = (async () => {
      const romanianVoice = window.speechSynthesis?.getVoices()
        .some((voice) => /^ro(?:-|$)/i.test(voice.lang));
      if (romanianVoice) {
        offlineVoiceContainer.hidden = true;
        return;
      }

      setOfflineVoiceStatus("Se descarcă modelul vocal pentru folosire offline…");
      try {
        await warmupPiper();
        offlineVoiceContainer.hidden = true;
      } catch (error) {
        console.error("Nu s-a putut pregăti modelul vocal românesc.", error);
        setOfflineVoiceStatus("Nu s-a putut pregăti vocea offline. Verifică internetul și spațiul disponibil, apoi încearcă din nou.", true, true);
      }
    })();

    try {
      await offlinePreparation;
    } finally {
      offlinePreparation = undefined;
    }
  }

  function speakLetter() {
    const item = alphabet[alphabetRoundIndex];
    const speech = window.speechSynthesis;
    const romanianVoice = speech?.getVoices()
      .find((voice) => /^ro(?:-|$)/i.test(voice.lang));
    cancelLetterSpeech();
    const requestId = speechRequestId;

    if (romanianVoice && "SpeechSynthesisUtterance" in window) {
      const utterance = new SpeechSynthesisUtterance(item.spoken);
      utterance.lang = "ro-RO";
      utterance.voice = romanianVoice;
      utterance.rate = 0.76;
      utterance.pitch = 1;
      utterance.volume = 1;
      utterance.onerror = (event) => {
        if (requestId === speechRequestId) showSpeechError(new Error(`Vocea dispozitivului: ${event.error}.`));
      };
      speech.speak(utterance);
      return;
    }

    alphabetFeedback.className = "feedback";
    alphabetFeedbackIcon.textContent = "⏳";
    alphabetFeedbackText.textContent = "Se pregătește pronunțarea în limba română…";
    const speechPromise = alphabetRoundIndex === 0 && piperWarmupPromise
      ? piperWarmupPromise
      : getPiperSession().then((session) => session.predict(item.spoken));
    speechPromise.then((blob) => {
      if (requestId !== speechRequestId) return;
      if (!audioContext || audioContext.state !== "running") {
        alphabetFeedbackIcon.textContent = "👆";
        alphabetFeedbackText.textContent = "Apasă «Ascultă din nou» pentru a reda cuvântul.";
        return;
      }

      return blob.arrayBuffer()
        .then((audioData) => audioContext.decodeAudioData(audioData))
        .then((audioBuffer) => {
          if (requestId !== speechRequestId) return;
          const source = audioContext.createBufferSource();
          source.buffer = audioBuffer;
          source.connect(audioContext.destination);
          source.onended = () => {
            if (activeAudioSource === source) activeAudioSource = undefined;
          };
          activeAudioSource = source;
          source.start();
          alphabetFeedbackIcon.textContent = "🔊";
          alphabetFeedbackText.textContent = "Ascultă cuvântul!";
        });
    }).catch((error) => {
      if (requestId === speechRequestId) {
        if (error?.name === "NotAllowedError") {
          alphabetFeedbackIcon.textContent = "👆";
          alphabetFeedbackText.textContent = "Apasă «Ascultă din nou» pentru a reda cuvântul.";
        } else {
          showSpeechError(error);
        }
      }
    });
  }

  function showSpeechError(error) {
    const reason = error instanceof Error ? error.message : String(error || "eroare necunoscută");
    alphabetFeedback.className = "feedback wrong";
    alphabetFeedbackIcon.textContent = "🔤";
    alphabetFeedbackText.textContent = `Nu s-a putut pregăti vocea română: ${reason}. Verifică internetul sau spațiul disponibil și încearcă din nou.`;
  }

  function showAlphabetRound() {
    cancelLetterSpeech();
    const item = alphabet[alphabetRoundIndex];
    alphabetRoundCount.textContent = `${alphabetRoundIndex + 1} / ${alphabet.length}`;
    if (alphabetLetterList) {
      alphabetLetterList.replaceChildren(...alphabet.map((letterItem, index) => {
        const button = document.createElement("button");
        button.className = "alphabet-jump";
        button.type = "button";
        button.textContent = letterItem.letter;
        button.setAttribute("aria-label", `Mergi la litera ${letterItem.letter}`);
        button.setAttribute("aria-current", index === alphabetRoundIndex ? "step" : "false");
        button.classList.toggle("is-current", index === alphabetRoundIndex);
        button.addEventListener("click", () => {
          unlockAudioPlayback();
          alphabetRoundIndex = index;
          showAlphabetRound();
          speakLetter();
        });
        return button;
      }));
    }
    letterPicture.textContent = item.emoji;
    letterPhrase.textContent = item.phrase;
    speakButton.setAttribute("aria-label", `Ascultă din nou: ${item.phrase}`);
    alphabetSolved = false;
    alphabetFeedback.className = "feedback";
    alphabetFeedbackIcon.textContent = "👂";
    alphabetFeedbackText.textContent = "Ce literă se potrivește?";
    alphabetNextButton.hidden = true;

    const distractors = alphabet
      .filter((choice) => choice.letter !== item.letter)
      .sort(() => Math.random() - 0.5)
      .slice(0, 2);
    const choices = [item, ...distractors].sort(() => Math.random() - 0.5);

    letterAnswers.replaceChildren(...choices.map((choice) => {
      const button = document.createElement("button");
      button.className = "answer";
      button.type = "button";
      button.setAttribute("aria-label", `Litera ${choice.letter}`);
      button.innerHTML = `<span class="letter-option">${choice.letter}</span><span class="letter-lowercase">${choice.letter.toLocaleLowerCase("ro-RO")}</span>`;
      button.addEventListener("click", () => chooseLetter(button, choice.letter));
      return button;
    }));
  }

  function chooseLetter(button, letter) {
    if (alphabetSolved) return;
    const item = alphabet[alphabetRoundIndex];
    if (letter !== item.letter) {
      button.classList.add("selected-wrong");
      alphabetFeedback.className = "feedback wrong";
      alphabetFeedbackIcon.textContent = "🌱";
      alphabetFeedbackText.textContent = "Mai încearcă! Ascultă din nou dacă vrei.";
      playTone(260, 0.2);
      window.setTimeout(() => button.classList.remove("selected-wrong"), 420);
      return;
    }

    alphabetSolved = true;
    score += 1;
    scoreElement.textContent = score;
    button.classList.add("selected-correct");
    alphabetFeedback.className = "feedback correct";
    alphabetFeedbackIcon.textContent = "🎉";
    alphabetFeedbackText.textContent = `Bravo! Ai găsit litera ${item.letter}!`;
    alphabetNextButton.hidden = false;
    alphabetNextButton.innerHTML = alphabetRoundIndex === alphabet.length - 1
      ? 'Ai terminat alfabetul! Reia jocul <span aria-hidden="true">↻</span>'
      : 'Următoarea literă <span aria-hidden="true">→</span>';
    letterAnswers.querySelectorAll(".answer").forEach((answerButton) => {
      answerButton.disabled = true;
      if (answerButton !== button) answerButton.classList.add("muted");
    });
    playTone(660, 0.18);
    window.setTimeout(() => playTone(880, 0.22), 110);
    celebrate();
  }

  gameTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      selectGame(tab.dataset.game);
      updateGameRoute(tab.dataset.game);
    });
  });
  window.addEventListener("popstate", () => {
    const pathname = location.pathname.replace(/\/+$/, "");
    const routeCandidate = pathname.endsWith("/car-game-pro") ? "car-game-pro"
      : pathname.endsWith("/drone-fpv-challenge") ? "drone-game" : null;
    const route = isGameAvailable(routeCandidate) ? routeCandidate : null;
    const historyGame = history.state?.game;
    const game = route || (availableGameTabs.some((tab) => tab.dataset.game === historyGame)
      ? historyGame
      : availableGameTabs[0].dataset.game);
    selectGame(game);
  });

  speakButton.addEventListener("click", () => {
    unlockAudioPlayback();
    speakLetter();
  });
  alphabetNextButton.addEventListener("click", () => {
    unlockAudioPlayback();
    alphabetRoundIndex = (alphabetRoundIndex + 1) % alphabet.length;
    if (alphabetRoundIndex === 0) score = 0;
    scoreElement.textContent = score;
    showAlphabetRound();
    speakLetter();
  });

  offlineRetryButton.addEventListener("click", prepareOfflineVoice);
  showAlphabetRound();
  if (currentGame === "alphabet-game") {
    prepareOfflineVoice();
  }
  if (currentGame === "car-game-pro") {
    loadCarGame();
  }
  if (currentGame === "maze-game") {
    loadMazeGame();
  }
  if (currentGame === "drone-game") {
    loadDroneGame();
  }
}

soundToggle.addEventListener("click", () => {
  soundEnabled = !soundEnabled;
  soundIcon.textContent = soundEnabled ? "🔊" : "🔈";
  soundToggle.setAttribute("aria-pressed", String(soundEnabled));
  soundToggle.setAttribute("aria-label", soundEnabled ? "Oprește sunetul" : "Pornește sunetul");
  if (soundEnabled) playTone(660);
});

const shareButton = document.querySelector("#share-button");
const shareDialog = document.querySelector("#share-dialog");
const shareDialogClose = document.querySelector("#share-dialog-close");

shareButton.addEventListener("click", () => shareDialog.showModal());
shareDialogClose.addEventListener("click", () => shareDialog.close());
shareDialog.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    event.preventDefault();
    shareDialog.close();
  }
});
shareDialog.addEventListener("close", () => shareButton.focus());
shareDialog.addEventListener("click", (event) => {
  if (event.target === shareDialog) shareDialog.close();
});

function removeNetlifyBadge(node) {
  if (!(node instanceof Element)) return;
  if (node.matches(".nl-wrap, #nl-badge-frame")) {
    node.remove();
    return;
  }
  node.querySelectorAll(".nl-wrap, #nl-badge-frame").forEach((element) => element.remove());
}

removeNetlifyBadge(document.documentElement);
new MutationObserver((mutations) => {
  mutations.forEach((mutation) => mutation.addedNodes.forEach(removeNetlifyBadge));
}).observe(document.documentElement, { childList: true, subtree: true });

showRound();
