/* =====================================================
   ✏️  EDITA AQUÍ: todo el contenido está en este bloque
   ===================================================== */
const CONFIG = {
  // Nombre que aparece en la carta
  nombre: "Mi amor",

  // Contraseña: la fecha especial. Se acepta con o sin barras o guiones
  // (14/02/2023, 14-02-2023 y 14022023 funcionan igual).
  password: "14022023",
  pista: "Pista: la fecha en que todo empezó (DD/MM/AAAA)",
  usuario: "mi_novio",

  // Historial de commits = recuerdos. Agrega o quita los que quieras.
  commits: [
    { hash: "a1b2c3d", fecha: "2023-02-14", msg: "feat: nos conocimos (init repository)" },
    { hash: "e4f5a6b", fecha: "2023-03-02", msg: "feat: primera cita, la cena que casi quemamos" },
    { hash: "7c8d9e0", fecha: "2023-06-20", msg: "fix: resolvimos nuestra primera pelea sin merge conflicts" },
    { hash: "1f2a3b4", fecha: "2024-01-10", msg: "feat: viaje juntos a un lugar inolvidable" },
    { hash: "5d6e7f8", fecha: "2025-05-05", msg: "docs: chiste interno que solo nosotros entendemos" },
    { hash: "9a0b1c2", fecha: "2026-11-29", msg: "release: tu cumpleaños, versión 1.0" }
  ],

  // Lo que imprime el script final
  script: [
    "Compilando todos los recuerdos...",
    "Ejecutando pruebas: 0 errores, 100% de cariño.",
    "Dependencias encontradas: tú, yo, nosotros."
  ],
  deploy: "Deploy exitoso: te quiero muchísimo ♥",

  // Carta (un párrafo por elemento)
  tituloCarta: "Feliz cumpleaños, mi amor",
  carta: [
    "Quise hacerte algo a mi manera, con código, porque es mi forma favorita de decir las cosas que a veces me cuesta decir en voz alta.",
    "Gracias por estar en cada versión de mí: en la que funciona a la primera y en la que se pasa la noche buscando un punto y coma.",
    "Que este nuevo año venga lleno de todo lo que te hace feliz. Yo me quedo aquí, con mi mejor commit.",
    "Te amo."
  ],
  firma: "Tu ingeniera favorita",

  // Foto: pon tu imagen en la misma carpeta como foto.jpg (o cambia el nombre)
  foto: "foto.jpg",
  pieDeFoto: "Nosotros ♥"
};
/* ===================== FIN DE LA CONFIGURACIÓN ===================== */

const $ = id => document.getElementById(id);
const sleep = ms => new Promise(r => setTimeout(r, ms));
const normalize = s => s.toLowerCase().replace(/[^a-z0-9]/g, "");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function show(id){
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  $(id).classList.add("active");
}

/* ---------- LOGIN ---------- */
$("user").value = CONFIG.usuario;
$("hint").textContent = CONFIG.pista;

function tryLogin(){
  if (normalize($("pass").value) === normalize(CONFIG.password)){
    $("error").textContent = "";
    show("terminal");
    runTerminal();
  } else {
    $("error").textContent = "Acceso denegado. Intenta de nuevo.";
    const box = $("loginBox");
    box.classList.remove("shake");
    void box.offsetWidth;
    box.classList.add("shake");
    $("pass").select();
  }
}
$("enter").addEventListener("click", tryLogin);
$("pass").addEventListener("keydown", e => { if (e.key === "Enter") tryLogin(); });

/* ---------- TERMINAL ---------- */
let skip = false;
$("skip").addEventListener("click", () => { skip = true; });

const out = $("out");
function scroll(){ out.scrollTop = out.scrollHeight; }

function line(html, cls){
  const d = document.createElement("div");
  if (cls) d.className = cls;
  d.innerHTML = html;
  out.appendChild(d);
  scroll();
  return d;
}
const esc = s => s.replace(/[&<>]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]));

async function typeCmd(cmd){
  const d = line('<span class="prompt">$ </span><span class="t"></span><span class="cursor"></span>');
  const t = d.querySelector(".t");
  for (const ch of cmd){
    t.textContent += ch;
    scroll();
    if (!skip) await sleep(reduceMotion ? 0 : 38);
  }
  d.querySelector(".cursor").remove();
  if (!skip) await sleep(350);
}
async function pause(ms){ if (!skip) await sleep(ms); }

async function runTerminal(){
  await typeCmd("ssh amor@nuestra-historia");
  line("Conectando...", "date");
  await pause(600);
  line("Conexión establecida. Bienvenido, " + esc(CONFIG.nombre) + ".", "ok");
  await pause(700);
  line("");

  await typeCmd("git log --oneline --reverse");
  for (const c of CONFIG.commits){
    line('<span class="hash">' + esc(c.hash) + '</span> <span class="date">' + esc(c.fecha) + '</span> <span class="msg">' + esc(c.msg) + '</span>');
    await pause(750);
  }
  line("");
  await pause(400);

  await typeCmd("./cumpleanos.sh");
  for (const s of CONFIG.script){
    line(esc(s), "msg");
    await pause(800);
  }
  await pause(500);
  line(esc(CONFIG.deploy), "love");
  await pause(300);
  $("openLetter").classList.add("show");
  scroll();
}
$("openLetter").addEventListener("click", () => {
  show("letter");
  startHearts();
});

/* ---------- CARTA ---------- */
function startHearts(){
  if (reduceMotion) return;
  const box = $("hearts");
  const symbols = ["♥", "♡", "❤"];
  setInterval(() => {
    const h = document.createElement("span");
    h.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    h.style.left = Math.random() * 100 + "vw";
    h.style.color = Math.random() > .5 ? "#ff6b81" : "#ffb454";
    h.style.fontSize = (14 + Math.random() * 18) + "px";
    h.style.animationDuration = (6 + Math.random() * 6) + "s";
    box.appendChild(h);
    setTimeout(() => h.remove(), 12500);
  }, 600);
}

let opened = false;
async function openEnvelope(){
  if (opened) return;
  opened = true;
  $("envelope").classList.add("open");
  await sleep(reduceMotion ? 0 : 900);
  $("envelope-wrap").style.display = "none";

  $("letterTitle").textContent = CONFIG.tituloCarta;
  const body = $("letterBody");
  CONFIG.carta.forEach(txt => {
    const p = document.createElement("p");
    p.textContent = txt;
    body.appendChild(p);
  });
  $("photoImg").src = CONFIG.foto;
  $("photoCaption").textContent = CONFIG.pieDeFoto;
  $("sign").textContent = CONFIG.firma;
  $("paper").classList.add("show");

  const ps = body.querySelectorAll("p");
  for (const p of ps){
    await sleep(reduceMotion ? 0 : 1100);
    p.classList.add("in");
  }
  await sleep(reduceMotion ? 0 : 900);
  $("photo").classList.add("in");
  await sleep(reduceMotion ? 0 : 900);
  $("sign").classList.add("in");
}
$("envelope").addEventListener("click", openEnvelope);
$("envelope").addEventListener("keydown", e => {
  if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openEnvelope(); }
});
