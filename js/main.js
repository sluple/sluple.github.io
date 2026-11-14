// 푸터 연도
document.getElementById("year").textContent = new Date().getFullYear();

// 다크/라이트 테마 (저장된 값 → 시스템 설정 순)
const root = document.documentElement;
const saved = localStorage.getItem("theme");
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
root.dataset.theme = saved || (prefersDark ? "dark" : "light");

document.getElementById("themeToggle").addEventListener("click", () => {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  localStorage.setItem("theme", next);
});

// 모바일 메뉴
const nav = document.getElementById("nav");
document.getElementById("menuBtn").addEventListener("click", () => nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));

// 세미나 목록: 최근 3개만 보이고 나머지는 접기
const seminarList = document.querySelector(".seminars");
if (seminarList) {
  const items = [...seminarList.children];
  const VISIBLE = 3;
  if (items.length > VISIBLE) {
    const extra = items.slice(VISIBLE);
    extra.forEach(li => li.hidden = true);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn more-btn";
    btn.setAttribute("aria-expanded", "false");
    btn.textContent = `나머지 ${extra.length}개 더 보기`;
    btn.addEventListener("click", () => {
      const open = btn.getAttribute("aria-expanded") === "true";
      extra.forEach(li => li.hidden = open);
      btn.setAttribute("aria-expanded", String(!open));
      btn.textContent = open ? `나머지 ${extra.length}개 더 보기` : "접기";
    });
    seminarList.after(btn);
  }
}

// 스크롤 등장 효과
const targets = document.querySelectorAll(".section__title, .card, .timeline li, .about, .contact p");
targets.forEach(el => el.classList.add("reveal"));
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
  });
}, { threshold: 0.12 });
targets.forEach(el => io.observe(el));
