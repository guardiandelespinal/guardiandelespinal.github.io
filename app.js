// Guardianes del Espinal — navegación de fichas individuales.
const list = document.getElementById('plant-list');
const search = document.getElementById('search');
const category = document.getElementById('category');
const controls = document.querySelector('.controls');
const intro = document.querySelector('.intro');

const esc = (value = '') => String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const byId = id => plants.find(p => p.id === id);

// Fotografías publicadas en la raíz del repositorio.
const plantPhotos = {
   'achiras': 'achira-indica-planta.webp.jpg',
   'tusca': 'tusca-arbol.jpg',
   'lagana-de-perro': 'lagana-de-perro-planta.jpg',
  'quebracho-blanco': 'quebracho-blanco-arbol.jpg',
  'sombra-de-toro': 'sombra-de-toro-arbol.jpg',
  'cina-cina': 'cina-cina-arbol.jpg',
   'algarrobo-chileno': 'algarrobo-chileno-arbol.jpg',
   'algarrobo-negro': 'algarrobo-negro-arbol.jpg',
   'cucharero': 'cucharero-planta.jpg',
   'piquillin': 'piquillin-planta.jpg',
  'pasionaria': 'pasionaria-planta.jpg',
  'algarrobo-blanco': 'Neltuma_alba.jpg',
  'espinillo': 'espinillo-arbol.jpg',
 'chanar': 'chanar-arbol.jpg',
  'mistol': 'Mistol_Sarcomphalus_mistol.jpg',
  'molle': 'Molle_Lithraea_molleoides.jpg',
  'peperina': 'Peperina_Minthostachys_verticillata.jpg',
  'tabaquillo': 'Polylepis_Australis.jpg',
  'moradillo': 'moradillo-planta.jpg',
 'espinillo-bravo': 'espinillo-bravo-arbol.jpg'
};

const photoMarkup = (p, detail = false) => {
  const src = plantPhotos[p.id];
  if (src) {
  return `<img class="${detail ? 'detail-photo-image' : 'photo-image'}" src="${src}" alt="${esc(p.common)} (${esc(p.scientific)})" loading="lazy" onerror="this.onerror=null; this.outerHTML='<div style=&quot;min-height:175px;display:flex;align-items:center;justify-content:center;background:#edf4e9;color:#245c36;text-align:center;padding:12px;border-radius:8px;&quot;>🌿 Fotografía pendiente de incorporación</div>';">`;
  }
  return detail
    ? `<div class="detail-photo"><span aria-hidden="true">✿</span><div><strong>Fotografía botánica de ${esc(p.common)}</strong><small>Imagen pendiente de verificación de identidad, procedencia y licencia</small></div></div>`
    : `<div class="photo" aria-label="Espacio reservado para fotografía botánica de ${esc(p.common)}"><span class="photo-leaf" aria-hidden="true">✿</span><strong>Fotografía de ${esc(p.common)}</strong><small>Imagen botánica pendiente de curaduría</small></div>`;
};

function plantCard(p) {
  const article = document.createElement('article');
  article.className = 'plant-card';
  article.innerHTML = `
    ${photoMarkup(p)}
    <div class="content">
      <span class="tag">${esc(p.type)}</span>
      <h3>${esc(p.common)}</h3>
      <p class="scientific">${esc(p.scientific)}</p>
      <p>${esc(p.region)}</p>
      <a class="button-link" href="#${encodeURIComponent(p.id)}">Explorar ficha <span aria-hidden="true">→</span></a>
    </div>`;
  return article;
}

function renderList() {
  document.body.classList.remove('detail-open');
  controls.hidden = false;
  intro.hidden = false;
  const q = search.value.trim().toLocaleLowerCase('es');
  const c = category.value;
  const filtered = plants.filter(p =>
    (c === 'todas' || p.type === c) &&
    [p.common, p.scientific, p.region].join(' ').toLocaleLowerCase('es').includes(q)
  );
  list.className = 'plant-grid';
  list.innerHTML = '';
  if (!filtered.length) {
    list.innerHTML = '<p class="empty">No encontramos especies con esa búsqueda. Probá con otro nombre o categoría.</p>';
    return;
  }
  filtered.forEach(p => list.appendChild(plantCard(p)));
}

function sourceLinks(p) {
  if (!p.sources || !p.sources.length) return '<p>Fuentes específicas pendientes de incorporación.</p>';
  return `<ul class="source-list">${p.sources.map(s => `<li><a href="${esc(s[1])}" target="_blank" rel="noopener noreferrer">${esc(s[0])}</a></li>`).join('')}</ul>`;
}

// Contenido específico de las fichas rápidas.
const quickDetails = {
'achiras': {
    hero: 'achira-indica-planta.webp.jpg',
    heroAlt: 'Achiras nativas de Córdoba',
    photos: [
      {
        image: 'achira-indica-hojas.webp.jpg',
        alt: 'Hojas de Canna indica',
        title: 'Hojas de la achira',
        description: 'Hojas anchas y ovaladas, generalmente entre dos y cuatro veces más largas que anchas.'
      },
      {
       image: 'achira-indica-flores.webp.jpg',
        alt: 'Flores de Canna indica',
        title: 'Flores de la achira',
        description: 'Flores vistosas de color rojo, anaranjado o rosado.'
      },
      {
        image: 'achira-glauca-hojas.webp.jpg',
        alt: 'Hojas de Canna glauca',
        title: 'Hojas de la achira amarilla',
        description: 'Hojas angostas y alargadas, de color verde glauco.'
      },
      {
       image: 'achira-glauca-flores.webp.jpg',
        alt: 'Flores de Canna glauca',
        title: 'Flores de la achira amarilla',
        description: 'Flores generalmente amarillas que permiten distinguirla de Canna indica junto con la forma de sus hojas.'
      }
    ],
    didYouKnow: 'En Córdoba viven dos especies de achiras. Ambas poseen rizomas subterráneos y comparten el mismo nombre popular. También forman parte de las leyendas y tradiciones de nuestra comunidad.'
  },
   'espinillo-bravo': {
    hero: 'espinillo-bravo-arbol.jpg',
    heroAlt: 'Espinillo bravo (Vachellia astringens)',
    photos: [
      {
        image: 'espinillo-bravo-hojas.jpg',
        alt: 'Hojas del espinillo bravo',
        title: 'Hojas',
        description: 'Hojas compuestas, bipinnadas, generalmente con 2 a 7 pares de pinnas y numerosos folíolos pequeños.'
      },
      {
        image: 'espinillo-bravo-flores.jpg',
        alt: 'Flores del espinillo bravo',
        title: 'Flores',
        description: 'Flores amarillas agrupadas en pequeñas cabezuelas globosas de hasta 1 cm de diámetro.'
      },
      {
        image: 'espinillo-bravo-frutos.jpg',
        alt: 'Frutos del espinillo bravo',
        title: 'Frutos',
        description: 'Vainas de 5 a 13 cm de longitud, rectas o curvadas, de sección rectangular y superficie negro-rojiza con estrías oblicuas.'
      },
      {
        image: 'espinillo-bravo-ramas.jpg',
        alt: 'Ramas y espinas del espinillo bravo',
        title: 'Ramas y espinas',
        description: 'Ramas oscuras, castaño-violáceas, con espinas cortas, cónicas y robustas, generalmente de 3 a 7 mm de longitud.'
      }
    ],
    didYouKnow: 'Las espinas cortas y robustas y las estrías oblicuas de sus frutos son características que ayudan a distinguirlo del espinillo común y de la tusca.'
  },
   'tusca': {
    hero: 'tusca-arbol.jpg',
    heroAlt: 'Tusca (Vachellia aroma)',
    photos: [
      {
        image: 'tusca-hojas.jpg',
        alt: 'Hojas de la tusca',
        title: 'Hojas',
        description: 'Hojas compuestas, bipinnadas, con numerosos folíolos pequeños.'
      },
      {
        image: 'tusca-flores.jpg',
        alt: 'Flores de la tusca',
        title: 'Flores',
        description: 'Flores amarillas y perfumadas, agrupadas en cabezuelas globosas, semejantes a las del espinillo.'
      },
      {
        image: 'tusca-frutos.jpg',
        alt: 'Frutos de la tusca',
        title: 'Frutos',
        description: 'Vainas alargadas que presentan estrechamientos entre las semillas, semejantes a un collar de cuentas.'
      },
      {
        image: 'tusca-ramas.jpg',
        alt: 'Ramas y espinas de la tusca',
        title: 'Ramas y espinas',
        description: 'Ramas con espinas de color castaño-rojizo o blanquecino. Observalas sin tocarlas.'
      }
    ],
    didYouKnow: 'La tusca y el espinillo tienen flores amarillas muy parecidas. Una de las mejores formas de diferenciarlos es observar sus frutos. Los de la tusca presentan estrechamientos entre las semillas.'
  },
   'lagana-de-perro': {
    hero: 'lagana-de-perro-planta.jpg',
    heroAlt: 'Lagaña de perro (Erythrostemon gilliesii)',
    photos: [
      {
        image: 'lagana-de-perro-hojas.jpg',
        alt: 'Hojas de la lagaña de perro',
        title: 'Hojas',
        description: 'Hojas compuestas, bipinnadas, con numerosos folíolos pequeños.'
      },
      {
        image: 'lagana-de-perro-flores.jpg',
        alt: 'Flores de la lagaña de perro',
        title: 'Flores',
        description: 'Flores amarillas con largos estambres rojos. Son visitadas por mariposas de la familia Sphingidae.'
      },
      {
        image: 'lagana-de-perro-frutos.jpg',
        alt: 'Frutos y semillas de la lagaña de perro',
        title: 'Frutos y semillas',
        description: 'Vainas ligeramente curvadas que se abren al madurar y dispersan sus semillas.'
      },
      {
        image: 'lagana-de-perro-ramas.jpg',
        alt: 'Ramas de la lagaña de perro',
        title: 'Ramas',
        description: 'Observá la ramificación del arbusto y la disposición de sus hojas. Es una planta tóxica: no la manipules ni la consumas.'
      }
    ],
    didYouKnow: 'A diferencia del quebracho blanco, que dispersa sus semillas mediante el viento, la lagaña de perro posee frutos que se abren bruscamente al madurar y expulsan sus semillas. Este mecanismo se denomina autocoria.'
  },
  'quebracho-blanco': {
    hero: 'quebracho-blanco-arbol.jpg',
    heroAlt: 'Quebracho blanco (Aspidosperma quebracho-blanco)',
    photos: [
      {
        image: 'quebracho-blanco-hojas.jpg',
        alt: 'Hojas del quebracho blanco',
        title: 'Hojas',
        description: 'Hojas estrechas, rígidas y generalmente agrupadas de a tres, terminadas en una punta espinosa.'
      },
      {
        image: 'quebracho-blanco-flores.jpg',
        alt: 'Flores del quebracho blanco',
        title: 'Flores',
        description: 'Flores pequeñas, blancas y perfumadas, agrupadas en inflorescencias.'
      },
      {
        image: 'quebracho-blanco-frutos.jpg',
        alt: 'Frutos y semillas del quebracho blanco',
        title: 'Frutos y semillas',
        description: 'Frutos leñosos que se abren al madurar y liberan semillas provistas de un ala membranosa.'
      },
      {
        image: 'quebracho-blanco-corteza.jpg',
        alt: 'Tronco y corteza del quebracho blanco',
        title: 'Tronco y corteza',
        description: 'Corteza gruesa, grisácea y rugosa, con profundas fisuras en los ejemplares adultos.'
      }
    ],
    didYouKnow: 'Las semillas del quebracho blanco poseen un ala membranosa que facilita su desplazamiento con el viento. Este mecanismo de dispersión natural se llama anemocoria y permite que las semillas lleguen a nuevos lugares donde pueden germinar.'
  },
  'sombra-de-toro': {
    hero: 'sombra-de-toro-arbol.jpg',
    heroAlt: 'Sombra de toro (Jodina rhombifolia)',
    photos: [
      {
        image: 'sombra-de-toro-hojas.jpg',
        alt: 'Hojas de sombra de toro',
        title: 'Hojas',
        description: 'Hojas simples, rígidas y romboidales, con puntas espinosas en sus ángulos.'
      },
      {
        image: 'sombra-de-toro-flores.jpg',
        alt: 'Flores de sombra de toro',
        title: 'Flores',
        description: 'Flores pequeñas y verdosas, agrupadas en conjuntos de 7 a 8 flores.'
      },
      {
        image: 'sombra-de-toro-frutos.jpg',
        alt: 'Frutos de sombra de toro',
        title: 'Frutos',
        description: 'Frutos redondeados y rugosos, divididos en cinco segmentos.'
      },
      {
        image: 'sombra-de-toro-ramas.jpg',
        alt: 'Ramas de sombra de toro',
        title: 'Ramas',
        description: 'Ramas con hojas alternas y puntas espinosas. Observalas sin tocarlas.'
      }
    ],
    didYouKnow: 'La sombra de toro es una planta hemiparásita. Puede realizar fotosíntesis, pero también obtiene agua y nutrientes minerales mediante conexiones con las raíces de otras plantas. Es un ejemplo de las relaciones que existen entre las plantas debajo del suelo.'
  },
  'cina-cina': {
    hero: 'cina-cina-arbol.jpg',
    heroAlt: 'Cina cina (Parkinsonia aculeata)',
    photos: [
      {
        image: 'cina-cina-hojas.jpg',
        alt: 'Hojas de la cina cina',
        title: 'Hojas',
        description: 'Hojas compuestas, alargadas, con numerosos folíolos pequeños y separados entre sí.'
      },
      {
        image: 'cina-cina-flores.jpg',
        alt: 'Flores de la cina cina',
        title: 'Flores',
        description: 'Flores amarillas con manchas rojizas, agrupadas en racimos. Atraen insectos polinizadores.'
      },
      {
        image: 'cina-cina-frutos.jpg',
        alt: 'Frutos de la cina cina',
        title: 'Frutos',
        description: 'Vainas alargadas y cilíndricas, de color castaño cobrizo al madurar, con estrechamientos entre las semillas.'
      },
      {
        image: 'cina-cina-ramas.jpg',
        alt: 'Ramas y espinas de la cina cina',
        title: 'Ramas y espinas',
        description: 'Ramas verdes, lisas y flexuosas, con tres espinas por nudo. Observalas sin tocarlas.'
      }
    ],
    didYouKnow: 'Las ramas verdes de la cina cina pueden realizar fotosíntesis, incluso cuando pierde parte de sus hojas. Esta característica contribuye a su adaptación a ambientes secos.'
  },
 'moradillo': {
  hero: 'moradillo-planta.jpg',
  heroAlt: 'Moradillo (Schinus fasciculatus)',
  photos: [
    {
      image: 'moradillo-hojas.jpg',
      alt: 'Hojas del moradillo',
      title: 'Hojas',
      description: 'Hojas simples, de distintos tamaños y formas. Sus bordes pueden ser lisos, dentados o lobulados.'
    },
    {
      image: 'moradillo-flores.jpg',
      alt: 'Flores del moradillo',
      title: 'Flores',
      description: 'Flores pequeñas agrupadas en racimos. Aparecen en primavera y son polinizadas por insectos.'
    },
    {
      image: 'moradillo-frutos.jpg',
      alt: 'Frutos del moradillo',
      title: 'Frutos',
      description: 'Frutos redondeados de aproximadamente 5 mm, de color violáceo al madurar. Aparecen en verano y los animales ayudan a dispersar sus semillas.'
    },
    {
      image: 'moradillo-ramas.jpg',
      alt: 'Ramas y espinas del moradillo',
      title: 'Ramas y espinas',
      description: 'Ramas que suelen terminar en espinas y adquieren una coloración grisácea al madurar.'
    }
  ],
  didYouKnow: 'Las agallas son estructuras que se forman cuando ciertos insectos inducen cambios en los tejidos de las plantas. Algunas les proporcionan alimento y refugio durante su desarrollo. Son un ejemplo de las sorprendentes relaciones entre las plantas y los insectos.'
},
   'algarrobo-chileno': {
    hero: 'algarrobo-chileno-arbol.jpg',
    heroAlt: 'Algarrobo chileno (Neltuma chilensis)',
    photos: [
      {
       image: 'algarrobo-chileno-hojas.jpg',
        alt: 'Hojas del algarrobo chileno',
        title: 'Hojas',
        description: 'Compuestas y bipinnadas, con foliolos largos, estrechos y separados entre sí.'
      },
      {
        image: 'algarrobo-chileno-flores.jpg',
        alt: 'Flores del algarrobo chileno',
        title: 'Flores',
        description: 'Pequeñas, de color amarillo verdoso, agrupadas en inflorescencias alargadas.'
      },
      {
       image: 'algarrobo-chileno-frutos.jpg',
        alt: 'Frutos del algarrobo chileno',
        title: 'Frutos',
        description: 'Vainas alargadas, aplanadas, rectas o curvadas, amarillentas al madurar.'
      },
      {
        image: 'algarrobo-chileno-ramas.jpg',
        alt: 'Ramas y espinas del algarrobo chileno',
        title: 'Ramas y espinas',
        description: 'Ramas flexuosas que pueden presentar espinas largas y resistentes.'
      }
    ],
    didYouKnow: 'Aunque se llama algarrobo chileno, también es nativo de Argentina. Sus foliolos largos y separados ayudan a distinguirlo de otros algarrobos, aunque pueden existir híbridos naturales.'
  },
  'algarrobo-negro': {
    hero: 'algarrobo-negro-arbol.jpg',
    heroAlt: 'Algarrobo negro (Neltuma nigra)',
    photos: [
      {
        image: 'algarrobo-negro-hojas.jpg',
        alt: 'Hojas del algarrobo negro',
        title: 'Hojas',
        description: 'Compuestas y bipinnadas, con numerosos foliolos pequeños.'
      },
      {
       image: 'algarrobo-negro-flores.webp.jpg',
        alt: 'Flores del algarrobo negro',
        title: 'Flores',
        description: 'Pequeñas, de color amarillo verdoso, agrupadas en inflorescencias alargadas.'
      },
      {
       image: 'algarrobo-negro-frutos.jpg',
        alt: 'Frutos del algarrobo negro',
        title: 'Frutos',
        description: 'Vainas alargadas, frecuentemente con manchas violáceas u oscuras al madurar.'
      },
      {
        image: '',
        alt: 'Tronco y corteza del algarrobo negro',
        title: 'Tronco y corteza',
        description: 'Corteza generalmente oscura y rugosa en ejemplares adultos.'
      }
    ],
    didYouKnow: 'El algarrobo negro puede cruzarse naturalmente con otros algarrobos. Para distinguirlos debemos observar sus hojas, frutos y ramas, y no solamente el color de su corteza.'
  },
  'cucharero': {
    hero: 'cucharero-planta.jpg',
    heroAlt: 'Cucharero (Porlieria microphylla)',
    photos: [
      {
        image: 'cucharero-hojas.JPG',
        alt: 'Hojas del cucharero',
        title: 'Hojas',
        description: 'Compuestas, con pequeños folíolos dispuestos en pares.'
      },
      {
        image: '',
        alt: 'Flores del cucharero',
        title: 'Flores',
        description: 'Pequeñas, de tonalidades violáceas.'
      },
      {
       image: 'cucharero-frutos.JPG',
        alt: 'Frutos del cucharero',
        title: 'Frutos',
        description: 'Cápsulas que contienen las semillas de la planta.'
      },
      {
        image: '',
        alt: 'Ramas del cucharero',
        title: 'Ramas',
        description: 'Leñosas, rígidas y muy ramificadas.'
      }
    ],
    didYouKnow: 'El nombre popular cucharero se relaciona con el uso tradicional de su madera dura para fabricar cucharas y otros pequeños utensilios. Es parte del patrimonio natural y cultural de nuestra región.'
  },
   'piquillin': {
    hero: 'piquillin-planta.jpg',
    heroAlt: 'Piquillín (Condalia microphylla)',
    photos: [
      {
        image: 'piquillin-hojas.jpg',
        alt: 'Hojas del piquillín',
        title: 'Hojas',
        description: 'Pequeñas, simples y agrupadas sobre las ramas.'
      },
      {
        image: 'piquillin-flores.jpg',
        alt: 'Flores del piquillín',
        title: 'Flores',
        description: 'Diminutas, verdosas y poco llamativas.'
      },
      {
        image: 'piquillin-frutos.jpg',
        alt: 'Frutos del piquillín',
        title: 'Frutos',
        description: 'Pequeños y carnosos. Su color varía según el grado de maduración.'
      },
      {
        image: '',
        alt: 'Ramas y espinas del piquillín',
        title: 'Ramas y espinas',
        description: 'Ramas rígidas y espinosas que ofrecen refugio a pequeños animales.'
      }
    ],
    didYouKnow: 'Los frutos del piquillín alimentan a numerosas aves, que contribuyen a dispersar sus semillas. También forman parte de los saberes alimentarios tradicionales de nuestra región.'
  },
  'pasionaria': {
    hero: 'pasionaria-planta.jpg',
    heroAlt: 'Pasionaria (Passiflora caerulea)',
    photos: [
      {
        image: 'pasionaria-hojas.jpg',
        alt: 'Hojas de la pasionaria',
        title: 'Hojas',
        description: 'Alternas, generalmente divididas en cinco lóbulos.'
      },
      {
        image: 'pasionaria-flores.jpg',
        alt: 'Flor de la pasionaria',
        title: 'Flores',
        description: 'Vistosas, con pétalos claros y una corona de filamentos blancos, azules y violetas.'
      },
      {
        image: 'pasionaria-frutos.jpg',
        alt: 'Frutos de la pasionaria',
        title: 'Frutos',
        description: 'Ovalados, anaranjados al madurar, con numerosas semillas en su interior.'
      },
      {
        image: '',
        alt: 'Tallos y zarcillos de la pasionaria',
        title: 'Tallos y zarcillos',
        description: 'Sus zarcillos se enrollan alrededor de otras plantas o soportes y le permiten trepar.'
      }
    ],
    didYouKnow: 'La pasionaria es una planta hospedadora de la mariposa Espejitos. Sus hojas alimentan a las orugas y sus flores atraen insectos polinizadores. Conservar nuestras plantas nativas también significa proteger la fauna que depende de ellas.'
  },

  'tala': {
    hero: '',
    heroAlt: 'Tala común (Celtis tala)',
    photos: [
      {
        image: '',
        alt: 'Hojas del tala',
        title: 'Hojas',
        description: 'Simples, alternas, con tres nervaduras principales que nacen cerca de la base.'
      },
      {
        image: '',
        alt: 'Flores del tala',
        title: 'Flores',
        description: 'Pequeñas, verdosas y poco llamativas.'
      },
      {
        image: '',
        alt: 'Frutos del tala',
        title: 'Frutos',
        description: 'Pequeños, redondeados y carnosos, de color amarillo a anaranjado al madurar.'
      },
      {
        image: '',
        alt: 'Ramas y espinas del tala',
        title: 'Ramas y espinas',
        description: 'Ramas con espinas rectas y resistentes.'
      }
    ],
    didYouKnow: 'El tala ofrece alimento y refugio a numerosas aves. Al consumir sus frutos, las aves dispersan sus semillas y favorecen la regeneración del bosque nativo.'
  },

  'tabaquillo': {
    hero: 'tabaquillo-arbol.jpg',
    heroAlt: 'Ejemplar de tabaquillo en las sierras de Córdoba',
    photos: [
      {
        image: 'tabaquillo-hojas.jpg',
        alt: 'Hojas compuestas del tabaquillo',
        title: 'Hojas',
        description: 'Compuestas, con tres a cinco folíolos de bordes dentados.'
      },
      {
        image: '',
        alt: 'Flores del tabaquillo',
        title: 'Flores',
        description: 'Pequeñas, verdosas y poco llamativas, agrupadas en racimos.'
      },
      {
        image: '',
        alt: 'Frutos del tabaquillo',
        title: 'Frutos',
        description: 'Pequeños, secos, con alas y una sola semilla.'
      },
      {
        image: 'tabaquillo-corteza.jpg',
        alt: 'Corteza del tabaquillo',
        title: 'Tronco y corteza',
        description: 'Corteza rojiza que se desprende en numerosas capas delgadas, semejantes al papel.'
      }
    ],
    didYouKnow: 'Los bosques de tabaquillo ayudan a proteger el suelo de la erosión, favorecen la infiltración del agua y ofrecen refugio a la fauna silvestre. Los incendios y el sobrepastoreo dificultan su regeneración. Proteger estos bosques es también cuidar el agua de nuestras sierras.'
  },
  'peperina': {
    hero: 'peperina-planta.jpg',
    heroAlt: 'Planta de peperina (Minthostachys verticillata)',
    photos: [
      {
        image: '',
        alt: 'Hojas de peperina',
        title: 'Hojas',
        description: 'Simples, opuestas, ovaladas, con bordes dentados y un aroma característico.'
      },
      {
        image: '',
        alt: 'Flores de peperina',
        title: 'Flores',
        description: 'Pequeñas, blanquecinas y agrupadas. Florece principalmente durante el verano.'
      },
      {
        image: '',
        alt: 'Tallos de peperina',
        title: 'Tallos',
        description: 'Ramificados y de sección cuadrangular, característica de la familia Lamiaceae.'
      },
      {
        image: '',
        alt: 'Frutos y semillas de peperina',
        title: 'Frutos y semillas',
        description: 'Frutos secos que se dividen en pequeñas unidades, cada una con una semilla.'
      }
    ],
    didYouKnow: 'La peperina es una de las plantas aromáticas más representativas de Córdoba. Se utiliza tradicionalmente en infusiones y para aromatizar el mate. La recolección excesiva puede afectar sus poblaciones silvestres. Conservarla también es proteger nuestra identidad serrana.'
  },

  'mistol': {
    hero: 'mistol-arbol.jpg',
    heroAlt: 'Rama de mistol con frutos',
    photos: [
      {
        image: 'mistol-ramas-hojas.jpg',
        alt: 'Ramas y hojas del mistol',
        title: 'Hojas',
        description: 'Hojas simples, alternas y ovaladas, con tres nervaduras principales visibles.'
      },
      {
        image: '',
        alt: 'Flores del mistol',
        title: 'Flores',
        description: 'Pequeñas, amarillo-verdosas y agrupadas. Aparecen principalmente en primavera.'
      },
      {
        image: 'mistol-arbol.jpg',
        alt: 'Frutos del mistol en distintas etapas de maduración',
        title: 'Frutos',
        description: 'Frutos carnosos y redondeados, de color rojizo a pardo oscuro al madurar.'
      },
      {
        image: '',
        alt: 'Tronco y corteza del mistol',
        title: 'Tronco y ramas',
        description: 'Árbol de copa amplia, con ramas generalmente espinosas.'
      }
    ],
    extra: {
      image: 'Algarroba_y_mistol.jpg',
      alt: 'Frutos de mistol junto a vainas de algarrobo',
      title: 'Dos frutos de nuestros bosques nativos',
      description: 'Observá la diferencia entre los frutos rojizos del mistol y las vainas alargadas del algarrobo.'
    },
    didYouKnow: 'El mistol forma parte de los bosques del Gran Chaco. Sus frutos dulces son aprovechados tradicionalmente por las comunidades y sirven de alimento a la fauna silvestre.'
  },
  'algarrobo-blanco': {
    hero: 'algarrobo-arbol.jpg',
    heroAlt: 'Árbol de algarrobo blanco',
    photos: [
      {
        image: 'algarrobo-hojas.jpg',
        alt: 'Hojas del algarrobo blanco',
        title: 'Hojas',
        description: 'Compuestas y bipinnadas, con pequeñas hojuelas.'
      },
      {
        image: 'algarrobo-flores.jpg',
        alt: 'Flores del algarrobo blanco',
        title: 'Flores',
        description: 'Pequeñas, amarillentas y agrupadas en espigas.'
      },
      {
        image: 'algarrobo-frutos.jpg',
        alt: 'Frutos del algarrobo blanco',
        title: 'Frutos',
        description: 'Vainas alargadas con semillas y pulpa dulce.'
      },
      {
        image: 'algarrobo-corteza.jpg',
        alt: 'Corteza del algarrobo blanco',
        title: 'Tronco y corteza',
        description: 'Corteza parda. Las ramas pueden presentar espinas.'
      }
    ],
    extra: {
      image: 'algarrobo-rama.jpg',
      alt: 'Rama de algarrobo blanco',
      title: 'Observá también sus ramas',
      description: 'La forma de las ramas y la presencia de espinas ayudan a reconocerlo.'
    },
    didYouKnow: 'Los frutos del algarrobo se utilizan tradicionalmente para elaborar harina, arrope y otras preparaciones alimenticias.'
  },

  'espinillo': {
    hero: 'espinillo-arbol.jpg',
    heroAlt: 'Árbol de espinillo',
    photos: [
      {
        image: 'espinillo-hojas.jpg',
        alt: 'Hojas del espinillo',
        title: 'Hojas',
        description: 'Hojas compuestas y bipinnadas, formadas por muchas hojitas pequeñas.'
      },
      {
        image: 'espinillo-flores.jpg',
        alt: 'Flores del espinillo',
        title: 'Flores',
        description: 'Amarillo-doradas, perfumadas y agrupadas en cabezuelas redondeadas.'
      },
      {
        image: 'espinillo-frutos.jpg',
        alt: 'Frutos del espinillo',
        title: 'Frutos',
        description: 'Legumbres gruesas y duras, de color castaño oscuro a negro al madurar.'
      },
      {
        image: 'espinillo-ramas.jpg',
        alt: 'Ramas y espinas del espinillo',
        title: 'Tronco y ramas',
        description: 'Ramas con espinas claras, rectas y agudas.'
      }
    ],
    didYouKnow: 'Las flores pequeñas se agrupan en cabezuelas que forman esferas amarillas y perfumadas, muy características durante la floración.'
  },
  'chanar': {
    hero: 'chanar-arbol.jpg',
    heroAlt: 'Árbol de chañar',

    photos: [
      {
        image: 'chanar-hojas.jpg',
        alt: 'Hojas del chañar',
        title: 'Hojas',
        description: 'Hojas compuestas, formadas por pequeñas hojuelas dispuestas a ambos lados de un eje.'
      },
      {
        image: 'chanar-flores.jpg',
        alt: 'Flores del chañar',
        title: 'Flores',
        description: 'Flores amarillas o anaranjadas, agrupadas sobre las ramas.'
      },
      {
        image: 'chanar-frutos.jpg',
        alt: 'Frutos del chañar',
        title: 'Frutos',
        description: 'Frutos carnosos, de tonalidad amarilla a anaranjada cuando maduran.'
      },
      {
        image: 'chanar-tronco.jpg',
        alt: 'Tronco y corteza del chañar',
        title: 'Tronco y corteza',
        description: 'Corteza característica que se desprende en láminas y deja ver sectores verdosos.'
      }
    ],

   didYouKnow: 'El fruto del chañar tiene una larga tradición de aprovechamiento alimentario. En distintas regiones se utiliza para preparar arrope y dulces.'
  },

  'molle': {
    hero: 'Molle_Lithraea_molleoides.jpg',
    heroAlt: 'Árbol de molle de beber (Lithraea molleoides)',
    photos: [
      {
        image: 'molle-hojas.jpg',
        alt: 'Hojas del molle',
        title: 'Hojas',
      description: 'Hojas generalmente compuestas, con 3 a 7 folíolos de bordes lisos y un eje central alado.',
      },
      {
        image: '',
        alt: 'Flores del molle',
        title: 'Flores',
       description: 'Flores pequeñas, de color amarillo verdoso, agrupadas en inflorescencias ramificadas llamadas panículas.',
      },
      {
        image: 'molle-frutos.jpg',
        alt: 'Frutos del molle',
        title: 'Frutos',
        description: 'Frutos redondeados de aproximadamente 5 mm, de color blanquecino o blanco verdoso, con una sola semilla.',
      },
      {
        image: '',
        alt: 'Tronco y corteza del molle',
        title: 'Tronco y corteza',
       description: 'Corteza de color pardo claro y ramas sin espinas, una característica que ayuda a diferenciarlo del moradillo.'
      }
    ],
   didYouKnow: 'El nombre molle de beber se relaciona con la elaboración tradicional de una bebida fermentada llamada aloja de molle. Este saber forma parte de nuestra memoria cultural. La planta puede provocar reacciones cutáneas, por lo que debemos observarla sin tocarla.'
  }
};

function renderQuickDetail(p) {
  const q = quickDetails[p.id];

  // Si no hay una ficha rápida preparada, se muestra la ficha completa.
  if (!q) {
    renderDetail(p);
    return;
  }

  document.body.classList.add('detail-open');
  controls.hidden = true;
  intro.hidden = true;
  list.className = 'plant-detail';

  const photosHTML = q.photos.map(photo => `
    <article class="fact">
      ${photo.image
   ? `<img src="${photo.image}" alt="${esc(photo.alt)}" loading="lazy" onerror="this.onerror=null; this.outerHTML='<div style=&quot;min-height:150px;display:flex;align-items:center;justify-content:center;background:#edf4e9;color:#245c36;text-align:center;padding:12px;border-radius:8px;&quot;>🌿 Fotografía pendiente de incorporación</div>';">`
        : `<div style="min-height:150px;display:flex;align-items:center;justify-content:center;background:#edf1e7;color:#61745a;text-align:center;padding:12px;">Fotografía pendiente</div>`
      }
      <h4>${esc(photo.title)}</h4>
      <p>${esc(photo.description)}</p>
    </article>
  `).join('');

  const extraHTML = q.extra ? `
    <article class="fact">
      <img src="${q.extra.image}" alt="${esc(q.extra.alt)}" loading="lazy">
      <h4>${esc(q.extra.title)}</h4>
      <p>${esc(q.extra.description)}</p>
    </article>
  ` : '';

  list.innerHTML = `
    <a class="back-link" href="#">← Volver al herbario</a>

    <header class="detail-heading">
      <span class="tag">Conocé nuestra flora</span>
      <h2>${esc(p.common)}</h2>
      <p class="detail-scientific">${esc(p.scientific)}</p>
    </header>

    ${q.hero ? `
      <img class="detail-photo-image"
           src="${q.hero}"
           alt="${esc(q.heroAlt)}"
     loading="lazy"
onerror="this.onerror=null; this.outerHTML='<div style=&quot;min-height:175px;display:flex;align-items:center;justify-content:center;background:#edf4e9;color:#245c36;text-align:center;padding:12px;border-radius:8px;&quot;>🌿 Fotografía principal pendiente de incorporación</div>';">
    ` : `
      <div style="min-height:175px;display:flex;align-items:center;justify-content:center;background:#edf1e7;color:#61745a;border-radius:8px;">
        Fotografía principal pendiente
      </div>
    `}

    <section class="detail-section">
      <h3>Aprendé a reconocer esta especie</h3>
      <div class="quick-photo-grid">
        ${photosHTML}
      </div>
      ${extraHTML}
    </section>
    ${p.id === 'algarrobo-chileno' ? `
  <section class="detail-section">
    <h3>Voces y saberes del Espinal</h3>

    <article class="fact">
      <h4>El Algarrobo Abuelo: un árbol que inspiró poesía</h4>

      <p>En Villa de Merlo, provincia de San Luis, se encuentra un emblemático algarrobo chileno conocido como el Algarrobo Abuelo.</p>

      <p>Este árbol inspiró al poeta argentino Antonio Esteban Agüero a escribir la <em>Cantata del Abuelo Algarrobo</em>, una obra que relaciona la naturaleza, la historia y la identidad de nuestra tierra.</p>

      <p style="text-align:center; font-style:italic;">
        «¡Catedral de los pájaros!»
      </p>

      <p style="text-align:center;">
        <strong>Antonio Esteban Agüero (1917-1970)</strong>
      </p>

      <p>
        <a href="https://www.igualdadycalidadcba.gov.ar/SIPEC-CBA/publicaciones/proyarboles/La%20AlgarrobeadaCerroColorado.pdf#page=14"
           target="_blank" rel="noopener noreferrer">
          <strong>📖 Leé la Cantata del Abuelo Algarrobo</strong>
        </a>
      </p>

      <p><small>Fuente: La Algarrobeada, material educativo de la provincia de Córdoba.</small></p>

      <h4>Para aprender y reflexionar</h4>

      <p>Si un algarrobo centenario pudiera hablar, ¿qué historias nos contaría sobre las personas, los animales y los cambios del paisaje?</p>

      <p>Te invitamos a escribir una poesía dedicada a un árbol nativo de nuestra región.</p>

    </article>
  </section>
` : ''}
    ${p.id === 'espinillo' ? `
  <section class="detail-section">
    <h3>Voces y saberes del Espinal</h3>

    <article class="fact">
      <div style="display:flex;align-items:center;gap:16px;margin-bottom:18px;">
        <img src="lucas-piccinni.webp.jpeg"
             alt="Lucas Piccinni, guardaparque"
             loading="lazy"
             style="width:90px;height:90px;object-fit:cover;border-radius:50%;">
        <div>
          <strong>Lucas Piccinni</strong>
          <p>Guardaparque</p>
          <small>Colaborador de Guardianes del Espinal</small>
        </div>
      </div>

      <h4>El espinillo: un árbol que abre camino a la vida</h4>

      <p>El espinillo puede favorecer el crecimiento de otras plantas del monte nativo. Sus ramas ofrecen protección y sombra, y su presencia puede mejorar las condiciones del suelo.</p>

      <p>También atrae aves que contribuyen a dispersar semillas.</p>

      <p>Entre las especies que pueden beneficiarse de su presencia encontramos el tala, el algarrobo, el moradillo, el piquillín y el cucharero.</p>

      <p>Proteger un espinillo no significa solamente conservar un árbol, sino también cuidar las oportunidades de vida que genera a su alrededor.</p>

      <p><small>Adaptación educativa de las observaciones del guardaparque. Publicación autorizada.</small></p>

      <p><strong>Para aprender y reflexionar:</strong> ¿Qué sucedería con las demás especies si desaparecieran los espinillos de nuestro monte?</p>
    </article>
  </section>
` : ''}
    ${p.id === 'pasionaria' ? `
    <section class="detail-section">
      <h3>Una planta que da vida a las mariposas</h3>

      <p>La pasionaria es una planta hospedadora de la mariposa Espejitos. Sus hojas proporcionan alimento a las orugas durante su desarrollo.</p>

      <div class="quick-photo-grid">

        <article class="fact">
          <img src="pasionaria-oruga.jpg" alt="Oruga de la mariposa Espejitos" loading="lazy">
          <h4>La oruga</h4>
          <p>Se alimenta de las hojas de la pasionaria mientras crece y se prepara para su metamorfosis.</p>
        </article>

        <article class="fact">
          <img src="pasionaria-mariposa.jpg" alt="Mariposa Espejitos adulta" loading="lazy">
          <h4>La mariposa Espejitos</h4>
          <p>Presenta alas anaranjadas y manchas plateadas en su cara inferior, semejantes a pequeños espejos.</p>
        </article>

      </div>

      <article class="fact">
        <h4>De huevo a mariposa</h4>
        <img src="espejitos-ciclo.svg" alt="Ciclo de vida de la mariposa Espejitos" loading="lazy" style="width:100%;height:auto;">
        <p>Huevo, oruga, crisálida y mariposa adulta: cuatro etapas de una maravillosa transformación.</p>
      </article>

      <p><strong>Para aprender y explorar:</strong> ¿Qué sucedería con estas mariposas si desaparecieran las plantas que alimentan a sus orugas?</p>

      <p><strong>Ayudemos a conservarlas:</strong> si encontrás orugas en una pasionaria, observalas sin molestarlas ni eliminarlas.</p>

    </section>
    ` : ''}

   ${['algarrobo-blanco', 'algarrobo-negro', 'algarrobo-chileno'].includes(p.id) ? `
    <section class="detail-section">
      <h3>No todos los algarrobos son iguales</h3>
      <p>En Argentina existen distintas especies de algarrobos nativos. Aunque comparten muchas características, presentan diferencias en sus hojas, frutos y espinas.</p>

      <div class="quick-photo-grid">

        <article class="fact">
          <h4>Algarrobo blanco</h4>
          <p><em>Neltuma alba</em></p>
          <p>Antes conocido como Prosopis alba.</p>
          <p>Árbol de copa amplia, con vainas generalmente claras y de pulpa dulce.</p>
        </article>

        <article class="fact">
          <h4>Algarrobo negro</h4>
          <p><em>Neltuma nigra</em></p>
          <p>Antes conocido como Prosopis nigra.</p>
          <p>Presenta folíolos generalmente pequeños y vainas que pueden tener manchas oscuras.</p>
        </article>

        <article class="fact">
          <h4>Algarrobo chileno</h4>
          <p><em>Neltuma chilensis</em></p>
          <p>Antes conocido como Prosopis chilensis.</p>
          <p>Adaptado a ambientes áridos y semiáridos, con folíolos generalmente alargados y ramas que pueden presentar espinas desarrolladas.</p>
        </article>

      </div>
<h4>Comparación visual de los tres algarrobos</h4>

${[
  ['Árbol completo', 'Observá la forma de la copa y el porte de cada especie.', [
    'algarrobo-arbol.jpg',
    'algarrobo-negro-arbol.jpg',
    'algarrobo-chileno-arbol.jpg'
  ]],
  ['Hojas', 'Compará el tamaño y la separación de los folíolos.', [
    'algarrobo-hojas.jpg',
    'algarrobo-negro-hojas.jpg',
    'algarrobo-chileno-hojas.jpg'
  ]],
  ['Frutos', 'Observá la forma, el color y la curvatura de las vainas. Tené en cuenta su grado de maduración.', [
    'algarrobo-frutos.jpg',
    'algarrobo-negro-frutos.jpg',
    'algarrobo-chileno-frutos.jpg'
  ]],
  ['Flores', 'Compará las inflorescencias de las tres especies.', [
    'algarrobo-flores.jpg',
    'algarrobo-negro-flores.webp.jpg',
    'algarrobo-chileno-flores.jpg'
  ]],
  ['Ramas y espinas', 'Observá la disposición de las ramas y las características de las espinas.', [
    'algarrobo-rama.jpg',
    '',
    'algarrobo-chileno-ramas.jpg'
  ]]
].map(([titulo, descripcion, imagenes]) => `
  <h4>${titulo}</h4>
  <p>${descripcion}</p>

  <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-bottom:24px;">

    ${['Blanco', 'Negro', 'Chileno'].map((nombre, i) => `
      <article class="fact" style="padding:8px;text-align:center;">
        ${imagenes[i] ? `
          <a href="${imagenes[i]}" target="_blank" rel="noopener noreferrer">
            <img src="${imagenes[i]}"
                 alt="${titulo} del algarrobo ${nombre.toLowerCase()}"
                 loading="lazy"
                 style="width:100%;aspect-ratio:4/3;object-fit:contain;border-radius:6px;">
          </a>
        ` : `
          <div style="aspect-ratio:4/3;display:flex;align-items:center;justify-content:center;background:#edf1e8;border-radius:6px;">
            <small>Fotografía pendiente</small>
          </div>
        `}
        <strong>Algarrobo ${nombre.toLowerCase()}</strong>
      </article>
    `).join('')}

  </div>
`).join('')}

<p class="editorial-note">
Las fotografías pueden ampliarse pulsando sobre ellas.
Los créditos fotográficos se encuentran en las fichas botánicas de cada especie.
</p>
      <p><strong>Para aprender y explorar:</strong> observá las hojas, las vainas, las espinas y la forma de la copa. ¿Qué semejanzas y diferencias encontrás?</p>

      <p class="editorial-note">Los algarrobos pueden hibridarse naturalmente. Para identificarlos correctamente es necesario observar varias características botánicas.</p>

      <p class="editorial-note">La presencia local de cada especie deberá confirmarse mediante registros de campo.</p>

    </section>
    ` : ''}
   ${p.id === 'achiras' ? `
  <section class="detail-section">
    <h3>No todas las achiras son iguales</h3>

    <p>En la provincia de Córdoba viven dos especies del género Canna. Aunque ambas reciben el nombre popular de achira o achera, podemos diferenciarlas principalmente por la forma de sus hojas y el color de sus flores.</p>

    <h4>1. Porte y aspecto general</h4>

    <div class="quick-photo-grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr));">
      <article class="fact">
        <h4>Achira</h4>
        <p><em>Canna indica L.</em></p>
     <img src="achira-indica-planta.webp.jpg"
     alt="Porte general de Canna indica"
     loading="lazy"
     style="width:100%;border-radius:10px;">
        <p>Hierba perenne de tallos erectos, rizomas subterráneos y hojas anchas.</p>
      </article>

      <article class="fact">
        <h4>Achira amarilla</h4>
        <p><em>Canna glauca L.</em></p>
        <p>Fotografía pendiente.</p>
        <p>Hierba vigorosa que puede alcanzar los 2 metros de altura, con hojas alargadas.</p>
      </article>
    </div>

    <h4>2. Hojas</h4>

    <div class="quick-photo-grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr));">
      <article class="fact">
        <h4>Achira</h4>
      <img src="achira-indica-hojas.webp.jpg" alt="Hojas anchas y ovaladas de Canna indica" loading="lazy" style="width:100%;border-radius:10px;">
        <p>Hojas anchas y ovaladas, entre 2 y 4 veces más largas que anchas, con base redondeada.</p>
      </article>

      <article class="fact">
        <h4>Achira amarilla</h4>
      <img src="achira-glauca-hojas.webp.jpg" alt="Hojas angostas y alargadas de Canna glauca" loading="lazy" style="width:100%;border-radius:10px;">
        <p>Hojas angostas y alargadas, hasta 10 veces más largas que anchas, de color verde glauco.</p>
      </article>
    </div>

    <h4>3. Flores</h4>

    <div class="quick-photo-grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr));">
      <article class="fact">
        <h4>Achira</h4>
       <img src="achira-indica-flores.webp.jpg" alt="Flores rojas de Canna indica" loading="lazy" style="width:100%;border-radius:10px;">
        <p>Flores rojas, anaranjadas o rosadas.</p>
      </article>

      <article class="fact">
        <h4>Achira amarilla</h4>
        <img src="achira-glauca-flores.webp.jpg" alt="Flores amarillas de Canna glauca" loading="lazy" style="width:100%;border-radius:10px;">
        <p>Flores generalmente amarillas.</p>
      </article>
    </div>

    <h4>4. Frutos y semillas</h4>

    <div class="quick-photo-grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr));">
      <article class="fact">
        <h4>Achira</h4>
        <img src="achira-indica-frutos.webp.jpg" alt="Frutos de Canna indica" loading="lazy" style="width:100%;border-radius:10px;">
        <p>Fruto en cápsula con semillas duras, esféricas y oscuras.</p>
      </article>

      <article class="fact">
        <h4>Achira amarilla</h4>
        <p>Fotografía pendiente.</p>
        <p>Cápsula alargada de 3 a 4 cm de longitud, con semillas esféricas, negras o marrón oscuro.</p>
      </article>
    </div>

    <h4>¿Cómo podemos diferenciarlas?</h4>

    <p>Observá principalmente la forma de las hojas y el color de las flores. Utilizá ambos caracteres para identificar cada especie.</p>

    <p><strong>Actividad para primaria:</strong> Dibujá las dos achiras y destacá sus diferencias.</p>

    <p><strong>Actividad para secundaria:</strong> Elaborá una clave de identificación utilizando la forma de las hojas y el color de las flores.</p>

    <p class="editorial-note"><strong>Fuente científica:</strong> Flora de la Provincia de Córdoba, Tomo II, páginas 771 a 774. Familia Cannaceae, género Canna.</p>
<h4>No todas las achiras tienen hojas verdes</h4>

<p>La achira (Canna indica) puede presentar hojas verdes,
bronceadas o purpúreas. El color del follaje no es suficiente
para identificar una especie, ya que también existen
variedades e híbridos ornamentales con estas características.</p>

<figure style="text-align:center;">
 <img src="achira-indica-hojas-purpureas.webp.jpg"
       alt="Achira con flores rojas y hojas purpúreas"
       loading="lazy"
       style="width:100%;max-width:350px;border-radius:10px;">
  <figcaption>
    Ejemplar cultivado de Canna indica con follaje purpúreo.
    Fotografía: <a href="https://commons.wikimedia.org/wiki/File:Canna_indica_at_Coker_Arboretum_01.jpg">Hameltion</a> —
    <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.
  </figcaption>
</figure>

<p class="editorial-note">Fotografía tomada en Estados Unidos.
No constituye un registro de presencia en nuestra reserva.</p>
   <h4>Créditos fotográficos</h4>
<ul>
  <li>Achira, planta y flores: <a href="https://www.saatpilot.de/" target="_blank" rel="noopener">Steffen Bauer</a> — <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.</li>
  <li>Achira, hoja: <a href="https://commons.wikimedia.org/wiki/File:Hoja_de_Canna_indica.JPG">Petruss</a> — <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>.</li>
  <li>Achira, fruto: <a href="https://commons.wikimedia.org/wiki/File:Canna_indica_-_Liliopsida.jpg">JohannaFar</a> — <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.</li>
  <li>Achira amarilla, hojas: <a href="https://commons.wikimedia.org/wiki/File:Starr_071024-0184_Canna_glauca.jpg">Forest &amp; Kim Starr</a> — <a href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a>.</li>
  <li>Achira amarilla, flores: <a href="https://commons.wikimedia.org/wiki/File:Canna_glauca_01.jpg">Fan Wen</a> — <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.</li>
</ul>
<p class="editorial-note">Fuente de las fotografías: Wikimedia Commons. Imágenes preparadas para su publicación digital. La fotografía del fruto de la achira amarilla queda pendiente.</p>
  </section>
` : ''}
   ${p.id === 'achiras' ? `
  <section class="detail-section">

    <h3>Voces y saberes del Espinal</h3>

    <h4>Doña Amanda — Memorias de nuestra tierra</h4>

    <figure style="max-width:420px;margin:20px auto;text-align:center;">
      <img src="dona-amanda.jpg"
           alt="Doña Amanda, vecina de la Reserva Chocancharava"
           loading="lazy"
           style="width:100%;height:auto;border-radius:12px;"
           onerror="this.style.display='none'">

      <figcaption>
        Doña Amanda, guardiana de las historias y tradiciones de nuestra comunidad rural.
      </figcaption>
    </figure>

    <p>Las plantas nativas no solamente forman parte de nuestro patrimonio natural, sino también de nuestras historias, leyendas y tradiciones.</p>

    <p>Doña Amanda, propietaria de un campo lindero a la Reserva Natural Corredor de Uso Múltiple Chocancharava, comparte con nosotros las historias que aprendió de su madre y las enseñanzas de su abuela María.</p>

    <h4>La leyenda de las achiras</h4>

    <p>Según la leyenda que nos transmite doña Amanda, ante la llegada de los españoles, los habitantes originarios pidieron a su dios que los transformara en plantas para evitar ser sometidos y despojados de sus riquezas.</p>

    <p>Cuando llegaron los colonizadores, encontraron una gran cantidad de achiras, pero ninguna persona. Una historia que nos invita a reflexionar sobre la libertad, la resistencia y el arraigo a la tierra.</p>

    <h4>La leyenda del palmar</h4>

    <p>Doña Amanda también recuerda una leyenda en la que las palmeras representan familias que fueron transformadas en plantas para permanecer en su territorio. Sus diferentes alturas representan al padre, la madre y los hijos.</p>

    <h4>Escuchá su testimonio original</h4>

    <audio controls preload="none" style="width:100%;max-width:600px;">
      <source src="dona-amanda-achira.mp3" type="audio/mpeg">
      Tu navegador no permite reproducir este audio.
    </audio>
<details style="margin:20px 0;padding:16px;background:#eef2e6;border-radius:12px;">

  <summary style="cursor:pointer;font-weight:bold;color:#294d35;">
    Leer el testimonio completo de doña Amanda
  </summary>

  <p class="editorial-note">
    Testimonio de tradición oral. Transcripción realizada a partir de la grabación original, con correcciones de reconocimiento de voz y ajustes de puntuación para facilitar su lectura. Los fragmentos dudosos se indican entre corchetes.
  </p>

  <h4>La leyenda de las achiras</h4>

  <p>Y la historia de las Achiras, del pueblo de Achiras, esa también me la contó mi mamá. Y dice que era una tribu esa. Esa era una tribu, igual que el palmar que hay para allá yendo para Villa Dolores, también era una tribu.</p>

  <p>Entonces dice que, bueno, cuando vinieron los españoles, ¿viste que ellos agarraban todo de prepo nomás? No pedían nada con buenos modales porque, como ellos eran más y más fuertes, entonces lo hacían así.</p>

  <p>Entonces dice que él le pidió al dios de ellos que los transformara en una planta. Y bueno, y así los transformaron a todos en las achiras.</p>

  <p>Llegaron ahí, [fragmento dudoso], la cantidad de plantas que había, pero que no había gente. Entonces eso fue que la gente se había transformado, que el Tupá, le decían ellos al dios, entonces que el Tupá los había transformado en planta.</p>

  <p>Así que los colonos se quedaron sin nada. Y ahí, la parte de las Achiras, no pudieron sacar nada, ni su riqueza ni nada, porque la gente se había transformado toda en planta. Así que no hallaron nada.</p>

  <h4>La leyenda del palmar</h4>

  <p>Igual que allá, dice, en el palmar. Fijate que cuando vas, las ves, el palmar de allá yendo para Villa Dolores. Siempre ves uno más alto, uno más bajo y uno más bajito. El padre, la madre y el hijo, a veces dos, tres, uno y así.</p>

  <p>Eso también dice que ellos también le pidieron a Tupá que los transformara en planta porque no querían ser dominados por otra persona. Que no fueran ellos mismos, porque ellos se habían criado ahí, habían vivido ahí toda su vida. No querían que los sacaran.</p>

  <p>Y bueno, se quedaron así, en palmar. [Fragmento dudoso]. Tupá los transformó a todos en palmar y ahí quedaron.</p>

  <p>A mí me encanta cuando voy a Villa Dolores mirar. Lo miro hasta cuando ya el colectivo no me deja ver más. Me encanta.</p>

  <h4>Las historias de mi mamá</h4>

  <p>Sí, esas son todas historias que contaba mi mamá. Ella nos contaba a nosotros todo eso. También hay historia de la... ¿cómo se llama? Bueno, ahora no me va a salir, cuando me salga te digo, de la urraca, todo eso. Tengo muchas historias.</p>

  <p>Sí, que me contaba mi mamá. [Fragmento dudoso]. Me acuerdo que nos sabía dar mazamorra en una taza. Y se sentaba y nosotros ahí calladitos, viste, todos esperando. Esperábamos que ella nos contara a nosotros.</p>

  <p>[Fragmento dudoso]. Bueno, van a comer y yo les voy a contar una historia. Y así contaba ella la historia mientras nosotros comíamos la mazamorra.</p>

  <p>Era viva para que no dejáramos la mazamorra. Ahora me doy cuenta, después de grande me doy cuenta. Como claro, había veces [fragmento dudoso], viste, entonces nos hacía comer la mazamorra sí o sí, con tal de escuchar los cuentos de ella.</p>

  <p>Mirá si era viva mi mamá. Recién ahora me doy cuenta. Medio tarde ya, porque la vieja no está para reprocharle. Pero a mi vieja nada, nada le habría que reprocharle. Porque fue el ejemplo para mí. El ejemplo más vivo de toda mi vida fue mi madre.</p>

  <h4>Los recuerdos de mi abuela María</h4>

  <p>Mi madre y mi abuela María, que era tan mala. Malísima mi abuela María. Era, era, era india mi abuela María. Esa mujer sí que era mala.</p>

  <p>Me acuerdo que se hacía los zapatos ella con palos, viste, que cortaba y los empezaba a limar y se los ponía en el pie. Seguía, viste, seguía raspando, seguía raspando. Después le cruzaba un cuero de vaca delante y quedaban así como chancletas.</p>

  <p>Guarda que vos las fueras a patear o que no hicieras lo que ella decía. [Fragmento dudoso]. Ese zueco volaba y allá, a la nuca te lo metía. O en las costillas, en cualquier lado.</p>

  <p>No, no sabés lo que era la abuela María. Malísima la abuela María. Malísima. Vos no te imaginás lo que era mi abuela.</p>

  <p>Y murió de vieja, vieja. Y no podía morir. Porque ella estaba tan vieja y el corazón como nuevo. Como nuevo.</p>

  <p>¿Sabés qué hacía mi abuela María? Ella agarraba un bife, lo salaba y lo tiraba a la ceniza, vuelta y vuelta. Lo sacudía un poco, lo ponía en el pan y se lo comía.</p>

  <p>Esa era. Porque como ella era india, comía como los indios. Y hacía las tortas y las tiraba arriba de las brasas, las daba vuelta para allá, las daba vuelta para acá.</p>

  <p>Y así, las sacaba de ahí, las sacudía y nos daba un poco a cada uno. Que eran unas tortas tan ricas, que no dejábamos nada nosotros.</p>

  <p>Ella decía que nosotros éramos como los buitres, no dejábamos nada. Nos comíamos todo. [Fragmento dudoso].</p>

  <blockquote style="border-left:4px solid #789568;padding:12px 18px;margin:20px 0;font-style:italic;">
    Por eso no sé, a mí me encanta tanto el campo, las cosas. Porque desde chica ella me estuvo diciendo todo. Todo me estuvo enseñando.
  </blockquote>

  <p class="editorial-note">
    Relato de doña Amanda, publicado con su autorización.
    Guardianes del Espinal — Memorias de nuestra tierra.
  </p>

</details>
    <p>En este testimonio podrás escuchar las leyendas de las achiras y del palmar, los recuerdos de su infancia, las historias de su madre y las enseñanzas de su abuela María sobre la vida en el campo.</p>

    <h4>Saberes que pasan de generación en generación</h4>

    <p>Los recuerdos de doña Amanda nos permiten reconocer la importancia de la transmisión oral de los conocimientos, las costumbres rurales y el vínculo de las personas con la naturaleza.</p>

    <p>Desde Guardianes del Espinal buscamos recuperar, valorar y preservar estos saberes comunitarios para transmitirlos a las nuevas generaciones.</p>

    <h4>Actividad para primaria</h4>

    <p>Escuchá la leyenda de las achiras y realizá un dibujo que represente la historia. Preguntales a tus familiares si conocen otras leyendas sobre plantas nativas.</p>

    <h4>Actividad para secundaria</h4>

    <p>Reflexioná sobre la importancia de la tradición oral, la identidad cultural y el arraigo al territorio. Investigá cómo las comunidades transmiten sus conocimientos de generación en generación y diferenciá una leyenda de una explicación científica.</p>

    <p class="editorial-note">Las leyendas aquí compartidas forman parte de la tradición oral y no se presentan como hechos históricos comprobados ni como explicaciones científicas.</p>

    <p><strong>Agradecimiento:</strong> A doña Amanda, por compartir generosamente su voz, sus recuerdos y los saberes de su familia con Guardianes del Espinal.</p>

    <p class="editorial-note">Testimonio oral y fotografía publicados con autorización de doña Amanda.</p>

  </section>
` : ''}
   ${['espinillo', 'tusca', 'espinillo-bravo'].includes(p.id) ? `
      <section class="detail-section">
        <h3>No todos los espinillos son iguales</h3>

        <p>El espinillo común, la tusca y el espinillo bravo pertenecen a la familia Fabaceae y al género Vachellia. Aunque sus flores amarillas son muy parecidas, sus hojas, espinas y frutos presentan diferencias que nos ayudan a reconocerlos.</p>

        <h4>1. Porte y aspecto general</h4>

        <div class="quick-photo-grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr));">
          <article class="fact">
            <h4>Espinillo</h4>
            <p><em>Vachellia caven</em></p>
            <p>Fotografía pendiente.</p>
            <p>Árbol o arbusto, generalmente de 2 a 5 metros de altura.</p>
          </article>

          <article class="fact">
            <h4>Tusca</h4>
            <p><em>Vachellia aroma</em></p>
            <p>Fotografía pendiente.</p>
            <p>Árbol o arbusto de 1 a 6 metros de altura.</p>
          </article>

          <article class="fact">
            <h4>Espinillo bravo</h4>
            <p><em>Vachellia astringens</em></p>
            <p>Fotografía pendiente.</p>
            <p>Árbol o arbusto de 3 a 6 metros, excepcionalmente hasta 12 metros.</p>
          </article>
        </div>

        <h4>2. Hojas</h4>

      <div class="quick-photo-grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr));">
          <article class="fact">
            <h4>Espinillo</h4>
            <p>Fotografía pendiente.</p>
            <p>Hojas compuestas, bipinnadas, con pequeños folíolos.</p>
          </article>

          <article class="fact">
            <h4>Tusca</h4>
            <p>Fotografía pendiente.</p>
            <p>Hojas bipinnadas con numerosos folíolos pequeños.</p>
          </article>

          <article class="fact">
            <h4>Espinillo bravo</h4>
            <p>Fotografía pendiente.</p>
            <p>Hojas bipinnadas, generalmente con 2 a 7 pares de pinnas y folíolos lineares muy pequeños.</p>
          </article>
        </div>

        <h4>3. Flores</h4>

       <div class="quick-photo-grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr));">
          <article class="fact">
            <h4>Espinillo</h4>
            <p>Fotografía pendiente.</p>
            <p>Flores amarillas y perfumadas, agrupadas en cabezuelas globosas.</p>
          </article>

          <article class="fact">
            <h4>Tusca</h4>
            <p>Fotografía pendiente.</p>
            <p>Flores amarillas y perfumadas, agrupadas en cabezuelas globosas.</p>
          </article>

          <article class="fact">
            <h4>Espinillo bravo</h4>
            <p>Fotografía pendiente.</p>
            <p>Flores amarillas agrupadas en cabezuelas de hasta 1 cm de diámetro.</p>
          </article>
        </div>

        <h4>4. Ramas y espinas</h4>

       <div class="quick-photo-grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr));">
          <article class="fact">
            <h4>Espinillo</h4>
            <p>Fotografía pendiente.</p>
            <p>Espinas rectas, generalmente dispuestas de a pares.</p>
          </article>

          <article class="fact">
            <h4>Tusca</h4>
            <p>Fotografía pendiente.</p>
            <p>Espinas castaño-rojizas o blanquecinas.</p>
          </article>

          <article class="fact">
            <h4>Espinillo bravo</h4>
            <p>Fotografía pendiente.</p>
            <p>Ramas oscuras, castaño-violáceas, con espinas cónicas y robustas, generalmente de 3 a 7 mm.</p>
          </article>
        </div>

        <h4>5. Frutos maduros</h4>

        <div class="quick-photo-grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr));">
          <article class="fact">
            <h4>Espinillo</h4>
            <p>Fotografía pendiente.</p>
            <p>Vainas gruesas, duras y leñosas.</p>
          </article>

          <article class="fact">
            <h4>Tusca</h4>
            <p>Fotografía pendiente.</p>
            <p>Vainas alargadas que pueden presentar estrechamientos entre las semillas, semejantes a un collar de cuentas.</p>
          </article>

          <article class="fact">
            <h4>Espinillo bravo</h4>
            <p>Fotografía pendiente.</p>
            <p>Vainas de 5 a 13 cm de longitud, rectas o curvadas, de sección rectangular.</p>
          </article>
        </div>

        <h4>6. Detalle de la superficie del fruto</h4>

       <div class="quick-photo-grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr));">
          <article class="fact">
            <h4>Espinillo</h4>
            <p>Fotografía pendiente.</p>
            <p>Superficie dura y generalmente lisa.</p>
          </article>

          <article class="fact">
            <h4>Tusca</h4>
            <p>Fotografía pendiente.</p>
            <p>Superficie estriada, con posibles estrechamientos entre las semillas.</p>
          </article>

          <article class="fact">
            <h4>Espinillo bravo</h4>
            <p>Fotografía pendiente.</p>
            <p>Superficie negro-rojiza, resinosa y con estrías oblicuas.</p>
          </article>
        </div>

        <h4>Aprendemos observando</h4>

        <p>Las flores de estas tres especies son muy similares. Por eso, para identificarlas correctamente, es importante observar también sus hojas, ramas, espinas y especialmente sus frutos.</p>

        <p><strong>Desafío para primaria:</strong> dibujá los frutos de las tres especies y señalá sus diferencias.</p>

        <p><strong>Desafío para secundaria:</strong> elaborá una clave de identificación utilizando la forma de los frutos, la superficie de las vainas y las características de las espinas.</p>

        <p class="editorial-note">Observá las plantas sin dañar sus ramas, manipular sus espinas ni consumir sus frutos.</p>

        <p class="editorial-note">Las fotografías comparativas se incorporarán progresivamente, previa verificación de la identidad botánica, autoría y autorización o licencia de publicación.</p>

        <p class="editorial-note">
          <strong>Fuente científica:</strong>
          <a href="https://editorial.unc.edu.ar/producto/flora-de-la-provincia-de-cordoba-tomo-iii-ebook/"
             target="_blank" rel="noopener noreferrer">
            Flora de la Provincia de Córdoba (2025).
            Tomo III, págs. 592-594. Editorial UNC.
          </a>
        </p>

      </section>
    ` : ''}
 ${['moradillo', 'molle'].includes(p.id) ? `
<section class="detail-section">
  <h3>Moradillo y molle de beber: parecidos, pero diferentes</h3>

  <p>Ambas especies pertenecen a la familia Anacardiaceae y forman parte de nuestra flora nativa. Sin embargo, presentan características que nos permiten diferenciarlas.</p>

  <div class="quick-photo-grid">

    <article class="fact">
      <h4>Moradillo</h4>
      <p><em>Schinus fasciculatus</em></p>
      <p><strong>Porte:</strong> arbusto o árbol de hasta 8 metros.</p>
      <p><strong>Hojas:</strong> simples, de formas variables, con bordes lisos, dentados o lobulados.</p>
      <p><strong>Ramas:</strong> frecuentemente terminadas en espinas.</p>
      <p><strong>Flores:</strong> pequeñas, agrupadas en racimos.</p>
      <p><strong>Frutos:</strong> esféricos, de color violáceo al madurar.</p>
    </article>

    <article class="fact">
      <h4>Molle de beber</h4>
      <p><em>Lithraea molleoides</em></p>
      <p><strong>Porte:</strong> árbol.</p>
      <p><strong>Hojas:</strong> generalmente compuestas, con 3 a 7 folíolos de bordes lisos.</p>
      <p><strong>Ramas:</strong> sin espinas.</p>
      <p><strong>Flores:</strong> pequeñas, agrupadas en panículas.</p>
      <p><strong>Frutos:</strong> redondeados, blanquecinos o blanco-verdosos.</p>
    </article>

  </div>

  <p><strong>Para aprender y explorar:</strong> observá las hojas, las ramas y los frutos. ¿Qué características te permiten distinguir ambas especies?</p>

  <p class="notice"><strong>Importante:</strong> el contacto con el molle de beber puede provocar reacciones cutáneas. Observá las plantas sin manipularlas.</p>

  <p class="editorial-note">Fotografías comparativas pendientes de incorporación.</p>

  <p class="editorial-note">
    <strong>Fuente científica:</strong>
    <a href="https://editorial.unc.edu.ar/producto/flora-de-la-provincia-de-cordoba-tomo-i-ebook/"
       target="_blank" rel="noopener noreferrer">
      Flora de la Provincia de Córdoba (2025).
      Tomo I, págs. 534-535 y 542. Editorial UNC.
    </a>
  </p>

</section>
` : ''}
 ${p.id === 'tala' ? `
    <section class="detail-section">
      <h3>No todos los talas son iguales</h3>
      <p>El nombre popular tala se utiliza para distintas especies del género Celtis. Aunque se parecen, presentan diferencias en sus hojas, espinas y formas de crecimiento.</p>

      <div class="quick-photo-grid">
        <article class="fact">
          <h4>Tala común</h4>
          <p><em>Celtis tala</em></p>
          <p>Árbol espinoso, característico de los bosques del Espinal.</p>
        </article>

        <article class="fact">
          <h4>Tala pispa</h4>
          <p><em>Celtis pallida</em></p>
          <p>Generalmente arbustivo, muy ramificado y espinoso.</p>
        </article>

        <article class="fact">
          <h4>Tala churqui</h4>
          <p><em>Celtis chichape</em></p>
          <p>Árbol o arbusto que puede confundirse con otros talas.</p>
        </article>

        <article class="fact">
          <h4>Tala trepador</h4>
          <p><em>Celtis iguanaea</em></p>
          <p>Puede crecer apoyándose sobre otros árboles y arbustos.</p>
        </article>
      </div>

      <p><strong>Para aprender y explorar:</strong> observá las hojas, las espinas, los frutos y la forma de crecimiento. ¿Qué diferencias encontrás entre estos talas?</p>

      <p class="editorial-note">La presencia de estas especies en la Reserva Chocancharava está pendiente de confirmación local.</p>

    </section>
    ` : ''}
    <section class="did-you-know">
      <h3>🌿 ¿Sabías que...?</h3>
      <p>${esc(q.didYouKnow)}</p>
    </section>
${collaborationMarkup(p)}
    <button class="button-link" id="show-full-detail" type="button">
      Conocé más sobre esta especie →
    </button>
${['moradillo', 'molle'].includes(p.id) ? `
  <p class="editorial-note">
    <strong>Fuente científica:</strong>
    <a href="https://editorial.unc.edu.ar/producto/flora-de-la-provincia-de-cordoba-tomo-i-ebook/"
       target="_blank" rel="noopener noreferrer">
      Flora de la Provincia de Córdoba (2025).
      Tomo I, ${p.id === 'moradillo' ? 'pág. 542' : 'págs. 534-535'}. Editorial UNC.
    </a>
  </p>
` : ''}
${p.id === 'cina-cina' ? `
  <p class="editorial-note">
    <strong>Fuente científica:</strong>
    <a href="https://editorial.unc.edu.ar/producto/flora-de-la-provincia-de-cordoba-tomo-iii-ebook/"
       target="_blank" rel="noopener noreferrer">
      Flora de la Provincia de Córdoba (2025).
      Tomo III, pág. 545. Editorial UNC.
    </a>
  </p>
` : ''}
  ${p.id === 'sombra-de-toro' ? `
  <p class="editorial-note">
    <strong>Fuente científica:</strong>
    <a href="https://editorial.unc.edu.ar/"
       target="_blank" rel="noopener noreferrer">
      Flora de la Provincia de Córdoba (2025).
      Tomo V, pág. 261. Editorial UNC.
    </a>
  </p>
` : ''}
 ${p.id === 'quebracho-blanco' ? `
  <p class="editorial-note">
    <strong>Fuente científica:</strong>
    <a href="https://editorial.unc.edu.ar/producto/flora-de-la-provincia-de-cordoba-tomo-i-ebook/"
       target="_blank" rel="noopener noreferrer">
      Flora de la Provincia de Córdoba (2025).
      Tomo I, pág. 616. Editorial UNC.
    </a>
  </p>
` : ''}
 ${p.id === 'lagana-de-perro' ? `
  <p class="editorial-note">
    <strong>Fuente científica:</strong>
    <a href="https://editorial.unc.edu.ar/producto/flora-de-la-provincia-de-cordoba-tomo-iii-ebook/"
       target="_blank" rel="noopener noreferrer">
      Flora de la Provincia de Córdoba (2025).
      Tomo III, pág. 525. Editorial UNC.
    </a>
  </p>
` : ''}
   ${p.id === 'tusca' ? `
  <p class="editorial-note">
    <strong>Fuente científica:</strong>
    <a href="https://editorial.unc.edu.ar/producto/flora-de-la-provincia-de-cordoba-tomo-iii-ebook/"
       target="_blank" rel="noopener noreferrer">
      Flora de la Provincia de Córdoba (2025).
      Tomo III, pág. 592. Editorial UNC.
    </a>
  </p>
` : ''}
    ${p.id === 'espinillo-bravo' ? `
      <p class="editorial-note">
        <strong>Fuente científica:</strong>
        <a href="https://editorial.unc.edu.ar/producto/flora-de-la-provincia-de-cordoba-tomo-iii-ebook/"
           target="_blank" rel="noopener noreferrer">
          Flora de la Provincia de Córdoba (2025).
          Tomo III, pág. 593. Editorial UNC.
        </a>
      </p>
    ` : ''}
    <p class="editorial-note">
      Fotografías: consultar los créditos y licencias en la ficha completa.
    </p>
  `;

  document.getElementById('show-full-detail')
    .addEventListener('click', () => renderDetail(p));

  window.scrollTo({top: 0, behavior: 'smooth'});
}
function collaborationMarkup(p) {
const pendingPhotos = [
     'achiras',
 'espinillo-bravo',
    'tusca',
  'lagana-de-perro',
  'quebracho-blanco',
  'sombra-de-toro',  
  'cina-cina',
  'molle',
  'moradillo',
  'tala',
  'peperina',
  'tabaquillo',
  'mistol',
  'pasionaria',
  'piquillin',
  'cucharero',
  'algarrobo-negro'
];

  if (!pendingPhotos.includes(p.id)) return '';

  const subject = encodeURIComponent(
    'Aporte al herbario - ' + p.common
  );

  return `
    <section class="detail-section"
      style="background:#edf4e9; border-left:5px solid #245c36; border-radius:12px; padding:20px; margin:24px 0;">

      <h3>🌿 ¿Tenés fotografías de esta especie?</h3>

      <p><strong>Ayudanos a completar nuestro herbario.</strong></p>

      <p>Estamos buscando fotografías y observaciones de ${esc(p.common)} (${esc(p.scientific)}).</p>

      <p>Tu aporte será revisado antes de su publicación y contará con el reconocimiento de su autor.</p>

      <p>Envianos tus fotografías propias, indicando lugar, fecha, autoría y autorización de publicación.</p>

      <div style="text-align:center; margin-top:20px;">

        <a href="https://mail.google.com/mail/?view=cm&amp;fs=1&amp;to=guardianesdelespinal@gmail.com&amp;su=${subject}"
           target="_blank" rel="noopener noreferrer"
           style="display:inline-block; background:#245c36; color:white; padding:12px 24px; border-radius:8px; text-decoration:none; font-weight:bold;">
           Enviar mi aporte
        </a>

        <p><small>guardianesdelespinal@gmail.com</small></p>

      </div>

    </section>
  `;
}
function renderDetail(p) {
  document.body.classList.add('detail-open');
  controls.hidden = true;
  intro.hidden = true;
  list.className = 'plant-detail';
  list.innerHTML = `
    <a class="back-link" href="#">← Volver al herbario</a>
    <header class="detail-heading">
      <span class="tag">${esc(p.type)} · Flora de Córdoba</span>
      <h2>${esc(p.common)}</h2>
      <p class="detail-scientific">${esc(p.scientific)}</p>
      <p class="detail-region">${esc(p.region)}</p>
    </header>
   ${photoMarkup(p, true)}
${collaborationMarkup(p)}
<section class="detail-section">
      <p class="section-kicker">01 · Conocer la especie</p><h3>Parte científica</h3>
      <div class="facts-grid">
        <article class="fact"><h4>Descripción botánica</h4><p>${esc(p.description)}</p></article>
        <article class="fact"><h4>Flores</h4><p>${esc(p.flower)}</p></article>
        <article class="fact"><h4>Frutos y semillas</h4><p>${esc(p.fruit)}</p></article>
        <article class="fact"><h4>Hábitat y distribución</h4><p>${esc(p.region)}</p></article>
        <article class="fact"><h4>Importancia ecológica</h4><p>${esc(p.ecology)}</p></article>
        <article class="fact pending"><h4>Familia botánica y estado de conservación</h4><p>Datos pendientes de completar con fuentes taxonómicas y evaluaciones de conservación específicas.</p></article>
      </div>
    </section>
    <section class="detail-section lore-section">
      <p class="section-kicker">02 · Vínculo con las comunidades</p><h3>Usos y saberes</h3>
      <div class="fact"><h4>Usos tradicionales registrados</h4><p>${esc(p.uses)}</p></div>
      <div class="fact"><h4>Historia y memoria local</h4><p>${esc(p.culture)}</p></div>
      <p class="notice"><strong>Importante:</strong> los usos medicinales se presentan como prácticas o saberes tradicionales, no como recomendaciones de tratamiento ni como prueba de eficacia o seguridad. No consumas ni manipules plantas silvestres sin identificación experta y orientación profesional.</p>
    </section>
    <section class="did-you-know"><h3>🌿 ¿Sabías que...?</h3><p>${esc(p.didYouKnow)}</p></section>
    <section class="learning-challenge"><h3>🔎 Para aprender y explorar</h3>
      <div class="challenge-columns"><article><h4>Primaria · Observar</h4><p>${esc(p.challengePrimary)}</p></article><article><h4>Secundaria · Investigar</h4><p>${esc(p.challengeSecondary)}</p></article></div>
    </section>
    <section class="detail-section sources"><h3>Fuentes para ampliar</h3>${sourceLinks(p)}<p class="editorial-note">La ficha está en desarrollo. Los campos marcados como pendientes se completarán cuando se incorporen referencias específicas y verificables.</p></section>
  ${p.id === 'pasionaria' ? `
    <section class="detail-section">
      <h3>Créditos fotográficos y material educativo</h3>

      <ul class="source-list">
        <li>Fotografía principal: Antovigano — <a href="https://commons.wikimedia.org/wiki/File:Passiflora_caerulea_flor.jpg" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> — CC BY-SA 4.0.</li>

        <li>Hojas y flor: Antovigano — <a href="https://commons.wikimedia.org/wiki/File:Passiflora_caerulea_flor_hojas.jpg" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> — CC BY-SA 4.0.</li>

        <li>Flor: Especies-mendoza-23 — Wikimedia Commons — CC BY-SA 4.0.</li>

        <li>Frutos: Flora del Uruguay — Wikimedia Commons — CC BY-SA 3.0.</li>

        <li>Oruga: Jultav — Wikimedia Commons — CC BY-SA 4.0.</li>

        <li>Mariposa Espejitos: Ezequiel Casanovas — Wikimedia Commons — CC BY-SA 4.0.</li>

        <li>Ciclo de vida: Bugboy52.40 — <a href="https://commons.wikimedia.org/wiki/File:EspejitosCiclo.svg" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> — CC BY-SA 3.0.</li>
      </ul>

      <p class="editorial-note">
        <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">Consultar licencia CC BY-SA 4.0</a> ·
        <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener noreferrer">Consultar licencia CC BY-SA 3.0</a>.
      </p>
    </section>
    ` : ''}
${p.id === 'algarrobo-chileno' ? `
  <section class="detail-section">
    <h3>Créditos fotográficos</h3>

    <ul class="source-list">
      <li>
        <strong>Fotografía principal:</strong>
        Algarrobo Abuelo, Villa de Merlo, San Luis.
        Daniel Scaramella (2006).
        <a href="https://commons.wikimedia.org/wiki/File:El_algarrobo_abuelo.jpg"
           target="_blank" rel="noopener noreferrer">Wikimedia Commons</a>.
        <a href="https://creativecommons.org/licenses/by-sa/4.0/"
           target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>.
      </li>

      <li>
        <strong>Frutos maduros:</strong>
        Dick Culbert (2009).
        Fotografía tomada en Argentina.
        <a href="https://commons.wikimedia.org/wiki/File:Prosopis_chilensis,_pods_(8634261833).jpg"
           target="_blank" rel="noopener noreferrer">Wikimedia Commons</a>.
        <a href="https://creativecommons.org/licenses/by/2.0/"
           target="_blank" rel="noopener noreferrer">CC BY 2.0</a>.
      </li>
    <li>
  <strong>Hojas, flores, ramas y espinas:</strong>
  Consultaplantas (2012).
  Jardín Botánico de Barcelona, España.
  <a href="https://commons.wikimedia.org/wiki/File:Prosopis_chilensis_2c.JPG" target="_blank" rel="noopener noreferrer">Hojas</a> |
  <a href="https://commons.wikimedia.org/wiki/File:Prosopis_chilensis_4c.JPG" target="_blank" rel="noopener noreferrer">Flores</a> |
  <a href="https://commons.wikimedia.org/wiki/File:Prosopis_chilensis_1c.JPG" target="_blank" rel="noopener noreferrer">Ramas y espinas</a>.
  <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>.
</li>
    </ul>

    <p class="editorial-note">
      Fotografías de referencia botánica.
      Las imágenes pueden visualizarse recortadas
      para adaptarse al diseño del herbario.
      No corresponden necesariamente a ejemplares
      de la Reserva Chocancharava.
    </p>
  </section>
` : ''}
${p.id === 'algarrobo-negro' ? `
  <section class="detail-section">
    <h3>Créditos fotográficos</h3>
    <ul class="source-list">
      <li>Fotografía principal: Carlos A. Milanesi.
        Libro del Árbol, Celulosa Argentina (1973).
        <a href="https://commons.wikimedia.org/wiki/File:Prosopis-nigra.JPG" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a>.
        Dominio público en Argentina.
      </li>
      <li>Flores y hojas: Andrés González.
        Flora Nativa de Uruguay (2011).
        <a href="https://commons.wikimedia.org/wiki/File:Prosopis_nigra.jpg" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a>.
        <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>.
      </li>
      <li>Hojas: Andrés González (2012).
  Flora Nativa de Uruguay. Soriano, Uruguay.
  <a href="https://commons.wikimedia.org/wiki/File:Prosopis_nigra_var._nigra-_Soriano,_Palmar,_Bosque_parque_al_margen_del_Arroyo_Vera_6.jpg" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a>.
  <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>.
</li>
      <li>Frutos inmaduros: Gonzalo Rivero (2009).
        <a href="https://commons.wikimedia.org/wiki/File:Algarrobo_fruto.jpg" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a>.
        <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 3.0</a>.
      </li>
    </ul>
    <p class="editorial-note">
      Fotografías de referencia botánica.
      No corresponden necesariamente a ejemplares de la Reserva Chocancharava.
    </p>
  </section>
` : ''}
${p.id === 'cucharero' ? `
    <section class="detail-section">
      <h3>Créditos fotográficos</h3>
      <ul class="source-list">
        <li>Fotografía principal, hojas y frutos:
        Lucas Piccinni — Guardaparque.</li>
      </ul>
      <p class="editorial-note">
        Fotografías cedidas con autorización
        para su publicación en el herbario
        educativo Guardianes del Espinal.
      </p>
    </section>
` : ''}${p.id === 'piquillin' ? `
  <section>
    <h3>Créditos fotográficos</h3>
    <ul>
      <li>Fotografía principal: Fernando Lopez Anido.
        <a href="https://commons.wikimedia.org/wiki/File:Condalia_microphylla_01.jpg" target="_blank">Wikimedia Commons</a>.
        <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank">CC BY-SA 4.0</a>.
      </li>
      <li>Hojas y frutos inmaduros: Abestrobi.
        <a href="https://commons.wikimedia.org/wiki/File:Condalia_microphylla1.jpg" target="_blank">Wikimedia Commons</a>.
        <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank">CC BY-SA 3.0</a>.
      </li>
      <li>Flores: Especies-mendoza-23.
        <a href="https://commons.wikimedia.org/wiki/File:Condalia_microphylla.jpg" target="_blank">Wikimedia Commons</a>.
        <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank">CC BY-SA 4.0</a>.
      </li>
      <li>Frutos maduros: Fernando Lopez Anido.
        <a href="https://commons.wikimedia.org/wiki/File:Condalia_microphylla_03.jpg" target="_blank">Wikimedia Commons</a>.
        <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank">CC BY-SA 4.0</a>.
      </li>
    </ul>
  </section>
` : ''}
  ${p.id === 'tabaquillo' ? `
    <section class="detail-section">
      <h3>Créditos fotográficos</h3>
      <ul class="source-list">
        <li>Ejemplar joven en Pampa de Achala, Córdoba: Arianza1 — <a href="https://commons.wikimedia.org/wiki/File:Tabaquillo_(Polylepis_australis),_Pampa_de_Achala,_Córdoba,_Argentina.jpg" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> — CC BY 3.0.</li>
        <li>Hojas: Cyril Thomas (Cyrillic) — <a href="https://commons.wikimedia.org/wiki/File:Polylepis_australis_leaves_at_Dundee_Botanic_Garden.jpg" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> — CC BY-SA 3.0.</li>
        <li>Tronco y corteza: Cyril Thomas (Cyrillic) — <a href="https://commons.wikimedia.org/wiki/File:Polylepis_australis_trunk_at_Dundee_Botanic_Garden.jpg" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> — CC BY-SA 3.0.</li>
      </ul>
      <p class="editorial-note">Las fotografías de hojas y corteza corresponden a ejemplares cultivados en el Jardín Botánico de Dundee, Escocia.</p>
      <p class="editorial-note">
        <a href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noopener noreferrer">Consultar licencia CC BY 3.0</a> ·
        <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener noreferrer">Consultar licencia CC BY-SA 3.0</a>.
      </p>
    </section>
    ` : ''}
  ${p.id === 'peperina' ? `
    <section class="detail-section">
      <h3>Créditos fotográficos</h3>
      <ul class="source-list">
        <li>Planta joven de peperina: Jorssa — <a href="https://commons.wikimedia.org/wiki/File:Planta_peperina.jpg" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> — CC BY-SA 3.0.</li>
      </ul>
      <p class="editorial-note">
        <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener noreferrer">Consultar licencia CC BY-SA 3.0</a>.
      </p>
    </section>
    ` : ''}
   ${p.id === 'mistol' ? `
    <section class="detail-section">
      <h3>Créditos fotográficos</h3>
      <ul class="source-list">
        <li>Rama con frutos: Étienne Lacroix-Carignan — <a href="https://commons.wikimedia.org/wiki/File:Sarcomphalus_mistol.jpg" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> — CC0 1.0.</li>
        <li>Ramas y hojas: TraviataTheiler — <a href="https://commons.wikimedia.org/wiki/File:Ejemplar_de_Mistol_observado_en_el_Parque_Nacional_Copo.jpg" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> — CC BY-SA 4.0.</li>
        <li>Frutos de algarrobo y mistol: Eldani123 — <a href="https://commons.wikimedia.org/wiki/File:Algarroba_y_mistol.jpg" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> — CC BY-SA 4.0.</li>
      </ul>
      <p class="editorial-note">
        <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">Consultar licencia CC BY-SA 4.0</a> ·
        <a href="https://creativecommons.org/publicdomain/zero/1.0/" target="_blank" rel="noopener noreferrer">Consultar CC0 1.0</a>.
      </p>
    </section>
    ` : ''} ${p.id === 'algarrobo-blanco' ? `
    
    <section class="detail-section">
      <h3>Créditos fotográficos</h3>
      <ul class="source-list">
        <li>Árbol (porte): Milena Calvi — <a href="https://commons.wikimedia.org/wiki/File:Neltuma_alba_(Griseb.)_C.E.Hughes_%26_G.P.Lewis_-_Porte.jpg" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a>.</li>
        <li>Hojas: Milena Calvi — <a href="https://commons.wikimedia.org/wiki/File:Neltuma_alba_(Griseb.)_C.E.Hughes_%26_G.P.Lewis_-_Hoja.jpg" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a>.</li>
        <li>Flores: Milena Calvi — <a href="https://commons.wikimedia.org/wiki/File:Neltuma_alba_(Griseb.)_C.E.Hughes_%26_G.P.Lewis_-_Flor.jpg" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a>.</li>
        <li>Frutos: Milena Calvi — <a href="https://commons.wikimedia.org/wiki/File:Neltuma_alba_(Griseb.)_C.E.Hughes_%26_G.P.LewIS_-_Fruto_(foto_2).jpg" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a>.</li>
        <li>Corteza: Milena Calvi — <a href="https://commons.wikimedia.org/wiki/File:Neltuma_alba_(Griseb.)_C.E.Hughes_%26_G.P.Lewis_-_Corteza.jpg" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a>.</li>
        <li>Rama: Rebeca Quetglas — <a href="https://commons.wikimedia.org/wiki/File:Neltuma_alba.jpg" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a>.</li>
      </ul>
      <p class="editorial-note">
        Fotografías de Milena Calvi: licencia CC BY-SA 4.0.
        Fotografía de Rebeca Quetglas: licencia CC0 1.0.
      </p>
      <p class="editorial-note">
        <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">Consultar CC BY-SA 4.0</a> ·
        <a href="https://creativecommons.org/publicdomain/zero/1.0/" target="_blank" rel="noopener noreferrer">Consultar CC0 1.0</a>.
      </p>
    </section>
    ` : ''}
    ${p.id === 'chanar' ? `
    <section class="detail-section">
      <h3>Créditos fotográficos</h3>
      <ul class="source-list">
        <li>Árbol (porte): Milena Calvi — <a href="https://commons.wikimedia.org/wiki/File:Geoffroea_decorticans_(Hook._%26_Arn.)_Burkart_-_Porte.jpg" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a>.</li>
        <li>Hojas: Dypnosis — <a href="https://commons.wikimedia.org/wiki/File:Chañar-hojas.JPG" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a>.</li>
        <li>Flores: Milena Calvi — <a href="https://commons.wikimedia.org/wiki/File:Geoffroea_decorticans_(Hook._%26_Arn.)_Burkart_-_Flor_(foto_1).jpg" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a>.</li>
        <li>Frutos: Milena Calvi — <a href="https://commons.wikimedia.org/wiki/File:Geoffroea_decorticans_(Hook._%26_Arn.)_Burkart_-_Fruto_(foto_1).jpg" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a>.</li>
        <li>Tronco y corteza: Milena Calvi — <a href="https://commons.wikimedia.org/wiki/File:Geoffroea_decorticans_(Hook._%26_Arn.)_Burkart_-_Corteza.jpg" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a>.</li>
      </ul>
      <p class="editorial-note">
        Fotografías de Milena Calvi y Dypnosis: licencia CC BY-SA 4.0.
      </p>
      <p class="editorial-note">
        <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">Consultar licencia CC BY-SA 4.0</a>.
      </p>
    </section>
` : ''}
    <a class="back-link bottom-back" href="#">← Volver al herbario</a>`;
  window.scrollTo({top: 0, behavior: 'smooth'});
}

function routeFromHash() {
  const id = decodeURIComponent(location.hash.slice(1));
  if (!id) {
    renderList();
    return;
  }

  const plant = byId(id);

  if (!plant) {
    renderList();
    return;
  }

  if (quickDetails[plant.id]) {
    renderQuickDetail(plant);
  } else {
    renderDetail(plant);
  }
}

search.addEventListener('input', renderList);
category.addEventListener('change', renderList);
window.addEventListener('hashchange', routeFromHash);
routeFromHash();
