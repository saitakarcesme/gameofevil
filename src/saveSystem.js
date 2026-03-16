const SAVE_KEY = "gameofevil.save.v1";

export function createFreshSession(initialStatus) {
  return {
    active: true,
    stageIndex: 0,
    history: [],
    balance: initialStatus.balance,
    influence: initialStatus.influence,
    risk: initialStatus.risk,
    morality: initialStatus.morality,
    refusalCount: 0,
    lastPlayedAt: Date.now()
  };
}

export function loadSaveData() {
  try {
    const raw = window.localStorage.getItem(SAVE_KEY);
    if (!raw) {
      return getDefaultSaveData();
    }

    const parsed = JSON.parse(raw);
    return {
      ...getDefaultSaveData(),
      ...parsed,
      gallery: Array.isArray(parsed.gallery) ? parsed.gallery : [],
      latestEnding: parsed.latestEnding ?? null,
      session: parsed.session ?? null
    };
  } catch (_error) {
    return getDefaultSaveData();
  }
}

export function saveSession(session) {
  const current = loadSaveData();
  persist({
    ...current,
    session: {
      ...session,
      lastPlayedAt: Date.now()
    }
  });
}

export function clearSession() {
  const current = loadSaveData();
  persist({
    ...current,
    session: null
  });
}

export function completeEnding(endingId) {
  const current = loadSaveData();
  const gallery = new Set(current.gallery);
  gallery.add(endingId);

  persist({
    ...current,
    session: null,
    latestEnding: endingId,
    gallery: [...gallery]
  });
}

export function hasContinuableSession(saveData = loadSaveData()) {
  return Boolean(saveData.session && saveData.session.active && saveData.session.stageIndex < 4);
}

function persist(payload) {
  window.localStorage.setItem(SAVE_KEY, JSON.stringify(payload));
}

function getDefaultSaveData() {
  return {
    session: null,
    gallery: [],
    latestEnding: null
  };
}
