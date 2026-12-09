import "./style.css";
import { quotes } from "./quotes";

const STORAGE_KEY = "advent-calendar:opened";
const THEMES = ["red", "white", "green"] as const;
const FLAKE_COLORS = ["#e0262f", "#1fa055", "#b9d3c3"];

const calendar = document.querySelector<HTMLOListElement>("#calendar")!;
const progress = document.querySelector<HTMLSpanElement>("#progress")!;
const resetButton = document.querySelector<HTMLButtonElement>("#reset")!;

function loadOpened(): Set<number> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const days: unknown = raw ? JSON.parse(raw) : [];
    return new Set(Array.isArray(days) ? days.filter((d): d is number => typeof d === "number") : []);
  } catch {
    return new Set();
  }
}

const opened = loadOpened();

function saveOpened(): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...opened]));
  } catch {
    // Storage may be unavailable (e.g. private mode); the calendar still works without persistence.
  }
}

function todayInDecember(): number | null {
  const now = new Date();
  return now.getMonth() === 11 && now.getDate() <= 24 ? now.getDate() : null;
}

function el<K extends keyof HTMLElementTagNameMap>(tag: K, className: string, text?: string): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function updateProgress(): void {
  progress.textContent = `${opened.size} of ${quotes.length} doors opened`;
  resetButton.hidden = opened.size === 0;
}

function setOpen(item: HTMLLIElement, button: HTMLButtonElement, day: number, isOpen: boolean): void {
  button.setAttribute("aria-expanded", String(isOpen));
  button.setAttribute("aria-label", isOpen ? `Close day ${day}` : `Open day ${day}`);
  item.classList.toggle("is-open", isOpen);
}

function renderDay(day: number, today: number | null): HTMLLIElement {
  const quote = quotes[day - 1];
  const isOpen = opened.has(day);

  const item = el("li", `day day--${THEMES[(day - 1 + Math.floor((day - 1) / 6)) % THEMES.length]}`);
  item.style.setProperty("--delay", `${(day - 1) * 30}ms`);
  if (day === today) item.classList.add("is-today");

  const button = el("button", "day__button");
  button.type = "button";

  const inside = el("span", "day__inside");
  inside.append(
    el("span", "day__label", `December ${day}`),
    el("span", "day__quote", `“${quote.text}”`),
    el("span", "day__author", `— ${quote.author}`),
  );

  const door = el("span", "door");
  door.setAttribute("aria-hidden", "true");
  const front = el("span", "door__front");
  front.append(el("span", "door__number", String(day)));
  if (day === today) front.append(el("span", "door__badge", "Today"));
  front.append(el("span", "door__knob"));
  door.append(front, el("span", "door__back"));

  button.append(inside, door);
  setOpen(item, button, day, isOpen);

  button.addEventListener("click", () => {
    const nowOpen = !opened.has(day);
    if (nowOpen) opened.add(day);
    else opened.delete(day);
    setOpen(item, button, day, nowOpen);
    saveOpened();
    updateProgress();
  });

  item.append(button);
  return item;
}

function render(): void {
  const today = todayInDecember();
  calendar.replaceChildren(...quotes.map((_, i) => renderDay(i + 1, today)));
  updateProgress();
}

resetButton.addEventListener("click", () => {
  opened.clear();
  saveOpened();
  render();
});

function makeSnow(count: number): void {
  const snow = document.querySelector<HTMLDivElement>(".snow")!;
  for (let i = 0; i < count; i++) {
    const flake = el("span", "snow__flake");
    flake.style.setProperty("--x", `${Math.random() * 100}vw`);
    flake.style.setProperty("--drift", `${(Math.random() - 0.5) * 20}vw`);
    flake.style.setProperty("--size", `${2 + Math.random() * 5}px`);
    flake.style.setProperty("--duration", `${8 + Math.random() * 12}s`);
    flake.style.setProperty("--delay", `${-Math.random() * 20}s`);
    flake.style.setProperty("--opacity", `${0.25 + Math.random() * 0.45}`);
    flake.style.setProperty("--flake", FLAKE_COLORS[i % FLAKE_COLORS.length]);
    snow.append(flake);
  }
}

makeSnow(60);
render();
