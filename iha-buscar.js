/* Búsqueda compartida por la portada (iha-app.js) y la guía (iha-guia.js).
   Compara raíces de palabras, sin tildes ni plurales, y añade palabras parecidas («fianza» también busca «depósito»).
   Todo ocurre en el navegador: lo que la persona escribe no se envía ni se guarda. */
window.IHA_BUSCAR = (() => {
  "use strict";
  // Palabras muy frecuentes que no ayudan a encontrar una ficha.
  const VACIAS = new Set(
    (
      "para pero como cuando desde donde porque tengo quiero nada todo toda esta este estos estas esas esos ellos ellas tiene tenia hace hacer sobre entre " +
      "ahora antes despues mucho algo otra otro mismo pague pago puedo debo debe caso dice dijo fue hay los las una unos unas del con por que mis sus " +
      "with from that this have what when your about need they them were been the and for you can not are was has did does how who why my our his her its " +
      "dans pour avec mais quand comme leur sont nous vous elle cette les des une sur pas que qui est ont mon ses son aux par puis dois " +
      "mas isso esse essa quando minha meu meus uma uns umas dos das com sem nao foi ser posso devo caso"
    ).split(" "),
  );
  // Siglas de tres letras que sí importan; las demás palabras cuentan a partir de cuatro letras.
  const SIGLAS = new Set("rnt pot sic tra iva ica rut nit app tax vat tva ley law loi lei mes vol eau gaz luz gas".split(" "));
  // Lo que la gente escribe → raíces que usan las fichas. Se compara el comienzo de la palabra.
  const PARECIDAS = {
    es: {
      "fianza caucion garantia sena": "deposi",
      "devolver devuelv devuelt devolvi reintegr reembols": "devolu reembo restit deposi",
      "plata dinero": "reembo cobro",
      "cobra cobro cobraron cobrando recargo factura": "cobro indebi",
      "multa multaron comparendo sancion requerimiento": "sancio multa",
      "casero arrendador dueno propietari": "arrend",
      "inquilin arrendatari": "arrend",
      "arriend arrend alquil renta": "arrend alquil",
      "airbnb booking vrbo expedia despegar": "plataf",
      "impuesto iva retenc retefuente dian declarar incat tribut": "impues tribut",
      "estafa estafaron fraude falso falsa engan": "fraude estafa",
      "echar echaron sacar sacaron saco botaron desaloj expuls": "desalo expuls",
      "ruido fiesta fiestas mascota": "regla incump",
      "vecino administracion administrador asamblea copropiedad edificio reglamento horizontal": "propie edific",
      "robo robaron hurto hurtaron accidente dano danado roto": "hurto dano",
      "bloque suspend cerraron desactiv inhabilit": "suspen cuenta",
      "retien reten retenid congel": "retenc pago",
      "borraron quitaron bajaron eliminaron": "retira anunci",
      "sucio cucaracha distinto diferente": "anunci confor",
      "registro rnt turismo": "rnt regist",
      "pot planeacion zona uso suelo": "pot suelo zona",
      "extranjero pasaporte migracion": "sire extran",
      "finca pueblo campo rural cabana": "finca rural",
      "precio cuanto cuesta honorarios tarifa": "precio honora",
      "luz agua gas cortaron": "interr",
      "subir subieron aumento increment": "reajus",
      "pagan pagaron pagado consign": "retenc pago",
      "contrato clausula": "contra",
    },
    en: {
      "deposit bond": "deposi",
      "refund reimburs money back": "refund deposi",
      "charge charged fee fees billed": "charge improp",
      "fine fined penalty sanction notice": "sancti penalt fined",
      "landlord owner": "landlo rental",
      "tenant lease renting rent": "rental tenant",
      "airbnb booking vrbo expedia": "platfo",
      "tax taxes vat incat dian": "tax oblig",
      "scam scammed fake fraud": "fraud",
      "evict evicted kicked lockout locked": "evicti remova",
      "noise party pet pets": "rules breach",
      "neighbour neighbor building condo condominium bylaws": "condom buildi",
      "stolen theft robbed accident broken damage damaged": "theft damage",
      "blocked suspended banned deactivated": "suspen accoun",
      "withheld withhold payout frozen": "withhe payout",
      "delisted removed deleted": "remova listin",
      "dirty different misleading": "advert",
      "rnt registry registration licence license": "rnt regist",
      "pot zoning zone land": "land zoning pot",
      "foreign foreigner passport immigration": "sire foreig",
      "farm finca countryside rural village": "rural countr finca",
      "price cost much": "price",
      "water power electricity utilities": "utilit interr",
      "increase raise raised": "increa",
      "cancel cancelled canceled": "cancel",
    },
    fr: {
      "caution depot garantie": "cautio",
      "rembours rend rendre argent restitu": "rembou restit cautio",
      "facture frais surcout prelev": "frais indus",
      "amende sanction mise demeure": "sancti amende",
      "proprietaire bailleur": "locati propri",
      "locataire bail loyer louer location": "locati loyer",
      "airbnb booking abritel vrbo expedia": "platef",
      "impot impots taxe tva fisc fiscal incat dian": "fiscal impot",
      "arnaque escroquer faux fausse fraude": "fraude",
      "expuls dehors serrure": "expuls serrur",
      "bruit fete animal animaux": "regle respec",
      "voisin copropriete immeuble syndic reglement": "coprop immeub",
      "vol vole voles accident casse degat dommage": "vol dommag",
      "bloque suspendu desactive compte": "suspen compte",
      "retenu retient gele paiement": "reten paieme",
      "supprime retire annonce": "retrai annonc",
      "sale different mensong": "confor annonc",
      "rnt registre enregistrement": "rnt regist",
      "pot urbanisme quartier zone": "sol usage pot",
      "etranger passeport": "sire etrang",
      "ferme finca campagne village": "rural finca",
      "prix cout combien tarif honoraires": "prix tarif",
      "eau electricite gaz coupe": "interr",
      "augment hausse": "hausse",
      "annul annulee annule": "annula",
    },
    pt: {
      "caucao deposito fianca garantia": "caucao",
      "devolver devolv reembols dinheiro estorno": "reembo restit caucao",
      "cobr cobranca taxa fatura": "cobran indevi",
      "multa multaram sancao notificacao": "sancao multa",
      "proprietario locador dono": "locado alugue",
      "inquilino locatario aluguel alugar": "alugue locata",
      "airbnb booking vrbo expedia decolar": "plataf",
      "imposto iva tribut incat dian": "tribut impost",
      "golpe fraude falso falsa engan": "fraude",
      "despej expuls fechadura": "desocu fechad",
      "barulho festa animal": "regra descum",
      "vizinho condominio predio sindico": "condom predio",
      "roubo roubaram furto acidente quebr dano": "furto dano",
      "bloque suspens desativ conta": "suspen conta",
      "retid retenc retend congel pagamento": "retenc pagame",
      "removeram removido apagaram": "remoca anunci",
      "sujo diferente enganos": "anunci descon",
      "rnt registro": "rnt regist",
      "pot zoneamento zona uso solo": "solo pot zona",
      "estrangeir passaporte": "sire estran",
      "sitio fazenda finca rural": "rurai sitio",
      "preco custo custa quanto honorarios": "preco",
      "agua luz gas cortaram": "interr",
      "aumento aumentar reajuste": "reajus",
      "cancel cancelaram": "cancel",
    },
  };
  // Frases enteras cuyo sentido no está en ninguna palabra suelta: «no se va», «won’t leave».
  const FRASES = {
    es: [[/\bno se (?:va|quiere ir|sale|marcha)\b/, "negati retira"]],
    en: [[/\b(?:won ?t|not|refus\w*|doesn ?t)\b.*\bleav/, "refusa leave"]],
    fr: [[/\bne (?:part|veut pas partir|sort|quitte)\b/, "refus depart"]],
    pt: [[/\bnao (?:sai|quer sair|vai embora)\b/, "recusa sair"]],
  };
  const limpiar = (texto) =>
    String(texto)
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
  // Sin plural y con seis letras como máximo: «huéspedes» y «huésped» dan la misma raíz.
  const raiz = (palabra) => (palabra.length > 4 ? palabra.replace(/(?:es|s)$/, "") : palabra).slice(0, 6);
  const palabras = (texto) =>
    limpiar(texto)
      .split(/[^a-z0-9]+/)
      .filter((p) => (p.length >= 4 || SIGLAS.has(p)) && !VACIAS.has(p));
  const raices = (texto) => [...new Set(palabras(texto).map(raiz))];
  /* De una pregunta salen grupos: cada palabra escrita con sus parecidas. Basta con que una del grupo coincida. */
  const pregunta = (texto, lengua) => {
    const frase = limpiar(texto).replace(/[^a-z0-9]+/g, " ");
    const deFrases = (FRASES[lengua] || []).filter(([forma]) => forma.test(frase)).map(([, otras]) => new Set(otras.split(" ")));
    return deFrases.concat([...new Set(palabras(texto))].map((p) => {
      const grupo = new Set([raiz(p)]);
      for (const [formas, otras] of Object.entries(PARECIDAS[lengua] || PARECIDAS.es))
        if (formas.split(" ").some((f) => p === f || (f.length > 3 && p.startsWith(f)))) otras.split(" ").forEach((o) => grupo.add(o));
      return grupo;
    }));
  };
  /* 4 puntos si la palabra está en el título, 1 si está en el texto; las parecidas valen un poco menos que la palabra exacta. */
  const puntuar = (grupos, titulo, cuerpo) =>
    grupos.reduce((suma, grupo) => {
      const [exacta, ...parecidas] = grupo;
      if (titulo.has(exacta)) return suma + 4;
      if (parecidas.some((r) => titulo.has(r))) return suma + 3;
      if (cuerpo.has(exacta)) return suma + 1;
      return suma + (parecidas.some((r) => cuerpo.has(r)) ? 0.75 : 0);
    }, 0);
  return { raices, pregunta, puntuar };
})();
