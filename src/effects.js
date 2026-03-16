export function sleep(duration) {
  return new Promise((resolve) => window.setTimeout(resolve, duration));
}

export async function typeSequence(container, lines, options = {}) {
  const { clear = false, speed = 18, lineDelay = 180 } = options;

  if (clear) {
    container.replaceChildren();
  }

  for (const line of lines) {
    await typeLine(container, line, speed);
    await sleep(lineDelay + (line.pauseAfter ?? 0));
  }
}

export async function typeLine(container, line, speed = 18) {
  const lineElement = document.createElement("p");
  lineElement.className = `line ${line.tone || "terminal"} ${line.className || ""}`.trim();
  lineElement.innerHTML = "";

  const cursor = document.createElement("span");
  cursor.className = "cursor";
  lineElement.append(cursor);
  container.append(lineElement);
  container.scrollTop = container.scrollHeight;

  const text = line.text ?? "";

  for (const character of text) {
    cursor.before(character);
    container.scrollTop = container.scrollHeight;
    await sleep(speed);
  }

  cursor.remove();
}

export function appendInstantLines(container, lines) {
  lines.forEach((line) => {
    const lineElement = document.createElement("p");
    lineElement.className = `line ${line.tone || "terminal"} ${line.className || ""}`.trim();
    lineElement.textContent = line.text;
    container.append(lineElement);
  });

  container.scrollTop = container.scrollHeight;
}

export function pulseGlitch(overlay, strength = "mild") {
  overlay.classList.remove("active");
  void overlay.offsetWidth;
  overlay.classList.add("active");

  const duration = strength === "strong" ? 860 : 420;
  window.setTimeout(() => overlay.classList.remove("active"), duration);
}

export function shakeElement(element, strength = "soft") {
  const className = strength === "hard" ? "shake-hard" : "shake-soft";
  element.classList.remove("shake-soft", "shake-hard");
  void element.offsetWidth;
  element.classList.add(className);
  window.setTimeout(() => element.classList.remove(className), 500);
}

export function setBrokenOverlay(overlay, active) {
  overlay.classList.toggle("active", active);
}
