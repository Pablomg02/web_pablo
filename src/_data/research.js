// Structured source for the /research/ and /es/research/ pages, rendered by
// src/_includes/pages/research.njk.
//
// Text that changes with the language is an object keyed by language
// ({ en, es }) read through the `localize` filter. A publication's `title`
// stays a plain string on purpose: it is the title the work was published
// under, so the Spanish page cites it as is rather than inventing a new one.
//
// `body` entries hold inline HTML (<strong>, <a>) and are printed with `| safe`.
// `venue` is the publication line under the title; `body` is the description,
// folded until the reader opens the entry; `links` is the Paper / DOI row at
// its foot, always in view; `summary` is the one-liner that llms.txt prints
// (English only, like llms.txt), kept here so the machine-readable index
// cannot drift from the page. Newest first — the template does not sort.
const paper = { en: "Paper", es: "Artículo" };

module.exports = {
  title: { en: "Research", es: "Investigación" },
  orcid: {
    id: "0009-0002-9817-0368",
    url: "https://orcid.org/0009-0002-9817-0368",
  },
  lead: {
    en: "This is my public research work so far. My current work is in <strong>reinforcement learning under partial observability</strong>: belief states, <strong>world modelling</strong>, and <strong>meta-learning</strong>, oriented towards multi-agent systems and embodied AI. Some of it should become public soon.",
    es: "Este es mi trabajo de investigación público hasta ahora. Actualmente trabajo en <strong>aprendizaje por refuerzo bajo observabilidad parcial</strong>: estados de creencia, <strong>modelos del mundo</strong> y <strong>metaaprendizaje</strong>, orientado a sistemas multiagente y a la IA corporeizada. Parte de ello debería hacerse público pronto.",
  },
  publications: [
    {
      title:
        "Community RL on Consumer GPUs: Methods, Scaling, and When It Pays Off. A Simulation Study",
      venue: {
        en: "January 2027 — Preprint, Zenodo",
        es: "Enero de 2027, preprint en Zenodo",
      },
      summary:
        "Simulation study of how a community could train a reasoning model with GRPO on the consumer GPUs its members already own: what to exchange over home connections, how many cards match an H100, and when pooling beats renting. Preliminary work in simulation; the next steps are to build the system and evaluate it with real training runs.",
      body: {
        en: [
          "Could a community train a reasoning model with the GPUs its members already have at home? If the model is <strong>split across several computers</strong>, it runs very slowly, because every inference has to pass through all of them over the internet. Reinforcement learning allows something else: if the <strong>whole model fits in each computer</strong>, each one can run its own inference and train on its own experience, and what has to be sent to the others shrinks enormously.",
          "The idea is meant for situations where <strong>collecting experience is slow or expensive</strong>, either because inference is long, as in reasoning, or because it depends on a slow simulator, as in robotics. There, the computers spend more time computing than sending, and sharing the work starts to pay off.",
          "The preprint compares, in simulation, <strong>seven ways of sharing the learning</strong> across 108 conditions. Averaging gradients compressed to 4 bits is a good starting point: no other scheme that uses only consumer GPUs has a general advantage over it. When little data has to be sent, about 5.5 RTX 4090s match one H100.",
          "This is <strong>preliminary work</strong> on the idea, done in simulation and with a first test on a small language model. The next steps are to build the system, evaluate it with real training runs, and make the experiments more rigorous to check that the results hold.",
        ],
        es: [
          "¿Podría una comunidad entrenar un modelo razonador con las GPUs que su gente ya tiene en casa? Si el modelo se <strong>reparte entre varios ordenadores</strong>, va muy lento, porque cada inferencia tiene que pasar por todos ellos a través de internet. El aprendizaje por refuerzo permite otra cosa: si el <strong>modelo entero cabe en cada ordenador</strong>, cada uno puede hacer su propia inferencia y entrenar con su propia experiencia, y lo que hay que enviar a los demás se reduce muchísimo.",
          "La idea está pensada para situaciones en las que <strong>conseguir experiencia es lento o caro</strong>, ya sea porque la inferencia es larga, como en los procesos de razonamiento, o porque depende de un simulador lento, como en robótica. Ahí los ordenadores pasan más tiempo calculando que enviando, y repartir el trabajo empieza a compensar.",
          "El preprint compara, en simulación, <strong>siete formas de compartir el aprendizaje</strong> en 108 situaciones. Promediar gradientes comprimidos a 4 bits es un buen punto de partida: ningún otro método que use solo GPUs domésticas tiene una ventaja general sobre él. Cuando hay que enviar pocos datos, unas 5,5 RTX 4090 igualan a una H100.",
          "Es un <strong>trabajo preliminar</strong> sobre esta idea, hecho en simulación y con una primera prueba en un modelo de lenguaje pequeño. Los siguientes pasos son construir el sistema, evaluarlo con entrenamientos reales y hacer experimentos más rigurosos para comprobar que los resultados se mantienen.",
        ],
      },
      links: [
        { label: paper, url: "https://pablomg02.github.io/community-rl/paper.pdf" },
        { label: "DOI", url: "https://doi.org/10.5281/zenodo.25874086" },
        {
          label: { en: "Interactive site", es: "Página interactiva" },
          url: "https://pablomg02.github.io/community-rl/",
        },
        { label: "GitHub", url: "https://github.com/Pablomg02/community-rl" },
      ],
    },
    {
      title:
        "Multi-Agent Reinforcement Learning for Drone-Based Search and Rescue Missions",
      venue: {
        en: "Master's Thesis - MSc in Industrial Mathematics",
        es: "Trabajo Fin de Máster - Máster en Matemática Industrial",
      },
      summary:
        "Multi-agent reinforcement learning architectures for drone search and rescue, analysing stability, convergence and genuine collaboration. Complete, not yet published.",
      body: {
        en: [
          "My Master's thesis studies different <strong>multi-agent AI architectures based on reinforcement learning</strong>, with particular attention to their stability, convergence behaviour, and collaborative dynamics. The work evaluates these architectures across environments of increasing complexity, designed to resemble search and rescue missions where teams of drones must locate one or more targets in novel scenarios.",
          "The goal is to identify an AI architecture that, with the necessary real-world adaptations, could eventually be deployed beyond simplified environments and inputs. A central part of the work is to distinguish genuine <strong>collaboration and generalisation</strong> from the mere memorisation of patterns, while analysing what each architecture reveals about learning, coordination, and robustness.",
          "The thesis is now complete, and I will share it here soon.",
        ],
        es: [
          "Mi Trabajo Fin de Máster estudia distintas <strong>arquitecturas de IA multiagente basadas en aprendizaje por refuerzo</strong>, con especial atención a su estabilidad, su comportamiento de convergencia y sus dinámicas de colaboración. El trabajo evalúa estas arquitecturas en entornos de complejidad creciente, diseñados para parecerse a misiones de búsqueda y rescate en las que equipos de drones deben localizar uno o varios objetivos en escenarios nuevos.",
          "El objetivo es identificar una arquitectura de IA que, con las adaptaciones necesarias al mundo real, pudiera llegar a desplegarse más allá de entornos y entradas simplificados. Una parte central del trabajo consiste en distinguir la <strong>colaboración y la generalización</strong> genuinas de la mera memorización de patrones, analizando al mismo tiempo lo que cada arquitectura revela sobre el aprendizaje, la coordinación y la robustez.",
          "El trabajo ya está terminado y lo compartiré aquí pronto.",
        ],
      },
      links: [],
    },
    {
      title:
        "Weakly Supervised Segmentation of Macroalgae Through Gradient Analysis in Convolutional Neural Networks and Segment Anything Model",
      venue: {
        en: "August 2026 — Applied Sciences (MDPI), Vol. 16, Issue 17",
        es: "Agosto de 2026, Applied Sciences (MDPI), vol. 16, n.º 17",
      },
      summary:
        "Weakly supervised macroalgae segmentation, analysing CNN gradients across all intermediate layers to guide SAM2 from image-level labels alone.",
      body: {
        en: [
          "This paper explores a practical way to understand what a convolutional neural network learns when distinguishing between different macroalgae genera. Instead of looking only at the final convolutional layer, as Grad-CAM typically does, we analyse the <strong>gradients across all intermediate layers</strong>, revealing how early spatial details and deeper semantic features complement one another. We then use that information to guide SAM2 in locating and segmenting the algae <strong>from image-level labels alone</strong>.",
          "Beyond this particular application, the work offers an intuitive framework for studying intermediate CNN representations and suggests that using the <strong>full hierarchy</strong> can produce more informative localisations than relying only on the deepest layer, while remaining competitive with established multi-layer methods such as LayerCAM.",
        ],
        es: [
          "Este artículo explora una forma práctica de entender qué aprende una red neuronal convolucional cuando distingue entre distintos géneros de macroalgas. En lugar de fijarnos solo en la última capa convolucional, como suele hacer Grad-CAM, analizamos los <strong>gradientes de todas las capas intermedias</strong>, lo que muestra cómo se complementan los detalles espaciales de las primeras capas y los rasgos semánticos de las más profundas. Después usamos esa información para guiar a SAM2 en la localización y segmentación de las algas <strong>a partir únicamente de etiquetas a nivel de imagen</strong>.",
          "Más allá de esta aplicación concreta, el trabajo ofrece un marco intuitivo para estudiar las representaciones intermedias de una CNN y sugiere que usar <strong>toda la jerarquía</strong> puede dar localizaciones más informativas que basarse solo en la capa más profunda, sin dejar de ser competitivo con métodos multicapa consolidados como LayerCAM.",
        ],
      },
      links: [
        { label: paper, url: "https://www.mdpi.com/2076-3417/16/17/8470" },
        { label: "DOI", url: "https://doi.org/10.3390/app16178470" },
      ],
    },
    {
      title:
        "From Token Lists to Graph Motifs: Weisfeiler-Lehman Analysis of Sparse Autoencoder Features",
      venue: {
        en: "May 2026 — arXiv preprint (cs.AI)",
        es: "Mayo de 2026, preprint en arXiv (cs.AI)",
      },
      summary:
        "Mechanistic interpretability preprint that models each sparse autoencoder feature as a token co-occurrence graph and clusters features from a GPT-2 Small SAE with a Weisfeiler-Lehman-style graph kernel.",
      body: {
        en: [
          "I collaborated on this preprint, a study in <strong>mechanistic interpretability</strong>. Instead of reading a sparse autoencoder (SAE) feature as a list of top tokens, we model it as a <strong>token co-occurrence graph</strong> and compare features with a <strong>Weisfeiler-Lehman-style graph kernel</strong>.",
          "On a GPT-2 Small SAE, the clustering reveals structural families such as punctuation-heavy sequences, language clusters and code-like templates. A token-histogram baseline scores higher overall, so the graph view works as a <strong>complementary lens</strong>, not a replacement.",
        ],
        es: [
          "Colaboré en este preprint, un estudio de <strong>interpretabilidad mecanicista</strong>. En lugar de leer una característica de un autoencoder disperso (SAE) como una lista de tokens, la modelamos como un <strong>grafo de co-ocurrencia de tokens</strong> y comparamos características con un <strong>núcleo de grafos de tipo Weisfeiler-Lehman</strong>.",
          "Sobre un SAE de GPT-2 Small, el agrupamiento revela familias estructurales como secuencias con mucha puntuación, grupos por idioma y plantillas de código. Una línea base de histogramas de tokens puntúa más alto en conjunto, así que la vista en grafos es una <strong>lente complementaria</strong>, no un sustituto.",
        ],
      },
      links: [
        { label: paper, url: "https://arxiv.org/abs/2605.06494" },
      ],
    },
    {
      title:
        "Real-Time Aerodynamic Airfoil Optimisation Using Deep Reinforcement Learning with Proximal Policy Optimisation",
      venue: {
        en: "November 2025 — Aerospace (MDPI), Vol. 12, Issue 11",
        es: "Noviembre de 2025, Aerospace (MDPI), vol. 12, n.º 11",
      },
      summary:
        "Aerospace research applying PPO to real-time airfoil optimisation under geometric constraints.",
      body: {
        en: [
          "This work began as my Bachelor's thesis and eventually developed into a published paper. It applies <strong>deep reinforcement learning</strong> with Proximal Policy Optimisation (PPO) to optimise aerodynamic airfoil profiles in real time within the context of <strong>morphing wings</strong>. The approach learns to satisfy both aerodynamic objectives and complex geometric constraints while maintaining low computational cost and millisecond-level optimisation speed.",
          "The code is available on <a href=\"https://github.com/Pablomg02/DRLFoil\">GitHub</a>. It was written while I was still learning a great deal about software development, and much of it was implemented manually at a time when AI coding tools were far less capable, so the codebase is certainly improvable.",
        ],
        es: [
          "Este trabajo empezó como mi Trabajo Fin de Grado y acabó convirtiéndose en un artículo publicado. Aplica <strong>aprendizaje por refuerzo profundo</strong> con Proximal Policy Optimisation (PPO) para optimizar perfiles aerodinámicos en tiempo real en el contexto de las <strong>alas adaptativas</strong> (<em>morphing wings</em>). El método aprende a cumplir tanto los objetivos aerodinámicos como restricciones geométricas complejas, con un coste computacional bajo y una velocidad de optimización del orden de milisegundos.",
          "El código está disponible en <a href=\"https://github.com/Pablomg02/DRLFoil\">GitHub</a>. Lo escribí cuando todavía estaba aprendiendo mucho sobre desarrollo de software, y buena parte lo implementé a mano en una época en la que las herramientas de programación con IA eran mucho menos capaces, así que el código es, sin duda, mejorable.",
        ],
      },
      links: [
        { label: paper, url: "https://www.mdpi.com/2226-4310/12/11/971" },
        { label: "DOI", url: "https://doi.org/10.3390/aerospace12110971" },
      ],
    },
  ],
};
