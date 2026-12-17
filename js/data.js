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
  ternera_pic:{ n: "Carne picada de vacuno", sec: "carne", u: "g", est: "crudo", m: { k: 250, p: 18, c: 0, f: 20 }, nota: "Valor típico de BEDCA (~20 % de grasa). Si tu envase dice menos grasa, pon el tuyo en Ajustes › Alimentos. Que ponga «carne picada», no «preparado de carne»." },
  lomo:       { n: "Lomo de cerdo (cinta)", sec: "carne", u: "g", est: "crudo", m: { k: 145, p: 21, c: 0, f: 6.5 } },
  solomillo:  { n: "Solomillo de cerdo", sec: "carne", u: "g", est: "crudo", m: { k: 115, p: 21, c: 0, f: 3.5 } },

  /* Pescado */
  salmon:     { n: "Salmón (lomos)", sec: "pescado", u: "g", est: "crudo", m: { k: 200, p: 20, c: 0, f: 13 } },
  merluza:    { n: "Lomos de merluza sin espinas", sec: "cong", u: "g", est: "crudo", m: { k: 86, p: 17, c: 0, f: 1.8 }, nota: "Lomos congelados: casi sin espinas." },
  bacalao:    { n: "Lomos de bacalao sin espinas", sec: "cong", u: "g", est: "crudo", m: { k: 75, p: 17.5, c: 0, f: 0.5 } },
  gambas:     { n: "Gambas o langostinos pelados", sec: "cong", u: "g", est: "crudo", m: { k: 80, p: 18, c: 0, f: 1 } },
  atun:       { n: "Atún en lata al natural", sec: "latas", u: "g", est: "escurrido", m: { k: 116, p: 26, c: 0, f: 1 }, nota: "Gramos escurridos. Si lo compras en aceite, escúrrelo bien: suma unas 80 kcal por lata." },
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
  tortilla_maxi: { n: "Tortillas de trigo grandes (maxi, ~60 g)", sec: "pan", u: "ud", ul: ["tortilla", "tortillas"], cn: "", est: "envase", m: { k: 176, p: 5, c: 30, f: 3.5 },
                pack: { q: 6, n: "paquete de 6", pk: ["paquete", "paquetes"] }, nota: "Las de burrito. Tipo Hacendado Maxi (6 × 60 g)." },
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


/* Más alimentos genéricos, para «Me hago otra cosa» y la Brasa (no salen en las recetas).
   Valores de referencia por 100 g (o por unidad); en crudo o en seco salvo que diga otra cosa.
   syn: cómo los puedes llamar al escribir. Todos se pueden corregir con la etiqueta en Ajustes › Alimentos */
var ALIMENTOS_MAS = {
  picada_mixta: { n: "Carne picada mixta (cerdo y vacuno)", sec: "carne", u: "g", est: "crudo", m: { k: 270, p: 17, c: 0, f: 22 }, syn: ["picada mixta", "carne picada mixta", "picada de cerdo"], extra: true },
  burger_vacuno: { n: "Burger meat de vacuno", sec: "carne", u: "g", est: "crudo", m: { k: 210, p: 16, c: 2, f: 15 }, syn: ["burger meat", "hamburguesa de vacuno", "hamburguesa", "hamburguesas"], extra: true },
  burger_pollo: { n: "Hamburguesa de pollo", sec: "carne", u: "g", est: "crudo", m: { k: 150, p: 17, c: 3, f: 7 }, syn: ["hamburguesa de pollo", "burger de pollo"], extra: true },
  muslo_pollo: { n: "Muslo de pollo con piel", sec: "carne", u: "g", est: "crudo", m: { k: 215, p: 18, c: 0, f: 15.5 }, syn: ["muslo de pollo", "muslos de pollo", "muslos"], extra: true },
  alitas: { n: "Alitas de pollo", sec: "carne", u: "g", est: "crudo", m: { k: 220, p: 18, c: 0, f: 16 }, syn: ["alitas"], extra: true },
  pollo_asado: { n: "Pollo asado sin piel (ya hecho)", sec: "carne", u: "g", est: "crudo", m: { k: 165, p: 27, c: 0, f: 6 }, syn: ["pollo asado"], extra: true },
  chuleta_cerdo: { n: "Chuleta de cerdo", sec: "carne", u: "g", est: "crudo", m: { k: 200, p: 19, c: 0, f: 14 }, syn: ["chuleta de cerdo", "chuletas de cerdo", "chuleta", "chuletas"], extra: true },
  costillas: { n: "Costillas de cerdo", sec: "carne", u: "g", est: "crudo", m: { k: 280, p: 16, c: 0, f: 24 }, syn: ["costillas", "costilla"], extra: true },
  secreto: { n: "Secreto o presa ibérica", sec: "carne", u: "g", est: "crudo", m: { k: 300, p: 15, c: 0, f: 27 }, syn: ["secreto", "presa iberica", "pluma iberica"], extra: true },
  entrecot: { n: "Entrecot o chuletón de vacuno", sec: "carne", u: "g", est: "crudo", m: { k: 190, p: 21, c: 0, f: 12 }, syn: ["entrecot", "chuleton"], extra: true },
  cordero: { n: "Chuletas de cordero", sec: "carne", u: "g", est: "crudo", m: { k: 250, p: 17, c: 0, f: 20 }, syn: ["cordero"], extra: true },
  conejo: { n: "Conejo", sec: "carne", u: "g", est: "crudo", m: { k: 135, p: 21, c: 0, f: 5.5 }, syn: ["conejo"], extra: true },
  jamon_serrano: { n: "Jamón serrano", sec: "carne", u: "g", est: "crudo", m: { k: 240, p: 30, c: 0, f: 13 }, syn: ["jamon serrano", "jamon iberico", "jamon"], extra: true },
  jamon_york: { n: "Jamón cocido extra", sec: "carne", u: "g", est: "crudo", m: { k: 110, p: 18, c: 1.5, f: 3.5 }, syn: ["jamon york", "jamon cocido", "york"], extra: true },
  pollo_lonchas: { n: "Pechuga de pollo en lonchas", sec: "carne", u: "g", est: "crudo", m: { k: 100, p: 20, c: 1, f: 1.5 }, syn: ["pollo en lonchas", "fiambre de pollo"], extra: true },
  lomo_embuchado: { n: "Lomo embuchado", sec: "carne", u: "g", est: "crudo", m: { k: 260, p: 38, c: 0.5, f: 11 }, syn: ["lomo embuchado"], extra: true },
  chorizo: { n: "Chorizo", sec: "carne", u: "g", est: "crudo", m: { k: 450, p: 24, c: 2, f: 38 }, syn: ["chorizo"], extra: true },
  salchichas: { n: "Salchichas de pavo o pollo", sec: "carne", u: "g", est: "crudo", m: { k: 150, p: 13, c: 3, f: 9 }, syn: ["salchichas", "salchicha"], extra: true },
  bacon: { n: "Bacon", sec: "carne", u: "g", est: "crudo", m: { k: 300, p: 14, c: 0.5, f: 27 }, syn: ["bacon", "beicon"], extra: true },
  arroz_vasito: { n: "Arroz en vasito listo (125 g)", sec: "desp", u: "ud", ul: ["vasito", "vasitos"], est: "envase", m: { k: 195, p: 4, c: 41, f: 2 }, syn: ["vasito de arroz", "arroz basmati vasito", "tarrina de arroz", "vasitos de arroz"], nota: "Basmati o blanco, 125 g. Al micro 1 min.", extra: true },
  atun_aceite: { n: "Atún en aceite (escurrido)", sec: "latas", u: "g", est: "envase", m: { k: 200, p: 26, c: 0, f: 10 }, syn: ["atun en aceite"], extra: true },
  bonito: { n: "Bonito o atún fresco", sec: "pescado", u: "g", est: "crudo", m: { k: 140, p: 24, c: 0, f: 5 }, syn: ["atun fresco", "bonito"], extra: true },
  dorada: { n: "Dorada", sec: "pescado", u: "g", est: "crudo", m: { k: 130, p: 20, c: 0, f: 5 }, syn: ["dorada"], extra: true },
  lubina: { n: "Lubina", sec: "pescado", u: "g", est: "crudo", m: { k: 110, p: 19, c: 0, f: 4 }, syn: ["lubina"], extra: true },
  rape: { n: "Rape", sec: "pescado", u: "g", est: "crudo", m: { k: 75, p: 16, c: 0, f: 1 }, syn: ["rape"], extra: true },
  lenguado: { n: "Lenguado o gallo", sec: "pescado", u: "g", est: "crudo", m: { k: 80, p: 17, c: 0, f: 1 }, syn: ["lenguado", "gallo"], extra: true },
  panga: { n: "Panga o tilapia", sec: "pescado", u: "g", est: "crudo", m: { k: 90, p: 16, c: 0, f: 3 }, syn: ["panga", "tilapia"], extra: true },
  trucha: { n: "Trucha", sec: "pescado", u: "g", est: "crudo", m: { k: 120, p: 20, c: 0, f: 4 }, syn: ["trucha"], extra: true },
  sepia: { n: "Sepia o calamar", sec: "pescado", u: "g", est: "crudo", m: { k: 80, p: 16, c: 1, f: 1.5 }, syn: ["sepia", "calamar", "calamares", "chipirones"], extra: true },
  pulpo: { n: "Pulpo cocido", sec: "pescado", u: "g", est: "crudo", m: { k: 90, p: 18, c: 1, f: 1.5 }, syn: ["pulpo"], extra: true },
  mejillones: { n: "Mejillones (sin concha)", sec: "pescado", u: "g", est: "crudo", m: { k: 85, p: 12, c: 3.5, f: 2 }, syn: ["mejillones"], extra: true },
  salmon_ahumado: { n: "Salmón ahumado", sec: "pescado", u: "g", est: "crudo", m: { k: 180, p: 22, c: 0, f: 10 }, syn: ["salmon ahumado"], extra: true },
  boquerones: { n: "Boquerones", sec: "pescado", u: "g", est: "crudo", m: { k: 120, p: 20, c: 0, f: 4 }, syn: ["boquerones"], extra: true },
  surimi: { n: "Palitos de surimi", sec: "pescado", u: "g", est: "crudo", m: { k: 95, p: 8, c: 13, f: 1 }, syn: ["surimi", "palitos de cangrejo"], extra: true },
  mejillon_lata: { n: "Mejillones en escabeche (lata)", sec: "latas", u: "g", est: "envase", m: { k: 170, p: 16, c: 3, f: 10 }, syn: ["mejillones en escabeche"], extra: true },
  berberechos: { n: "Berberechos al natural (lata)", sec: "latas", u: "g", est: "envase", m: { k: 60, p: 11, c: 2, f: 1 }, syn: ["berberechos"], extra: true },
  leche_semi: { n: "Leche semidesnatada", sec: "huevos", u: "g", est: "envase", m: { k: 46, p: 3.2, c: 4.7, f: 1.6 }, syn: ["leche semidesnatada", "leche semi", "leche"], extra: true },
  leche_entera: { n: "Leche entera", sec: "huevos", u: "g", est: "envase", m: { k: 64, p: 3.2, c: 4.7, f: 3.6 }, syn: ["leche entera"], extra: true },
  leche_desn: { n: "Leche desnatada", sec: "huevos", u: "g", est: "envase", m: { k: 34, p: 3.3, c: 4.8, f: 0.1 }, syn: ["leche desnatada"], extra: true },
  leche_prot: { n: "Leche o batido alto en proteína", sec: "huevos", u: "g", est: "envase", m: { k: 55, p: 8, c: 4.5, f: 0.5 }, syn: ["leche proteica", "batido proteico", "leche alta en proteina"], extra: true },
  bebida_avena: { n: "Bebida de avena", sec: "huevos", u: "g", est: "envase", m: { k: 45, p: 1, c: 7, f: 1.5 }, syn: ["bebida de avena", "leche de avena"], extra: true },
  bebida_soja: { n: "Bebida de soja", sec: "huevos", u: "g", est: "envase", m: { k: 35, p: 3, c: 1, f: 1.8 }, syn: ["bebida de soja", "leche de soja"], extra: true },
  yogur_griego: { n: "Yogur griego", sec: "huevos", u: "g", est: "envase", m: { k: 120, p: 4, c: 4, f: 10 }, syn: ["yogur griego"], extra: true },
  yogur_prot: { n: "Yogur alto en proteína", sec: "huevos", u: "g", est: "envase", m: { k: 60, p: 10, c: 4, f: 0.2 }, syn: ["yogur proteico", "yogur alto en proteina", "yopro"], extra: true },
  kefir: { n: "Kéfir", sec: "huevos", u: "g", est: "envase", m: { k: 60, p: 3.5, c: 4, f: 3.5 }, syn: ["kefir"], extra: true },
  queso_fresco: { n: "Queso fresco tipo Burgos", sec: "huevos", u: "g", est: "envase", m: { k: 170, p: 12, c: 3, f: 12 }, syn: ["queso fresco", "queso de burgos"], extra: true },
  queso_fresco_0: { n: "Queso fresco 0 %", sec: "huevos", u: "g", est: "envase", m: { k: 75, p: 12, c: 4, f: 0.5 }, syn: ["queso fresco 0", "burgos 0", "queso fresco light"], extra: true },
  requeson: { n: "Requesón o cottage", sec: "huevos", u: "g", est: "envase", m: { k: 100, p: 11, c: 3.5, f: 4 }, syn: ["requeson", "cottage"], extra: true },
  queso_curado: { n: "Queso curado", sec: "huevos", u: "g", est: "envase", m: { k: 400, p: 26, c: 0.5, f: 33 }, syn: ["queso curado", "manchego"], extra: true },
  queso_semi: { n: "Queso semicurado", sec: "huevos", u: "g", est: "envase", m: { k: 370, p: 25, c: 0.5, f: 30 }, syn: ["queso semicurado", "queso"], extra: true },
  queso_lonchas: { n: "Queso en lonchas light", sec: "huevos", u: "g", est: "envase", m: { k: 260, p: 30, c: 1, f: 15 }, syn: ["queso en lonchas", "lonchas de queso"], extra: true },
  queso_cabra: { n: "Queso de cabra", sec: "huevos", u: "g", est: "envase", m: { k: 290, p: 18, c: 1, f: 24 }, syn: ["queso de cabra", "rulo de cabra"], extra: true },
  feta: { n: "Queso feta", sec: "huevos", u: "g", est: "envase", m: { k: 265, p: 14, c: 4, f: 21 }, syn: ["feta"], extra: true },
  parmesano: { n: "Parmesano", sec: "huevos", u: "g", est: "envase", m: { k: 400, p: 33, c: 0, f: 29 }, syn: ["parmesano"], extra: true },
  mozzarella_fresca: { n: "Mozzarella fresca", sec: "huevos", u: "g", est: "envase", m: { k: 250, p: 18, c: 1, f: 19 }, syn: ["mozzarella fresca", "burrata"], extra: true },
  queso_crema_l: { n: "Queso crema light", sec: "huevos", u: "g", est: "envase", m: { k: 155, p: 7.4, c: 4.6, f: 11.5 }, syn: ["queso crema light", "philadelphia light", "queso de untar light"], extra: true },
  salsa_bbq: { n: "Salsa barbacoa", sec: "desp", u: "g", est: "envase", m: { k: 172, p: 0.8, c: 40.8, f: 0.6 }, syn: ["salsa barbacoa", "barbacoa"], extra: true },
  spray:      { n: "Aceite en spray (unas pulverizaciones)", sec: "desp", u: "g", est: "envase", m: { k: 900, p: 0, c: 0, f: 100 }, syn: ["spray", "aceite en spray"], extra: true },
  mantequilla: { n: "Mantequilla", sec: "huevos", u: "g", est: "envase", m: { k: 740, p: 0.7, c: 0.6, f: 82 }, syn: ["mantequilla"], extra: true },
  pan_barra: { n: "Pan blanco (barra)", sec: "pan", u: "g", est: "envase", m: { k: 270, p: 9, c: 55, f: 1.5 }, syn: ["barra de pan", "pan blanco", "baguette", "bocadillo", "bocata"], extra: true },
  pan_molde: { n: "Pan de molde", sec: "pan", u: "g", est: "envase", m: { k: 250, p: 10, c: 42, f: 4.5 }, syn: ["pan de molde", "pan bimbo"], extra: true },
  pan_centeno: { n: "Pan de centeno", sec: "pan", u: "g", est: "envase", m: { k: 240, p: 8, c: 45, f: 2 }, syn: ["pan de centeno"], extra: true },
  tortitas_arroz: { n: "Tortitas de arroz o maíz", sec: "pan", u: "g", est: "envase", m: { k: 385, p: 8, c: 81, f: 3 }, syn: ["tortitas de arroz", "tortitas de maiz", "tortitas"], extra: true },
  biscotes: { n: "Biscotes o pan tostado", sec: "pan", u: "g", est: "envase", m: { k: 400, p: 12, c: 72, f: 6 }, syn: ["biscotes", "pan tostado"], extra: true },
  galletas: { n: "Galletas tipo María", sec: "desp", u: "g", est: "crudo", m: { k: 440, p: 7, c: 73, f: 13 }, syn: ["galletas maria", "galletas"], extra: true },
  muesli: { n: "Muesli", sec: "desp", u: "g", est: "crudo", m: { k: 370, p: 10, c: 62, f: 7 }, syn: ["muesli"], extra: true },
  granola: { n: "Granola", sec: "desp", u: "g", est: "crudo", m: { k: 460, p: 10, c: 60, f: 19 }, syn: ["granola"], extra: true },
  cereales_choco: { n: "Cereales de chocolate", sec: "desp", u: "g", est: "crudo", m: { k: 390, p: 8, c: 78, f: 4 }, syn: ["cereales de chocolate"], extra: true },
  croissant: { n: "Croissant", sec: "pan", u: "g", est: "envase", m: { k: 410, p: 8, c: 45, f: 21 }, syn: ["croissant", "cruasan"], extra: true },
  arroz_integral: { n: "Arroz integral (en seco)", sec: "desp", u: "g", est: "crudo", m: { k: 360, p: 7.5, c: 74, f: 2.7 }, syn: ["arroz integral"], extra: true },
  arroz_basmati: { n: "Arroz basmati (en seco)", sec: "desp", u: "g", est: "crudo", m: { k: 355, p: 8, c: 78, f: 0.6 }, syn: ["arroz basmati", "basmati"], extra: true },
  quinoa: { n: "Quinoa (en seco)", sec: "desp", u: "g", est: "crudo", m: { k: 370, p: 14, c: 64, f: 6 }, syn: ["quinoa"], extra: true },
  pasta_integral: { n: "Pasta integral (en seco)", sec: "desp", u: "g", est: "crudo", m: { k: 350, p: 13, c: 64, f: 2.5 }, syn: ["pasta integral", "macarrones integrales", "espaguetis integrales"], extra: true },
  pasta_legumbre: { n: "Pasta de lentejas o garbanzos (en seco)", sec: "desp", u: "g", est: "crudo", m: { k: 340, p: 23, c: 52, f: 2.5 }, syn: ["pasta de lentejas", "pasta de garbanzos"], extra: true },
  pasta_fresca: { n: "Pasta fresca rellena", sec: "cong", u: "g", est: "envase", m: { k: 270, p: 11, c: 38, f: 8 }, syn: ["pasta fresca", "raviolis", "tortellini"], extra: true },
  fideos_arroz: { n: "Fideos de arroz (en seco)", sec: "desp", u: "g", est: "crudo", m: { k: 360, p: 6, c: 82, f: 0.5 }, syn: ["fideos de arroz", "noodles"], extra: true },
  gnocchi: { n: "Ñoquis de patata", sec: "desp", u: "g", est: "crudo", m: { k: 150, p: 4, c: 32, f: 0.5 }, syn: ["gnocchi", "noquis"], extra: true },
  pure_copos: { n: "Puré de patata en copos", sec: "desp", u: "g", est: "crudo", m: { k: 350, p: 8, c: 75, f: 1 }, syn: ["pure de patata"], extra: true },
  lentejas_secas: { n: "Lentejas (en seco)", sec: "desp", u: "g", est: "crudo", m: { k: 320, p: 24, c: 48, f: 1.5 }, syn: ["lentejas secas"], extra: true },
  garbanzos_secos: { n: "Garbanzos (en seco)", sec: "desp", u: "g", est: "crudo", m: { k: 340, p: 20, c: 50, f: 5 }, syn: ["garbanzos secos"], extra: true },
  almendras: { n: "Almendras", sec: "desp", u: "g", est: "crudo", m: { k: 600, p: 21, c: 7, f: 52 }, syn: ["almendras"], extra: true },
  nueces: { n: "Nueces", sec: "desp", u: "g", est: "crudo", m: { k: 670, p: 15, c: 7, f: 65 }, syn: ["nueces"], extra: true },
  anacardos: { n: "Anacardos", sec: "desp", u: "g", est: "crudo", m: { k: 580, p: 18, c: 27, f: 46 }, syn: ["anacardos"], extra: true },
  cacahuetes: { n: "Cacahuetes tostados", sec: "desp", u: "g", est: "crudo", m: { k: 590, p: 26, c: 11, f: 49 }, syn: ["cacahuetes"], extra: true },
  pistachos: { n: "Pistachos", sec: "desp", u: "g", est: "crudo", m: { k: 570, p: 20, c: 17, f: 46 }, syn: ["pistachos"], extra: true },
  chocolate: { n: "Chocolate negro 70 %", sec: "desp", u: "g", est: "crudo", m: { k: 580, p: 8, c: 30, f: 45 }, syn: ["chocolate negro", "chocolate"], extra: true },
  edulcorante: { n: "Edulcorante (sucralosa, stevia…)", sec: "desp", u: "g", est: "envase", m: { k: 0, p: 0, c: 0, f: 0 }, syn: ["edulcorante", "sacarina", "stevia", "sucralosa", "eritritol"], extra: true },
  vainilla: { n: "Aroma de vainilla", sec: "desp", u: "g", est: "envase", m: { k: 0, p: 0, c: 0, f: 0 }, syn: ["vainilla", "esencia de vainilla", "aroma de vainilla"], extra: true },
  cacao: { n: "Cacao puro en polvo", sec: "desp", u: "g", est: "crudo", m: { k: 360, p: 20, c: 15, f: 20 }, syn: ["cacao en polvo", "cacao puro", "cola cao", "colacao"], extra: true },
  crema_cacao: { n: "Crema de cacao", sec: "desp", u: "g", est: "crudo", m: { k: 540, p: 6, c: 57, f: 31 }, syn: ["nutella", "nocilla", "crema de cacao"], extra: true },
  mermelada: { n: "Mermelada", sec: "desp", u: "g", est: "crudo", m: { k: 250, p: 0.4, c: 60, f: 0 }, syn: ["mermelada"], extra: true },
  azucar: { n: "Azúcar", sec: "desp", u: "g", est: "crudo", m: { k: 400, p: 0, c: 100, f: 0 }, syn: ["azucar"], extra: true },
  aceitunas: { n: "Aceitunas", sec: "latas", u: "g", est: "envase", m: { k: 150, p: 1, c: 2, f: 15 }, syn: ["aceitunas"], extra: true },
  mayonesa: { n: "Mayonesa", sec: "desp", u: "g", est: "crudo", m: { k: 700, p: 1, c: 1, f: 77 }, syn: ["mayonesa"], extra: true },
  ketchup: { n: "Ketchup", sec: "desp", u: "g", est: "crudo", m: { k: 110, p: 1, c: 25, f: 0.2 }, syn: ["ketchup"], extra: true },
  tomate_frito: { n: "Tomate frito", sec: "latas", u: "g", est: "envase", m: { k: 75, p: 1.5, c: 9, f: 3.5 }, syn: ["tomate frito"], extra: true },
  hummus: { n: "Hummus", sec: "huevos", u: "g", est: "envase", m: { k: 260, p: 8, c: 14, f: 19 }, syn: ["hummus"], extra: true },
  guacamole: { n: "Guacamole", sec: "huevos", u: "g", est: "envase", m: { k: 160, p: 2, c: 8, f: 14 }, syn: ["guacamole"], extra: true },
  barrita: { n: "Barrita de proteínas", sec: "desp", u: "g", est: "crudo", m: { k: 360, p: 33, c: 35, f: 10 }, syn: ["barrita de proteinas", "barrita proteica", "barrita"], extra: true },
  alubias_blancas: { n: "Alubias blancas cocidas (bote)", sec: "latas", u: "g", est: "envase", m: { k: 90, p: 6.5, c: 12, f: 0.5 }, syn: ["alubias blancas", "judias blancas"], extra: true },
  edamame: { n: "Edamame", sec: "cong", u: "g", est: "envase", m: { k: 120, p: 11, c: 9, f: 5 }, syn: ["edamame"], extra: true },
  soja_text: { n: "Soja texturizada (en seco)", sec: "desp", u: "g", est: "crudo", m: { k: 330, p: 50, c: 30, f: 1 }, syn: ["soja texturizada"], extra: true },
  seitan: { n: "Seitán", sec: "huevos", u: "g", est: "envase", m: { k: 120, p: 24, c: 4, f: 1.5 }, syn: ["seitan"], extra: true },
  pizza: { n: "Pizza (congelada, media)", sec: "cong", u: "g", est: "envase", m: { k: 260, p: 11, c: 30, f: 10 }, syn: ["pizza"], extra: true },
  nuggets: { n: "Nuggets de pollo", sec: "cong", u: "g", est: "envase", m: { k: 260, p: 14, c: 18, f: 15 }, syn: ["nuggets"], extra: true },
  patatas_fritas: { n: "Patatas fritas (congeladas, al horno)", sec: "cong", u: "g", est: "envase", m: { k: 150, p: 2.5, c: 24, f: 5 }, syn: ["patatas fritas", "patatas congeladas"], extra: true },
  varitas: { n: "Varitas de merluza", sec: "cong", u: "g", est: "envase", m: { k: 200, p: 12, c: 18, f: 9 }, syn: ["varitas de merluza", "palitos de merluza"], extra: true },
  helado: { n: "Helado", sec: "cong", u: "g", est: "envase", m: { k: 200, p: 3.5, c: 25, f: 10 }, syn: ["helado"], extra: true },
  tortilla_patata: { n: "Tortilla de patatas", sec: "huevos", u: "g", est: "envase", m: { k: 190, p: 6.5, c: 15, f: 12 }, syn: ["tortilla de patatas", "tortilla espanola"], extra: true },
  /* Picoteo: lo que se come fuera de las comidas (fiestas, sofá). Valores medios de etiqueta */
  roscon: { n: "Roscón de Reyes (sin relleno)", sec: "desp", u: "g", est: "envase", m: { k: 350, p: 7, c: 55, f: 11 }, syn: ["roscon de reyes", "roscon"], extra: true, pico: true, nota: "Una porción normal, 80–100 g." },
  roscon_nata: { n: "Roscón relleno de nata", sec: "desp", u: "g", est: "envase", m: { k: 360, p: 6, c: 45, f: 17 }, syn: ["roscon de nata", "roscon con nata", "roscon relleno"], extra: true, pico: true, nota: "Una porción normal, 100–120 g." },
  patatas_bolsa: { n: "Patatas fritas de bolsa", sec: "desp", u: "g", est: "envase", m: { k: 536, p: 6.5, c: 50, f: 34 }, syn: ["bolsa de patatas fritas", "patatas fritas de bolsa", "bolsa de patatas", "patatas de bolsa", "patatas chips", "chips"], extra: true, pico: true, nota: "Bolsa pequeña ~40 g; la grande, 150–170 g." },
  nachos: { n: "Nachos (totopos)", sec: "desp", u: "g", est: "envase", m: { k: 500, p: 7, c: 62, f: 24 }, syn: ["nachos", "totopos", "doritos"], extra: true, pico: true },
  palomitas: { n: "Palomitas (de microondas)", sec: "desp", u: "g", est: "envase", m: { k: 500, p: 9, c: 58, f: 25 }, syn: ["palomitas"], extra: true, pico: true, nota: "Un sobre de micro, ~90 g." },
  frutos_secos: { n: "Frutos secos variados (tostados)", sec: "desp", u: "g", est: "envase", m: { k: 610, p: 20, c: 14, f: 53 }, syn: ["frutos secos", "coctel de frutos secos", "cacahuetes salados", "cacahuetes fritos"], extra: true, pico: true, nota: "Un puñado, ~30 g." },
  salchichon: { n: "Salchichón o fuet", sec: "carne", u: "g", est: "envase", m: { k: 430, p: 25, c: 2, f: 36 }, syn: ["salchichon", "fuet"], extra: true, pico: true, nota: "Una loncha fina, ~5 g." },
  turron_duro: { n: "Turrón duro (de Alicante)", sec: "desp", u: "g", est: "envase", m: { k: 500, p: 11, c: 47, f: 29 }, syn: ["turron duro", "turron de alicante"], extra: true, pico: true, nota: "Una porción, ~25 g." },
  turron_blando: { n: "Turrón blando (de Jijona)", sec: "desp", u: "g", est: "envase", m: { k: 540, p: 13, c: 38, f: 37 }, syn: ["turron blando", "turron de jijona", "turron"], extra: true, pico: true, nota: "Una porción, ~25 g." },
  polvoron: { n: "Polvorón o mantecado", sec: "desp", u: "ud", ul: ["polvorón", "polvorones"], est: "envase", m: { k: 185, p: 2, c: 19, f: 11 }, syn: ["polvorones", "polvoron", "mantecados", "mantecado"], extra: true, pico: true, nota: "Uno, ~35 g." },
  pizza_porcion: { n: "Pizza a domicilio (porción)", sec: "cong", u: "ud", ul: ["porción", "porciones"], est: "envase", m: { k: 270, p: 12, c: 31, f: 11 }, syn: ["trozos de pizza", "trozo de pizza", "porciones de pizza", "porcion de pizza", "cachos de pizza", "cacho de pizza"], extra: true, pico: true, nota: "Porción de una mediana, ~100 g." },
  croquetas: { n: "Croquetas", sec: "cong", u: "g", est: "envase", m: { k: 250, p: 7, c: 22, f: 15 }, syn: ["croquetas"], extra: true },
  gazpacho: { n: "Gazpacho", sec: "huevos", u: "g", est: "envase", m: { k: 40, p: 0.8, c: 4, f: 2.5 }, syn: ["gazpacho", "salmorejo"], extra: true },
  platano: { n: "Plátano", sec: "fruta", u: "ud", est: "crudo", m: { k: 105, p: 1.3, c: 24, f: 0.4 }, syn: ["platanos", "platano"], ul: ["plátano", "plátanos"], extra: true },
  kaki: { n: "Kaki (caqui)", sec: "fruta", u: "ud", est: "crudo", m: { k: 120, p: 1, c: 31, f: 0.3 }, syn: ["kakis", "kaki", "caqui", "caquis", "persimon"], ul: ["kaki", "kakis"], extra: true, nota: "Uno mediano, unos 170 g sin piel." },
  manzana: { n: "Manzana", sec: "fruta", u: "ud", est: "crudo", m: { k: 80, p: 0.4, c: 19, f: 0.3 }, syn: ["manzanas", "manzana"], ul: ["manzana", "manzanas"], extra: true },
  naranja: { n: "Naranja", sec: "fruta", u: "ud", est: "crudo", m: { k: 70, p: 1.3, c: 15, f: 0.2 }, syn: ["naranjas", "naranja", "mandarinas", "mandarina"], ul: ["naranja", "naranjas"], extra: true },
  pera: { n: "Pera", sec: "fruta", u: "ud", est: "crudo", m: { k: 85, p: 0.5, c: 20, f: 0.2 }, syn: ["peras", "pera"], ul: ["pera", "peras"], extra: true },
  kiwi: { n: "Kiwi", sec: "fruta", u: "ud", est: "crudo", m: { k: 45, p: 0.8, c: 10, f: 0.4 }, syn: ["kiwis", "kiwi"], ul: ["kiwi", "kiwis"], extra: true },
  fresas: { n: "Fresas", sec: "fruta", u: "g", est: "crudo", m: { k: 33, p: 0.7, c: 6, f: 0.3 }, syn: ["fresas", "fresones"], extra: true },
  uvas: { n: "Uvas", sec: "fruta", u: "g", est: "crudo", m: { k: 70, p: 0.6, c: 16, f: 0.2 }, syn: ["uvas"], extra: true },
  arandanos: { n: "Arándanos o frutos rojos", sec: "fruta", u: "g", est: "crudo", m: { k: 57, p: 0.7, c: 12, f: 0.3 }, syn: ["arandanos", "frutos rojos", "frambuesas"], extra: true },
  mango: { n: "Mango", sec: "fruta", u: "g", est: "crudo", m: { k: 60, p: 0.8, c: 14, f: 0.4 }, syn: ["mango"], extra: true },
  pina: { n: "Piña", sec: "fruta", u: "g", est: "crudo", m: { k: 50, p: 0.5, c: 11, f: 0.1 }, syn: ["pina"], extra: true },
  melon: { n: "Melón o sandía", sec: "fruta", u: "g", est: "crudo", m: { k: 32, p: 0.6, c: 7.5, f: 0.2 }, syn: ["melon", "sandia"], extra: true },
  aguacate: { n: "Aguacate", sec: "fruta", u: "g", est: "crudo", m: { k: 160, p: 2, c: 2, f: 15 }, syn: ["aguacate"], extra: true },
  datiles: { n: "Dátiles o pasas", sec: "fruta", u: "g", est: "crudo", m: { k: 290, p: 2.5, c: 68, f: 0.4 }, syn: ["datiles", "pasas"], extra: true },
  esparragos: { n: "Espárragos verdes", sec: "verdura", u: "g", est: "crudo", m: { k: 20, p: 2.2, c: 2, f: 0.2 }, syn: ["esparragos"], extra: true },
  setas: { n: "Setas", sec: "verdura", u: "g", est: "crudo", m: { k: 25, p: 3, c: 1, f: 0.3 }, syn: ["setas"], extra: true },
  rucula: { n: "Rúcula o canónigos", sec: "verdura", u: "g", est: "crudo", m: { k: 22, p: 2.3, c: 2, f: 0.5 }, syn: ["rucula", "canonigos"], extra: true },
  remolacha: { n: "Remolacha cocida", sec: "verdura", u: "g", est: "crudo", m: { k: 43, p: 1.6, c: 9, f: 0.2 }, syn: ["remolacha"], extra: true },
  alcachofas: { n: "Alcachofas", sec: "verdura", u: "g", est: "crudo", m: { k: 47, p: 3.3, c: 5, f: 0.2 }, syn: ["alcachofas"], extra: true },
  repollo: { n: "Repollo o col", sec: "verdura", u: "g", est: "crudo", m: { k: 25, p: 1.3, c: 4, f: 0.1 }, syn: ["repollo", "col", "lombarda"], extra: true },
  calabaza: { n: "Calabaza", sec: "verdura", u: "g", est: "crudo", m: { k: 26, p: 1, c: 5.5, f: 0.1 }, syn: ["calabaza"], extra: true },
  zumo: { n: "Zumo de naranja", sec: "fruta", u: "g", est: "crudo", m: { k: 45, p: 0.7, c: 10, f: 0.2 }, syn: ["zumo de naranja", "zumo"], extra: true },
  /* Postres caseros: solo cuando tú los añades a una comida («Añadir postre»); el plan nunca los pone solo.
     Por trozo (¼ de tarta). Yogur de proteína de 160 g (~95 kcal, 15 g de proteína), queso crema light ~150 kcal/100 g */
  tarta_queso: { n: "Tarta de queso proteica", sec: "huevos", u: "ud", ul: ["trozo", "trozos"], est: "envase", m: { k: 162, p: 15.3, c: 5.7, f: 8.3 }, syn: ["tarta de queso", "cheesecake"], extra: true, postre: true,
    receta: ["Ingredientes (4 trozos): 3 huevos, 2 yogures de proteína sabor caramelo, 150 g de queso crema light. Opcional: 1 cucharada de eritritol.", "Bate todo en un bol hasta que no queden grumos.", "A un molde pequeño (vale de silicona o con papel de horno).", "Air fryer 30 min a 150 °C, u horno 35–40 min a 170 °C. Tiene que temblar un poco en el centro.", "Deja que enfríe y a la nevera al menos 2 h: ahí coge la textura."] },
  brownie_queso: { n: "Brownie con capa de queso y cacahuete", sec: "huevos", u: "ud", ul: ["trozo", "trozos"], est: "envase", m: { k: 185, p: 18, c: 15, f: 6.3 }, syn: ["brownie"], extra: true, postre: true,
    receta: ["Ingredientes (4 trozos). Brownie: 1 plátano, 1 huevo, 1 cucharada de crema de cacahuete en polvo, 1 scoop de proteína de chocolate, 2 cucharadas de cacao puro en polvo, ½ cucharadita de levadura y una pizca de sal. Capa de queso: 200 g de queso cottage, 1 huevo, ½ cucharadita de vainilla. Encima: 2 cucharadas de crema de cacahuete en polvo mezcladas con un chorrito de agua, y 1 cucharada de miel.",
      "Brownie: aplasta el plátano y mézclalo con el resto de sus ingredientes. Extiéndelo en un molde con papel de horno.",
      "Capa de queso: tritura el cottage con el huevo y la vainilla hasta que quede liso, y échalo por encima.",
      "Pon la pasta de cacahuete a cucharadas y haz remolinos con un cuchillo.",
      "Horno a 180 °C, 18–22 min. Deja que enfríe antes de cortar.",
      "La miel, por encima al servir (sin hornear)."] },
  brownie_boniato: { n: "Brownie de boniato", sec: "huevos", u: "ud", ul: ["trozo", "trozos"], est: "envase", m: { k: 129, p: 4.4, c: 20.4, f: 3.4 }, syn: ["brownie de boniato", "brownie de batata", "brownie boniato"], extra: true, postre: true,
    receta: ["Ingredientes (8 trozos): 350 g de boniato, 3 huevos M, 20 g de cacao puro en polvo, 45 g de harina, 60 g de miel y 20 g de chocolate 70 %. Es sobre todo hidrato: va bien en el desayuno o 1–2 h antes de entrenar.",
      "Cuece el boniato (al vapor, en el micro o asado) hasta que esté blando. Pélalo y deja que temple.",
      "Tritura el boniato con los huevos y la miel hasta que quede una crema lisa.",
      "Añade el cacao y la harina y mezcla sin batir de más.",
      "Trocea el chocolate y mételo en la masa (deja unos trozos para ponerlos encima).",
      "Molde con papel de horno. Horno a 180 °C, 25–30 min, hasta que al pinchar salga casi limpio.",
      "Deja que enfríe del todo antes de cortar en 8: en caliente se rompe."] },
  yogur_cafe_chia: { n: "Yogur griego con café y chía", sec: "huevos", u: "ud", ul: ["bol", "boles"], est: "envase", m: { k: 229, p: 7, c: 12, f: 16 }, syn: ["yogur con cafe y chia", "yogur cafe chia", "postre de cafe"], extra: true, postre: true,
    receta: ["Ingredientes (1 bol): 1 yogur griego (125 g), 1 cucharada de chía (~12 g), un chorrito de café (frío o templado) y miel al gusto (calculado con 1 cucharadita, 7 g).",
      "Pon el yogur en un bol y añade la chía.",
      "Agrega el café y la miel, y mezcla hasta que quede todo integrado.",
      "A la nevera mínimo 30 min, para que la chía se hidrate. Puedes dejarlo hecho de la noche antes."] },
  /* Cerveza: por tercio o lata de 33 cl (una caña ≈ 0,6). «al» = gramos de alcohol (7 kcal/g, aparte del hidrato).
     Datos de la tienda oficial de Mahou San Miguel, por 100 ml × 3,3 */
  mahou_clasica: { n: "Mahou Clásica (tercio o lata)", sec: "latas", u: "ud", ul: ["tercio", "tercios"], est: "envase", m: { k: 139, p: 1, c: 11.2, f: 0 }, al: 12.5, syn: ["mahou clasica", "mahou"], extra: true },
  mahou_5: { n: "Mahou 5 Estrellas (tercio o lata)", sec: "latas", u: "ud", ul: ["tercio", "tercios"], est: "envase", m: { k: 162, p: 1.3, c: 12.9, f: 0 }, al: 14.3, syn: ["mahou 5 estrellas", "mahou cinco estrellas", "cinco estrellas", "5 estrellas"], extra: true },
  sanmiguel: { n: "San Miguel Especial (tercio o lata)", sec: "latas", u: "ud", ul: ["tercio", "tercios"], est: "envase", m: { k: 162, p: 1.3, c: 13.5, f: 0 }, al: 14.1, syn: ["san miguel especial", "san miguel"], extra: true },
  alhambra: { n: "Alhambra Especial (tercio o lata)", sec: "latas", u: "ud", ul: ["tercio", "tercios"], est: "envase", m: { k: 162, p: 1.3, c: 13.9, f: 0 }, al: 14.1, syn: ["alhambra especial", "alhambra"], extra: true },
  alhambra_1925: { n: "Alhambra Reserva 1925 (tercio)", sec: "latas", u: "ud", ul: ["tercio", "tercios"], est: "envase", m: { k: 185, p: 1.5, c: 14.5, f: 0 }, al: 16.7, syn: ["alhambra 1925", "reserva 1925", "alhambra verde"], extra: true },
  cerveza: { n: "Cerveza normal (tercio o lata)", sec: "latas", u: "ud", ul: ["tercio", "tercios"], est: "envase", m: { k: 140, p: 1.2, c: 11.5, f: 0 }, al: 13, syn: ["cerveza", "cervezas", "birra", "tercio", "lata de cerveza"], extra: true },
  cana: { n: "Caña de cerveza (200 ml)", sec: "latas", u: "ud", ul: ["caña", "cañas"], est: "envase", m: { k: 85, p: 0.7, c: 7, f: 0 }, al: 8, syn: ["cana", "canas", "una cana"], extra: true },
  sanmiguel_00: { n: "San Miguel 0,0 (tercio o lata)", sec: "latas", u: "ud", ul: ["tercio", "tercios"], est: "envase", m: { k: 79, p: 0.7, c: 18.5, f: 0 }, syn: ["san miguel 0,0", "san miguel 00", "san miguel sin"], extra: true },
  sanmiguel_00t: { n: "San Miguel 0,0 Tostada (tercio o lata)", sec: "latas", u: "ud", ul: ["tercio", "tercios"], est: "envase", m: { k: 69, p: 0.7, c: 16.5, f: 0 }, syn: ["0,0 tostada", "00 tostada", "tostada sin alcohol"], extra: true },
  cerveza_sin: { n: "Cerveza sin alcohol (tercio o lata)", sec: "latas", u: "ud", ul: ["tercio", "tercios"], est: "envase", m: { k: 70, p: 0.7, c: 15, f: 0 }, syn: ["cerveza sin", "sin alcohol", "cerveza 0,0", "00"], extra: true },
};
for (var _k in ALIMENTOS_MAS) if (!ALIMENTOS[_k]) ALIMENTOS[_k] = ALIMENTOS_MAS[_k];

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
