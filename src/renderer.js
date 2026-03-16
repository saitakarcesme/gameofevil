import {
  INITIAL_STATUS,
  getChoiceRecord,
  getInfluenceLabel,
  getMenuLines,
  getRecapLine,
  getRefusalEvent,
  getRiskLabel,
  getSessionBootLines,
  getStage,
  getStageCount,
  getStageDefinition
} from "./story.js";
import { ENDING_ORDER, getEndingById, getEndings } from "./endings.js";
import { NotificationCenter } from "./notifications.js";
import { appendInstantLines, pulseGlitch, setBrokenOverlay, shakeElement, sleep, typeSequence } from "./effects.js";
import { AudioSystem } from "./audioSystem.js";
import { getChoiceAftermath, getStageBridge } from "./narrativeBeats.js";
import {
  clearSession,
  completeEnding,
  createFreshSession,
  hasContinuableSession,
  loadSaveData,
  saveSession
} from "./saveSystem.js";
import {
  formatCurrency,
  getLanguageLabel,
  getLocalePack,
  getSavedLanguage,
  saveLanguage,
  SUPPORTED_LANGUAGES
} from "./i18n.js";

const appShell = document.getElementById("appShell");
const terminalOutput = document.getElementById("terminalOutput");
const menuActions = document.getElementById("menuActions");
const choicePanel = document.getElementById("choicePanel");
const continuePrompt = document.getElementById("continuePrompt");
const continueHint = document.getElementById("continueHint");
const continueStoryButton = document.getElementById("continueStoryButton");
const endingActions = document.getElementById("endingActions");
const balanceValue = document.getElementById("balanceValue");
const influenceLabel = document.getElementById("influenceLabel");
const influenceMeter = document.getElementById("influenceMeter");
const riskLabel = document.getElementById("riskLabel");
const riskMeter = document.getElementById("riskMeter");
const sessionSummary = document.getElementById("sessionSummary");
const notificationStack = document.getElementById("notificationStack");
const glitchLayer = document.getElementById("glitchLayer");
const brokenOverlay = document.getElementById("brokenOverlay");
const galleryModal = document.getElementById("galleryModal");
const galleryGrid = document.getElementById("galleryGrid");
const galleryDetail = document.getElementById("galleryDetail");
const settingsModal = document.getElementById("settingsModal");
const languageScreen = document.getElementById("languageScreen");

const windowTitleText = document.getElementById("windowTitleText");
const terminalPanelLabel = document.getElementById("terminalPanelLabel");
const statusPanelLabel = document.getElementById("statusPanelLabel");
const balanceLabel = document.getElementById("balanceLabel");
const influencePanelLabel = document.getElementById("influencePanelLabel");
const riskPanelLabel = document.getElementById("riskPanelLabel");
const sessionNotesLabel = document.getElementById("sessionNotesLabel");
const galleryPanelLabel = document.getElementById("galleryPanelLabel");
const galleryTitle = document.getElementById("galleryTitle");

const languagePanelLabel = document.getElementById("languagePanelLabel");
const languageScreenTitle = document.getElementById("languageScreenTitle");
const languageScreenBody = document.getElementById("languageScreenBody");
const languageScreenNote = document.getElementById("languageScreenNote");
const startupLanguageOptions = document.getElementById("startupLanguageOptions");
const startupContinueButton = document.getElementById("startupContinueButton");

const settingsPanelLabel = document.getElementById("settingsPanelLabel");
const settingsTitle = document.getElementById("settingsTitle");
const settingsLanguageLabel = document.getElementById("settingsLanguageLabel");
const settingsBody = document.getElementById("settingsBody");
const settingsHint = document.getElementById("settingsHint");
const settingsLanguageOptions = document.getElementById("settingsLanguageOptions");
const settingsAudioLabel = document.getElementById("settingsAudioLabel");
const settingsAudioBody = document.getElementById("settingsAudioBody");
const audioToggleButton = document.getElementById("audioToggleButton");
const audioStatusLabel = document.getElementById("audioStatusLabel");
const notificationLogLabel = document.getElementById("notificationLogLabel");
const clearNotificationLogButton = document.getElementById("clearNotificationLogButton");
const notificationHistoryList = document.getElementById("notificationHistoryList");
const settingsCloseButton = document.getElementById("settingsCloseButton");
const closeSettingsButton = document.getElementById("closeSettingsButton");
const settingsQuitButton = document.getElementById("settingsQuitButton");

const newGameButton = document.getElementById("newGameButton");
const continueButton = document.getElementById("continueButton");
const galleryButton = document.getElementById("galleryButton");
const settingsMenuButton = document.getElementById("settingsMenuButton");
const settingsButton = document.getElementById("settingsButton");
const refuseButton = document.getElementById("refuseButton");
const fakeCloseButton = document.getElementById("fakeCloseButton");
const playAgainButton = document.getElementById("playAgainButton");
const returnMenuButton = document.getElementById("returnMenuButton");
const galleryAfterEndingButton = document.getElementById("galleryAfterEndingButton");
const closeGalleryButton = document.getElementById("closeGalleryButton");

const notifications = new NotificationCenter(notificationStack);
const audioSystem = new AudioSystem(new URL("./assets/audio/ambient-tension.wav", import.meta.url).href);

let currentLanguage = getSavedLanguage();
let mode = "startup";
let gameState = null;
let isBusy = false;
let activeEndingId = null;
let activeGalleryId = null;
let menuRefusalCount = 0;
let pendingLanguageRefresh = null;
let continueResolver = null;

function init() {
  document.documentElement.lang = currentLanguage;
  audioSystem.initialize();
  notifications.subscribeHistory((history) => {
    renderNotificationHistory(history);
  });
  attachEvents();
  renderStaticTexts();
  renderStartupScreen();
}

function attachEvents() {
  newGameButton.addEventListener("click", () => {
    void startNewGame();
  });

  continueButton.addEventListener("click", () => {
    void continueGame();
  });

  galleryButton.addEventListener("click", () => {
    openGallery();
  });

  settingsMenuButton.addEventListener("click", () => {
    openSettings();
  });

  settingsButton.addEventListener("click", () => {
    openSettings();
  });

  galleryAfterEndingButton.addEventListener("click", () => {
    openGallery(activeEndingId);
  });

  closeGalleryButton.addEventListener("click", () => {
    closeGallery();
  });

  refuseButton.addEventListener("click", () => {
    void handleRefusal("button");
  });

  fakeCloseButton.addEventListener("click", () => {
    void handleRefusal("close-button");
  });

  playAgainButton.addEventListener("click", () => {
    void startNewGame();
  });

  returnMenuButton.addEventListener("click", () => {
    void renderMenu();
  });

  startupLanguageOptions.addEventListener("click", (event) => {
    const language = event.target.closest("[data-language]")?.dataset.language;
    if (!language) {
      return;
    }

    void setLanguage(language);
  });

  startupContinueButton.addEventListener("click", () => {
    audioSystem.requestPlayback();
    void enterMenuFromStartup();
  });

  settingsLanguageOptions.addEventListener("click", (event) => {
    const language = event.target.closest("[data-language]")?.dataset.language;
    if (!language) {
      return;
    }

    void setLanguage(language, { reopenSettings: true });
  });

  settingsCloseButton.addEventListener("click", () => {
    closeSettings();
  });

  closeSettingsButton.addEventListener("click", () => {
    closeSettings();
  });

  settingsQuitButton.addEventListener("click", () => {
    requestQuit();
  });

  audioToggleButton.addEventListener("click", () => {
    audioSystem.toggleMuted();
    void audioSystem.requestPlayback();
    renderAudioControls();
  });

  clearNotificationLogButton.addEventListener("click", () => {
    notifications.clearHistory();
  });

  continueStoryButton.addEventListener("click", () => {
    resolveContinuePrompt();
  });

  appShell.addEventListener("click", (event) => {
    if (continuePrompt.classList.contains("hidden")) {
      return;
    }

    if (event.target.closest("button, .gallery-entry, .language-button, .choice-card")) {
      return;
    }

    resolveContinuePrompt();
  });

  window.addEventListener("keydown", (event) => {
    if (event.repeat) {
      return;
    }

    if (
      !continuePrompt.classList.contains("hidden") &&
      (event.key === "Enter" || event.key === " " || event.code === "Space")
    ) {
      event.preventDefault();
      resolveContinuePrompt();
      return;
    }

    if (!languageScreen.classList.contains("hidden")) {
      handleStartupKeys(event);
      return;
    }

    if (!settingsModal.classList.contains("hidden")) {
      if (event.key === "Escape") {
        event.preventDefault();
        closeSettings();
      }
      return;
    }

    if (!galleryModal.classList.contains("hidden") && event.key === "Escape") {
      event.preventDefault();
      closeGallery();
      return;
    }

    if (mode === "menu") {
      handleMenuKeys(event);
      return;
    }

    if (mode === "game") {
      handleGameKeys(event);
      return;
    }

    if (mode === "ending") {
      handleEndingKeys(event);
    }
  });

  if (window.electronAPI?.onCloseDenied) {
    window.electronAPI.onCloseDenied(() => {
      void handleRefusal("window");
    });
  }
}

function handleStartupKeys(event) {
  const key = event.key.toLowerCase();
  const languageIndex = Number.parseInt(key, 10);

  if (!Number.isNaN(languageIndex) && SUPPORTED_LANGUAGES[languageIndex - 1]) {
    event.preventDefault();
    void setLanguage(SUPPORTED_LANGUAGES[languageIndex - 1].code);
  } else if (key === "enter") {
    event.preventDefault();
    audioSystem.requestPlayback();
    void enterMenuFromStartup();
  }
}

function handleMenuKeys(event) {
  const key = event.key.toLowerCase();

  if (key === "n" || key === "enter") {
    event.preventDefault();
    void startNewGame();
  } else if (key === "c" && !continueButton.disabled) {
    event.preventDefault();
    void continueGame();
  } else if (key === "g") {
    event.preventDefault();
    openGallery();
  } else if (key === "s") {
    event.preventDefault();
    openSettings();
  } else if (key === "q") {
    event.preventDefault();
    requestQuit();
  } else if (key === "r" || key === "escape") {
    event.preventDefault();
    void handleRefusal("menu");
  }
}

function handleGameKeys(event) {
  if (isBusy) {
    return;
  }

  if (event.key === "1" || event.key === "2") {
    event.preventDefault();
    const index = Number(event.key) - 1;
    const buttons = [...choicePanel.querySelectorAll("button")];
    if (buttons[index]) {
      buttons[index].click();
    }
  } else if (event.key.toLowerCase() === "s") {
    event.preventDefault();
    openSettings();
  } else if (event.key.toLowerCase() === "r" || event.key === "Escape") {
    event.preventDefault();
    void handleRefusal("game");
  }
}

function handleEndingKeys(event) {
  const key = event.key.toLowerCase();

  if (key === "n" || key === "enter") {
    event.preventDefault();
    void startNewGame();
  } else if (key === "g") {
    event.preventDefault();
    openGallery(activeEndingId);
  } else if (key === "m" || key === "escape") {
    event.preventDefault();
    void renderMenu();
  } else if (key === "s") {
    event.preventDefault();
    openSettings();
  } else if (key === "q") {
    event.preventDefault();
    requestQuit();
  }
}

function renderStaticTexts() {
  const locale = getLocalePack(currentLanguage);
  const ui = locale.ui;

  document.title = `gameofevil | ${ui.windowTitle}`;
  windowTitleText.textContent = ui.windowTitle;
  terminalPanelLabel.textContent = ui.terminalPanelLabel;
  statusPanelLabel.textContent = ui.statusPanelLabel;
  balanceLabel.textContent = ui.status.balance;
  influencePanelLabel.textContent = ui.status.influence;
  riskPanelLabel.textContent = ui.status.risk;
  sessionNotesLabel.textContent = ui.status.session;
  galleryPanelLabel.textContent = ui.gallery.panelLabel;
  galleryTitle.textContent = ui.gallery.title;

  newGameButton.textContent = ui.buttons.newGame;
  continueButton.textContent = ui.buttons.continue;
  galleryButton.textContent = ui.buttons.gallery;
  settingsMenuButton.textContent = ui.buttons.settings;
  settingsButton.textContent = ui.buttons.settings;
  refuseButton.textContent = ui.buttons.refuse;
  playAgainButton.textContent = ui.buttons.playAgain;
  returnMenuButton.textContent = ui.buttons.mainMenu;
  galleryAfterEndingButton.textContent = ui.buttons.galleryShort;
  continueStoryButton.textContent = ui.buttons.continueStory;
  continueHint.textContent = ui.progression.hint;

  fakeCloseButton.setAttribute("aria-label", ui.labels.closeTerminal);
  closeGalleryButton.setAttribute("aria-label", ui.labels.closeGallery);
  closeSettingsButton.setAttribute("aria-label", ui.labels.closeSettings);

  settingsQuitButton.textContent = ui.buttons.quit;
  settingsCloseButton.textContent = ui.buttons.close;

  populateStartupScreen();
  populateSettingsModal();
  updateHeaderVisibility();
}

function populateStartupScreen() {
  const ui = getLocalePack(currentLanguage).ui;
  languagePanelLabel.textContent = ui.startup.panelLabel;
  languageScreenTitle.textContent = ui.startup.title;
  languageScreenBody.replaceChildren(
    ...ui.startup.body.map((text) => {
      const paragraph = document.createElement("p");
      paragraph.textContent = text;
      return paragraph;
    })
  );
  languageScreenNote.textContent = ui.startup.note;
  startupContinueButton.textContent = ui.buttons.continueIntoGame;
  renderLanguageOptions(startupLanguageOptions, currentLanguage);
}

function populateSettingsModal() {
  const ui = getLocalePack(currentLanguage).ui;
  settingsPanelLabel.textContent = ui.settings.panelLabel;
  settingsTitle.textContent = ui.settings.title;
  settingsLanguageLabel.textContent = ui.settings.languageLabel;
  settingsBody.textContent = ui.settings.body;
  settingsHint.textContent = ui.settings.hint;
  settingsAudioLabel.textContent = ui.audio.title;
  settingsAudioBody.textContent = ui.audio.body;
  notificationLogLabel.textContent = ui.notificationLog.title;
  clearNotificationLogButton.textContent = ui.notificationLog.clear;
  renderLanguageOptions(settingsLanguageOptions, currentLanguage);
  renderAudioControls();
  renderNotificationHistory(notifications.getHistory());
}

function renderAudioControls() {
  const ui = getLocalePack(currentLanguage).ui;
  const muted = audioSystem.isMuted();
  audioToggleButton.textContent = muted ? ui.audio.unmute : ui.audio.mute;
  audioStatusLabel.textContent = muted ? ui.audio.muted : ui.audio.active;
}

function renderNotificationHistory(history) {
  const ui = getLocalePack(currentLanguage).ui;

  if (!history.length) {
    const emptyState = document.createElement("p");
    emptyState.className = "history-empty";
    emptyState.textContent = ui.notificationLog.empty;
    notificationHistoryList.replaceChildren(emptyState);
    return;
  }

  const formatter = new Intl.DateTimeFormat(currentLanguage, {
    hour: "2-digit",
    minute: "2-digit"
  });

  notificationHistoryList.replaceChildren(
    ...history.map((entry) => {
      const item = document.createElement("article");
      item.className = `history-entry ${entry.type}`;

      const meta = document.createElement("div");
      meta.className = "history-meta";
      meta.textContent = `${formatter.format(entry.createdAt)} // ${entry.type.toUpperCase()}`;

      const title = document.createElement("strong");
      title.className = "history-title";
      title.textContent = entry.title;

      const body = document.createElement("p");
      body.textContent = entry.message;

      item.append(meta, title, body);
      return item;
    })
  );
}

function updateHeaderVisibility() {
  const startupVisible = mode === "startup" || !languageScreen.classList.contains("hidden");
  settingsButton.classList.toggle("hidden", startupVisible);
  refuseButton.classList.toggle("hidden", startupVisible);
}

function renderStartupScreen() {
  mode = "startup";
  setCloseGuard(false);
  closeGallery();
  closeSettings();
  hideContinuePrompt();
  notifications.clear();
  gameState = null;
  activeEndingId = null;
  setBrokenOverlay(brokenOverlay, false);
  terminalOutput.replaceChildren();
  menuActions.classList.add("hidden");
  choicePanel.classList.add("hidden");
  endingActions.classList.add("hidden");
  languageScreen.classList.remove("hidden");
  languageScreen.setAttribute("aria-hidden", "false");
  updateHeaderVisibility();
  updateStatusPanel(loadSaveData().session ?? INITIAL_STATUS, loadSaveData());
}

async function enterMenuFromStartup() {
  languageScreen.classList.add("hidden");
  languageScreen.setAttribute("aria-hidden", "true");
  await renderMenu(true);
}

async function renderMenu(initial = false) {
  mode = "menu";
  setCloseGuard(false);
  isBusy = true;
  activeEndingId = null;
  gameState = null;
  closeGallery();
  closeSettings();
  hideContinuePrompt();
  setBrokenOverlay(brokenOverlay, false);
  notifications.clear();
  menuActions.classList.remove("hidden");
  choicePanel.classList.add("hidden");
  endingActions.classList.add("hidden");
  languageScreen.classList.add("hidden");
  updateHeaderVisibility();
  choicePanel.replaceChildren();

  const saveData = loadSaveData();
  continueButton.disabled = !hasContinuableSession(saveData);
  updateStatusPanel(saveData.session ?? INITIAL_STATUS, saveData);

  const menuLines = paceLines(getMenuLines(currentLanguage), initial ? "boot" : "menu");
  await typeSequence(terminalOutput, menuLines, {
    clear: true,
    speed: initial ? 17 : 15,
    lineDelay: initial ? 170 : 150
  });

  isBusy = false;
  await flushPendingLanguageRefresh();
}

async function startNewGame() {
  if (isBusy) {
    return;
  }

  audioSystem.requestPlayback();
  mode = "game";
  isBusy = true;
  activeEndingId = null;
  closeGallery();
  closeSettings();
  hideContinuePrompt();
  setBrokenOverlay(brokenOverlay, false);
  notifications.clear();
  gameState = createFreshSession(INITIAL_STATUS);
  saveSession(gameState);
  setCloseGuard(true);
  menuActions.classList.add("hidden");
  endingActions.classList.add("hidden");
  choicePanel.classList.add("hidden");
  choicePanel.replaceChildren();
  updateHeaderVisibility();
  updateStatusPanel(gameState, loadSaveData());
  await typeSequence(terminalOutput, paceLines(getSessionBootLines(currentLanguage), "boot"), {
    clear: true,
    speed: 17,
    lineDelay: 170
  });
  isBusy = false;
  await waitForContinue();
  await presentStage();
}

async function continueGame() {
  if (isBusy) {
    return;
  }

  const saveData = loadSaveData();
  if (!hasContinuableSession(saveData)) {
    return;
  }

  audioSystem.requestPlayback();
  mode = "game";
  closeGallery();
  closeSettings();
  hideContinuePrompt();
  setBrokenOverlay(brokenOverlay, false);
  notifications.clear();
  gameState = { ...saveData.session };
  setCloseGuard(true);
  menuActions.classList.add("hidden");
  endingActions.classList.add("hidden");
  choicePanel.classList.add("hidden");
  choicePanel.replaceChildren();
  updateHeaderVisibility();
  updateStatusPanel(gameState, saveData);

  isBusy = true;
  const recapLines = buildRecapLines(gameState.history);
  const recoveredLine = getLocalePack(currentLanguage).ui.system.recoveredSession;
  await typeSequence(
    terminalOutput,
    paceLines([{ tone: "system", text: recoveredLine }, ...recapLines], "recap"),
    { clear: true, speed: 13, lineDelay: 150 }
  );
  isBusy = false;
  await waitForContinue();
  await presentStage();
}

async function presentStage() {
  if (!gameState || gameState.stageIndex >= getStageCount(currentLanguage)) {
    return;
  }

  isBusy = true;
  mode = "game";
  hideContinuePrompt();
  choicePanel.classList.add("hidden");
  choicePanel.replaceChildren();
  endingActions.classList.add("hidden");
  menuActions.classList.add("hidden");
  languageScreen.classList.add("hidden");
  updateHeaderVisibility();
  updateStatusPanel(gameState, loadSaveData());

  const stage = getStage(currentLanguage, gameState.stageIndex, gameState);
  const lines = [
    ...getStageBridge(currentLanguage, gameState.stageIndex),
    { tone: "emphasis", text: stage.heading, className: "stage-title", pauseAfter: 220 },
    ...stage.prelude
  ];

  await typeSequence(terminalOutput, paceLines(lines, "stage"), {
    clear: true,
    speed: 16,
    lineDelay: 170
  });
  renderChoices(stage);
  isBusy = false;
  await flushPendingLanguageRefresh();
}

function renderChoices(stage) {
  choicePanel.replaceChildren();

  stage.choices.forEach((choice, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `choice-card ${choice.tone === "warning" ? "warning-choice" : ""}`;
    button.innerHTML = `
      <span class="choice-key">[${index + 1}]</span>
      <span class="choice-title">${choice.label}</span>
      <span class="choice-description">${choice.description}</span>
    `;

    button.addEventListener("click", () => {
      void handleChoice(index);
    });

    choicePanel.append(button);
  });

  choicePanel.classList.remove("hidden");
}

async function handleChoice(choiceIndex) {
  if (!gameState || isBusy) {
    return;
  }

  const stageIndex = gameState.stageIndex;
  const stage = getStage(currentLanguage, stageIndex, gameState);
  const choice = stage.choices[choiceIndex];

  isBusy = true;
  hideContinuePrompt();
  disableChoiceButtons(true);
  applyImpact(choice.impact);
  gameState.history.push(choiceIndex);
  gameState.stageIndex += 1;
  saveSession(gameState);
  updateStatusPanel(gameState, loadSaveData());

  await typeSequence(terminalOutput, paceLines(choice.response, "consequence"), {
    clear: false,
    speed: 15,
    lineDelay: 180
  });

  if (choice.glitch) {
    pulseGlitch(glitchLayer, choice.glitch);
  }

  if (choice.shake) {
    shakeElement(appShell, choice.shake);
  }

  await showNotificationSequence(choice.notifications);

  const aftermath = getChoiceAftermath(currentLanguage, stageIndex, choice.tone);
  if (aftermath.length) {
    await typeSequence(terminalOutput, paceLines(aftermath, "aftermath"), {
      clear: false,
      speed: 15,
      lineDelay: 180
    });
  }

  isBusy = false;
  await waitForContinue();

  if (gameState.stageIndex >= getStageCount(currentLanguage)) {
    await showEnding();
    return;
  }

  await presentStage();
}

async function showEnding() {
  activeEndingId = gameState.history.join("");
  completeEnding(activeEndingId);
  clearSession();
  await renderEnding(activeEndingId);
}

async function renderEnding(endingId) {
  const ending = getEndingById(currentLanguage, endingId);
  const ui = getLocalePack(currentLanguage).ui;
  mode = "ending";
  setCloseGuard(false);
  hideContinuePrompt();
  choicePanel.classList.add("hidden");
  endingActions.classList.remove("hidden");
  menuActions.classList.add("hidden");
  closeGallery();
  updateHeaderVisibility();

  if (ending.severity === "catastrophic") {
    setBrokenOverlay(brokenOverlay, true);
    pulseGlitch(glitchLayer, "strong");
    shakeElement(appShell, "hard");
  } else {
    setBrokenOverlay(brokenOverlay, false);
  }

  notifications.clear();
  await showNotificationSequence(
    ending.notifications,
    ending.severity === "catastrophic" ? 1200 : 1600
  );

  await typeSequence(
    terminalOutput,
    paceLines(
      [{ tone: "emphasis", text: `${ui.endingPrefix} // ${ending.title}`, className: "stage-title", pauseAfter: 240 }, ...ending.lines],
      "ending"
    ),
    { clear: true, speed: endingId === "1111" ? 31 : 18, lineDelay: 190 }
  );

  appendInstantLines(terminalOutput, [
    { tone: "system", text: "" },
    { tone: "system", text: ending.summary },
    { tone: "system", text: ending.details }
  ]);

  updateStatusPanel(gameState ?? INITIAL_STATUS, loadSaveData(), ending);
  isBusy = false;
  await flushPendingLanguageRefresh();
}

async function handleRefusal(source) {
  if (mode === "ending" || mode === "startup" || isBusy) {
    return;
  }

  const saveData = loadSaveData();
  const currentRefusalCount = gameState
    ? gameState.refusalCount
    : saveData.session?.refusalCount ?? menuRefusalCount;
  const refusalCount = currentRefusalCount + 1;
  const event = getRefusalEvent(currentLanguage, refusalCount - 1);

  if (gameState) {
    gameState.refusalCount = refusalCount;
    saveSession(gameState);
  } else if (saveData.session) {
    saveData.session.refusalCount = refusalCount;
    saveSession(saveData.session);
  } else {
    menuRefusalCount = refusalCount;
  }

  notifications.clear();
  await showNotificationSequence(event.notifications);
  pulseGlitch(glitchLayer, event.glitch);
  shakeElement(appShell, event.shake);

  const prefix =
    source === "window"
      ? [{ tone: "system", text: getLocalePack(currentLanguage).ui.system.closeDenied }]
      : [];

  if (mode === "menu") {
    isBusy = true;
    await typeSequence(
      terminalOutput,
      paceLines([...prefix, ...event.lines, ...getMenuLines(currentLanguage)], "refusal"),
      {
        clear: true,
        speed: 15,
        lineDelay: 150
      }
    );
    isBusy = false;
  } else {
    isBusy = true;
    disableChoiceButtons(true);
    await typeSequence(terminalOutput, paceLines([...prefix, ...event.lines], "refusal"), {
      clear: false,
      speed: 15,
      lineDelay: 150
    });
    disableChoiceButtons(false);
    isBusy = false;
  }

  await flushPendingLanguageRefresh();
}

async function setLanguage(language, options = {}) {
  if (!SUPPORTED_LANGUAGES.find((entry) => entry.code === language)) {
    return;
  }

  const previousLanguage = currentLanguage;
  currentLanguage = language;
  saveLanguage(language);
  document.documentElement.lang = language;
  renderStaticTexts();
  updateStatusPanel(
    gameState ?? loadSaveData().session ?? INITIAL_STATUS,
    loadSaveData(),
    activeEndingId ? getEndingById(currentLanguage, activeEndingId) : null
  );

  const refreshOptions = {
    announceLanguageChange: previousLanguage !== language && mode !== "startup",
    reopenSettings: Boolean(options.reopenSettings),
    reopenGallery: !galleryModal.classList.contains("hidden"),
    galleryFocus: activeGalleryId
  };

  if (mode === "startup") {
    renderStartupScreen();
    return;
  }

  notifications.clear();

  if (isBusy) {
    pendingLanguageRefresh = refreshOptions;
    return;
  }

  await refreshCurrentView(refreshOptions);
}

async function refreshCurrentView(options = {}) {
  if (mode === "menu") {
    await renderMenu();
  } else if (mode === "game") {
    await presentStage();
  } else if (mode === "ending" && activeEndingId) {
    await renderEnding(activeEndingId);
  }

  if (options.reopenGallery) {
    openGallery(options.galleryFocus);
  }

  if (options.reopenSettings) {
    openSettings();
  }

  if (options.announceLanguageChange) {
    showLanguageChangeNotice();
  }
}

async function flushPendingLanguageRefresh() {
  if (!pendingLanguageRefresh) {
    return;
  }

  const refreshOptions = pendingLanguageRefresh;
  pendingLanguageRefresh = null;
  await refreshCurrentView(refreshOptions);
}

function applyImpact(impact) {
  gameState.balance += impact.balance;
  gameState.influence = clamp(gameState.influence + impact.influence, 0, 100);
  gameState.risk = clamp(gameState.risk + impact.risk, 0, 100);
  gameState.morality += impact.morality;
}

function updateStatusPanel(statusSource, saveData, ending = null) {
  const ui = getLocalePack(currentLanguage).ui;
  const status = {
    balance: statusSource.balance ?? INITIAL_STATUS.balance,
    influence: statusSource.influence ?? INITIAL_STATUS.influence,
    risk: statusSource.risk ?? INITIAL_STATUS.risk,
    morality: statusSource.morality ?? INITIAL_STATUS.morality
  };

  balanceValue.textContent = formatCurrency(status.balance, currentLanguage);
  influenceLabel.textContent = `${getInfluenceLabel(currentLanguage, status.influence)} (${status.influence}%)`;
  riskLabel.textContent = `${getRiskLabel(currentLanguage, status.risk)} (${status.risk}%)`;
  influenceMeter.style.width = `${status.influence}%`;
  riskMeter.style.width = `${status.risk}%`;

  if (ending) {
    const unlockedCount = loadSaveData().gallery.length;
    sessionSummary.textContent = ui.session.endingUnlocked({
      title: ending.title,
      unlockedCount,
      total: ENDING_ORDER.length
    });
    return;
  }

  if (mode === "game" && gameState) {
    const currentDecision = Math.min(gameState.stageIndex + 1, getStageCount(currentLanguage));
    sessionSummary.textContent = ui.session.inGame({
      currentDecision,
      total: getStageCount(currentLanguage),
      refusals: gameState.refusalCount
    });
    return;
  }

  if (hasContinuableSession(saveData)) {
    sessionSummary.textContent = ui.session.continuable({
      decision: saveData.session.stageIndex + 1,
      unlocked: saveData.gallery.length
    });
    return;
  }

  sessionSummary.textContent = ui.session.decrypted({
    unlocked: saveData.gallery.length,
    total: ENDING_ORDER.length
  });
}

function openGallery(focusId = null) {
  closeSettings();

  const saveData = loadSaveData();
  const selectedId = focusId || saveData.latestEnding || saveData.gallery[0] || ENDING_ORDER[0];
  const endings = getEndings(currentLanguage);
  const ui = getLocalePack(currentLanguage).ui;

  activeGalleryId = selectedId;
  galleryGrid.replaceChildren();

  ENDING_ORDER.forEach((endingId) => {
    const unlocked = saveData.gallery.includes(endingId);
    const ending = endings[endingId];
    const entry = document.createElement("button");
    entry.type = "button";
    entry.className = `gallery-entry ${unlocked ? "" : "locked"} ${endingId === selectedId ? "active" : ""}`.trim();
    entry.innerHTML = `
      <span class="gallery-entry-title">${unlocked ? ending.title : ui.gallery.lockedCardTitle}</span>
      <span class="gallery-entry-meta">${unlocked ? ending.category : ui.gallery.lockedCardBody}</span>
    `;

    entry.addEventListener("click", () => {
      if (!unlocked) {
        return;
      }

      activeGalleryId = endingId;
      highlightGallerySelection(endingId);
      renderGalleryDetail(endingId, true);
    });

    galleryGrid.append(entry);
  });

  renderGalleryDetail(selectedId, saveData.gallery.includes(selectedId));
  galleryModal.classList.remove("hidden");
  galleryModal.setAttribute("aria-hidden", "false");
}

function closeGallery() {
  galleryModal.classList.add("hidden");
  galleryModal.setAttribute("aria-hidden", "true");
  activeGalleryId = null;
}

function renderGalleryDetail(endingId, unlocked) {
  const ui = getLocalePack(currentLanguage).ui;

  if (!unlocked) {
    galleryDetail.innerHTML = `
      <h3>${ui.gallery.lockedTitle}</h3>
      <p>${ui.gallery.lockedBody}</p>
      <div class="detail-flags">${ui.gallery.lockedFlags}</div>
    `;
    return;
  }

  const ending = getEndingById(currentLanguage, endingId);
  galleryDetail.innerHTML = `
    <h3>${ending.title}</h3>
    <p>${ending.summary}</p>
    <p>${ending.details}</p>
    <div class="detail-flags">${ending.category}</div>
  `;
}

function highlightGallerySelection(endingId) {
  [...galleryGrid.children].forEach((child, index) => {
    const childEndingId = ENDING_ORDER[index];
    child.classList.toggle("active", childEndingId === endingId);
  });
}

function openSettings() {
  if (mode === "startup") {
    return;
  }

  closeGallery();
  populateSettingsModal();
  settingsModal.classList.remove("hidden");
  settingsModal.setAttribute("aria-hidden", "false");
}

function closeSettings() {
  settingsModal.classList.add("hidden");
  settingsModal.setAttribute("aria-hidden", "true");
}

function buildRecapLines(history) {
  const lines = [...getSessionBootLines(currentLanguage)];
  history.forEach((choiceIndex, stageIndex) => {
    const stage = getStageDefinition(currentLanguage, stageIndex);
    const choice = getChoiceRecord(currentLanguage, stageIndex, choiceIndex);
    lines.push({
      tone: "system",
      text: getRecapLine(currentLanguage, stage.heading, choice.label)
    });
  });
  return lines;
}

function requestQuit() {
  window.electronAPI?.quitApp?.();
}

function disableChoiceButtons(disabled) {
  [...choicePanel.querySelectorAll("button")].forEach((button) => {
    button.disabled = disabled;
  });
}

function setCloseGuard(enabled) {
  window.electronAPI?.setCloseGuard?.(enabled);
}

function renderLanguageOptions(container, selectedLanguage) {
  container.replaceChildren(
    ...SUPPORTED_LANGUAGES.map((language, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "language-button";
      button.dataset.language = language.code;
      button.textContent = language.label;
      button.classList.toggle("active", selectedLanguage === language.code);
      button.setAttribute("aria-pressed", String(selectedLanguage === language.code));
      button.setAttribute("data-hotkey", String(index + 1));
      return button;
    })
  );
}

function showLanguageChangeNotice() {
  const ui = getLocalePack(currentLanguage).ui;

  notifications.show({
    type: "system",
    title: ui.system.noticeTitle,
    message: ui.system.languageChanged(getLanguageLabel(currentLanguage)),
    duration: 2600
  });
}

async function showNotificationSequence(items, spacing = null) {
  for (let index = 0; index < items.length; index += 1) {
    const item = items[index];
    notifications.show(item);

    if (index < items.length - 1) {
      await sleep(spacing ?? getNotificationSpacing(item));
    }
  }
}

function getNotificationSpacing(item) {
  if (item.type === "news") {
    return 1800;
  }

  if (item.type === "bank") {
    return 1500;
  }

  return 1400;
}

function paceLines(lines, profile = "standard") {
  const profilePause = {
    menu: 60,
    boot: 130,
    recap: 110,
    stage: 180,
    consequence: 230,
    aftermath: 200,
    refusal: 140,
    ending: 240,
    standard: 120
  }[profile] ?? 120;

  return lines.map((line, index) => {
    const tonePause = {
      terminal: 180,
      system: 130,
      warning: 260,
      emphasis: 320
    }[line.tone ?? "terminal"] ?? 150;

    return {
      ...line,
      pauseAfter:
        (line.pauseAfter ?? 0) +
        profilePause +
        tonePause +
        (line.className?.includes("stage-title") ? 220 : 0) +
        (index === lines.length - 1 ? 240 : 0)
    };
  });
}

function waitForContinue() {
  const ui = getLocalePack(currentLanguage).ui;
  continueHint.textContent = ui.progression.hint;
  continueStoryButton.textContent = ui.buttons.continueStory;
  continuePrompt.classList.remove("hidden");

  return new Promise((resolve) => {
    continueResolver = resolve;
  });
}

function resolveContinuePrompt() {
  if (!continueResolver) {
    return;
  }

  const resolve = continueResolver;
  continueResolver = null;
  hideContinuePrompt();
  resolve();
}

function hideContinuePrompt() {
  continuePrompt.classList.add("hidden");
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

init();
