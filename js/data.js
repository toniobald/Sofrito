/* Sofrito · datos base.
   Macros: valores de referencia de tablas genéricas (por 100 g, o por unidad si u = "ud").
   No son de etiqueta: se marcan como "ref" hasta que el usuario los edite con la etiqueta real. */

var SECCIONES = {
  carne:   { n: "Carnicería" },
  pescado: { n: "Pescadería" },
  verdura: { n: "Verdura" },
  fruta:   { n: "Fruta" },
  huevos:  { n: "Huevos y lácteos" },
  pan:     { n: "Pan" },
  desp:    { n: "Despensa" },
  cong:    { n: "Congelados" },
  latas:   { n: "Latas y botes" }
};
var SECCION_ORDEN = ["carne", "pescado", "verdura", "fruta", "huevos", "pan", "latas", "desp", "cong"];

var TIENDAS = ["Mercado", "Tu Cash", "Lidl", "Mercadona", "Aldi", "Otro"];
var TIENDA_POR_SECCION = {
  carne: "Mercado", verdura: "Mercado", fruta: "Mercado",
  pescado: "Lidl", huevos: "Lidl", pan: "Lidl", latas: "Lidl", desp: "Lidl", cong: "Lidl"
};

/* sc = cómo se escala si es hidrato ajustable: paso, mínimo, máximo (en su unidad) */
var ALIMENTOS = {
  /* Carnes (peso en crudo) */
  pollo:      { n: "Pechuga de pollo", sec: "carne", u: "g", est: "crudo", m: { k: 110, p: 23, c: 0, f: 1.5 } },
  contramuslo:{ n: "Contramuslo de pollo deshuesado sin piel", sec: "carne", u: "g", est: "crudo", m: { k: 120, p: 19.5, c: 0, f: 4.5 }, nota: "Más jugoso que la pechuga. Pídelo sin piel." },
  pavo:       { n: "Pechuga de pavo (pieza)", sec: "carne", u: "g", est: "crudo", m: { k: 105, p: 23.5, c: 0, f: 1 } },
  pavo_pic:   { n: "Pavo picado", sec: "carne", u: "g", est: "crudo", m: { k: 120, p: 21, c: 0, f: 4 } },
  ternera:    { n: "Filete de ternera magra", sec: "carne", u: "g", est: "crudo", m: { k: 120, p: 21.5, c: 0, f: 4 } },
  ternera_pic:{ n: "Carne picada de ternera (100 % carne)", sec: "carne", u: "g", est: "crudo", m: { k: 165, p: 20, c: 0, f: 9.5 }, nota: "Valores de una picada normal (~10 % de grasa). Que ponga «carne picada», no «preparado de carne»." },
  lomo:       { n: "Lomo de cerdo (cinta)", sec: "carne", u: "g", est: "crudo", m: { k: 140, p: 21, c: 0, f: 6 } },
  solomillo:  { n: "Solomillo de cerdo", sec: "carne", u: "g", est: "crudo", m: { k: 115, p: 21, c: 0, f: 3.5 } },

  /* Pescado */
  salmon:     { n: "Salmón (lomos)", sec: "pescado", u: "g", est: "crudo", m: { k: 200, p: 20, c: 0, f: 13 } },
  merluza:    { n: "Lomos de merluza sin espinas", sec: "cong", u: "g", est: "crudo", m: { k: 75, p: 16.5, c: 0, f: 1 }, nota: "Lomos congelados: casi sin espinas." },
  bacalao:    { n: "Lomos de bacalao sin espinas", sec: "cong", u: "g", est: "crudo", m: { k: 75, p: 17.5, c: 0, f: 0.5 } },
  gambas:     { n: "Gambas o langostinos pelados", sec: "cong", u: "g", est: "crudo", m: { k: 80, p: 18, c: 0, f: 1 } },
  atun:       { n: "Atún en lata al natural", sec: "latas", u: "g", est: "escurrido", m: { k: 110, p: 25, c: 0, f: 1 }, nota: "Gramos escurridos. Si lo compras en aceite, escúrrelo bien: suma unas 80 kcal por lata." },
  caballa:    { n: "Caballa en lata (AOVE)", sec: "latas", u: "g", est: "escurrido", m: { k: 230, p: 21, c: 0, f: 16 }, nota: "Gramos escurridos." },
  sardinas:   { n: "Sardinas en lata (AOVE)", sec: "latas", u: "g", est: "escurrido", m: { k: 210, p: 24, c: 0, f: 12 }, nota: "Gramos escurridos." },

  /* Huevos y lácteos */
  huevo:      { n: "Huevos", sec: "huevos", u: "ud", ul: ["huevo", "huevos"], est: "envase", m: { k: 78, p: 6.9, c: 0.4, f: 5.3 }, pack: { q: 6, n: "caja de 6", pk: ["caja", "cajas"] }, cn: "" },
  claras:     { n: "Claras de huevo (brick)", sec: "huevos", u: "g", est: "envase", m: { k: 52, p: 11, c: 0.7, f: 0.2 }, pack: { q: 1000, n: "brick de ~1 kg", pk: ["brick", "bricks"] } },
  mozzarella: { n: "Mozzarella rallada light", sec: "huevos", u: "g", est: "envase", m: { k: 235, p: 25, c: 1.5, f: 14.5 }, pack: { q: 150, n: "bolsa de ~150 g", pk: ["bolsa", "bolsas"] } },
  skyr:       { n: "Skyr natural", sec: "huevos", u: "g", est: "envase", m: { k: 63, p: 11, c: 4, f: 0.2 }, pack: { q: 500, n: "tarrina de ~500 g", pk: ["tarrina", "tarrinas"] } },
  batido:     { n: "Queso fresco batido 0 %", sec: "huevos", u: "g", est: "envase", m: { k: 46, p: 8, c: 3.5, f: 0.2 } },
  yogur:      { n: "Yogur natural 0 %", sec: "huevos", u: "g", est: "envase", m: { k: 40, p: 4.5, c: 5.5, f: 0.1 } },

  /* Hidratos */
  arroz:      { n: "Arroz blanco ultracongelado (bolsitas)", sec: "cong", u: "ud", ul: ["bolsita", "bolsitas"], est: "envase", m: { k: 217, p: 4.5, c: 47, f: 0.5 },
                pack: { q: 6, n: "paquete de 1 kg · 6 bolsitas", pk: ["paquete", "paquetes"] }, cn: "de arroz", sc: { step: 0.5, min: 0.5, max: 2.5 },
                nota: "Bolsita de ~167 g de arroz ya cocido. Macros de referencia: falta la etiqueta." },
  arroz_seco: { n: "Arroz (peso en seco)", sec: "desp", u: "g", est: "crudo", m: { k: 350, p: 7, c: 78, f: 0.6 }, pack: { q: 1000, n: "paquete de 1 kg", pk: ["paquete", "paquetes"] }, sc: { step: 10, min: 50, max: 150 } },
  pasta:      { n: "Pasta", sec: "desp", u: "g", est: "crudo", m: { k: 355, p: 12.5, c: 71, f: 1.5 }, pack: { q: 500, n: "paquete de 500 g", pk: ["paquete", "paquetes"] }, sc: { step: 10, min: 60, max: 160 } },
  cuscus:     { n: "Cuscús", sec: "desp", u: "g", est: "crudo", m: { k: 360, p: 12.5, c: 72, f: 1.5 }, pack: { q: 500, n: "paquete de 500 g", pk: ["paquete", "paquetes"] }, sc: { step: 10, min: 50, max: 150 } },
  patata:     { n: "Patatas", sec: "verdura", u: "g", est: "crudo", m: { k: 77, p: 2, c: 17, f: 0.1 }, sc: { step: 50, min: 150, max: 600 } },
  batata:     { n: "Batata", sec: "verdura", u: "g", est: "crudo", m: { k: 86, p: 1.6, c: 20, f: 0.1 }, sc: { step: 50, min: 150, max: 600 } },
  pan:        { n: "Pan integral", sec: "pan", u: "g", est: "envase", m: { k: 250, p: 10, c: 42, f: 3.5 }, sc: { step: 30, min: 30, max: 90 }, nota: "1 tostada ≈ 30 g." },
  tortilla:   { n: "Tortillas de trigo integrales", sec: "pan", u: "ud", ul: ["tortilla", "tortillas"], cn: "", est: "envase", m: { k: 120, p: 3.8, c: 19, f: 3 },
                pack: { q: 8, n: "paquete de 8", pk: ["paquete", "paquetes"] }, sc: { step: 1, min: 1, max: 4 }, nota: "Tortilla mediana de ~40 g." },
  pita:       { n: "Pan de pita integral", sec: "pan", u: "ud", ul: ["pita", "pitas"], cn: "", est: "envase", m: { k: 180, p: 6.5, c: 34, f: 1.5 },
                pack: { q: 6, n: "paquete de 6", pk: ["paquete", "paquetes"] }, sc: { step: 0.5, min: 1, max: 3 }, nota: "Pita de ~70 g." },
  pan_burger: { n: "Pan de hamburguesa integral", sec: "pan", u: "ud", ul: ["pan", "panes"], cn: "de hamburguesa", est: "envase", m: { k: 160, p: 6, c: 28, f: 2.5 },
                pack: { q: 4, n: "paquete de 4", pk: ["paquete", "paquetes"] }, sc: { step: 1, min: 1, max: 1 }, nota: "Pan de ~60 g." },
  cornflakes: { n: "Copos de maíz sin azúcar (cornflakes)", sec: "desp", u: "g", est: "envase", m: { k: 378, p: 7, c: 84, f: 0.9 },
                pack: { q: 500, n: "caja de ~500 g", pk: ["caja", "cajas"] }, desp: true, nota: "Los de «sin azúcar añadido». Triturados son el pan rallado más crujiente." },
  avena:      { n: "Copos de avena", sec: "desp", u: "g", est: "crudo", m: { k: 375, p: 13, c: 60, f: 7 }, pack: { q: 500, n: "paquete de 500 g", pk: ["paquete", "paquetes"] }, sc: { step: 10, min: 30, max: 100 }, desp: true },
  crema_arroz:{ n: "Crema de arroz", sec: "desp", u: "g", est: "crudo", m: { k: 370, p: 7, c: 80, f: 1 }, sc: { step: 10, min: 30, max: 100 }, desp: true },

  /* Legumbres y tofu */
  lentejas:   { n: "Lentejas cocidas (bote)", sec: "latas", u: "g", est: "escurrido", m: { k: 105, p: 8, c: 14, f: 0.5 }, pack: { q: 250, n: "bote de ~250 g escurridos", pk: ["bote", "botes"] } },
  garbanzos:  { n: "Garbanzos cocidos (bote)", sec: "latas", u: "g", est: "escurrido", m: { k: 125, p: 7, c: 15, f: 2.7 }, pack: { q: 250, n: "bote de ~250 g escurridos", pk: ["bote", "botes"] } },
  tofu:       { n: "Tofu firme", sec: "huevos", u: "g", est: "envase", m: { k: 130, p: 13, c: 2, f: 8 } },

  /* Verdura y fruta (peso en crudo) */
  brocoli:    { n: "Brócoli", sec: "verdura", u: "g", est: "crudo", m: { k: 35, p: 3, c: 4, f: 0.4 } },
  calabacin:  { n: "Calabacín", sec: "verdura", u: "g", est: "crudo", m: { k: 17, p: 1.2, c: 2.5, f: 0.3 } },
  pimiento:   { n: "Pimiento", sec: "verdura", u: "g", est: "crudo", m: { k: 25, p: 1, c: 4.5, f: 0.3 } },
  cebolla:    { n: "Cebolla", sec: "verdura", u: "g", est: "crudo", m: { k: 40, p: 1.1, c: 8, f: 0.1 } },
  zanahoria:  { n: "Zanahoria", sec: "verdura", u: "g", est: "crudo", m: { k: 41, p: 0.9, c: 8, f: 0.2 } },
  tomate:     { n: "Tomate", sec: "verdura", u: "g", est: "crudo", m: { k: 20, p: 0.9, c: 3.5, f: 0.2 } },
  champi:     { n: "Champiñones", sec: "verdura", u: "g", est: "crudo", m: { k: 22, p: 3, c: 1, f: 0.3 } },
  espinacas:  { n: "Espinacas frescas", sec: "verdura", u: "g", est: "crudo", m: { k: 25, p: 3, c: 1.5, f: 0.4 } },
  judias:     { n: "Judías verdes", sec: "verdura", u: "g", est: "crudo", m: { k: 30, p: 2, c: 4, f: 0.2 } },
  ensalada:   { n: "Lechuga o mezcla de ensalada", sec: "verdura", u: "g", est: "crudo", m: { k: 18, p: 1.4, c: 2.5, f: 0.2 } },
  limon:      { n: "Limón", sec: "fruta", u: "ud", ul: ["limón", "limones"], cn: "", est: "envase", m: { k: 15, p: 0.5, c: 4, f: 0.1 } },
  fruta:      { n: "Fruta variada", sec: "fruta", u: "ud", ul: ["pieza", "piezas"], cn: "de fruta", est: "envase", m: { k: 75, p: 1, c: 18, f: 0.3 }, nota: "Plátano, manzana, naranja, kiwi… Una pieza mediana." },
  cherry:     { n: "Tomates cherry", sec: "verdura", u: "g", est: "crudo", m: { k: 20, p: 0.9, c: 3.5, f: 0.2 }, nota: "Una tarrina de ~250 g da para 2-3 platos." },
  verdura_cong:{ n: "Verduras para saltear (bolsa congelada)", sec: "cong", u: "g", est: "envase", m: { k: 40, p: 2, c: 6, f: 0.4 }, pack: { q: 450, n: "bolsa de ~450 g", pk: ["bolsa", "bolsas"] }, nota: "Directas a la sartén o al micro, sin descongelar." },
  pavo_lonchas:{ n: "Pechuga de pavo en lonchas (90 % o más)", sec: "huevos", u: "g", est: "envase", m: { k: 100, p: 21, c: 1.5, f: 1.2 }, pack: { q: 150, n: "paquete de ~150 g", pk: ["paquete", "paquetes"] } },
  pepino:     { n: "Pepino", sec: "verdura", u: "g", est: "crudo", m: { k: 15, p: 0.7, c: 2.5, f: 0.1 } },
  berenjena:  { n: "Berenjena", sec: "verdura", u: "g", est: "crudo", m: { k: 25, p: 1, c: 3.5, f: 0.2 } },
  coliflor:   { n: "Coliflor", sec: "verdura", u: "g", est: "crudo", m: { k: 25, p: 2, c: 3, f: 0.3 } },
  guisantes:  { n: "Guisantes congelados", sec: "cong", u: "g", est: "envase", m: { k: 80, p: 5.5, c: 10, f: 0.4 } },
  maiz:       { n: "Maíz dulce (lata)", sec: "latas", u: "g", est: "escurrido", m: { k: 80, p: 2.8, c: 15, f: 1.2 }, pack: { q: 140, n: "lata de ~140 g escurridos", pk: ["lata", "latas"] } },
  alubias:    { n: "Alubias rojas cocidas (bote)", sec: "latas", u: "g", est: "escurrido", m: { k: 110, p: 8, c: 14, f: 0.5 }, pack: { q: 250, n: "bote de ~250 g escurridos", pk: ["bote", "botes"] } },
  coco:       { n: "Leche de coco light", sec: "latas", u: "g", est: "envase", m: { k: 75, p: 0.8, c: 2, f: 7 }, pack: { q: 400, n: "lata de 400 ml", pk: ["lata", "latas"] }, nota: "Lo que sobre se congela en una bolsa o cubitera." },
  tomate_tr:  { n: "Tomate triturado", sec: "latas", u: "g", est: "envase", m: { k: 30, p: 1.5, c: 5, f: 0.2 }, pack: { q: 400, n: "bote o brick de ~400 g", pk: ["bote", "botes"] } },

  /* Despensa: se repone solo si falta */
  aceite:     { n: "Aceite de oliva virgen extra", sec: "desp", u: "g", est: "envase", m: { k: 900, p: 0, c: 0, f: 100 }, desp: true, nota: "10 g ≈ 1 cucharada." },
  whey:       { n: "Proteína whey", sec: "desp", u: "g", est: "envase", m: { k: 390, p: 78, c: 7, f: 6 }, desp: true, nota: "40 g de polvo no son 40 g de proteína. Pon aquí los datos de tu bote." },
  caseina:    { n: "Caseína", sec: "desp", u: "g", est: "envase", m: { k: 360, p: 80, c: 4, f: 1.5 }, desp: true },
  miel:       { n: "Miel", sec: "desp", u: "g", est: "envase", m: { k: 320, p: 0.3, c: 80, f: 0 }, desp: true, nota: "10 g ≈ 1 cucharadita colmada." },
  cacahuete:  { n: "Crema de cacahuete", sec: "desp", u: "g", est: "envase", m: { k: 600, p: 25, c: 15, f: 50 }, desp: true }
};

/* Categorías de proteína para la rotación */
var CATEGORIAS = {
  ternera:  { n: "Ternera", roja: true },
  cerdo:    { n: "Cerdo", roja: true },
  pollo:    { n: "Pollo" },
  pavo:     { n: "Pavo" },
  salmon:   { n: "Salmón" },
  blanco:   { n: "Pescado blanco" },
  lata:     { n: "Atún, caballa o sardinas" },
  gambas:   { n: "Gambas" },
  huevo:    { n: "Huevo" },
  legumbre: { n: "Legumbres" },
  tofu:     { n: "Tofu" }
};
var CUOTAS_DEF = { ternera: 2, cerdo: 1, pollo: 3, pavo: 1, salmon: 2, blanco: 1, lata: 1, gambas: 1, legumbre: 1, huevo: 1, tofu: 0 };

/* Platos, desayunos, post-entrenos y especias: js/recetas.js */

/* Plantillas de horario por turno. trabajo = qué comida va en táper al trabajo. */
var TURNOS = {
  m: { n: "Mañana", corto: "M", trabajo: "comida", nota: "Si comiste poco, una fruta o una tostada antes del gym.",
       h: { desayuno: "06:00", comida: "13:30", gym: "16:00", post: "17:30", cena: "21:00" } },
  t: { n: "Tarde", corto: "T", trabajo: "cena", nota: "Si te acostaste tarde, mueve el gym a las 10:00-10:30 antes que dormir menos.",
       h: { desayuno: "09:00", gym: "10:00", post: "11:45", comida: "13:45", cena: "19:30" } },
  n: { n: "Noche", corto: "N", trabajo: "cena", nota: "La cena es el táper de la pausa del turno.",
       h: { desayuno: "15:15", gym: "16:00", post: "17:45", comida: "20:00", cena: "03:00" } },
  l: { n: "Libre", corto: "L", trabajo: null, nota: "",
       h: { desayuno: "09:00", gym: "10:00", post: "11:45", comida: "14:30", cena: "21:00" } },
  /* Primer día libre después de la última noche: se duerme por la mañana y el día empieza tarde (no sale en los selectores) */
  pn: { n: "Libre", corto: "L", trabajo: null, nota: "Vienes de la última noche: duerme por la mañana y esta noche acuéstate a una hora normal.",
        h: { desayuno: "13:30", comida: "15:30", gym: "18:00", post: "19:30", cena: "22:00" } }
};

/* Días sin gimnasio: tres comidas (desayuno, comida y merienda-cena), sin post-entreno.
   El desayuno va más tarde porque no hay que llegar al gym. «trabajo» es la que va en táper si cambia. */
var SIN_GYM = {
  m: { desayuno: "11:00", comida: "15:30", cena: "21:00", trabajo: "desayuno" },
  t: { desayuno: "10:00", comida: "13:30", cena: "19:30" },
  n: { desayuno: "15:30", comida: "20:00", cena: "03:00" },
  l: { desayuno: "10:30", comida: "14:30", cena: "21:00" },
  pn: { desayuno: "13:30", comida: "16:00", cena: "21:30" }
};

/* Compra y tanda de cocina según el turno de la semana en la que compras.
   Días: 0 = lunes … 6 = domingo. */
var COMPRA_DEF = {
  m: { compraDia: 5, compraHora: "10:00", prepDia: 6, prepHora: "11:00" },
  t: { compraDia: 5, compraHora: "11:30", prepDia: 6, prepHora: "11:30" },
  n: { compraDia: 5, compraHora: "17:30", prepDia: 6, prepHora: "17:30" }
};

var DIAS = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];
var DIAS_C = ["L", "M", "X", "J", "V", "S", "D"];
var COMIDAS = {
  desayuno: { n: "Desayuno", sub: "antes de entrenar" },
  post: { n: "Post-entreno", sub: "" },
  comida: { n: "Comida", sub: "" },
  cena: { n: "Merienda-cena", sub: "" }
};
