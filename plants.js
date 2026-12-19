  // Herbario educativo Guardianes del Espinal.
// Contenido inicial ampliado. Las fotografías se incorporarán cuando se verifique
// su identificación botánica, procedencia y licencia de uso.
const plants = [
  {
    id: 'algarrobo-blanco',
  common: 'Algarrobo blanco',
  scientific: 'Neltuma alba (sin. Prosopis alba)',
  type: 'Árbol',

  region: 'Especie nativa de Sudamérica, presente en Argentina y registrada en Córdoba. Su presencia autóctona en Río Cuarto y en la Reserva Chocancharava requiere confirmación mediante registros locales.',

  description: 'Árbol que puede alcanzar aproximadamente 5 a 12 metros de altura, con copa amplia, corteza pardo-grisácea y ramas que pueden presentar espinas. Sus hojas son compuestas y bipinnadas, formadas por numerosos folíolos pequeños.',

  flower: 'Flores pequeñas, amarillentas, agrupadas en espigas alargadas y cilíndricas, generalmente péndulas. Ofrecen néctar y polen a distintos insectos.',

  fruit: 'Produce vainas conocidas como algarrobas, alargadas, curvas o casi rectas, amarillentas al madurar. Contienen semillas rodeadas por una pulpa aprovechable como alimento.',

  uses: 'Los frutos se utilizan para elaborar harina de algarroba, patay, arrope y bebidas tradicionales. La madera también ha sido aprovechada como combustible y para construcción, muebles y artesanías.',

  culture: 'El algarrobo forma parte de la memoria alimentaria y cultural de distintas comunidades del centro y norte argentino. Las recetas y prácticas tradicionales se transmiten entre generaciones y pueden variar entre localidades.',

  ecology: 'Sus flores ofrecen recursos a insectos polinizadores y sus frutos alimentan a distintos animales. Como leguminosa, establece asociaciones con microorganismos del suelo que participan en la fijación biológica del nitrógeno.',

  didYouKnow: 'La harina de algarroba se obtiene de sus frutos secos molidos y se utiliza en preparaciones tradicionales como el patay. El nombre Prosopis alba todavía aparece con frecuencia en libros, recetas y bibliografía anterior a su reclasificación.',

  challengePrimary: 'Observá las hojas: ¿ves que cada hoja está dividida en muchas hojitas pequeñas? Dibujá una hoja completa y contá sus divisiones.',

  challengeSecondary: '¿Qué importancia tiene la asociación del algarrobo con bacterias fijadoras de nitrógeno? Investigá cómo este proceso contribuye al funcionamiento del suelo.',

  sources: [
    ['Sistema de Información de Biodiversidad – Neltuma alba', 'https://sib.gob.ar/especies/neltuma-alba'],
    ['Plants of the World Online – Royal Botanic Gardens, Kew', 'https://powo.science.kew.org/'],
    ['Hughes et al. (2022) – Revisión taxonómica de Prosopis', 'https://doi.org/10.3897/phytokeys.205.75379'],
    ['IDACOR-CONICET – Plantas ancestrales y saberes locales', 'https://idacor.conicet.gov.ar/plantas-locales/']
  ]
  },
  {
    id: 'espinillo', common: 'Espinillo', scientific: 'Vachellia caven (sin. Acacia caven)', type: 'Árbol',
    region: 'Especie autóctona presente en Córdoba y característica de espinillares y sectores del Espinal.',
    description: 'Arbolito o arbusto espinoso, generalmente de pocos metros de altura. Tiene hojas compuestas y ramas con espinas claras, rectas y agudas.',
    flower: 'Flores amarillo-doradas y perfumadas, agrupadas en cabezuelas redondeadas.',
    fruit: 'Legumbre gruesa y dura, de color castaño oscuro a negro cuando madura.',
    uses: 'Se valora como recurso melífero y por su presencia en sistemas rurales. La madera y los frutos han tenido distintos aprovechamientos locales; los usos específicos deben documentarse para cada comunidad.',
    culture: 'También se lo conoce en distintas regiones como aromo o churqui. Los nombres populares cambian de una zona a otra, por eso es importante acompañarlos siempre con el nombre científico.',
    ecology: 'Sus flores atraen insectos polinizadores. Sus ramas espinosas pueden ofrecer refugio a pequeños animales y aves.',
    didYouKnow: 'Aunque sus flores son pequeñas, al reunirse en cabezuelas forman las esferas amarillas y perfumadas que hacen reconocible al espinillo durante su floración.',
    challengePrimary: 'Sin tocar las espinas, observá una rama: ¿cuántas espinas encontrás en un tramo corto? ¿De qué color son las flores?',
    challengeSecondary: '¿Qué ventajas y desventajas puede tener para una planta desarrollar espinas? Proponé una hipótesis y buscá evidencias observando el ejemplar.',
    sources: [
      ['Sistema de Información de Biodiversidad – Vachellia caven', 'https://sib.gob.ar/especies/vachellia-caven?tab=info-general'],
      ['INTA – Ficha de especie nativa: Espinillo', 'https://repositorio.inta.gob.ar/bitstream/20.500.12123/12688/2/INTA_CRBsAsNorte_EEASanPedro_Gutierrez_R-et-al_Ficha_nativa_Espinillo.pdf']
    ]
  },
  {
    id: 'chanar', common: 'Chañar', scientific: 'Geoffroea decorticans', type: 'Árbol',
    region: 'Nativo de Córdoba; aparece en ambientes del Espinal, el Chaco y zonas áridas o semiáridas.',
    description: 'Árbol pequeño o mediano, a menudo espinoso y caducifolio. Su corteza puede desprenderse en placas y sus raíces pueden emitir nuevos brotes, formando grupos o chañarales.',
    flower: 'Flores amarillas a anaranjadas, agrupadas en racimos; la floración ocurre en primavera según la región.',
    fruit: 'Fruto carnoso, globoso, amarillento al madurar, con pulpa dulce y pastosa y un carozo duro.',
    uses: 'El fruto es comestible y se utiliza tradicionalmente para preparar dulces y arrope. También se registran usos medicinales populares, que deben presentarse como saberes tradicionales y no como tratamientos probados.',
    culture: 'El arrope de chañar forma parte de la cocina tradicional de distintas comunidades del centro y norte argentino. Las recetas familiares pueden variar en cocción y consistencia.',
    ecology: 'Puede formar chañarales mediante brotes de raíces. Sus flores y frutos ofrecen recursos para insectos y fauna.',
    didYouKnow: 'Un chañar puede contribuir a formar un grupo de árboles conectados por sus raíces: de allí que en algunos paisajes aparezcan conjuntos llamados chañarales.',
    challengePrimary: 'Buscá señales de la corteza: ¿se ve lisa, agrietada o desprendida en placas? Dibujá cómo está organizada.',
    challengeSecondary: '¿Cómo puede el rebrote desde las raíces ayudar a que el chañar forme grupos? Diferenciá reproducción por semillas y propagación vegetativa.',
    sources: [
      ['Sistema de Información de Biodiversidad – Geoffroea decorticans', 'https://sib.gob.ar/especies/geoffroea-decorticans'],
      ['IDACOR-CONICET – Plantas ancestrales y saberes locales', 'https://idacor.conicet.gov.ar/plantas-locales/'],
      ['CONICET – Trayectorias de uso de vegetales silvestres comestibles en Córdoba', 'https://sedici.unlp.edu.ar/handle/10915/201087']
    ]
  },
  {
    id: 'mistol', common: 'Mistol', scientific: 'Sarcomphalus mistol (sin. Ziziphus mistol)', type: 'Árbol',
    region: 'Árbol nativo del Chaco; presente en el norte y oeste de Córdoba, especialmente en ambientes chaqueños.',
    description: 'Árbol de copa globosa y compacta, con ramas zigzagueantes que pueden presentar espinas. Sus hojas son simples y muestran tres nervaduras longitudinales notorias.',
    flower: 'Flores pequeñas, verde amarillentas y suavemente perfumadas.',
    fruit: 'Fruto carnoso tipo drupa, globoso y rojizo al madurar, con pulpa dulce y pastosa y un carozo duro.',
    uses: 'Los frutos se consumen y se utilizan en preparaciones tradicionales como arrope y bolanchao. También se han registrado usos medicinales populares en estudios etnobotánicos; no constituyen indicaciones médicas.',
    culture: 'El mistol integra la memoria alimentaria de comunidades del monte chaqueño. Investigaciones etnobotánicas e históricas documentan su consumo y preparaciones con sus frutos en Córdoba.',
    ecology: 'Sus frutos constituyen alimento para fauna silvestre. Forma parte del estrato arbóreo de los bosques chaqueños.',
    didYouKnow: 'El bolanchao es una preparación tradicional en la que se aprovecha el fruto del mistol, a menudo combinado con harina de algarroba.',
    challengePrimary: 'Observá las hojas: ¿podés distinguir las tres nervaduras principales? Dibujá una hoja y marcá las líneas que ves.',
    challengeSecondary: 'Investigá cómo se relacionan los frutos carnosos con la dispersión de semillas por animales. ¿Qué animales podrían alimentarse de ellos?',
    sources: [
      ['Sistema de Información de Biodiversidad – Sarcomphalus mistol', 'https://sib.gob.ar/especies/sarcomphalus-mistol'],
      ['CONICET – Trayectorias de uso de vegetales silvestres comestibles en Córdoba', 'https://sedici.unlp.edu.ar/handle/10915/201087'],
      ['IDACOR-CONICET – Plantas ancestrales y saberes locales', 'https://idacor.conicet.gov.ar/plantas-locales/']
    ]
  },
  {
    id: 'molle',
  common: 'Molle de beber',
  scientific: 'Lithraea molleoides (Vell.) Engl.',
  type: 'Árbol',

 region: 'Especie nativa de Sudamérica, registrada en Córdoba y característica de ambientes del Chaco Serrano. Su presencia específica en la Reserva Chocancharava todavía requiere confirmación mediante registros locales.',

 description: 'Árbol de 3 a 8 metros de altura, con corteza pardo clara y ramas sin espinas. Sus hojas son generalmente compuestas, imparipinnadas, con 3 a 7 folíolos, aunque raramente pueden ser simples. Las hojas miden entre 8 y 10 cm de longitud y presentan un raquis alado. Los folíolos tienen bordes enteros y formas elípticas u oblongas. Pertenece a la familia Anacardiaceae. Su sinónimo botánico es Schinus molleoides Vell.',

 flower: 'Flores pequeñas, de color amarillo verdoso, agrupadas en panículas terminales o axilares de 5 a 7 cm de longitud. Presenta flores estaminadas (masculinas) y pistiladas (femeninas).',

 fruit: 'Fruto de tipo drupa, redondeado y ligeramente comprimido lateralmente, de aproximadamente 5 mm de longitud. Presenta una cubierta externa blanquecina o blanco verdosa, de consistencia semejante al papel, y contiene una sola semilla.',
  uses: 'Los frutos cuentan con usos alimentarios tradicionales: se emplean para preparar arrope y una bebida fermentada conocida como aloja de molle. La planta puede provocar reacciones alérgicas; no se recomienda manipularla ni utilizarla en preparados caseros.',

  culture: 'El nombre “molle de beber” se relaciona con el aprovechamiento tradicional de sus frutos en bebidas regionales. Estos saberes forman parte de la memoria cultural de distintas comunidades.',

  ecology: 'Es una especie característica del bosque serrano cordobés. Su copa proporciona sombra y refugio a la fauna. Sus flores ofrecen recursos a los insectos y sus frutos sirven de alimento a animales que pueden contribuir a la dispersión de sus semillas.',
  didYouKnow: 'Sus frutos fueron aprovechados tradicionalmente para elaborar aloja de molle. Aunque se llama “molle”, no debe confundirse con otras especies que comparten ese nombre popular.',

  challengePrimary: 'Observá las hojas sin tocar la planta. ¿Podés reconocer los folíolos que forman cada hoja compuesta? ¿Cuántos encontrás? Comparalos con las hojas simples del moradillo.',

  challengeSecondary: '¿Por qué es importante conocer los posibles efectos alergénicos del molle de beber antes de realizar actividades de observación o recolección en el monte?',

  sources: [
    ['Flora de la Provincia de Córdoba (2025) - Tomo I, págs. 534-535 - Editorial UNC', 'https://editorial.unc.edu.ar/producto/flora-de-la-provincia-de-cordoba-tomo-i-ebook/'],
    ['Sistema de Información de Biodiversidad – Administración de Parques Nacionales: Lithraea molleoides', 'https://sib.gob.ar/index.php/especies/lithraea-molleoides'],
    ['Lozano, Aquino y Zapater (2022). Morfología comparativa en Lithraea (Anacardiaceae), aspectos vegetativos y reproductivos y distribución en Argentina. Lilloa 59(1). DOI: 10.30550/j.lil/2022.59.1/2022.04.06', 'https://doi.org/10.30550/j.lil/2022.59.1/2022.04.06'],
    ['Árboles y arbustos del Paseo del Bosque – Facultad de Ciencias Naturales y Museo, UNLP', 'https://ri.conicet.gov.ar/']]
  },
  {
    id: 'peperina', common: 'Peperina', scientific: 'Minthostachys verticillata', type: 'Arbusto',
    region: 'Nativa de ambientes serranos de Córdoba; su presencia y abundancia dependen del estado de conservación del ambiente.',
    description: 'Planta aromática de porte arbustivo, con hojas opuestas y tallos ramificados.',
    flower: 'Flores pequeñas agrupadas alrededor de los tallos, en conjuntos que parecen anillos.', fruit: 'Fruto seco pequeño que se divide en unidades llamadas núculas.',
    uses: 'Sus hojas aromáticas se usan tradicionalmente en infusiones y como saborizante. Evitar arrancar plantas silvestres; preferir material cultivado y respetar las normas locales.',
    culture: 'Es una de las plantas aromáticas más asociadas a la identidad serrana cordobesa y a las prácticas familiares de infusiones.',
    ecology: 'Sus flores pueden ofrecer recursos a insectos polinizadores. La recolección intensa puede afectar poblaciones naturales.',
    didYouKnow: 'El aroma intenso de la peperina se percibe al frotar suavemente una hoja, pero para cuidar la planta es mejor observarla sin arrancar partes.',
    challengePrimary: 'Observá cómo se ubican las hojas en el tallo. ¿Aparecen enfrentadas o alternadas?',
    challengeSecondary: '¿Qué impacto puede tener la recolección de plantas completas sobre una población silvestre? Proponé una forma de aprovechamiento sustentable.',
    sources: [['IDACOR-CONICET – Plantas ancestrales y saberes locales', 'https://idacor.conicet.gov.ar/plantas-locales/']]
  },
  {
    id: 'tabaquillo', common: 'Tabaquillo', scientific: 'Polylepis australis', type: 'Árbol',
    region: 'Árbol nativo de sectores de altura de las Sierras Grandes y Comechingones.',
    description: 'Árbol de montaña, de corteza delgada que se desprende en láminas, adaptado a ambientes fríos y ventosos.',
    flower: 'Flores pequeñas y poco vistosas, agrupadas en inflorescencias.', fruit: 'Fruto seco pequeño.',
    uses: 'Su principal valor para este herbario es ecológico y de conservación. No extraer corteza, ramas ni ejemplares.',
    culture: 'Es una especie emblemática de los bosques de altura cordobeses. Las memorias locales pueden sumarse indicando quién las relata y de qué localidad provienen.',
    ecology: 'Los bosques de tabaquillo contribuyen a proteger suelos, regular el agua y ofrecer hábitat a numerosas especies.',
    didYouKnow: 'La corteza en láminas es uno de los rasgos que permite reconocer al tabaquillo en los bosques de altura.',
    challengePrimary: 'Observá la corteza sin desprenderla. ¿Qué aspecto tienen sus láminas?',
    challengeSecondary: 'Explicá cómo un bosque de altura puede influir en la infiltración del agua y la protección del suelo.',
    sources: [['Flora de la provincia de Córdoba – referencia bibliográfica para completar', 'https://editorial.unc.edu.ar/']]
  },
  {
    id: 'tala',
  common: 'Tala común',
  scientific: 'Celtis tala',
  type: 'Árbol',
  region: 'Nativo de ambientes del Espinal, Chaco y bosques serranos de Córdoba.',
  description: 'Árbol caducifolio que puede alcanzar entre 5 y 12 metros de altura. Su tronco y sus ramas suelen presentar formas irregulares y zigzagueantes. Sus ramas poseen espinas rectas. En bibliografía anterior, esta especie fue incluida bajo el nombre Celtis ehrenbergiana. Revisiones taxonómicas argentinas reconocen a Celtis tala como una especie diferenciada.',
  flower: 'Flores pequeñas, poco llamativas, de color verdoso o amarillento. Aparecen principalmente en primavera.',
  fruit: 'Fruto carnoso tipo drupa, pequeño y de color anaranjado o amarillo al madurar. Es conocido popularmente como talita.',
  uses: 'Sus frutos maduros son comestibles. La madera se ha utilizado como leña y combustible. Los usos tradicionales deben documentarse indicando su procedencia.',
  culture: 'El tala forma parte del paisaje y de la identidad de distintos ambientes naturales de Argentina. Su presencia en los montes nativos también representa un vínculo entre la vegetación y la fauna local.',
  ecology: 'Sus frutos alimentan a numerosas aves y otros animales, que contribuyen a dispersar sus semillas. Su ramaje espinoso ofrece refugio y sitios de nidificación para distintas especies.',
  didYouKnow: 'Las aves que comen sus frutos ayudan a que las semillas del tala lleguen a otros lugares y puedan germinar.',
  challengePrimary: 'Buscá una hoja de tala caída y observá sus nervaduras y el borde aserrado. ¿Qué forma tiene?',
  challengeSecondary: '¿Cómo contribuyen los frutos y las ramas espinosas del tala a la supervivencia de las aves y otros animales del monte?',
  sources: [
    ['Asmus y colaboradores (2018) - Revisión taxonómica de los talas', 'https://botanicaargentina.org.ar/wp-content/uploads/2018/12/13_asmus.pdf'],
    ['Flora de Entre Ríos - Fichas técnicas', 'https://aprender.entrerios.edu.ar/wp-content/uploads/2025/06/Flora-de-Entre-Rios_fichas-Tecnicas.pdf'],
    ['Flora nativa de la Cuenca Matanza Riachuelo - ACUMAR', 'https://www.acumar.gob.ar/wp-content/uploads/2016/12/Fichas-Flora-Nativa_1.pdf'],
    ['Contribución al conocimiento de flora y recursos de la Reserva Natural Laguna La Felipa, Córdoba', 'https://www.academia.edu/82019161/Contribuci%C3%B3n_al_conocimiento_de_flora_y_recursos_de_la_Reserva_Natural_de_Fauna_Laguna_La_Felipa_C%C3%B3rdoba_Argentina_']
  ]
  },
  {
    id: 'pasionaria', common: 'Pasionaria / mburucuyá', scientific: 'Passiflora caerulea', type: 'Enredadera',
    region: 'Nativa de ambientes de gran parte del centro y este provincial, especialmente bordes de bosques y sitios con soporte para trepar.',
    description: 'Enredadera con zarcillos que le permiten sujetarse a otras plantas o estructuras. Sus hojas suelen estar profundamente divididas en lóbulos.',
    flower: 'Flores vistosas, blancas y violáceas, con una corona de filamentos.',
    fruit: 'Fruto ovalado anaranjado al madurar. No consumir frutos silvestres sin identificación segura.',
    uses: 'IDACOR registra el uso tradicional del fruto como alimento y de infusiones en prácticas locales. Estos registros no son indicaciones médicas ni prueban eficacia o seguridad.',
    culture: 'El nombre mburucuyá y los relatos asociados a la pasionaria tienen variantes regionales; conviene distinguir relatos documentados de versiones populares recientes.',
    ecology: 'Sus flores atraen polinizadores y algunas pasifloras sirven de plantas hospederas para larvas de mariposas.',
    didYouKnow: 'Los zarcillos son estructuras que la planta utiliza para sujetarse mientras trepa y alcanza la luz.',
    challengePrimary: 'Encontrá un zarcillo y dibujá cómo se enrolla alrededor de un soporte.',
    challengeSecondary: '¿Qué ventajas obtiene una enredadera al trepar sobre otras plantas en lugar de sostener un tronco grueso?',
    sources: [['IDACOR-CONICET – Plantas ancestrales y saberes locales', 'https://idacor.conicet.gov.ar/plantas-locales/']]
  },
  {
    id: 'piquillin', common: 'Piquillín', scientific: 'Condalia microphylla', type: 'Arbusto',
    region: 'Nativo de ambientes áridos y semiáridos y sectores del Espinal de Córdoba.',
    description: 'Arbusto espinoso, de hojas pequeñas y ramas rígidas.',
    flower: 'Flores pequeñas y poco llamativas.',
    fruit: 'Frutos carnosos pequeños, que pueden ser rojizos a violáceos oscuros al madurar.',
    uses: 'Los frutos maduros se consumen tradicionalmente y se emplean en preparaciones regionales. La recolección debe ser moderada y respetar la fauna.',
    culture: 'El piquillín forma parte de los recuerdos de recolección de frutos silvestres del monte.',
    ecology: 'Sus frutos pueden alimentar aves y mamíferos; el arbusto brinda refugio.',
    didYouKnow: 'Los frutos del piquillín son parte de la diversidad de alimentos silvestres que se recolectan en distintas regiones del centro argentino.',
    challengePrimary: 'Observá el tamaño de sus hojas y comparalo con el de un árbol cercano. ¿Qué diferencias encontrás?',
    challengeSecondary: '¿Cómo puede la recolección de frutos afectar a los animales que dependen de ellos? Proponé criterios para una recolección responsable.',
    sources: [['Flora de la provincia de Córdoba – referencia bibliográfica para completar', 'https://editorial.unc.edu.ar/']]
  },
 {
    id: 'cucharero',
    common: 'Cucharero',
    scientific: 'Porlieria microphylla',
    type: 'Arbusto / arbolito',

    region: 'Especie nativa de Argentina, registrada en Córdoba y otras provincias del centro y norte del país. Su presencia autóctona en Río Cuarto y en la Reserva Chocancharava requiere confirmación mediante registros locales.',

    description: 'Arbusto o arbolito de aproximadamente 2 a 4 metros de altura, muy ramificado y con corteza grisácea. Sus ramas presentan nudos marcados y pequeñas estructuras endurecidas. Sus hojas son opuestas y compuestas, formadas por numerosos folíolos pequeños.',

    flower: 'Flores pequeñas, solitarias o agrupadas, de tonos blanquecinos a amarillentos. La floración ocurre principalmente durante la primavera.',

    fruit: 'Frutos pequeños, redondeados y de color morado oscuro a negro cuando maduran. Están formados por varias partes o segmentos, cada uno con una semilla.',

    uses: 'La madera es dura y resistente, y se ha utilizado tradicionalmente para fabricar cucharas y como leña. También existen registros bibliográficos de usos medicinales populares, que deben considerarse saberes tradicionales y no tratamientos médicos comprobados.',

    culture: 'Su nombre común, cucharero, se relaciona con el aprovechamiento de su madera para confeccionar cucharas. Es un ejemplo de cómo las características de una planta y los conocimientos sobre sus materiales pueden quedar reflejados en los nombres populares.',

    ecology: 'Sus frutos pueden ser consumidos por aves y hormigas, que participan en la dispersión de sus semillas. Forma parte de comunidades vegetales de ambientes secos y bosques nativos.',

    didYouKnow: 'El cucharero puede desarrollar frutos oscuros y brillantes, pequeños pero importantes para la alimentación de algunos animales y para la dispersión de sus semillas.',

    challengePrimary: 'Observá sus hojas: ¿podés distinguir los pequeños folíolos que forman cada hoja compuesta? Dibujá una hoja completa.',

    challengeSecondary: '¿Qué relación existe entre los frutos carnosos, los animales que los consumen y la dispersión de semillas? Explicá cómo este proceso puede ayudar a regenerar el monte.',

    sources: [
      ['Sistema de Información de Biodiversidad – Administración de Parques Nacionales: Porlieria microphylla', 'https://sib.gob.ar/especies/porlieria-microphylla'],
      ['Arboretum ProYungas – Ficha de Porlieria microphylla', 'https://ediciones.proyungas.org.ar/wp-content/uploads/2025/08/Arboretum-2024-web.pdf'],
      ['Naturalis – Guayacán / Porlieria microphylla, Universidad Nacional de La Plata', 'https://api.naturalis.fcnym.unlp.edu.ar/server/api/core/bitstreams/5345a17d-888d-4485-897b-a703cb21f45d/content'],
      ['Frutos de leñosas nativas de Argentina – Universidad Nacional de Santiago del Estero', 'https://fcf.unse.edu.ar/archivos/publicaciones/Frutos%20de%20lenosas%20nativas%20de%20Argentina%20-%20ebook.pdf']
    ]
  },
  {
    id: 'algarrobo-negro',
    common: 'Algarrobo negro',
    scientific: 'Neltuma nigra (sin. Prosopis nigra)',
    type: 'Árbol',

    region: 'Especie nativa de Argentina, presente en Córdoba y característica de ambientes del Espinal y del Chaco. Su presencia dentro de la Reserva Chocancharava requiere confirmación local.',

    description: 'Árbol de aproximadamente 3 a 8 metros de altura, de copa amplia y corteza oscura y rugosa en ejemplares adultos. Sus hojas son compuestas y bipinnadas, con numerosos folíolos pequeños. Puede presentar espinas en sus ramas.',

    flower: 'Flores pequeñas de color amarillo verdoso, agrupadas en inflorescencias alargadas. Florece principalmente durante la primavera.',

    fruit: 'Vainas alargadas, generalmente amarillentas con manchas violáceas u oscuras frecuentes al madurar. Contienen semillas rodeadas de una pulpa dulce.',

    uses: 'Sus frutos se han utilizado tradicionalmente para elaborar harina, patay, arrope y aloja. Su madera también ha sido aprovechada por las comunidades rurales.',

    culture: 'El algarrobo forma parte del patrimonio alimentario y cultural de los pueblos originarios y las comunidades rurales de Argentina. Sus frutos representan un importante recurso del monte nativo.',

    ecology: 'Proporciona sombra, refugio y alimento a numerosos animales. Sus flores ofrecen recursos a los insectos polinizadores y sus frutos favorecen la alimentación de la fauna. Puede establecer asociaciones con bacterias fijadoras de nitrógeno.',

    didYouKnow: 'El algarrobo negro puede hibridarse naturalmente con otros algarrobos. Por eso, para identificarlo correctamente debemos observar varias características de sus hojas, frutos y ramas.',

    challengePrimary: 'Observá las hojas y los frutos del algarrobo negro. Dibujalos y comparalos con los del algarrobo blanco.',

    challengeSecondary: 'Investigá cómo intervienen los algarrobos en el ciclo del nitrógeno y explicá su importancia para la conservación del monte nativo.',

    sources: [
      ['Flora Argentina - Instituto de Botánica Darwinion', 'https://www.floraargentina.edu.ar/'],
      ['Sistema de Información de Biodiversidad - Administración de Parques Nacionales', 'https://sib.gob.ar/'],
      ['Plants of the World Online - Royal Botanic Gardens, Kew', 'https://powo.science.kew.org/']
    ]
 },
  {
    id: 'algarrobo-chileno',
    common: 'Algarrobo chileno',
    scientific: 'Neltuma chilensis (sin. Prosopis chilensis)',
    type: 'Árbol',

    region: 'Especie nativa de Argentina y otros países de América del Sur, presente en Córdoba y adaptada a ambientes áridos y semiáridos. Su presencia dentro de la Reserva Chocancharava requiere confirmación local.',

    description: 'Árbol de copa amplia, con ramas flexuosas que pueden presentar espinas. Sus hojas son compuestas y bipinnadas, con foliolos alargados, estrechos y relativamente separados entre sí. Esta característica ayuda a distinguirlo del algarrobo blanco y del negro.',

    flower: 'Flores pequeñas de color amarillo verdoso, agrupadas en inflorescencias alargadas. Florece principalmente durante la primavera.',

    fruit: 'Vainas alargadas, aplanadas, rectas o curvadas, de color amarillento al madurar. Contienen semillas rodeadas de una pulpa dulce.',

    uses: 'Sus frutos han sido utilizados tradicionalmente para elaborar harina, bebidas y otros alimentos. También se ha aprovechado su madera y su capacidad para proporcionar sombra.',

    culture: 'A pesar de su nombre común, el algarrobo chileno también es nativo de Argentina. Forma parte del patrimonio natural y cultural de las comunidades que habitan ambientes secos de América del Sur.',

    ecology: 'Está adaptado a condiciones de escasez de agua. Proporciona refugio, sombra y alimento a la fauna. Sus flores ofrecen recursos a los insectos polinizadores y sus raíces pueden asociarse con bacterias fijadoras de nitrógeno.',

    didYouKnow: 'Los foliolos del algarrobo chileno suelen ser más largos y estar más separados que los del algarrobo negro. Sin embargo, la existencia de híbridos naturales hace necesario observar varias características para identificarlo.',

    challengePrimary: 'Compará las hojas del algarrobo chileno, blanco y negro. Dibujá sus foliolos y observá las diferencias de tamaño y separación.',

    challengeSecondary: 'Investigá las adaptaciones del algarrobo chileno a los ambientes secos y explicá por qué la hibridación natural puede dificultar la identificación de los algarrobos.',

    sources: [
      ['Flora Argentina - Instituto de Botánica Darwinion', 'https://www.floraargentina.edu.ar/'],
      ['Sistema de Información de Biodiversidad - Administración de Parques Nacionales', 'https://sib.gob.ar/'],
      ['Plants of the World Online - Royal Botanic Gardens, Kew', 'https://powo.science.kew.org/']
    ]
 },
  {
    id: 'moradillo',
    common: 'Moradillo',
 scientific: 'Schinus fasciculatus (Griseb.) I. M. Johnst. var. fasciculatus',
type: 'Arbusto',

region: 'Especie nativa de Argentina, Bolivia y Paraguay. En Córdoba es abundante y habita en la Pampa Medanosa, Pampa Arenosa Alta, Pampas de Altura, Pampas Loéssica Plana y Alta, Valles Intermontanos, Llanura Chaqueña, Bolsón Chaqueño y Sierras del Sur. Su presencia específica en la Reserva Chocancharava requiere confirmación mediante registros locales.',

description: 'Arbusto o árbol de hasta 8 metros de altura, con ramas espinescentes que adquieren una coloración grisácea al madurar. Sus hojas son simples, de formas y tamaños variables, con bordes enteros, redondeadamente dentados o lobulados. Las hojas mayores miden entre 15 y 40 mm de largo y las menores entre 8 y 20 mm. Pertenece a la familia Anacardiaceae. Su sinónimo botánico es Duvaua fasciculata Griseb.',

flower: 'Flores pequeñas agrupadas en racimos axilares de 8 a 20 mm de longitud. Presenta flores estaminadas (masculinas) y pistiladas (femeninas). Florece en primavera y su polinización se realiza mediante insectos.',

fruit: 'Fruto esférico de tipo drupa, de color violáceo y aproximadamente 5 mm de diámetro. Fructifica en verano. Sus semillas se dispersan mediante animales.',
    uses: 'Se han registrado aprovechamientos tradicionales de distintas especies del género Schinus. Los usos específicos del moradillo en nuestra región quedan pendientes de documentación. No se recomienda su consumo ni utilización medicinal sin asesoramiento especializado.',

    culture: 'El moradillo forma parte del patrimonio natural de los bosques nativos cordobeses. Sus nombres populares pueden variar entre regiones, por lo que es importante utilizar el nombre científico para evitar confusiones con otros molles.',

    ecology: 'Sus flores son polinizadas por insectos y sus frutos son dispersados por animales. Estas relaciones favorecen la reproducción de la especie y contribuyen a la regeneración natural del monte nativo.',
    didYouKnow: 'Las agallas son modificaciones de los tejidos vegetales que pueden ser inducidas por ciertos insectos. El moradillo ofrece una oportunidad para descubrir las relaciones entre las plantas y los pequeños habitantes del bosque.',

    challengePrimary: 'Observá las hojas del moradillo y comparalas con las del molle de beber. Dibujá una hoja de cada especie. ¿Qué diferencias encontrás?',

    challengeSecondary: 'Investigá qué son las agallas vegetales y cómo se relacionan los insectos que las producen con sus plantas hospedadoras. ¿Qué beneficios obtienen los insectos?',

   sources: [
  ['Flora de la Provincia de Córdoba (2025) - Tomo I, pág. 542 - Editorial UNC', 'https://editorial.unc.edu.ar/producto/flora-de-la-provincia-de-cordoba-tomo-i-ebook/'],
  ['Flora Argentina - Instituto de Botánica Darwinion', 'https://www.floraargentina.edu.ar/'],
  ['Sistema de Información de Biodiversidad - Schinus fasciculatus', 'https://sib.gob.ar/especies/schinus-fasciculatus'],
  ['Plants of the World Online - Royal Botanic Gardens, Kew', 'https://powo.science.kew.org/']
]
 },
  {
    id: 'cina-cina',
    common: 'Cina cina',
    scientific: 'Parkinsonia aculeata L.',
    type: 'Árbol',

    region: 'Especie nativa de Córdoba, frecuente en bordes de caminos, terrenos bajos y márgenes de cursos de agua. Existen registros botánicos en el departamento Río Cuarto, entre Holmberg y Vicuña Mackenna. Su presencia específica dentro de la Reserva Chocancharava requiere confirmación mediante registros locales.',

    description: 'Arbusto o árbol de hasta 8 metros de altura, con tronco corto y copa amplia. Sus ramas son verdes, lisas y flexuosas, con tres espinas por nudo. Presenta hojas compuestas con numerosos folíolos pequeños y separados entre sí. Pertenece a la familia Fabaceae (Leguminosae).',

    flower: 'Flores amarillas con manchas rojizas, agrupadas en racimos. Atraen insectos polinizadores.',

    fruit: 'Fruto de tipo legumbre, alargado y cilíndrico, de color castaño cobrizo al madurar, con estrechamientos entre las semillas.',

    uses: 'Se utiliza tradicionalmente como planta ornamental y para formar cercos vivos. También se registran usos en la medicina popular, que no constituyen recomendaciones terapéuticas.',

    culture: 'La cina cina forma parte del patrimonio vegetal cordobés. Sus flores amarillas y ramas verdes permiten reconocerla fácilmente. Los saberes y experiencias de nuestra comunidad quedan abiertos a futuras incorporaciones.',

    ecology: 'Es una especie melífera que ofrece recursos florales a las abejas y otros insectos polinizadores. Su ramaje proporciona refugio a pequeños animales.',

    didYouKnow: 'Las ramas verdes de la cina cina pueden realizar fotosíntesis, incluso cuando la planta pierde parte de sus hojas. Esta característica contribuye a su adaptación a ambientes secos.',

    challengePrimary: 'Observá las ramas verdes, las hojas y las flores de la cina cina. Dibujá las características que te permiten reconocerla. Recordá no tocar sus espinas.',

    challengeSecondary: 'Investigá qué ventajas representa para la cina cina tener ramas verdes capaces de realizar fotosíntesis y hojas con folíolos pequeños en ambientes con escasez de agua.',

    sources: [
      ['Flora de la Provincia de Córdoba (2025) - Tomo III, pág. 545 - Editorial UNC', 'https://editorial.unc.edu.ar/producto/flora-de-la-provincia-de-cordoba-tomo-iii-ebook/'],
      ['Flora Argentina - Instituto de Botánica Darwinion', 'https://www.floraargentina.edu.ar/'],
      ['Plants of the World Online - Royal Botanic Gardens, Kew', 'https://powo.science.kew.org/']
    ]
  },
  {
    id: 'sombra-de-toro',
    common: 'Sombra de toro',
    scientific: 'Jodina rhombifolia (Hook. & Arn.) Reissek subsp. rhombifolia',
    type: 'Árbol',

    region: 'Especie nativa de Argentina, Brasil, Paraguay y Uruguay. En Córdoba es común y habita en las Sierras del Sur, Pampa Loéssica Alta, Pampa Loéssica Plana y Llanura Chaqueña. Su presencia específica en la Reserva Chocancharava requiere confirmación mediante registros locales.',

    description: 'Arbusto o árbol pequeño de 2 a 4 metros de altura, perteneciente a la familia Santalaceae. Presenta hojas simples, alternas, romboidales, de consistencia coriácea, sin pelos y con espinas en sus ángulos. También se conoce como peje, quebrachillo flojo o quinchilín.',

    flower: 'Flores pequeñas, verdosas, agrupadas en conjuntos axilares de 7 a 8 flores. Cada flor presenta estructuras reproductivas masculinas y femeninas.',

    fruit: 'Fruto globoso y rugoso, dividido en cinco segmentos que se desprenden al madurar.',

    uses: 'Se registran usos medicinales tradicionales relacionados con el resfriado y trastornos digestivos. Estos conocimientos forman parte del patrimonio cultural y no constituyen recomendaciones terapéuticas.',

    culture: 'La sombra de toro forma parte del patrimonio vegetal cordobés. Sus diferentes nombres populares reflejan la diversidad cultural de las regiones donde habita. Los saberes de nuestra comunidad quedan abiertos a futuras incorporaciones.',

    ecology: 'Es una planta hemiparásita de raíces. Realiza fotosíntesis, pero también obtiene agua y nutrientes minerales mediante conexiones con las raíces de otras plantas.',

    didYouKnow: 'La sombra de toro establece relaciones con otras plantas debajo del suelo. Aunque produce su propio alimento mediante la fotosíntesis, obtiene parte de sus recursos a través de las raíces de otras especies.',

    challengePrimary: 'Observá la forma de sus hojas sin tocarlas. ¿A qué figura geométrica se parecen? Dibujá una hoja y señalá dónde se encuentran sus espinas.',

    challengeSecondary: 'Investigá qué diferencias existen entre una planta parásita y una hemiparásita. ¿Qué función cumple la fotosíntesis en la sombra de toro?',

    sources: [
      ['Flora de la Provincia de Córdoba (2025) - Tomo V, pág. 261 - Editorial UNC', 'https://editorial.unc.edu.ar/'],
      ['Flora Argentina - Instituto de Botánica Darwinion', 'https://www.floraargentina.edu.ar/'],
      ['Plants of the World Online - Royal Botanic Gardens, Kew', 'https://powo.science.kew.org/']
    ]
   },
  {
    id: 'quebracho-blanco',
    common: 'Quebracho blanco',
    scientific: 'Aspidosperma quebracho-blanco Schltdl.',
    type: 'Árbol',

    region: 'Especie nativa de Argentina, Bolivia, Brasil, Paraguay y Uruguay. En Córdoba habita en distintas regiones, entre ellas las Sierras del Sur, la Llanura Chaqueña y la Pampa Medanosa. Es común en bosques secos. Su presencia específica dentro de la Reserva Chocancharava requiere confirmación mediante registros locales.',

    description: 'Árbol de hasta 20 metros de altura, perteneciente a la familia Apocynaceae. Presenta corteza gruesa y grisácea. Sus hojas son estrechas, coriáceas, de 3 a 5 cm de longitud, generalmente agrupadas de a tres y terminadas en una espina robusta. También se conoce como quebracho blanco llorón.',

    flower: 'Flores pequeñas, blancas y fragantes, agrupadas en inflorescencias con numerosas flores.',

    fruit: 'Frutos de tipo folículo, leñosos y gruesos, de 7 a 12 cm de longitud. Contienen numerosas semillas redondeadas, de 4 a 5 cm, rodeadas por un ala membranosa que facilita su dispersión por el viento.',

    uses: 'Es una especie aprovechada tradicionalmente por su madera. También se registran usos en la medicina popular. Estos conocimientos forman parte del patrimonio cultural y no constituyen recomendaciones terapéuticas. No se recomienda su consumo ni su utilización en preparados caseros.',

    culture: 'El quebracho blanco forma parte del patrimonio natural y cultural de los bosques cordobeses. Los relatos, registros y experiencias de nuestra comunidad sobre esta especie quedan abiertos a futuras incorporaciones.',

    ecology: 'Es una especie característica de los bosques secos chaqueños. Forma parte de la estructura del monte nativo y sus semillas aladas favorecen la dispersión natural mediante el viento.',

    didYouKnow: 'Las semillas del quebracho blanco poseen un ala muy delgada que les permite desplazarse con el viento. Este mecanismo natural de dispersión se denomina anemocoria.',

    challengePrimary: 'Observá las hojas y las semillas del quebracho blanco. Dibujá una semilla con su ala e imaginá cómo puede viajar con el viento.',

    challengeSecondary: 'Investigá qué es la anemocoria y compará la dispersión de las semillas del quebracho blanco con la dispersión mediante animales que presentan otras especies de nuestro herbario.',

    sources: [
      ['Flora de la Provincia de Córdoba (2025) - Tomo I, pág. 616 - Editorial UNC', 'https://editorial.unc.edu.ar/producto/flora-de-la-provincia-de-cordoba-tomo-i-ebook/'],
      ['Flora Argentina - Instituto de Botánica Darwinion', 'https://www.floraargentina.edu.ar/'],
      ['Plants of the World Online - Royal Botanic Gardens, Kew', 'https://powo.science.kew.org/']
    ]
  },
  {
    id: 'lagana-de-perro',
    common: 'Lagaña de perro',
    scientific: 'Erythrostemon gilliesii (Wall. ex Hook.) Klotzsch',
    type: 'Arbusto',

    region: 'Especie nativa de Argentina, Chile y Uruguay. Es muy abundante en Córdoba. Su presencia específica en la Reserva Chocancharava todavía requiere confirmación mediante registros locales.',

    description: 'Arbusto de 0,5 a 3 metros de altura, perteneciente a la familia Fabaceae. Presenta hojas compuestas, bipinnadas, de 6,5 a 18,5 cm de longitud. Sus sinónimos botánicos incluyen Caesalpinia gilliesii y Poinciana gilliesii.',

    flower: 'Flores de color amarillo pálido con largos estambres rojos que sobresalen de los pétalos. Su polinización se relaciona con mariposas de la familia Sphingidae.',

    fruit: 'Fruto de tipo legumbre, ligeramente curvado, de 7 a 11 cm de longitud. Contiene semillas ovoides, aplanadas y de color castaño oliváceo. Al madurar, el fruto se abre y dispersa sus semillas.',

    uses: 'Se registran usos tradicionales ornamentales, tintóreos y medicinales. Es una planta tóxica, por lo que no se recomienda su consumo ni su utilización en preparados caseros.',

    culture: 'También se conoce con los nombres populares de mal de ojos, algarrobilla y barba de chivo. Estos nombres reflejan la diversidad cultural de las regiones donde habita. Los saberes de nuestra comunidad quedan abiertos a futuras incorporaciones.',

    ecology: 'Sus flores establecen relaciones con insectos polinizadores, especialmente mariposas de la familia Sphingidae. La dispersión de sus semillas mediante mecanismos propios de la planta se denomina autocoria.',

    didYouKnow: 'A diferencia del quebracho blanco, que dispersa sus semillas mediante el viento, la lagaña de perro posee frutos que se abren bruscamente al madurar y expulsan sus semillas. Este mecanismo se denomina autocoria.',

    challengePrimary: 'Observá las flores sin tocarlas. Dibujá sus pétalos amarillos y sus largos estambres rojos. ¿Qué características te permiten reconocer esta especie?',

    challengeSecondary: 'Investigá qué son la esfingofilia y la autocoria. Compará la dispersión de las semillas de la lagaña de perro con la del quebracho blanco.',

    sources: [
      ['Flora de la Provincia de Córdoba (2025) - Tomo III, pág. 525 - Editorial UNC', 'https://editorial.unc.edu.ar/producto/flora-de-la-provincia-de-cordoba-tomo-iii-ebook/'],
      ['Flora Argentina - Instituto de Botánica Darwinion', 'https://www.floraargentina.edu.ar/'],
      ['Plants of the World Online - Royal Botanic Gardens, Kew', 'https://powo.science.kew.org/']
    ]
   },
  {
    id: 'tusca',
    common: 'Tusca',
    scientific: 'Vachellia aroma (Gillies ex Hook. & Arn.) Seigler & Ebinger',
    type: 'Árbol',

    region: 'Especie nativa de Perú, Bolivia, Paraguay, Uruguay y Argentina. Es muy abundante en Córdoba y habita en distintas regiones, entre ellas las Sierras del Sur y la Pampa Loéssica Alta. Su presencia específica en la Reserva Chocancharava requiere confirmación mediante registros locales.',

    description: 'Árbol o arbusto de 1 a 6 metros de altura, perteneciente a la familia Fabaceae. Presenta ramas con espinas castaño-rojizas o blanquecinas y hojas compuestas bipinnadas con numerosos folíolos pequeños. Su sinónimo botánico más conocido es Acacia aroma.',

    flower: 'Flores amarillas y perfumadas, agrupadas en pequeñas cabezuelas globosas.',

    fruit: 'Frutos de tipo legumbre, de hasta 15 cm de longitud, rectos o curvados, que pueden presentar estrechamientos entre las semillas, semejantes a un collar de cuentas.',

    uses: 'Se registran usos tradicionales como leña y en medicina popular. Estos conocimientos forman parte del patrimonio cultural y no constituyen recomendaciones terapéuticas.',

    culture: 'También se conoce con los nombres populares de aromo y espinillo. Los saberes y experiencias de nuestra comunidad sobre esta especie quedan abiertos a futuras incorporaciones.',

    ecology: 'Sus flores ofrecen recursos a los insectos polinizadores. Como integrante de la flora nativa, contribuye a la biodiversidad de los ambientes donde crece.',

    didYouKnow: 'La tusca y el espinillo tienen flores amarillas muy parecidas. Sin embargo, la forma de sus frutos permite reconocer diferencias entre ambas especies.',

    challengePrimary: 'Observá las flores y los frutos de la tusca sin tocar sus espinas. Dibujá un fruto y comparalo con el del espinillo.',

    challengeSecondary: 'Investigá las diferencias botánicas entre Vachellia aroma y Vachellia caven. Compará sus hojas, espinas y frutos.',

    sources: [
      ['Flora de la Provincia de Córdoba (2025) - Tomo III, pág. 592 - Editorial UNC', 'https://editorial.unc.edu.ar/producto/flora-de-la-provincia-de-cordoba-tomo-iii-ebook/'],
      ['Flora Argentina - Instituto de Botánica Darwinion', 'https://www.floraargentina.edu.ar/'],
      ['Plants of the World Online - Royal Botanic Gardens, Kew', 'https://powo.science.kew.org/']
    ]
   },
  {
    id: 'espinillo-bravo',
    common: 'Espinillo bravo',
    scientific: 'Vachellia astringens (Gillies ex Hook. & Arn.) Speg.',
    type: 'Árbol',

    region: 'Especie nativa de Argentina, presente en la provincia de Córdoba. Su presencia dentro de la Reserva Natural Corredor de Uso Múltiple Chocancharava requiere confirmación local.',

    description: 'Árbol o arbusto de 3 a 6 metros de altura, excepcionalmente hasta 12 metros, perteneciente a la familia Fabaceae. Presenta ramas oscuras, de tonalidad castaño-violácea, y espinas cortas, cónicas y robustas, generalmente de 3 a 7 mm de longitud. Sus hojas son compuestas, bipinnadas, generalmente con 2 a 7 pares de pinnas y numerosos folíolos pequeños.',

    flower: 'Flores amarillas, agrupadas en pequeñas cabezuelas globosas de hasta 1 cm de diámetro.',

    fruit: 'Legumbres de 5 a 13 cm de longitud, rectas o curvadas, de sección rectangular. Presentan una superficie negro-rojiza, resinosa y con estrías oblicuas. No se abren espontáneamente al madurar.',

    uses: 'Los usos tradicionales de esta especie quedan pendientes de documentación. No se recomienda consumir sus frutos ni otras partes de la planta.',

    culture: 'Se conoce popularmente como espinillo bravo. En bibliografía botánica también aparece con el nombre científico Acacia atramentaria Benth. Los saberes y experiencias de nuestra comunidad quedan abiertos a futuras incorporaciones.',

    ecology: 'Como integrante de la flora nativa, contribuye a la biodiversidad de los ambientes donde crece. Sus flores ofrecen recursos a los insectos polinizadores.',

    didYouKnow: 'Aunque sus flores amarillas se parecen a las del espinillo común y la tusca, sus espinas cortas y robustas y sus frutos con estrías oblicuas ayudan a diferenciarlo.',

    challengePrimary: 'Observá las fotografías de los frutos del espinillo bravo, la tusca y el espinillo común. Dibujá sus diferentes formas sin tocar las espinas.',

    challengeSecondary: 'Investigá las diferencias entre Vachellia astringens, Vachellia aroma y Vachellia caven. Compará sus hojas, espinas y frutos, y elaborá una clave sencilla de identificación.',

    sources: [
      ['Flora de la Provincia de Córdoba (2025) - Tomo III, pág. 593 - Editorial UNC', 'https://editorial.unc.edu.ar/producto/flora-de-la-provincia-de-cordoba-tomo-iii-ebook/'],
      ['Flora Argentina - Instituto de Botánica Darwinion', 'https://www.floraargentina.edu.ar/'],
      ['Plants of the World Online - Royal Botanic Gardens, Kew', 'https://powo.science.kew.org/']
    ]
  },
  {
    id: 'achiras',
    common: 'Achiras',
    scientific: 'Canna indica L. y Canna glauca L.',
    type: 'Herbácea',

    region: 'En la provincia de Córdoba se reconocen dos especies del género Canna: Canna indica y Canna glauca. Pertenecen a la familia Cannaceae. Su presencia dentro de la Reserva Natural Corredor de Uso Múltiple Chocancharava queda pendiente de confirmación.',

    description: 'Hierbas perennes y vigorosas, con rizomas subterráneos gruesos, tallos erectos y hojas grandes. Canna indica presenta hojas anchas y ovaladas, mientras que Canna glauca posee hojas más angostas y alargadas, de color verde glauco.',

    flower: 'Flores vistosas y asimétricas, agrupadas en inflorescencias. En Canna indica son rojas, anaranjadas o rosadas, mientras que en Canna glauca son generalmente amarillas.',

    fruit: 'El fruto es una cápsula con pequeñas protuberancias superficiales. Contiene semillas esféricas, lisas, duras y de color oscuro.',

    uses: 'Las achiras poseen antecedentes de aprovechamiento ornamental, medicinal, tintóreo y para la obtención de almidón de sus rizomas. Estos usos tradicionales no constituyen recomendaciones de consumo ni de tratamiento medicinal.',

    culture: 'Las achiras también forman parte de las leyendas y tradiciones populares. Doña Amanda, propietaria de un campo lindero a la Reserva Chocancharava, comparte con Guardianes del Espinal la leyenda de las achiras y otros recuerdos familiares mediante un testimonio oral autorizado.',

    ecology: 'Como integrantes de la flora nativa, las achiras contribuyen a la diversidad vegetal de los ambientes donde crecen. Sus flores pueden ofrecer recursos a los animales polinizadores.',

    didYouKnow: 'Aunque ambas especies reciben el nombre popular de achira o achera, podemos diferenciarlas observando la forma de sus hojas y el color de sus flores.',

    challengePrimary: 'Dibujá las dos especies de achira, prestando atención a la forma de sus hojas y al color de sus flores. Preguntales a tus familiares si conocen alguna leyenda sobre las plantas nativas.',

    challengeSecondary: 'Compará las características botánicas de Canna indica y Canna glauca. Elaborá una clave sencilla para diferenciarlas y reflexioná sobre la importancia de conservar los saberes transmitidos oralmente por nuestra comunidad.',

    sources: [
      ['Flora de la Provincia de Córdoba - Tomo II, págs. 771 a 774 - Editorial UNC', 'https://editorial.unc.edu.ar/'],
      ['Flora Argentina - Instituto de Botánica Darwinion', 'https://www.floraargentina.edu.ar/'],
      ['Plants of the World Online - Royal Botanic Gardens, Kew', 'https://powo.science.kew.org/']
    ]
  }
];
