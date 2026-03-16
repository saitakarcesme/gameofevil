export class NotificationCenter {
  constructor(container) {
    this.container = container;
    this.history = [];
    this.historyListeners = new Set();
  }

  show({ type = "system", title, message, duration, sticky = false }) {
    const resolvedDuration = duration ?? this.getRecommendedDuration(type, message);
    const notification = document.createElement("article");
    notification.className = `notification ${type}`;

    const titleElement = document.createElement("strong");
    titleElement.className = "notification-title";
    titleElement.textContent = title;

    const bodyElement = document.createElement("div");
    bodyElement.className = "notification-body";
    bodyElement.textContent = message;

    notification.append(titleElement, bodyElement);
    this.container.append(notification);

    this.pushHistory({ type, title, message, duration: resolvedDuration, createdAt: Date.now() });

    if (!sticky) {
      window.setTimeout(() => {
        notification.classList.add("expiring");
        window.setTimeout(() => notification.remove(), 280);
      }, resolvedDuration);
    }
  }

  burst(list, spacing = 320) {
    list.forEach((item, index) => {
      window.setTimeout(() => this.show(item), index * spacing);
    });

    return Math.max(0, (list.length - 1) * spacing);
  }

  clear() {
    this.container.replaceChildren();
  }

  clearHistory() {
    this.history = [];
    this.emitHistory();
  }

  getHistory() {
    return [...this.history];
  }

  subscribeHistory(listener) {
    this.historyListeners.add(listener);
    listener(this.getHistory());

    return () => {
      this.historyListeners.delete(listener);
    };
  }

  pushHistory(entry) {
    this.history.unshift(entry);
    this.history = this.history.slice(0, 30);
    this.emitHistory();
  }

  emitHistory() {
    const snapshot = this.getHistory();
    this.historyListeners.forEach((listener) => listener(snapshot));
  }

  getRecommendedDuration(type, message = "") {
    const baseDuration =
      type === "news" ? 9200 : type === "bank" ? 7600 : 6800;

    return baseDuration + Math.min(message.length * 28, 2600);
  }
}
