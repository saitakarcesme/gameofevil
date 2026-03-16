const AUDIO_MUTED_KEY = "gameofevil.audio.muted.v1";

export class AudioSystem {
  constructor(source) {
    this.audio = new Audio(source);
    this.audio.loop = true;
    this.audio.preload = "auto";
    this.audio.volume = 0.11;

    this.unlocked = false;
    this.unlockHandlersBound = false;
    this.onUnlock = this.onUnlock.bind(this);
  }

  initialize() {
    if (this.unlockHandlersBound) {
      return;
    }

    this.unlockHandlersBound = true;
    window.addEventListener("pointerdown", this.onUnlock, { passive: true });
    window.addEventListener("keydown", this.onUnlock);

    if (this.isMuted()) {
      this.audio.pause();
    }
  }

  isMuted() {
    return window.localStorage.getItem(AUDIO_MUTED_KEY) === "true";
  }

  setMuted(muted) {
    window.localStorage.setItem(AUDIO_MUTED_KEY, String(muted));

    if (muted) {
      this.audio.pause();
      return;
    }

    void this.play();
  }

  toggleMuted() {
    this.setMuted(!this.isMuted());
  }

  async requestPlayback() {
    if (this.isMuted()) {
      return;
    }

    await this.play();
  }

  async play() {
    if (this.isMuted()) {
      return;
    }

    try {
      await this.audio.play();
      this.unlocked = true;
    } catch {
      // Electron/macOS may still require a user gesture on first interaction.
    }
  }

  pause() {
    this.audio.pause();
  }

  async onUnlock() {
    if (this.unlocked || this.isMuted()) {
      return;
    }

    await this.play();
  }
}
