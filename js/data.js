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
  pavo:       { n: "Pechuga de pavo (pieza)", sec: "carne", u: "g", est: "crudo", m: { k: 105, p: 23.5, c: 0, f: 1 } },
  pavo_pic:   { n: "Pavo picado", sec: "carne", u: "g", est: "crudo", m: { k: 120, p: 21, c: 0, f: 4 } },
  ternera:    { n: "Filete de ternera magra", sec: "carne", u: "g", est: "crudo", m: { k: 120, p: 21.5, c: 0, f: 4 } },
  ternera_pic:{ n: "Carne picada de ternera (100 % carne)", sec: "carne", u: "g", est: "crudo", m: { k: 135, p: 20, c: 0, f: 6 }, nota: "Que ponga «carne picada», no «preparado de carne»." },
  lomo:       { n: "Lomo de cerdo (cinta)", sec: "carne", u: "g", est: "crudo", m: { k: 140, p: 21, c: 0, f: 6 } },
  solomillo:  { n: "Solomillo de cerdo", sec: "carne", u: "g", est: "crudo", m: { k: 115, p: 21, c: 0, f: 3.5 } },

  /* Pescado */
  salmon:     { n: "Salmón (lomos)", sec: "pescado", u: "g", est: "crudo", m: { k: 200, p: 20, c: 0, f: 13 } },
  merluza:    { n: "Lomos de merluza sin espinas", sec: "cong", u: "g", est: "crudo", m: { k: 75, p: 16.5, c: 0, f: 1 }, nota: "Lomos congelados: casi sin espinas." },
  bacalao:    { n: "Lomos de bacalao sin espinas", sec: "cong", u: "g", est: "crudo", m: { k: 75, p: 17.5, c: 0, f: 0.5 } },
  gambas:     { n: "Gambas o langostinos pelados", sec: "cong", u: "g", est: "crudo", m: { k: 80, p: 18, c: 0, f: 1 } },
  atun:       { n: "Atún en lata (al natural o AOVE)", sec: "latas", u: "g", est: "escurrido", m: { k: 110, p: 25, c: 0, f: 1 }, nota: "Gramos escurridos. Mira cuántos trae tu lata." },
  caballa:    { n: "Caballa en lata (AOVE)", sec: "latas", u: "g", est: "escurrido", m: { k: 230, p: 21, c: 0, f: 16 }, nota: "Gramos escurridos." },
  sardinas:   { n: "Sardinas en lata (AOVE)", sec: "latas", u: "g", est: "escurrido", m: { k: 210, p: 24, c: 0, f: 12 }, nota: "Gramos escurridos." },

  /* Huevos y lácteos */
  huevo:      { n: "Huevos", sec: "huevos", u: "ud", ul: ["huevo", "huevos"], est: "envase", m: { k: 78, p: 6.9, c: 0.4, f: 5.3 }, pack: { q: 6, n: "caja de 6", pk: ["caja", "cajas"] }, cn: "" },
  claras:     { n: "Claras de huevo (brick)", sec: "huevos", u: "g", est: "envase", m: { k: 52, p: 11, c: 0.7, f: 0.2 } },
  skyr:       { n: "Skyr natural", sec: "huevos", u: "g", est: "envase", m: { k: 63, p: 11, c: 4, f: 0.2 } },
  batido:     { n: "Queso fresco batido 0 %", sec: "huevos", u: "g", est: "envase", m: { k: 46, p: 8, c: 3.5, f: 0.2 } },
  yogur:      { n: "Yogur natural 0 %", sec: "huevos", u: "g", est: "envase", m: { k: 40, p: 4.5, c: 5.5, f: 0.1 } },

  /* Hidratos */
  arroz:      { n: "Arroz blanco ultracongelado (bolsitas)", sec: "cong", u: "ud", ul: ["bolsita", "bolsitas"], est: "envase", m: { k: 217, p: 4.5, c: 47, f: 0.5 },
                pack: { q: 6, n: "paquete de 1 kg · 6 bolsitas", pk: ["paquete", "paquetes"] }, cn: "de arroz", sc: { step: 0.5, min: 0.5, max: 2.5 },
                nota: "Bolsita de ~167 g de arroz ya cocido. Macros de referencia: falta la etiqueta." },
  pasta:      { n: "Pasta", sec: "desp", u: "g", est: "crudo", m: { k: 355, p: 12.5, c: 71, f: 1.5 }, pack: { q: 500, n: "paquete de 500 g", pk: ["paquete", "paquetes"] }, sc: { step: 10, min: 60, max: 160 } },
  cuscus:     { n: "Cuscús", sec: "desp", u: "g", est: "crudo", m: { k: 360, p: 12.5, c: 72, f: 1.5 }, pack: { q: 500, n: "paquete de 500 g", pk: ["paquete", "paquetes"] }, sc: { step: 10, min: 50, max: 150 } },
  patata:     { n: "Patatas", sec: "verdura", u: "g", est: "crudo", m: { k: 77, p: 2, c: 17, f: 0.1 }, sc: { step: 50, min: 150, max: 600 } },
  batata:     { n: "Batata", sec: "verdura", u: "g", est: "crudo", m: { k: 86, p: 1.6, c: 20, f: 0.1 }, sc: { step: 50, min: 150, max: 600 } },
  pan:        { n: "Pan integral", sec: "pan", u: "g", est: "envase", m: { k: 250, p: 10, c: 42, f: 3.5 }, sc: { step: 30, min: 30, max: 120 }, nota: "1 tostada ≈ 30 g." },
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
  tomate_tr:  { n: "Tomate triturado", sec: "latas", u: "g", est: "envase", m: { k: 30, p: 1.5, c: 5, f: 0.2 }, pack: { q: 400, n: "bote o brick de ~400 g", pk: ["bote", "botes"] } },

  /* Despensa: se repone solo si falta */
  aceite:     { n: "Aceite de oliva virgen extra", sec: "desp", u: "g", est: "envase", m: { k: 900, p: 0, c: 0, f: 100 }, desp: true, nota: "10 g ≈ 1 cucharada." },
  whey:       { n: "Proteína whey", sec: "desp", u: "g", est: "envase", m: { k: 390, p: 78, c: 7, f: 6 }, desp: true, nota: "40 g de polvo no son 40 g de proteína. Pon aquí los datos de tu bote." },
  caseina:    { n: "Caseína", sec: "desp", u: "g", est: "envase", m: { k: 360, p: 80, c: 4, f: 1.5 }, desp: true },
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
var CUOTAS_DEF = { ternera: 2, cerdo: 2, pollo: 3, pavo: 1, salmon: 2, blanco: 1, lata: 1, gambas: 1, legumbre: 1, huevo: 0, tofu: 0 };

/* Platos principales (comida y cena). Cantidades por ración.
   r: p = proteína, c = hidrato ajustable, v = verdura, x = extra.
   batch = se cocina en la tanda y aguanta nevera/congelador; taper = se puede llevar al trabajo. */
var PLATOS = [
  /* Ternera */
  { id: "ternera_tiras", n: "Ternera en tiras con arroz y pimientos", cat: "ternera", min: 20, batch: true, taper: true,
    ing: [["ternera", 200, "p"], ["arroz", 1, "c"], ["pimiento", 120, "v"], ["cebolla", 50, "v"], ["aceite", 10, "x"]],
    pasos: ["Corta la ternera en tiras finas. Sal, pimienta y una pizca de pimentón.",
      "Sartén muy caliente con la mitad del aceite: marca la carne 2-3 min y sácala.",
      "En la misma sartén, pimiento y cebolla en tiras 6-7 min. Vuelve a meter la carne 1 min.",
      "Arroz al micro según el envase. Para la tanda: reparte en tápers en cuanto se temple."] },
  { id: "bolonesa", n: "Pasta boloñesa de ternera", cat: "ternera", min: 30, batch: true, taper: true,
    ing: [["ternera_pic", 200, "p"], ["pasta", 90, "c"], ["tomate_tr", 150, "x"], ["cebolla", 50, "v"], ["zanahoria", 50, "v"], ["aceite", 5, "x"]],
    pasos: ["Pica fina la cebolla y ralla la zanahoria. Sofríe 5 min con el aceite.",
      "Añade la carne, sal y pimienta. Deshazla con la cuchara hasta que pierda el color, 5 min.",
      "Tomate triturado y orégano. 15 min a fuego bajo.",
      "Cuece la pasta según el paquete y mézclala. La salsa congela muy bien."] },
  { id: "hamburguesas", n: "Hamburguesas caseras con patatas", cat: "ternera", min: 25, batch: false, taper: false,
    ing: [["ternera_pic", 200, "p"], ["patata", 300, "c"], ["ensalada", 100, "v"], ["tomate", 80, "v"], ["aceite", 5, "x"]],
    pasos: ["Patata en bastones o dados con el aceite, sal y pimentón.",
      { t: "Patatas:", af: "200 °C · 18-20 min, agitando a mitad", ho: "220 °C · 30-35 min" },
      "Haz 2 hamburguesas con la carne, sal y pimienta (aplástalas finas).",
      { t: "Hamburguesas:", af: "190 °C · 9-11 min, vuelta a mitad", ho: "200 °C · 15 min · o plancha 3-4 min por lado" },
      "Con ensalada y tomate."] },
  { id: "filete_batata", n: "Filete de ternera con batata y judías verdes", cat: "ternera", min: 25, batch: false, taper: true,
    ing: [["ternera", 200, "p"], ["batata", 300, "c"], ["judias", 150, "v"], ["aceite", 10, "x"]],
    pasos: ["Batata en láminas finas con un poco de aceite, sal y pimentón.",
      { t: "Batata:", af: "180 °C · 12-15 min, vuelta a mitad", ho: "200 °C · 20-25 min" },
      "Judías verdes: 7-8 min en agua hirviendo con sal, o 4 min al micro con un poco de agua y tapadas.",
      "Filete a la plancha muy caliente, 1-2 min por lado. Sal gorda al final."] },
  { id: "arroz_picada", n: "Arroz con carne picada y verduras", cat: "ternera", min: 25, batch: true, taper: true,
    ing: [["ternera_pic", 200, "p"], ["arroz", 1, "c"], ["calabacin", 100, "v"], ["pimiento", 60, "v"], ["tomate_tr", 80, "x"], ["aceite", 5, "x"]],
    pasos: ["Calabacín y pimiento en dados pequeños: 6 min en sartén con el aceite.",
      "Añade la carne picada, sal, pimienta, comino o pimentón. 5 min.",
      "Tomate triturado, 5 min más.",
      "Mezcla con el arroz recién hecho al micro."] },

  /* Cerdo */
  { id: "solomillo", n: "Solomillo de cerdo con patatas y brócoli", cat: "cerdo", min: 30, batch: true, taper: true,
    ing: [["solomillo", 200, "p"], ["patata", 300, "c"], ["brocoli", 150, "v"], ["aceite", 10, "x"]],
    pasos: ["Patata en dados de 2 cm con la mitad del aceite, sal y pimentón.",
      { t: "Patatas:", af: "200 °C · 18-20 min, agitando a mitad", ho: "220 °C · 30-35 min" },
      "Solomillo entero con sal, pimienta, ajo en polvo y un poco de aceite.",
      { t: "Solomillo:", af: "190 °C · 18-22 min, vuelta a mitad", ho: "200 °C · 25-30 min" },
      "Déjalo reposar 5 min antes de cortarlo en medallones.",
      { t: "Brócoli en ramitos:", af: "190 °C · 8-10 min", ho: "200 °C · 15 min" }] },
  { id: "lomo_cuscus", n: "Lomo a la plancha con cuscús y pimientos", cat: "cerdo", min: 15, batch: false, taper: true,
    ing: [["lomo", 200, "p"], ["cuscus", 80, "c"], ["pimiento", 120, "v"], ["aceite", 10, "x"]],
    pasos: ["Cuscús: mismo volumen de agua hirviendo con sal, tapa 5 min y suelta con un tenedor.",
      { t: "Pimiento en tiras:", af: "190 °C · 10-12 min", ho: "200 °C · 20 min · o sartén 8 min" },
      "Filetes de lomo a la plancha 2 min por lado. Sal y pimienta."] },
  { id: "lomo_champi", n: "Lomo en dados con arroz y champiñones", cat: "cerdo", min: 20, batch: true, taper: true,
    ing: [["lomo", 200, "p"], ["arroz", 1, "c"], ["champi", 150, "v"], ["cebolla", 50, "v"], ["aceite", 10, "x"]],
    pasos: ["Lomo en dados. Dóralo en sartén con la mitad del aceite 4-5 min y sácalo.",
      "Cebolla y champiñones laminados 6-7 min. Ajo y perejil si tienes.",
      "Vuelve a meter el lomo, 1 min. Con el arroz al micro."] },

  /* Pollo */
  { id: "pollo_curry", n: "Pollo al curry suave con arroz", cat: "pollo", min: 25, batch: true, taper: true,
    ing: [["pollo", 200, "p"], ["arroz", 1, "c"], ["calabacin", 100, "v"], ["cebolla", 60, "v"], ["yogur", 60, "x"], ["aceite", 10, "x"]],
    pasos: ["Pollo en dados con sal y 1 cucharadita de curry.",
      "Sartén con aceite: cebolla 4 min, pollo 6 min, calabacín en dados 4 min más.",
      "Fuera del fuego, añade el yogur y remueve (si hierve se corta).",
      "Con el arroz al micro."] },
  { id: "pollo_patatas", n: "Pollo al pimentón con patatas y ensalada", cat: "pollo", min: 25, batch: false, taper: true,
    ing: [["pollo", 200, "p"], ["patata", 300, "c"], ["ensalada", 100, "v"], ["tomate", 80, "v"], ["aceite", 10, "x"]],
    pasos: ["Patata en dados con la mitad del aceite, sal y pimentón.",
      { t: "Patatas:", af: "200 °C · 18-20 min, agitando a mitad", ho: "220 °C · 30-35 min" },
      "Pechuga con sal, pimentón de la Vera y ajo en polvo.",
      { t: "Pechuga:", af: "190 °C · 14-16 min, vuelta a mitad", ho: "200 °C · 22-25 min" },
      "Con ensalada y tomate aliñados con el resto del aceite."] },
  { id: "pollo_pasta", n: "Pasta con pollo y tomate", cat: "pollo", min: 25, batch: true, taper: true,
    ing: [["pollo", 200, "p"], ["pasta", 90, "c"], ["tomate_tr", 150, "x"], ["cebolla", 40, "v"], ["espinacas", 60, "v"], ["aceite", 5, "x"]],
    pasos: ["Pollo en dados, dorado 6 min en sartén con el aceite.",
      "Cebolla picada 3 min, tomate triturado, orégano, 8 min.",
      "Echa las espinacas al final, 1 min.",
      "Mezcla con la pasta cocida según el paquete."] },
  { id: "pollo_limon", n: "Pollo al limón con cuscús y calabacín", cat: "pollo", min: 15, batch: false, taper: true,
    ing: [["pollo", 200, "p"], ["cuscus", 80, "c"], ["calabacin", 150, "v"], ["limon", 0.5, "x"], ["aceite", 10, "x"]],
    pasos: ["Cuscús: mismo volumen de agua hirviendo con sal, tapa 5 min.",
      "Pollo en filetes finos a la plancha 3 min por lado. Al final, zumo de medio limón.",
      { t: "Calabacín en rodajas:", af: "190 °C · 8-10 min", ho: "200 °C · 15-18 min · o plancha 4 min" }] },
  { id: "pollo_bandeja", n: "Bandeja de pollo, batata y brócoli", cat: "pollo", min: 30, batch: true, taper: true,
    ing: [["pollo", 200, "p"], ["batata", 300, "c"], ["brocoli", 150, "v"], ["aceite", 10, "x"]],
    pasos: ["Batata en dados de 2 cm, pollo en dados grandes. Todo con aceite, sal, pimentón y orégano.",
      { t: "Batata:", af: "190 °C · 10 min", ho: "200 °C · 15 min" },
      { t: "Añade el pollo:", af: "190 °C · 10-12 min más", ho: "200 °C · 15-18 min más" },
      { t: "Brócoli en ramitos:", af: "190 °C · 8 min (aparte o encima)", ho: "los últimos 12 min en la bandeja" }] },

  /* Pavo */
  { id: "pavo_wok", n: "Pavo salteado con arroz y verduras", cat: "pavo", min: 15, batch: false, taper: true,
    ing: [["pavo", 200, "p"], ["arroz", 1, "c"], ["pimiento", 80, "v"], ["calabacin", 80, "v"], ["cebolla", 40, "v"], ["aceite", 10, "x"]],
    pasos: ["Pavo en tiras con sal y pimienta. Sartén muy caliente 4 min y fuera.",
      "Verduras en tiras 5 min. Vuelve el pavo, un chorrito de soja si quieres.",
      "Con el arroz al micro."] },
  { id: "albondigas", n: "Albóndigas de pavo en tomate con arroz", cat: "pavo", min: 30, batch: true, taper: true,
    ing: [["pavo_pic", 200, "p"], ["arroz", 1, "c"], ["tomate_tr", 150, "x"], ["cebolla", 40, "v"], ["aceite", 5, "x"]],
    pasos: ["Pavo picado con sal, ajo en polvo, perejil y pimienta. Haz bolitas del tamaño de una nuez.",
      { t: "Albóndigas:", af: "190 °C · 10-12 min, agitando a mitad", ho: "200 °C · 15-18 min" },
      "Salsa: cebolla picada 4 min con el aceite y tomate triturado 10 min.",
      "Mete las albóndigas en la salsa 5 min. Con el arroz. Congela muy bien."] },
  { id: "pavo_pasta", n: "Pasta cremosa con pavo y espinacas", cat: "pavo", min: 20, batch: false, taper: true,
    ing: [["pavo", 200, "p"], ["pasta", 90, "c"], ["espinacas", 100, "v"], ["batido", 60, "x"], ["aceite", 5, "x"]],
    pasos: ["Cuece la pasta según el paquete.",
      "Pavo en dados dorado 5 min con el aceite y un ajo picado.",
      "Espinacas 1-2 min. Fuera del fuego, el queso batido y un poco de agua de cocer la pasta.",
      "Mezcla con la pasta. Pimienta negra."] },

  /* Salmón */
  { id: "salmon_patata", n: "Salmón con patatas y calabacín", cat: "salmon", min: 25, batch: false, taper: false,
    ing: [["salmon", 200, "p"], ["patata", 300, "c"], ["calabacin", 150, "v"], ["aceite", 5, "x"]],
    pasos: ["Patata en dados con el aceite, sal y romero.",
      { t: "Patatas:", af: "200 °C · 18-20 min", ho: "220 °C · 30-35 min" },
      "Salmón con sal, pimienta y limón. Calabacín en rodajas al lado.",
      { t: "Salmón y calabacín:", af: "190 °C · 9-10 min", ho: "200 °C · 12-15 min" }] },
  { id: "salmon_bowl", n: "Bowl de salmón, arroz y brócoli", cat: "salmon", min: 15, batch: false, taper: false,
    ing: [["salmon", 200, "p"], ["arroz", 1, "c"], ["brocoli", 150, "v"]],
    pasos: ["Salmón en dados con sal y un chorrito de soja.",
      { t: "Salmón:", af: "200 °C · 7-8 min", ho: "200 °C · 10-12 min · o sartén 5 min" },
      "Brócoli 4 min al micro con un poco de agua y tapado.",
      "Arroz al micro y monta el bowl. Sésamo si tienes."] },

  /* Pescado blanco */
  { id: "merluza_panadera", n: "Merluza con patata panadera", cat: "blanco", min: 30, batch: false, taper: false,
    ing: [["merluza", 200, "p"], ["patata", 300, "c"], ["cebolla", 60, "v"], ["pimiento", 60, "v"], ["aceite", 10, "x"]],
    pasos: ["Patata en rodajas finas con cebolla y pimiento en tiras, aceite y sal.",
      { t: "Patata panadera:", af: "180 °C · 18-20 min, removiendo", ho: "200 °C · 30 min" },
      "Pon la merluza encima con sal, ajo y perejil.",
      { t: "Merluza (congelada):", af: "190 °C · 12-14 min", ho: "200 °C · 18-20 min" }] },
  { id: "bacalao_tomate", n: "Bacalao con tomate y arroz", cat: "blanco", min: 25, batch: false, taper: true,
    ing: [["bacalao", 200, "p"], ["arroz", 1, "c"], ["tomate_tr", 150, "x"], ["cebolla", 50, "v"], ["pimiento", 50, "v"], ["aceite", 5, "x"]],
    pasos: ["Cebolla y pimiento picados 6 min con el aceite.",
      "Tomate triturado y una pizca de pimentón, 8 min.",
      "Mete los lomos de bacalao (descongelados) en la salsa, tapa 6-8 min.",
      "Con el arroz al micro."] },
  { id: "merluza_batata", n: "Merluza al limón con batata y judías", cat: "blanco", min: 25, batch: false, taper: false,
    ing: [["merluza", 200, "p"], ["batata", 300, "c"], ["judias", 150, "v"], ["limon", 0.5, "x"], ["aceite", 5, "x"]],
    pasos: ["Batata en láminas finas con el aceite y sal.",
      { t: "Batata:", af: "180 °C · 12-15 min", ho: "200 °C · 20-25 min" },
      { t: "Merluza con limón y ajo:", af: "190 °C · 12-14 min", ho: "200 °C · 18-20 min" },
      "Judías: 7-8 min hervidas o 4 min al micro tapadas."] },

  /* Latas */
  { id: "cuscus_atun", n: "Cuscús con atún y pimentón", cat: "lata", min: 5, batch: false, taper: true,
    ing: [["atun", 130, "p"], ["cuscus", 80, "c"], ["tomate", 100, "v"], ["aceite", 5, "x"]],
    pasos: ["Cuscús en un bol, sal, pimienta y pimentón.",
      "Mismo volumen de agua hirviendo, tapa 5 min y suelta con un tenedor.",
      "Atún escurrido, tomate en dados y un chorrito de aceite. Listo."] },
  { id: "pasta_atun", n: "Pasta con atún y tomate", cat: "lata", min: 15, batch: false, taper: true,
    ing: [["atun", 130, "p"], ["pasta", 90, "c"], ["tomate_tr", 150, "x"], ["cebolla", 40, "v"], ["aceite", 5, "x"]],
    pasos: ["Cuece la pasta según el paquete.",
      "Cebolla picada 4 min con el aceite, tomate y orégano 6 min.",
      "Atún escurrido al final y mezcla con la pasta."] },
  { id: "ensalada_arroz", n: "Ensalada de arroz con atún y huevo", cat: "lata", min: 15, batch: false, taper: true,
    ing: [["atun", 100, "p"], ["huevo", 2, "p"], ["arroz", 1, "c"], ["tomate", 100, "v"], ["ensalada", 60, "v"], ["aceite", 10, "x"]],
    pasos: ["Huevos 10 min en agua hirviendo y a agua fría.",
      "Arroz al micro y deja que se temple.",
      "Mezcla con atún, tomate, lechuga y los huevos troceados. Aceite y sal."] },
  { id: "caballa_patata", n: "Ensalada templada de patata y caballa", cat: "lata", min: 20, batch: false, taper: true,
    ing: [["caballa", 120, "p"], ["huevo", 1, "p"], ["patata", 300, "c"], ["tomate", 100, "v"], ["cebolla", 30, "v"]],
    pasos: ["Patata en dados: 8-10 min al micro tapada con un poco de agua, o 15 min hervida.",
      "Huevo cocido 10 min.",
      "Mezcla con la caballa (su aceite sirve de aliño), tomate, cebolla en juliana y el huevo."] },
  { id: "sardinas_patata", n: "Sardinas con patatas y pimientos", cat: "lata", min: 25, batch: false, taper: true,
    ing: [["sardinas", 120, "p"], ["patata", 300, "c"], ["pimiento", 120, "v"], ["aceite", 5, "x"]],
    pasos: ["Patata en dados y pimiento en tiras con el aceite y sal.",
      { t: "Patata y pimiento:", af: "200 °C · 18-20 min, agitando", ho: "220 °C · 30-35 min" },
      "Sirve con las sardinas por encima y un poco de perejil."] },

  /* Gambas */
  { id: "pasta_gambas", n: "Pasta con gambas al ajillo", cat: "gambas", min: 15, batch: false, taper: true,
    ing: [["gambas", 200, "p"], ["pasta", 90, "c"], ["calabacin", 100, "v"], ["aceite", 10, "x"]],
    pasos: ["Cuece la pasta según el paquete.",
      "Aceite con 2 ajos laminados y guindilla, 1 min. Calabacín en dados 4 min.",
      "Gambas 2-3 min hasta que cambien de color. Mezcla con la pasta y perejil."] },
  { id: "arroz_gambas", n: "Arroz salteado con gambas y huevo", cat: "gambas", min: 15, batch: false, taper: true,
    ing: [["gambas", 150, "p"], ["huevo", 2, "p"], ["arroz", 1, "c"], ["pimiento", 60, "v"], ["cebolla", 40, "v"], ["aceite", 10, "x"]],
    pasos: ["Revuelto con los huevos, sácalo.",
      "Cebolla y pimiento picados 4 min. Gambas 2 min.",
      "Arroz (de la bolsita, sin hacer del todo), el revuelto y un chorrito de soja. 2 min a fuego fuerte."] },

  /* Huevo */
  { id: "tortilla", n: "Tortilla de patata con claras y ensalada", cat: "huevo", min: 30, batch: true, taper: true,
    ing: [["huevo", 2, "p"], ["claras", 200, "p"], ["patata", 300, "c"], ["cebolla", 50, "v"], ["ensalada", 100, "v"], ["aceite", 10, "x"]],
    pasos: ["Patata en láminas finas y cebolla con la mitad del aceite y sal.",
      { t: "Patata:", af: "180 °C · 15-18 min, removiendo", ho: "200 °C · 25 min" },
      "Bate huevos y claras, mezcla con la patata.",
      "Sartén pequeña con el resto del aceite: 3-4 min por lado. Aguanta 2-3 días en la nevera."] },

  /* Legumbres */
  { id: "lentejas_pavo", n: "Lentejas con verduras y pavo", cat: "legumbre", min: 20, batch: true, taper: true,
    ing: [["lentejas", 250, "p"], ["pavo", 120, "p"], ["pan", 40, "c"], ["zanahoria", 60, "v"], ["cebolla", 50, "v"], ["pimiento", 50, "v"], ["tomate_tr", 80, "x"], ["aceite", 5, "x"]],
    pasos: ["Verduras picadas 6 min con el aceite. Pavo en dados 4 min.",
      "Tomate, pimentón y comino, 3 min.",
      "Lentejas del bote lavadas y un vaso de agua. 8 min.",
      "Con el pan. Congelan perfectas."] },
  { id: "garbanzos_espinacas", n: "Garbanzos con espinacas, huevo y atún", cat: "legumbre", min: 15, batch: false, taper: true,
    ing: [["garbanzos", 250, "p"], ["huevo", 2, "p"], ["atun", 60, "p"], ["espinacas", 120, "v"], ["pan", 40, "c"], ["aceite", 10, "x"]],
    pasos: ["Huevos cocidos 10 min.",
      "Ajo laminado en el aceite, espinacas 2 min, garbanzos lavados, pimentón y comino, 4 min.",
      "Por encima el atún y los huevos. Con el pan."] },

  /* Tofu (por si acaso) */
  { id: "tofu_crujiente", n: "Tofu crujiente con arroz y verduras", cat: "tofu", min: 25, batch: false, taper: true,
    ing: [["tofu", 250, "p"], ["arroz", 1, "c"], ["brocoli", 100, "v"], ["pimiento", 80, "v"], ["aceite", 5, "x"]],
    pasos: ["Seca bien el tofu con papel y córtalo en dados. Soja, ajo en polvo y una cucharadita de maicena.",
      { t: "Tofu:", af: "200 °C · 12-15 min, agitando", ho: "210 °C · 25 min" },
      "Verduras salteadas 5 min. Con el arroz."] }
];

/* Desayuno (antes de entrenar) */
var DESAYUNOS = [
  { id: "clasico", n: "Claras, 2 huevos y tostadas", peso: 5,
    ing: [["claras", 200, "p"], ["huevo", 2, "p"], ["pan", 60, "c"], ["fruta", 1, "x"]],
    pasos: ["Revuelto o tortilla de claras con los huevos, sal y pimienta.", "2 tostadas de pan integral y una fruta."] },
  { id: "tortitas", n: "Tortitas de avena y claras", peso: 2,
    ing: [["claras", 200, "p"], ["huevo", 1, "p"], ["avena", 50, "c"], ["fruta", 1, "x"], ["cacahuete", 10, "x"]],
    pasos: ["Tritura avena, claras, el huevo y canela.", "Sartén antiadherente a fuego medio, tortitas de 2 min por lado.", "Con la fruta en rodajas y la crema de cacahuete."] }
];

/* Post-entreno (o merienda los días sin gym) */
var POSTS = [
  { id: "batido_crema", n: "Batido + crema de arroz", peso: 3,
    ing: [["whey", 40, "p"], ["crema_arroz", 50, "c"], ["cacahuete", 5, "x"]],
    pasos: ["Crema de arroz con agua o leche al micro 1-2 min, removiendo.", "Batido de whey con agua. Una cucharadita de crema de cacahuete."] },
  { id: "batido_avena", n: "Batido + avena con canela", peso: 2,
    ing: [["whey", 40, "p"], ["avena", 50, "c"]],
    pasos: ["Avena con agua al micro 2 min y canela.", "Batido de whey con agua (o mézclalo con la avena al templarse)."] },
  { id: "arroz_atun", n: "Bolsita de arroz con atún", peso: 1,
    ing: [["atun", 100, "p"], ["arroz", 1, "c"]],
    pasos: ["Arroz al micro según el envase y el atún escurrido por encima. Sal y pimentón."] },
  { id: "skyr_avena", n: "Skyr con avena y fruta", peso: 1,
    ing: [["skyr", 250, "p"], ["avena", 40, "c"], ["fruta", 1, "x"]],
    pasos: ["Skyr con la avena cruda y la fruta troceada. Sin cocinar."] }
];

/* Plantillas de horario por turno. trabajo = qué comida va en táper al trabajo. */
var TURNOS = {
  m: { n: "Mañana", corto: "M", trabajo: "comida", nota: "Si comiste poco, una fruta o una tostada antes del gym.",
       h: { desayuno: "06:00", comida: "13:30", gym: "16:00", post: "17:30", cena: "21:00" } },
  t: { n: "Tarde", corto: "T", trabajo: "cena", nota: "Si te acostaste tarde, mueve el gym a las 10:00-10:30 antes que dormir menos.",
       h: { desayuno: "08:00", gym: "09:00", post: "10:45", comida: "13:30", cena: "19:30" } },
  n: { n: "Noche", corto: "N", trabajo: "cena", nota: "La cena es el táper de la pausa del turno.",
       h: { desayuno: "15:15", gym: "16:00", post: "17:45", comida: "20:00", cena: "03:00" } },
  l: { n: "Libre", corto: "L", trabajo: null, nota: "",
       h: { desayuno: "09:00", gym: "10:00", post: "11:45", comida: "14:30", cena: "21:00" } }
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
