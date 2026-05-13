const navItems = [
  { id: 'fundamentos', label: '1. Fundamentos' },
  { id: 'playground', label: '2. Laboratorio CLI' },
  { id: 'que-son', label: '3. Qué son' },
  { id: 'anatomia', label: '4. Anatomía' },
  { id: 'instalacion', label: '5. Instalación y gestión' },
  { id: 'activacion', label: '6. Activación y carga' },
  { id: 'creacion', label: '7. Crear una skill' },
  { id: 'buenas-practicas', label: '8. Buenas prácticas' },
  { id: 'ecosistema', label: '9. Ecosistema y seguridad' },
  { id: 'laboratorio-final', label: '10. Laboratorio final' },
  { id: 'glosario', label: '11. Glosario' },
]

const courseSections = [
  {
    id: 'que-son',
    label: 'Qué son las Skills',
    intro:
      'La definición correcta importa. Según la documentación oficial, las Skills son capacidades reusables para agentes de IA. No son una función cosmética: agregan conocimiento procedimental, integraciones y flujos de trabajo que el modelo no trae resueltos por defecto.',
    cards: [
      {
        title: 'Modelo mental mínimo',
        body: 'Piénsalo así: una Skill es una unidad portable de especialización. Hace que el agente deje de ser “generalista puro” y pase a operar con instrucciones, ejemplos, assets o scripts para un dominio concreto.',
        list: [
          'Extiende capacidades del agente.',
          'Encapsula conocimiento reusable.',
          'Mejora consistencia en tareas repetidas o frágiles.',
        ],
      },
      {
        title: 'Qué problema resuelven',
        body: 'Si cada vez que quieres hacer algo tienes que volver a explicar el flujo completo, estás desperdiciando contexto y confiando demasiado en memoria probabilística. La Skill fija ese conocimiento donde corresponde.',
        list: [
          'Menos prompts ad hoc repetidos.',
          'Más criterio operativo estable.',
          'Menor improvisación del agente.',
        ],
      },
      {
        title: 'Qué NO son',
        body: 'No son un “plugin mágico” que arregla cualquier cosa. Tampoco reemplazan fundamentos, arquitectura o pensamiento crítico. Si la Skill está mal diseñada, solo automatiza confusión.',
        list: [
          'No reemplaza entender el dominio.',
          'No reemplaza validación humana.',
          'No convierte mal proceso en buen proceso.',
        ],
      },
    ],
    diagram: {
      title: 'Modelo mental de una Skill',
      nodes: [
        ['Usuario / equipo', 'secondary'],
        ['Agente base', ''],
        ['Skill activada', 'secondary'],
        ['Flujo, scripts y referencias', ''],
      ],
      arrows: ['intención', 'trigger', 'ejecución especializada'],
    },
    code: {
      title: 'Definición oficial resumida',
      file: 'SKILL.md',
      content: `---
name: mi-skill
description: Qué hace la skill y cuándo debe usarse
---

# Mi Skill

Instrucciones para que el agente ejecute una tarea especializada de forma consistente.`,
    },
  },
  {
    id: 'anatomia',
    label: 'Anatomía de una Skill',
    intro:
      'Aquí está una de las ideas más valiosas del material oficial: las Skills siguen disclosure progresivo. La metadata siempre está disponible; el cuerpo de SKILL.md se carga cuando dispara; los recursos extra se leen solo si hacen falta.',
    cards: [
      {
        title: 'SKILL.md obligatorio',
        body: 'Toda Skill necesita un archivo SKILL.md. Ahí viven el frontmatter YAML y las instrucciones principales. Si esto está mal escrito, el sistema dispara mal o no dispara.',
        list: [
          'name: nombre estable y claro.',
          'description: qué hace y cuándo usarla.',
          'body: flujo real, no marketing.',
        ],
      },
      {
        title: 'Recursos opcionales',
        body: 'La documentación de creación de skills recomienda separar scripts, references y assets. Esto no es capricho: baja costo de contexto y hace que la skill sea mantenible.',
        list: [
          'scripts/: automatización determinística.',
          'references/: documentación a cargar bajo demanda.',
          'assets/: plantillas o archivos para salida.',
        ],
      },
      {
        title: 'Principio de carga',
        body: 'Primero entra metadata, después instrucciones, y recién después referencias detalladas si el agente las necesita. Ese diseño protege la ventana de contexto, que es un recurso FINITO.',
        list: [
          'Siempre en contexto: name + description.',
          'Bajo trigger: cuerpo de SKILL.md.',
          'Bajo demanda: recursos empaquetados.',
        ],
      },
    ],
    compare: {
      title: 'Buen diseño vs diseño torpe',
      rows: [
        ['Frontmatter', 'claro y activable', 'ambiguo o decorativo'],
        ['SKILL.md', 'flujo corto y accionable', 'ensayo largo difícil de usar'],
        ['Detalles', 'migrados a references/scripts', 'mezclados en el mismo archivo'],
      ],
    },
    code: {
      title: 'Estructura recomendada',
      file: 'tree.txt',
      content: `mi-skill/
├── SKILL.md
├── agents/
│   └── openai.yaml
├── scripts/
│   └── ayudante.py
├── references/
│   └── api_docs.md
└── assets/
    └── template.md`,
    },
  },
  {
    id: 'instalacion',
    label: 'Instalación y gestión con CLI',
    intro:
      'La CLI oficial `skills` es la superficie operativa del ecosistema. Instala, lista, busca, actualiza, remueve e inicializa skills. Si no entiendes esto, te quedas en teoría y no llegas a operación real.',
    cards: [
      {
        title: 'Instalación base',
        body: 'La documentación oficial muestra `npx skills add` como entrypoint principal. Se puede instalar desde owner/repo, URL completa, ruta local e incluso path directo a una skill.',
        list: [
          '`npx skills add vercel-labs/agent-skills`',
          '`npx skills add https://github.com/vercel-labs/agent-skills`',
          '`npx skills add ./mis-skills-locales`',
        ],
      },
      {
        title: 'Alcance de instalación',
        body: 'Hay instalación por proyecto y global. La diferencia no es menor: proyecto favorece compartir con el equipo; global favorece disponibilidad personal en muchos repos.',
        list: [
          'Project: queda en el repo/agente del proyecto.',
          'Global: queda en tu directorio de usuario.',
          'Elige según colaboración frente a conveniencia.',
        ],
      },
      {
        title: 'Operaciones clave',
        body: 'La README oficial documenta otros comandos importantes: list, find, update, remove e init. Es decir: el sistema no es solo “instalar una vez y olvidarse”.',
        list: [
          '`npx skills list`',
          '`npx skills find react`',
          '`npx skills update` / `remove` / `init`',
        ],
      },
    ],
    protocol: {
      title: 'Recorrido operativo mínimo',
      steps: [
        'Buscar o listar skills disponibles.',
        'Instalar desde una fuente válida.',
        'Elegir alcance y agentes destino si corresponde.',
        'Verificar que el agente la detecte y la use cuando aplica.',
      ],
    },
    code: {
      title: 'Comandos útiles de la CLI',
      file: 'cli.sh',
      content: `# listar skills de un repo sin instalar
npx skills add vercel-labs/agent-skills --list

# instalar skills concretas
npx skills add vercel-labs/agent-skills --skill frontend-design --skill skill-creator

# listar lo instalado
npx skills list

# buscar por keyword
npx skills find testing

# inicializar una skill nueva
npx skills init my-skill`,
    },
  },
  {
    id: 'activacion',
    label: 'Activación, triggers y carga de contexto',
    intro:
      'Este punto es FUNDAMENTAL. La documentación de creación de skills explica que Codex y otros agentes leen el frontmatter para decidir cuándo una skill debe activarse. O sea: la descripción NO es un adorno literario. Es parte del mecanismo.',
    cards: [
      {
        title: 'Qué dispara una skill',
        body: 'El sistema usa el `name` y sobre todo la `description` para inferir cuándo esa capacidad aplica. Si describís mal la skill, el agente no la carga cuando hace falta o la carga cuando no debería.',
        list: [
          'Describí qué hace.',
          'Describí cuándo debe usarse.',
          'No uses slogans vacíos.',
        ],
      },
      {
        title: 'Divulgación progresiva',
        body: 'La guía oficial insiste en minimizar el exceso de contexto. Primero metadata. Después cuerpo de la skill si hay disparo. Después referencias solo si suman valor real.',
        list: [
          'Protege la ventana de contexto.',
          'Mejora precisión operativa.',
          'Evita meter documentación entera siempre.',
        ],
      },
      {
        title: 'Costo de ambigüedad',
        body: 'Una description pobre genera activación pobre. Esto después se vive como “el agente no entiende nada”, cuando en realidad el problema es de diseño de skill. Y SÍ, eso hay que decirlo así de claro.',
        list: [
          'Ambigüedad => disparo inconsistente.',
          'Verborragia => costo sin señal.',
          'Precisión => mejor matching.',
        ],
      },
    ],
    compare: {
      title: 'Descripción buena vs floja',
      rows: [
        ['Buena', '“Usar al crear issues de GitHub con validaciones previas”', 'dice acción y contexto'],
        ['Floja', '“Útil para productividad y flujo”', 'no dispara nada útil'],
      ],
    },
    code: {
      title: 'Frontmatter con disparador claro',
      file: 'SKILL.md',
      content: `---
name: issue-creation
description: Crear issues de GitHub con validaciones previas. Usar al crear bugs, pedidos de funcionalidad o ítems de backlog.
---`,
    },
  },
  {
    id: 'creacion',
    label: 'Cómo crear una Skill útil',
    intro:
      'La documentación de skill creation no propone “escribir cualquier markdown y listo”. Propone proceso: entender ejemplos concretos, planear contenido reusable, inicializar, editar, validar e iterar. Eso es ingeniería de producto, no chamuyo.',
    cards: [
      {
        title: 'Partí del problema',
        body: 'No empieces por el nombre bonito. Empezá por la tarea repetida, frágil o especializada que hoy consume contexto y produce resultados inconsistentes.',
        list: [
          '¿Qué tarea duele repetir?',
          '¿Qué parte debe volverse determinista?',
          '¿Qué debería vivir en script y qué en docs?',
        ],
      },
      {
        title: 'Elegir el grado de libertad',
        body: 'La guía de OpenAI para skill-creator explica que algunas tareas necesitan textos de alto nivel y otras necesitan scripts o guardrails muy concretos. No todo debe resolverse con prosa.',
        list: [
          'Alta libertad: heurísticas y criterio.',
          'Media: pseudocódigo o patrones.',
          'Baja: script exacto para operación frágil.',
        ],
      },
      {
        title: 'Mantenela corta',
        body: 'La recomendación explícita es mantener SKILL.md debajo de ~500 líneas y mover detalle a references. Esto es DISEÑO de contexto. Si metés todo en un solo archivo, degradás la herramienta.',
        list: [
          'SKILL.md esencial.',
          'Detalles extensos en references.',
          'Automatización repetida en scripts.',
        ],
      },
    ],
    protocol: {
      title: 'Proceso sugerido',
      steps: [
        'Identificar el flujo o problema a encapsular.',
        'Diseñar frontmatter y estructura mínima.',
        'Separar instrucciones, referencias, scripts y assets.',
        'Validar, probar con casos reales e iterar.',
      ],
    },
    code: {
      title: 'Borrador de una skill nueva',
      file: 'skills/my-skill/SKILL.md',
      content: `---
name: changelog-generator
description: Generar notas de versión desde el historial de git. Usar al preparar un resumen de versión o un registro de cambios listo para PR.
---

# Generador de notas de versión

## Cuándo usarla

Usa esta skill cuando la persona necesite notas de versión desde commits, tags o pull requests mergeados.

## Flujo

1. Reunir el rango de commits.
2. Agrupar cambios por categoría.
3. Destacar primero los cambios incompatibles.
4. Entregar el registro final en el formato del proyecto.`,
    },
  },
  {
    id: 'buenas-practicas',
    label: 'Buenas prácticas de diseño',
    intro:
      'Aquí está la diferencia entre una skill que ayuda de verdad y una que molesta. Una buena skill reduce carga cognitiva, mejora predictibilidad y deja claro qué decisiones quedan en manos del agente y cuáles del humano.',
    cards: [
      {
        title: 'Empezá por la respuesta',
        body: 'El principio también aplica a las skills: primero acción, después contexto. Si la instrucción útil está escondida en el párrafo 14, hiciste perder tiempo y señal.',
        list: [
          'Primero flujo feliz.',
          'Después casos límite.',
          'Después referencias detalladas.',
        ],
      },
      {
        title: 'Reconocimiento antes que memoria',
        body: 'Tablas, checklists, comandos y templates ayudan más que prosa vaga. El agente necesita reconocer qué hacer, no adivinar la intención del autor.',
        list: [
          'Checklists mejor que párrafos densos.',
          'Ejemplos cortos mejor que explicación abstracta.',
          'Formatos estables mejor que texto libre.',
        ],
      },
      {
        title: 'No dupliques conocimiento',
        body: 'La guía oficial es explícita: si algo vive en SKILL.md, no lo dupliques en references sin necesidad. La duplicación vuelve borrosa la fuente de verdad.',
        list: [
          'Una idea, un lugar canónico.',
          'Detalle fuera del cuerpo principal.',
          'Menos mantenimiento, más claridad.',
        ],
      },
    ],
    compare: {
      title: 'Patrones a evitar',
      rows: [
        ['Error', 'Por qué rompe', 'Alternativa'],
        ['README dentro de la skill', 'agrega ruido ajeno al agente', 'solo SKILL.md + recursos necesarios'],
        ['Historia completa del proyecto', 'infla contexto', 'mantener solo el flujo reusable'],
        ['Texto vago tipo “be helpful”', 'cero operatividad', 'pasos, criterios y outputs concretos'],
      ],
    },
    code: {
      title: 'Checklist de revisión',
      file: 'review.md',
      content: `- [ ] La description dice qué hace y cuándo usarla
- [ ] El flujo feliz aparece primero
- [ ] Los detalles extensos viven en references
- [ ] Las tareas frágiles usan scripts
- [ ] No hay archivos auxiliares innecesarios
- [ ] La skill fue probada con un caso real`,
    },
  },
  {
    id: 'ecosistema',
    label: 'Ecosistema, soporte y seguridad',
    intro:
      'Skills no es solo un archivo local: hay CLI, directorio, ranking, colecciones oficiales y auditorías. Pero tampoco te confundas: que exista un ecosistema abierto NO significa que puedas instalar cualquier cosa a ciegas.',
    cards: [
      {
        title: 'skills.sh como directorio',
        body: 'La documentación oficial presenta skills.sh como lugar para descubrir skills y ver popularidad/instalaciones. También existe la categoría “Official”, donde publican skills los propios creadores de la tecnología.',
        list: [
          'Directorio público para discovery.',
          'Ranking basado en telemetría anónima.',
          'Colecciones oficiales por vendor.',
        ],
      },
      {
        title: 'Telemetría',
        body: 'La CLI documenta que recolecta telemetría anónima por defecto para ranking. También documenta cómo desactivarla con `DISABLE_TELEMETRY=1`.',
        list: [
          'Incluye skill name, files y timestamp.',
          'No indica datos personales según docs.',
          'Puede desactivarse por env var.',
        ],
      },
      {
        title: 'Seguridad',
        body: 'La propia documentación avisa que, aunque haya auditorías, no garantizan la calidad o seguridad de cada skill. Traducción: SIEMPRE revisá antes de instalar y usar.',
        list: [
          'Prefiere fuentes oficiales o conocidas.',
          'Inspeccioná contenido antes de confiar.',
          'Usa juicio técnico, no fe.',
        ],
      },
    ],
    protocol: {
      title: 'Regla sana de adopción',
      steps: [
        'Descubrir en skills.sh o repos confiables.',
        'Revisar SKILL.md, scripts y references.',
        'Instalar con el alcance correcto.',
        'Validar comportamiento en un repo de prueba antes de abrirlo a todo el equipo.',
      ],
    },
    code: {
      title: 'Variables de entorno relevantes',
      file: '.env.example',
      content: `# mostrar skills internas al listar/instalar
INSTALL_INTERNAL_SKILLS=1

# desactivar telemetría anónima
DISABLE_TELEMETRY=1
# o alternativamente
DO_NOT_TRACK=1`,
    },
  },
]

const playgroundCases = {
  add: {
    title: 'Instalar una colección',
    description: 'Entrada mínima para empezar a usar skills en un agente.',
    request: `npx skills add vercel-labs/agent-skills`,
    response: `Resultado esperado:
- descarga la fuente
- detecta skills disponibles
- configura la instalación para el/los agentes elegidos
- deja la skill disponible para uso`,
  },
  list: {
    title: 'Listar o descubrir',
    description: 'Ver qué hay disponible antes de instalar a ciegas.',
    request: `# listar skills de un repo
npx skills add vercel-labs/agent-skills --list

# listar lo ya instalado
npx skills list`,
    response: `Resultado esperado:
- catálogo de skills publicadas por la fuente
- skills instaladas por agente y alcance
- mejor criterio para decidir qué sumar`,
  },
  init: {
    title: 'Inicializar una skill nueva',
    description: 'Crear la base de una skill propia para el equipo.',
    request: `npx skills init my-skill`,
    response: `Resultado esperado:
- estructura base con SKILL.md
- punto de partida para definir frontmatter e instrucciones
- luego toca editar, validar y probar con casos reales`,
  },
}

const glossaryItems = [
  {
    title: 'Skill',
    body: 'Capacidad reusable para un agente. Empaqueta instrucciones, conocimiento o recursos orientados a una tarea.',
  },
  {
    title: 'SKILL.md',
    body: 'Archivo obligatorio que contiene frontmatter YAML e instrucciones principales de la skill.',
  },
  {
    title: 'Frontmatter',
    body: 'Metadata inicial, especialmente `name` y `description`, que ayuda a decidir cuándo la skill debe activarse.',
  },
  {
    title: 'Disparador (trigger)',
    body: 'Condición o matching por el cual el agente decide que una skill aplica a la tarea actual.',
  },
  {
    title: 'Divulgación progresiva',
    body: 'Estrategia de carga por capas: metadata siempre, instrucciones cuando activa y referencias bajo demanda.',
  },
  {
    title: 'Recursos empaquetados',
    body: 'Archivos opcionales como scripts, references y assets que acompañan la skill.',
  },
]

const sources = [
  {
    title: 'Skills Documentation — Overview',
    url: 'https://www.skills.sh/docs',
    note: 'Definición general de skills, descubrimiento, badge y nota de seguridad.',
  },
  {
    title: 'Skills Documentation — CLI',
    url: 'https://www.skills.sh/docs/cli',
    note: 'Instalación con `npx`, uso básico y telemetría.',
  },
  {
    title: 'vercel-labs/skills README',
    url: 'https://github.com/vercel-labs/skills/blob/main/README.md',
    note: 'Opciones de CLI, alcances, comandos, estructura de skills y variables de entorno.',
  },
  {
    title: 'openai/skills — skill-creator',
    url: 'https://skills.sh/openai/skills/skill-creator',
    note: 'Anatomía de una skill, progressive disclosure y criterios de diseño.',
  },
  {
    title: 'vercel-labs/agent-skills README',
    url: 'https://github.com/vercel-labs/agent-skills',
    note: 'Uso práctico: una vez instaladas, las skills quedan disponibles cuando la tarea es relevante.',
  },
  {
    title: 'Vercel Changelog — Introducing skills',
    url: 'https://vercel.com/changelog/introducing-skills-the-open-agent-skills-ecosystem',
    note: 'Contexto del ecosistema abierto y skills.sh como directorio y ranking.',
  },
]

function createCodeCard(code) {
  return `
    <article class="code-card">
      <div class="code-header">
        <div>
          <strong>${code.title}</strong>
          <span>${code.file}</span>
        </div>
        <button class="copy-button" data-copy="${encodeURIComponent(code.content)}">Copiar</button>
      </div>
      <pre><code>${escapeHtml(code.content)}</code></pre>
    </article>
  `
}

function createCompareTable(compare) {
  return `
    <article class="compare-card">
      <h3>${compare.title}</h3>
      <table class="table">
        <tbody>
          ${compare.rows
            .map((row, index) => {
              if (index === 0 && row.length === 3) {
                return `<tr>${row.map((cell) => `<th>${cell}</th>`).join('')}</tr>`
              }
              return `<tr>${row.map((cell) => `<td>${cell}</td>`).join('')}</tr>`
            })
            .join('')}
        </tbody>
      </table>
    </article>
  `
}

function createProtocolCard(protocol) {
  return `
    <article class="protocol-card">
      <h3>${protocol.title}</h3>
      <div class="protocol-rail">
        ${protocol.steps
          .map(
            (step, index) => `
              <div class="protocol-step">
                <div class="protocol-step-index">${index + 1}</div>
                <div>${step}</div>
              </div>
            `,
          )
          .join('')}
      </div>
    </article>
  `
}

function createDiagram(diagram) {
  return `
    <article class="diagram-card">
      <h3>${diagram.title}</h3>
      <div class="diagram">
        ${diagram.nodes
          .map(
            ([label, variant], index) => `
              <div class="diagram-node ${variant}">${label}</div>
              ${index < diagram.arrows.length ? `<span class="diagram-arrow">→ ${diagram.arrows[index]}</span>` : ''}
            `,
          )
          .join('')}
      </div>
    </article>
  `
}

function renderNav() {
  const nav = document.querySelector('#nav-list')
  nav.innerHTML = navItems
    .map((item) => `<li><a href="#${item.id}">${item.label}</a></li>`)
    .join('')
}

function renderIntro() {
  const root = document.querySelector('#fundamentos')
  root.innerHTML = `
    <div class="grid-2">
      <article class="card">
        <span class="card-label">Punto de partida</span>
        <h3>Qué debes llevarte</h3>
        <ul class="bullet-list">
          <li>Qué es una Skill y por qué existe.</li>
          <li>Cómo está construida y cómo carga contexto.</li>
          <li>Cómo instalar, descubrir y gestionar skills con la CLI.</li>
          <li>Cómo diseñar una skill que NO sea ruido tokenizado.</li>
        </ul>
      </article>
      <article class="card">
        <span class="card-label">Advertencia sana</span>
        <h3>No confundas automatización con criterio</h3>
        <p>
          Las skills sirven cuando encapsulan conocimiento reusable de forma clara. Si intentás
          usar una skill para esconder falta de fundamentos, solo vas a escalar malos resultados.
        </p>
        <div class="callout warning">
          Diseñar una Skill mala es como escribir una API sin contrato: parece que acelera, hasta
          que todo se rompe y nadie entiende por qué.
        </div>
      </article>
    </div>
  `
}

function renderPlayground() {
  const root = document.querySelector('#playground')
  const tabs = Object.entries(playgroundCases)
    .map(
      ([key, value], index) =>
        `<button class="playground-tab ${index === 0 ? 'active' : ''}" data-case="${key}">${value.title}</button>`,
    )
    .join('')

  root.innerHTML = `
    <h2 class="section-title">Laboratorio CLI</h2>
    <p class="section-intro">
      En vez de hablar en abstracto, mira la superficie real de uso. Cambia entre casos para ver
      el tipo de comandos y resultados esperados en el flujo de trabajo con Skills.
    </p>
    <div class="playground-panel">
      <div class="playground-tabs">${tabs}</div>
      <div class="grid-2">
        ${createCodeCard({ title: 'Comando', file: 'terminal', content: playgroundCases.add.request })}
        ${createCodeCard({ title: 'Qué esperar', file: 'resultado', content: playgroundCases.add.response })}
      </div>
    </div>
  `

  const panel = root.querySelector('.playground-panel')
  const buttons = [...root.querySelectorAll('.playground-tab')]

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      buttons.forEach((node) => node.classList.remove('active'))
      button.classList.add('active')
      const selected = playgroundCases[button.dataset.case]
      panel.querySelector('.grid-2').innerHTML = `
        ${createCodeCard({ title: 'Comando', file: 'terminal', content: selected.request })}
        ${createCodeCard({ title: 'Qué esperar', file: 'resultado', content: selected.response })}
      `
      bindCopyButtons(panel)
    })
  })

  bindCopyButtons(root)
}

function renderCourseSections() {
  const root = document.querySelector('#course-sections')
  root.innerHTML = courseSections
    .map(
      (section) => `
        <section id="${section.id}" class="section">
          <h2 class="section-title">${section.label}</h2>
          <p class="section-intro">${section.intro}</p>
          <div class="grid-3">
            ${section.cards
              .map(
                (card) => `
                  <article class="card">
                    <span class="card-label">Idea clave</span>
                    <h3>${card.title}</h3>
                    <p>${card.body}</p>
                    <ul class="bullet-list">
                      ${card.list.map((item) => `<li>${item}</li>`).join('')}
                    </ul>
                  </article>
                `,
              )
              .join('')}
          </div>
          <div class="section ${section.diagram ? 'diagram-grid' : 'grid-2'}">
            ${section.diagram ? createDiagram(section.diagram) : ''}
            ${section.compare ? createCompareTable(section.compare) : ''}
            ${section.protocol ? createProtocolCard(section.protocol) : ''}
          </div>
          <div class="section">
            ${createCodeCard(section.code)}
          </div>
        </section>
      `,
    )
    .join('')

  bindCopyButtons(root)
}

function renderFinalLab() {
  const root = document.querySelector('#laboratorio-final')
  root.innerHTML = `
    <h2 class="section-title">Laboratorio final</h2>
    <p class="section-intro">
      La meta del laboratorio NO es “escribir markdown”. La meta es diseñar una Skill real para tu
      equipo, con un problema concreto, disparador claro y recursos bien separados.
    </p>
    <div class="lab-grid">
      <article class="lab-card">
        <h3>Desafío</h3>
        <p>Diseñá una skill propia para una tarea repetida de tu flujo de trabajo.</p>
        <ul class="check-list">
          <li>Elige una tarea frecuente o frágil.</li>
          <li>Definí qué parte es instrucción y qué parte merece script.</li>
          <li>Escribí <code>name</code> y <code>description</code> con disparador explícito.</li>
          <li>Mueve documentación extensa a <code>references/</code>.</li>
        </ul>
      </article>
      <article class="lab-card">
        <h3>Criterios de aprobación</h3>
        <ul class="check-list">
          <li>La skill se entiende en menos de un minuto.</li>
          <li>El agente sabría CUÁNDO usarla, no solo qué contiene.</li>
          <li>No hay contexto duplicado sin motivo.</li>
          <li>El flujo feliz y los límites están claros.</li>
        </ul>
        <div class="callout success">
          Si una persona de tu equipo no puede explicar la skill en dos frases, todavía necesita trabajo.
        </div>
      </article>
    </div>
    <div class="section sources-card">
      <h3>Fuentes verificadas para este curso</h3>
      <ul class="sources-list">
        ${sources
          .map(
            (source) => `<li><a href="${source.url}" target="_blank" rel="noreferrer">${source.title}</a> — ${source.note}</li>`,
          )
          .join('')}
      </ul>
    </div>
  `
}

function renderGlossary() {
  const root = document.querySelector('#glosario')
  root.innerHTML = `
    <h2 class="section-title">Glosario</h2>
    <p class="section-intro">Términos que debes dominar para hablar de Skills con precisión.</p>
    <div class="glossary-grid">
      ${glossaryItems
        .map(
          (item) => `
            <article class="glossary-card">
              <h3>${item.title}</h3>
              <p>${item.body}</p>
            </article>
          `,
        )
        .join('')}
    </div>
  `
}

function bindCopyButtons(scope = document) {
  scope.querySelectorAll('.copy-button').forEach((button) => {
    button.addEventListener('click', async () => {
      const text = decodeURIComponent(button.dataset.copy)
      await navigator.clipboard.writeText(text)
      const previous = button.textContent
      button.textContent = 'Copiado'
      setTimeout(() => {
        button.textContent = previous
      }, 1200)
    })
  })
}

function escapeHtml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

renderNav()
renderIntro()
renderPlayground()
renderCourseSections()
renderFinalLab()
renderGlossary()
