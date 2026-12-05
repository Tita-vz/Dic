const CONFIG = {
  // Nombre que aparece en la carta y en el sobre
  nombre: "El amor de mi vida",

  // Contraseña: la fecha especial. Se acepta con o sin barras o guiones
  password: "08121999",
  pista: "Pista: La fecha donde inicia tu preciosa existencia (DD/MM/AAAA)",
  usuario: "Axelito",

  // fecha: AAAA-MM-DD 
  recuerdos: [
    { fecha: "2026-01-30", texto: "Te vi por primera vez, como olvidar tu carita sonrojada" },
    { fecha: "2026-05-23", texto: "Nuestro primer intercambio de mensajes JAJAJA" },
    { fecha: "2026-05-31", texto: "Nuestro primer beso! el mejor de todos sin duda" },
    { fecha: "2026-07-01", texto: "La primera vez que me dices 'te amo', ¡Dios! Mi corazón explotó de felicidad" },
    { fecha: "2026-12-08", texto: "Tu cumpleaños, y aquí estoy esperando a que me elijas en muchisímos cumpleaños más" }
  ],

  mensajes: [
    "Juntando todos nuestros recuerdos...",
    "Revisando que no falte nada: todo en orden, con muchísimo cariño.",
    "Ingredientes de este regalo: tú, yo, nosotros."
  ],
  final: "Listo: te quiero, te amo y te adoro muchísimo ♥",

  // Carta (un párrafo por elemento)
  tituloCarta: "Feliz cumpleaños, mi amor",
  carta: [
    "Feliz cumpleaños, mi amor.","Hoy celebro tu vida, pero también celebro el día en que nuestros caminos se cruzaron y cambiaste mi forma de sentirlo todo. Si tuviera que describir lo que provocas en mí, sería esa sensación exacta de vértigo y calma al mismo tiempo; cuando estoy contigo, el ruido del mundo afuera deja de importar y todo tiene sentido.",
    "Hay algo en tu mirada y en la forma en que me abrazas que me desarma por completo. Nunca había conocido una conexión tan intensa, de esas que te hacen bajar todas las defensas y entregarte sin miedo. Estar en tus brazos es mi lugar favorito, el refugio donde siempre quiero quedarme y donde siento que todo está bien, pase lo que pase.",
    "En este nuevo año de vida, deseo que se cumplan todos tus sueños, que nunca te falten motivos para sonreír y que la vida te devuelva multiplicada toda la luz y la paz que tú me das a mí. Gracias por ser mi cómplice, mi fuerza y esa persona que me hace sentir más viva que nunca.", 
    "Que este cumpleaños sea solo el comienzo de otro año increíble juntos. Te amo con toda el alma.",
    "Te amo."
  ],
  firma: "Tu peor pesadilla de siempre",

  foto: "foto.jpg",
  pieDeFoto: "Nosotros ♥"
};
/* ===================== FIN DE LA CONFIGURACIÓN ===================== */

const $ = id => document.getElementById(id);
const sleep = ms => new Promise(r => setTimeout(r, ms));
const normalize = s => s.toLowerCase().replace(/[^a-z0-9]/g, "");
const esc = s => s.replace(/[&<>]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]));
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function show(id){
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  $(id).classList.add("active");
}

/* ---------- LOGIN ---------- */
$("user").value = CONFIG.usuario;
$("hint").textContent = CONFIG.pista;

let busy = false;
async function tryLogin(){
  if (busy) return;
  const box = $("loginBox");
  const err = $("error");

  if (normalize($("pass").value) === normalize(CONFIG.password)){
    busy = true;
    box.classList.remove("denied");
    box.classList.add("granted");
    $("enter").textContent = "Verificando...";
    err.className = "ok";
    err.textContent = "Acceso concedido.";
    await sleep(reduceMotion ? 0 : 900);
    show("terminal");
    runTerminal();
  } else {
    err.className = "";
    err.textContent = "Acceso denegado. Revisa la fecha e intenta de nuevo.";
    box.classList.add("denied");
    box.classList.remove("shake");
    void box.offsetWidth;
    box.classList.add("shake");
    $("pass").select();
  }
}
$("enter").addEventListener("click", tryLogin);
$("pass").addEventListener("keydown", e => { if (e.key === "Enter") tryLogin(); });
$("toggle").addEventListener("click", () => {
  const hidden = $("pass").type === "password";
  $("pass").type = hidden ? "text" : "password";
  $("toggle").textContent = hidden ? "ocultar" : "mostrar";
  $("toggle").setAttribute("aria-label", hidden ? "Ocultar contraseña" : "Mostrar contraseña");
});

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

async function typeCmd(cmd){

  const d = line('<span class="t"></span><span class="cursor"></span>');

  const t = d.querySelector(".t");
  for (const ch of cmd){
    t.textContent += ch;
    scroll();
    if (!skip) await sleep(reduceMotion ? 0 : 38);
  }
  d.querySelector(".cursor").remove();
  if (!skip) await sleep(350);
}
async function pause(ms){ if (!skip) await sleep(reduceMotion ? 0 : ms); }

async function progress(label){
  const d = line("", "bar");
  const N = 24;
  for (let i = 0; i <= N; i++){
    d.textContent = label + "  [" + "█".repeat(i) + "░".repeat(N - i) + "]  " + Math.round(i / N * 100) + "%";
    scroll();
    if (!skip) await sleep(reduceMotion ? 0 : 45);
  }
}

const MESES = ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
function fechaBonita(iso){
  const [y, m, d] = iso.split("-").map(Number);
  return d + " de " + MESES[m - 1] + " de " + y;
}

async function runTerminal(){
  await typeCmd("Nuestros recuerdos");
  line("");
  const tl = document.createElement("div");
  tl.className = "timeline";
  out.appendChild(tl);
  const n = CONFIG.recuerdos.length;
  for (let i = 0; i < n; i++){
    const r = CONFIG.recuerdos[i];
    const item = document.createElement("div");
    item.className = "mem" + (i === n - 1 ? " today" : "");
    item.innerHTML = '<span class="when">' + esc(fechaBonita(r.fecha)) + '</span>' +
                '<span class="what">' + esc(r.texto) + '</span>';
    tl.appendChild(item);
    void item.offsetWidth;
    item.classList.add("in");
    scroll();
    await pause(900);
  }
  line("");
  await pause(400);

  await progress("Procesando...");
  await pause(400);
  line(esc(CONFIG.final), "love");
  await pause(300);
  $("openLetter").classList.add("show");
  scroll();
}
$("openLetter").addEventListener("click", () => {
  show("letter");
  startHearts();
});

/* ---------- CARTA ---------- */
$("envTo").textContent = CONFIG.nombre;

let heartsOn = false;
function startHearts(){
  if (reduceMotion || heartsOn) return;
  heartsOn = true;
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
  await sleep(reduceMotion ? 0 : 1500);  
  $("envelope-wrap").classList.add("leaving");
  await sleep(reduceMotion ? 0 : 450);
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
