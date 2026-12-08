const C = "https://coursera.org/verify/professional-cert/";

const L = {
  pbi: C + "WO9EOR6NKBKP",
  gda: C + "3OV3SK8RZ0GD",
  gai: C + "N1CTVD3NBB3N",
  kobo: "https://ude.my/UC-ba561a46-5417-442b-9417-efdb6f330a5a",
  dr: "https://drive.google.com/file/d/1hhaAkecDe3ccQDHxoDi0dhW2QiXqjvoC/view?usp=sharing",
  fcc: "https://www.freecodecamp.org/certification/fccde1e0082-b8ff-462e-8534-fd9ff84b3794/responsive-web-design-v9",
  qgis: "https://www.coursera.org/account/accomplishments/verify/D7P48O6YWYWU",
  xl: "https://drive.google.com/file/d/1WL1g0GfhoK8BRTc4o8k5ugYBjIfClUZZ/view?usp=sharing",
};

const T = {
  fr: {
    n_about: "À propos",
    n_skills: "Compétences",
    n_exp: "Expérience professionnelle",
    n_work: "Réalisations clés",
    n_certs: "Certifications",
    n_edu: "Formation académique",
    n_contact: "Contact",

    role: "Spécialiste en gestion de l’information, SIG et suivi-évaluation (MEAL)",
    lead: "Je transforme les données de terrain en décisions utiles pour la santé publique, l’action humanitaire et la gouvernance en République démocratique du Congo.",
    cta1: "Me contacter",
    cta2: "Voir mon parcours",
    cta3: "Télécharger mon CV",

    about1:
      "Licencié en informatique, j’accompagne depuis 2021 des projets numériques et des opérations de terrain dans quatre provinces de la RDC. Chez eGov Africa, partenaire national de LM International, je travaille avec les Divisions Provinciales de la Santé (DPS) sur le suivi des consultations prénatales, des naissances, de la vaccination et des données sur les violences basées sur le genre.",

    about2:
      "Mon approche couvre tout le cycle de la donnée : conception des outils de collecte, contrôle qualité, analyse, tableaux de bord et formation des équipes. La confidentialité des informations sensibles sur les femmes et les enfants guide chacune de mes pratiques.",

    facts: [
      ["Basé à", "Goma, Nord-Kivu (RDC)"],
      ["Mobilité", "Nord-Kivu, Sud-Kivu, Ituri, Kinshasa et au-delà"],
      ["Secteurs", "Santé publique, humanitaire, gouvernance"],
      [
        "Langues",
        "Français (maternelle), swahili (bilingue), lingala (courant), anglais (professionnel)",
      ],
    ],

    stats: [
      ["10 000+", "parcelles et bâtis cartographiés sous QGIS"],
      ["100+", "agents et directeurs formés"],
      ["10", "agents encadrés"],
      ["4", "provinces d’intervention"],
    ],

    skillsSub:
      "Des outils maîtrisés sur le terrain et au bureau, de la collecte à la restitution.",

    skills: [
      [
        "Collecte mobile et enquêtes",
        "Conception de formulaires à logique conditionnelle et contraintes de validation, tests, supervision de la collecte, formation des enquêteurs.",
        ["KoboToolbox", "KoboCollect", "XLSForm", "eGov"],
      ],
      [
        "Suivi, évaluation et redevabilité",
        "Suivi d’indicateurs, visites de suivi en formations sanitaires, enquêtes de satisfaction, analyse des retours et rumeurs communautaires.",
        ["MEAL", "Indicateurs", "Redevabilité"],
      ],
      [
        "Qualité des données",
        "Contrôles de complétude et de cohérence, nettoyage, dédoublonnage, consolidation, détection d’anomalies, archivage.",
        ["Validation", "Nettoyage", "Traçabilité"],
      ],
      [
        "Analyse et visualisation",
        "Tableaux de bord interactifs, tableaux croisés, indicateurs et rapports opérationnels pour les décideurs.",
        ["Excel avancé", "Power BI", "Tableau", "Qlik Sense"],
      ],
      [
        "Bases de données et ETL",
        "Modélisation relationnelle, requêtes, intégration de flux de données et audits de cohérence.",
        ["SQL", "MySQL", "BigQuery", "Access"],
      ],
      [
        "SIG et cartographie",
        "Vectorisation, géocodage, délimitation, calcul de superficies et cartographie thématique.",
        ["QGIS", "Géoréférencement"],
      ],
      [
        "Santé et protection",
        "CPN, vaccination, naissances, VBG, appui aux systèmes DPS ; protection des données sensibles.",
        ["DHIS2", "SNIGS", "WASH/PCI (appui numérique)"],
      ],
      [
        "Coordination et formation",
        "Encadrement d’équipe, partenariats avec les institutions et ONG, transfert de compétences, reporting.",
        ["Coordination", "Formation", "Documentation"],
      ],
      [
        "Développement web",
        "Interfaces responsives et applications web, côté front-end comme côté back-end.",
        [
          "HTML",
          "CSS",
          "JavaScript",
          "TypeScript",
          "React",
          "Node.js",
          "Express",
          "MongoDB",
        ],
      ],
      [
        "Python pour l’analyse de données",
        "Exploration, préparation, analyses descriptives et visualisation de jeux de données sous Jupyter Notebook.",
        ["Pandas", "NumPy", "Matplotlib", "Seaborn"],
      ],
    ],

    jobs: [
      {
        when: "2024 – aujourd’hui",
        t: "Chargé des opérations, données humanitaires",
        o: "eGov Africa · Goma et Bukavu, RDC",
        b: [
          "Coordonne les activités opérationnelles et encadre une équipe de 10 agents (recrutement, évaluation, planification).",
          "Collecte et consolide les données des structures sanitaires de Goma et Bukavu avec l’application eGov et KoboCollect.",
          "Numérise les fiches normalisées des DPS avec LM International : consultations prénatales, vaccination, naissances et prise en charge des VBG (volets juridique, psychosocial, médical et réinsertion).",
          "Effectue des visites de suivi dans les formations sanitaires, vérifie la qualité des données et partage les constats avec les équipes ; mène des enquêtes de satisfaction et analyse les retours et rumeurs communautaires.",
          "Produit indicateurs, tableaux de bord et analyses descriptives (Excel, Power BI, Python) ; appuie les initiatives d’enregistrement des naissances et le suivi de données WASH/PCI.",
        ],
        tags: ["KoboToolbox", "XLSForm", "DHIS2", "SNIGS", "Power BI"],
      },
      {
        when: "Fév. 2022 – Janv. 2025",
        t: "Assistant aux opérations, ICT et SIG",
        o: "Verditra SARLU · Ituri, Sud-Kivu, Kongo Central, Nord-Kivu",
        b: [
          "Supervise techniquement le déploiement de solutions de gouvernance électronique et de dématérialisation fiscale pour les régies financières provinciales (DGRNK, DGRPI) et coordonne avec les partenaires.",
          "Collecte sur le terrain les données immobilières servant à l’impôt foncier et à l’impôt sur les revenus locatifs, puis les vérifie et les structure.",
          "Réalise sous QGIS la vectorisation, la délimitation et le calcul de superficie de plus de 10 000 parcelles et bâtis, liés aux identifiants fiscaux et fonciers.",
          "Conçoit des tableaux de bord Power BI, Tableau et Qlik Sense pour suivre les recettes publiques ; contrôle les bases relationnelles et les flux ETL.",
          "Forme plus de 100 agents et directeurs provinciaux ; tient le registre d’inventaire des équipements remis aux partenaires.",
        ],
        tags: ["QGIS", "Power BI", "Tableau", "Qlik Sense", "SQL", "ETL"],
      },
      {
        when: "Sept. 2021 – Janv. 2023",
        t: "Technicien IT bénévole, audiofréquence",
        o: "Radio Maria Bukavu · Sud-Kivu",
        b: [
          "Assure la maintenance du parc informatique, des équipements de studio et du réseau, et la résolution des incidents pour garantir la continuité des émissions.",
        ],
        tags: ["Réseaux", "Support technique"],
      },
    ],

    projs: [
      [
        "Collecte numérique en santé",
        "Formulaires XLSForm pour les consultations prénatales, la vaccination et le suivi VBG, construits à partir des fiches normalisées des DPS.",
        ["KoboToolbox", "XLSForm", "DHIS2"],
      ],
      [
        "SIG foncier sur quatre provinces",
        "Plus de 10 000 parcelles et bâtis numérisés, mesurés et rattachés aux identifiants fiscaux.",
        ["QGIS", "Géocodage"],
      ],
      [
        "Tableaux de bord des recettes publiques",
        "Visualisation et suivi d’indicateurs pour les autorités provinciales.",
        ["Power BI", "Tableau", "Qlik Sense"],
      ],
      [
        "Projet Cyclistic",
        "Étude de cas Google Data Analytics : stratégie pour convertir des usagers occasionnels en membres annuels.",
        ["SQL BigQuery", "Kaggle", "Tableau Public"],
        [
          ["Étude Kaggle & SQL", "https://lnkd.in/dN_Huavd"],
          ["Dashboard Tableau", "https://lnkd.in/d3kDR2zm"],
        ],
      ],
      [
        "Les Léopards de la RDC — Mondial 2026",
        "Application web interactive présentant les 26 joueurs sélectionnés, avec fiches détaillées et filtre par poste ; conçue pour mobile, tablette et ordinateur.",
        ["HTML", "CSS", "JavaScript"],
        [
          [
            "Voir le site",
            "https://rolandmihigo.github.io/rdc-leopards-mondial-2026/",
          ],
          ["Code", "https://github.com/RolandMihigo/rdc-leopards-mondial-2026"],
        ],
      ],
      [
        "Nyota Events",
        "Application web de présentation d’événements.",
        ["Web"],
        [["Code", "https://github.com/RolandMihigo/Nyotaevents"]],
      ],
      [
        "Convertisseur Markdown vers HTML",
        "Analyseur par expressions régulières qui convertit du Markdown en HTML.",
        ["JavaScript", "Regex"],
        [
          [
            "Code",
            "https://github.com/RolandMihigo/Markdown-to-HTML-Converter-Regex-Parser-in-JavaScript-",
          ],
        ],
      ],
      [
        "Jeu Pierre-Papier-Ciseaux",
        "Petit jeu web du même nom.",
        ["HTML", "CSS", "JavaScript"],
        [
          [
            "Voir le site",
            "https://rolandmihigo.github.io/Rock-paper-scissors-game/",
          ],
          ["Code", "https://github.com/RolandMihigo/Rock-paper-scissors-game"],
        ],
      ],
    ],

    certsSub:
      "Chaque certificat peut être vérifié en ligne lorsque le lien est disponible.",
    verify: "Vérifier le certificat",

    certs: [
      [
        "Microsoft Power BI Data Analyst (PL-300)",
        "Microsoft / Coursera · 2 nov. 2026",
        "pbi",
      ],
      ["Google Data Analytics", "Google / Coursera · 19 août 2026", "gda"],
      ["Google AI", "Google / Coursera · 14 sept. 2026", "gai"],
      ["Complete KoboToolbox Training Course", "Udemy · 17 sept. 2026", "kobo"],
      [
        "MEAL Basics Certificate",
        "DisasterReady / Cornerstone Foundation · 12 oct. 2026",
        "dr",
      ],
      [
        "Advanced Excel for Data Analysis",
        "Horizon Services Consulting · août 2025",
        "xl",
      ],
      ["Map Fast with QGIS", "Coursera Project Network", "qgis"],
      ["Responsive Web Design", "freeCodeCamp", "fcc"],
    ],

    edu: [
      [
        "Licence en informatique",
        "International University of East Africa, Kampala, Ouganda · 2021",
      ],
      [
        "Diplôme d’État, Mathématiques et Physique",
        "Collège Saint Paul, Bukavu, RDC",
      ],
    ],

    f_name: "Nom complet",
    f_email: "Votre adresse e-mail",
    f_phone: "Téléphone",
    f_subject: "Objet",
    f_msg: "Message",
    f_send: "Envoyer le message",
    f_ok: "Merci ! Votre message a été envoyé.",
    f_err: "Échec de l’envoi. Vous pouvez m’écrire directement par e-mail.",
    f_mail:
      "Votre application e-mail va s’ouvrir : appuyez sur Envoyer pour terminer.",
    f_req: "Veuillez remplir les champs obligatoires.",

    contactTxt:
      "Basé à Goma, en République démocratique du Congo, je suis ouvert aux opportunités professionnelles et aux missions partout dans le monde. Je reste disponible pour échanger sur les modalités de collaboration, les conditions de travail et les arrangements convenus d’un commun accord. N’hésitez pas à me contacter pour discuter de vos projets et de la manière dont nous pourrions collaborer.",
  },

  en: {
    n_about: "About",
    n_skills: "Skills",
    n_exp: "Professional experience",
    n_work: "Key projects",
    n_certs: "Certifications",
    n_edu: "Education",
    n_contact: "Contact",

    role: "Information Management, GIS and Monitoring & Evaluation (MEAL) Specialist",
    lead: "I turn field data into useful decisions for public health, humanitarian action and governance in the Democratic Republic of the Congo.",
    cta1: "Contact me",
    cta2: "View my experience",
    cta3: "Download my CV",

    about1:
      "I hold a Bachelor's degree in Computer Science and have supported digital projects and field operations across four provinces of the DRC since 2021. At eGov Africa, the national partner of LM International, I work with Provincial Health Divisions (DPS) on tracking antenatal care, births, vaccination and gender-based violence data.",

    about2:
      "My approach covers the full data cycle: data collection tool design, quality control, analysis, dashboards and team training. Protecting sensitive information about women and children guides my work.",

    facts: [
      ["Based in", "Goma, North Kivu (DRC)"],
      ["Mobility", "North Kivu, South Kivu, Ituri, Kinshasa and beyond"],
      ["Sectors", "Public health, humanitarian action, governance"],
      [
        "Languages",
        "French (native), Swahili (bilingual), Lingala (fluent), English (professional)",
      ],
    ],

    stats: [
      ["10,000+", "parcels and buildings mapped in QGIS"],
      ["100+", "officers and directors trained"],
      ["10", "staff supervised"],
      ["4", "provinces covered"],
    ],

    skillsSub:
      "Tools used in the field and office, from data collection to reporting.",

    skills: [
      [
        "Mobile data collection and surveys",
        "Design of conditional forms with validation constraints, testing, collection supervision and enumerator training.",
        ["KoboToolbox", "KoboCollect", "XLSForm", "eGov"],
      ],
      [
        "Monitoring, Evaluation and Accountability",
        "Indicator monitoring, health-facility follow-up visits, satisfaction surveys, feedback and community rumor analysis.",
        ["MEAL", "Indicators", "Accountability"],
      ],
      [
        "Data quality",
        "Completeness and consistency checks, cleaning, deduplication, consolidation, anomaly detection and archiving.",
        ["Validation", "Cleaning", "Traceability"],
      ],
      [
        "Data analysis and visualization",
        "Interactive dashboards, pivot tables, indicators and operational reports for decision-makers.",
        ["Advanced Excel", "Power BI", "Tableau", "Qlik Sense"],
      ],
      [
        "Databases and ETL",
        "Relational modeling, queries, data-flow integration and consistency audits.",
        ["SQL", "MySQL", "BigQuery", "Access"],
      ],
      [
        "GIS and mapping",
        "Vectorization, geocoding, boundary delineation, area calculation and thematic mapping.",
        ["QGIS", "Georeferencing"],
      ],
      [
        "Health and protection",
        "Antenatal care, vaccination, births, GBV, DPS system support and sensitive data protection.",
        ["DHIS2", "SNIGS", "WASH/IPC (digital support)"],
      ],
      [
        "Coordination and training",
        "Team supervision, institutional and NGO partnerships, skills transfer and reporting.",
        ["Coordination", "Training", "Documentation"],
      ],
      [
        "Web development",
        "Responsive interfaces and web applications, both front-end and back-end.",
        [
          "HTML",
          "CSS",
          "JavaScript",
          "TypeScript",
          "React",
          "Node.js",
          "Express",
          "MongoDB",
        ],
      ],
      [
        "Python for data analysis",
        "Data exploration, preparation, descriptive analysis and visualization using Jupyter Notebook.",
        ["Pandas", "NumPy", "Matplotlib", "Seaborn"],
      ],
    ],

    jobs: [
      {
        when: "2024 – present",
        t: "Operations Officer, Humanitarian Data",
        o: "eGov Africa · Goma and Bukavu, DRC",
        b: [
          "Coordinates operational activities and supervises a team of 10 staff members (recruitment, evaluation and planning).",
          "Collects and consolidates data from health facilities in Goma and Bukavu using the eGov application and KoboCollect.",
          "Digitizes standardized DPS forms with LM International: antenatal care, vaccination, births and GBV case management (legal, psychosocial, medical and reintegration components).",
          "Conducts follow-up visits to health facilities, checks data quality and shares findings with teams; conducts satisfaction surveys and analyzes community feedback and rumors.",
          "Produces indicators, dashboards and descriptive analyses (Excel, Power BI, Python); supports birth registration initiatives and WASH/IPC data monitoring.",
        ],
        tags: ["KoboToolbox", "XLSForm", "DHIS2", "SNIGS", "Power BI"],
      },
      {
        when: "Feb 2022 – Jan 2025",
        t: "Operations Assistant, ICT and GIS",
        o: "Verditra SARLU · Ituri, South Kivu, Kongo Central, North Kivu",
        b: [
          "Provided technical oversight for e-government and tax digitization rollouts for provincial revenue authorities (DGRNK, DGRPI) and coordinated with partners.",
          "Collected property data in the field used for land tax and rental income tax, then verified and structured it.",
          "Digitized, delineated and measured over 10,000 parcels and buildings in QGIS, linked to tax and land identifiers.",
          "Designed Power BI, Tableau and Qlik Sense dashboards tracking public revenue; checked relational databases and ETL flows.",
          "Trained over 100 provincial officers and directors; kept the inventory register of equipment handed to partners.",
        ],
        tags: ["QGIS", "Power BI", "Tableau", "Qlik Sense", "SQL", "ETL"],
      },
      {
        when: "Sep 2021 – Jan 2023",
        t: "Volunteer IT Technician, Audio",
        o: "Radio Maria Bukavu · South Kivu",
        b: [
          "Maintained computers, studio equipment and the network, and resolved incidents to keep broadcasts running.",
        ],
        tags: ["Networks", "Technical support"],
      },
    ],

    projs: [
      [
        "Digital health data collection",
        "XLSForm forms for antenatal care, vaccination and GBV follow-up, built from standard DPS forms.",
        ["KoboToolbox", "XLSForm", "DHIS2"],
      ],
      [
        "Land-parcel GIS across four provinces",
        "Over 10,000 parcels and buildings digitized, measured and linked to tax identifiers.",
        ["QGIS", "Geocoding"],
      ],
      [
        "Public revenue dashboards",
        "Visualization and indicator tracking for provincial authorities.",
        ["Power BI", "Tableau", "Qlik Sense"],
      ],
      [
        "Cyclistic project",
        "Google Data Analytics case study: a strategy to convert casual riders into annual members.",
        ["SQL BigQuery", "Kaggle", "Tableau Public"],
        [
          ["Kaggle & SQL study", "https://lnkd.in/dN_Huavd"],
          ["Tableau dashboard", "https://lnkd.in/d3kDR2zm"],
        ],
      ],
      [
        "DR Congo Leopards — World Cup 2026",
        "Interactive web app showing the 26 selected players, with detailed profiles and a position filter; built for mobile, tablet and desktop.",
        ["HTML", "CSS", "JavaScript"],
        [
          [
            "Live site",
            "https://rolandmihigo.github.io/rdc-leopards-mondial-2026/",
          ],
          ["Code", "https://github.com/RolandMihigo/rdc-leopards-mondial-2026"],
        ],
      ],
      [
        "Nyota Events",
        "Web application presenting events.",
        ["Web"],
        [["Code", "https://github.com/RolandMihigo/Nyotaevents"]],
      ],
      [
        "Markdown to HTML converter",
        "Regex-based parser that converts Markdown into HTML.",
        ["JavaScript", "Regex"],
        [
          [
            "Code",
            "https://github.com/RolandMihigo/Markdown-to-HTML-Converter-Regex-Parser-in-JavaScript-",
          ],
        ],
      ],
      [
        "Rock-Paper-Scissors game",
        "A small web game of the same name.",
        ["HTML", "CSS", "JavaScript"],
        [
          [
            "Live site",
            "https://rolandmihigo.github.io/Rock-paper-scissors-game/",
          ],
          ["Code", "https://github.com/RolandMihigo/Rock-paper-scissors-game"],
        ],
      ],
    ],

    certsSub:
      "Each certificate can be verified online where a link is available.",
    verify: "Verify certificate",

    certs: [
      [
        "Microsoft Power BI Data Analyst (PL-300)",
        "Microsoft / Coursera · Nov 2, 2026",
        "pbi",
      ],
      ["Google Data Analytics", "Google / Coursera · Aug 19, 2026", "gda"],
      ["Google AI", "Google / Coursera · Sep 14, 2026", "gai"],
      ["Complete KoboToolbox Training Course", "Udemy · Sep 17, 2026", "kobo"],
      [
        "MEAL Basics Certificate",
        "DisasterReady / Cornerstone Foundation · Oct 12, 2026",
        "dr",
      ],
      [
        "Advanced Excel for Data Analysis",
        "Horizon Services Consulting · Aug 2025",
        "xl",
      ],
      ["Map Fast with QGIS", "Coursera Project Network", "qgis"],
      ["Responsive Web Design", "freeCodeCamp", "fcc"],
    ],

    edu: [
      [
        "Bachelor of Science in Computer Science",
        "International University of East Africa, Kampala, Uganda · 2021",
      ],
      [
        "State Diploma, Mathematics and Physics",
        "Collège Saint Paul, Bukavu, DRC",
      ],
    ],

    f_name: "Full name",
    f_email: "Your email",
    f_phone: "Phone",
    f_subject: "Subject",
    f_msg: "Message",
    f_send: "Send message",
    f_ok: "Thank you! Your message has been sent.",
    f_err: "Sending failed. Please email me directly.",
    f_mail: "Your email app will open: press Send to finish.",
    f_req: "Please fill in the required fields.",

    contactTxt:
      "Based in Goma, Democratic Republic of the Congo, I am open to professional opportunities and assignments worldwide. I am willing to discuss relocation, working arrangements, and terms of collaboration based on mutually agreed conditions. Feel free to contact me to discuss your projects and potential opportunities to work together.",
  },
};

const $ = (s) => document.querySelector(s);

const tg = (a) =>
  `<ul class="tags">${a.map((t) => `<li>${t}</li>`).join("")}</ul>`;

function store(k, v) {
  try {
    if (v === undefined) return localStorage.getItem(k);
    localStorage.setItem(k, v);
  } catch (e) {
    return null;
  }
}

function render(l) {
  const d = T[l];

  document.documentElement.lang = l;

  document.querySelectorAll("[data-i18n]").forEach((e) => {
    e.textContent = d[e.dataset.i18n];
  });

  $("#stats").innerHTML = d.stats
    .map((s) => `<div><b>${s[0]}</b><span>${s[1]}</span></div>`)
    .join("");

  $("#facts").innerHTML = d.facts
    .map((f) => `<dt>${f[0]}</dt><dd>${f[1]}</dd>`)
    .join("");

  $("#skillsList").innerHTML = d.skills
    .map(
      (s) =>
        `<div class="card"><h3>${s[0]}</h3><p>${s[1]}</p>${tg(s[2])}</div>`,
    )
    .join("");

  $("#jobs").innerHTML = d.jobs
    .map(
      (j) =>
        `<article class="job">
        <div class="when">${j.when}</div>
        <h3>${j.t}</h3>
        <div class="org">${j.o}</div>
        <ul>${j.b.map((x) => `<li>${x}</li>`).join("")}</ul>
        ${tg(j.tags)}
      </article>`,
    )
    .join("");

  $("#projs").innerHTML = d.projs
    .map(
      (p) =>
        `<div class="card">
        <h3>${p[0]}</h3>
        <p>${p[1]}</p>
        ${tg(p[2])}
        ${
          p[3]
            ? `<div class="links2" style="margin:12px 0 0">
          ${p[3]
            .map(
              (x) =>
                `<a href="${x[1]}" target="_blank" rel="noopener">${x[0]}</a>`,
            )
            .join("")}
        </div>`
            : ""
        }
      </div>`,
    )
    .join("");

  $("#certList").innerHTML = d.certs
    .map(
      (c) =>
        `<div class="cert">
        <b>${c[0]}</b>
        <span>${c[1]}</span>
        ${c[2] ? `<a href="${L[c[2]]}" target="_blank" rel="noopener">${d.verify}</a>` : ""}
      </div>`,
    )
    .join("");

  $("#eduList").innerHTML = d.edu
    .map((c) => `<div class="cert"><b>${c[0]}</b><span>${c[1]}</span></div>`)
    .join("");

  $("#bFR").setAttribute("aria-pressed", l === "fr");
  $("#bEN").setAttribute("aria-pressed", l === "en");

  store("lang", l);
}

$("#bFR").onclick = () => render("fr");
$("#bEN").onclick = () => render("en");

function theme(t) {
  document.documentElement.dataset.theme = t;
  store("theme", t);
}

$("#bTheme").onclick = () => {
  const cur =
    document.documentElement.dataset.theme ||
    (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");

  theme(cur === "dark" ? "light" : "dark");
};

const st = store("theme");

if (st === "dark" || st === "light") {
  theme(st);
}

const FORM_KEY = "a85d53ae-629a-4cf3-82fa-17a42755e0ff";
const MAIL = "rolandiragimihigo851@gmail.com";

const form = $("#cf");

if (form) {
  const submitBtn = form.querySelector('button[type="submit"]');
  const status = $("#cfs");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const d = T[document.documentElement.lang] || T.fr;
    const botcheck = form.elements.namedItem("botcheck");

    if (botcheck && botcheck.value) return;

    if (!form.checkValidity()) {
      form.reportValidity();
      if (status) status.textContent = d.f_req;
      return;
    }

    const formData = new FormData(form);

    formData.set("access_key", FORM_KEY);
    formData.set(
      "from_name",
      "Portfolio - " + (formData.get("name") || "Visiteur"),
    );

    const originalText = submitBtn ? submitBtn.textContent : "";

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Sending...";
    }

    if (status) status.textContent = "";

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const responseText = await response.text();
      let result;

      try {
        result = JSON.parse(responseText);
      } catch {
        console.error("Réponse Web3Forms non JSON :", responseText);
        throw new Error("Réponse inattendue du serveur.");
      }

      if (response.ok && result.success) {
        if (status) status.textContent = d.f_ok;
        form.reset();
      } else {
        console.error("Erreur Web3Forms :", result);
        if (status) {
          status.textContent = result.message || d.f_err;
        }
      }
    } catch (error) {
      console.error("Erreur lors de l'envoi du formulaire :", error);
      if (status) status.textContent = d.f_err;
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      }
    }
  });
} else {
  console.warn(
    'Formulaire de contact introuvable : vérifie id="cf" dans index.html.',
  );
}

const sl = store("lang");
render(sl === "en" ? "en" : "fr");
