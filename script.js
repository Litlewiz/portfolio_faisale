// Portfolio Faisale DAMIBA — v3.4
(function () {
  'use strict';

  var FORMSPREE_ID = null;
  var EMAIL = 'faisaledamiba@gmail.com';
  var TABS = ['accueil','competences','experience','realisations','formation','contact'];

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.getElementById('annee').textContent = new Date().getFullYear();

  var translations = {
    fr: {
      skip: "Aller au contenu",
      nav_accueil: "Accueil", nav_competences: "Compétences", nav_experience: "Expérience",
      nav_realisations: "Réalisations", nav_formation: "Formation", nav_contact: "Contact",
      hero_role: "Spécialiste en SIG & Télédétection · Gestion de l'information géospatiale · Opérations humanitaires",
      hero_cv: "Télécharger mon CV", hero_projects: "Voir mes réalisations",
      hero_altitude: "Altitude", hero_readout: "Chargement…", hero_scroll: "Défiler",
      sec_about: "01 / À propos", sec_about_title: "Je cartographie les risques au Sahel pour aider à décider.",
      sec_about_p1: "Spécialiste en Systèmes d'Information Géographique (SIG), télédétection et gestion de l'information géospatiale, avec plus de trois années d'expérience dans le secteur humanitaire, notamment au sein d'ACTED/REACH Burkina Faso.",
      sec_about_p2: "J'interviens dans la conception, la mise en œuvre et la supervision d'activités SIG au service des opérations humanitaires : MSNA, suivi de la situation humanitaire (HSM), évaluations rapides (RNA) et projets de préparation face aux risques climatiques. J'accompagne les équipes terrain et coordonne la production de produits géospatiaux pour soutenir la prise de décision.",
      stat_msna: "éditions MSNA appuyées (2024-2026)", stat_villes: "villes cartographiées",
      stat_app: "application mobile développée", stat_article: "article scientifique",
      sec_skills: "02 / Compétences", sec_skills_title: "Compétences techniques",
      skills_gis: "SIG et cartographie", skills_rs: "Télédétection et analyse spatiale",
      skills_data_col: "Collecte de données", skills_analysis: "Analyse et visualisation",
      skills_dev: "Développement", skills_meal: "Évaluation et MEAL",
      skills_meal_1: "Gestion de projets et suivi-évaluation", skills_meal_2: "Échantillonnage",
      skills_meal_3: "Contrôle qualité des données", skills_meal_4: "Analyses de besoins multisectoriels",
      skills_db: "Bases de données", skills_office: "Bureautique et communication", skills_lang: "Langues",
      lang_fr: "Français : courant", lang_en: "Anglais : intermédiaire",
      
      sec_exp: "03 / Expérience", sec_exp_title: "Expérience professionnelle",
      job1_date: "Novembre 2025 – aujourd'hui", job1_title: "Chargé SIG Senior, ACTED/REACH",
      job1_task1: "Supervision SIG, télédétection et analyse spatiale pour les évaluations (MSNA 2025 et 2026, HSM, RNA 2025, Projet de Renforcement de l'action anticipatoire face aux chocs climatiques).",
      job1_task2: "Identification, conception et production de cartes thématiques, webmaps et analyses spatiales pour la planification humanitaire (Cluster, OCHA, partenaires ACTED).",
      job1_task3: "Développement de dashboards interactifs (Shiny R) et d'outils de suivi qualité (scripts de nettoyage, atlas spatial, Power BI, ArcGIS Dashboard).",
      job1_task4: "Encadrement direct d'un assistant SIG : définition des priorités, suivi des livrables, évaluation des performances et renforcement de compétences.",
      job1_more: "Détail des missions",
      job1_det1: "Gestion de projets SIG, appui à la conception et à la mise en œuvre.",
      job1_det2: "Identification et sélection des images satellitaires adaptées aux besoins d'analyse (risques climatiques, dégradation des terres et de l'environnement, étalement urbain, occupation/utilisation des sols).",
      job1_det3: "Soutien à la mise en œuvre des évaluations : échantillonnage, implémentation d'outils de collecte, nettoyage et analyse des données.",
      job1_det4: "Participation au processus de mise en place d'outils de suivi qualité des données : scripts de nettoyage, cartographies d'itinéraires, atlas de suivi spatial, contrôle quotidien des données terrain.",
      job1_det5: "Rédaction de termes de référence, protocoles méthodologiques, plans d'analyse, recherche de visa statistique.",
      job1_det6: "Appui au développement et à la maintenance des bases de données SIG nationales et des produits de webmapping.",
      job1_det7: "Coordination avec les équipes d'évaluation, le siège IMPACT/REACH, représentation dans les groupes de travail SIG/IM nationaux et définition des protocoles d'analyse.",
      job1_det8: "Renforcement des capacités des équipes internes et partenaires aux outils SIG, gestion de données, analyses spatiales et outils de visualisation.",
      job1_det9: "Application rigoureuse des bonnes pratiques de sécurité de l'information : gestion des droits d'accès, protection des données sensibles, contrôle des partages et respect des protocoles de confidentialité.",

      job2_date: "Juillet 2024 – mars 2025 et juin – octobre 2025", job2_title: "Chargé SIG, télédétection et données, ACTED/REACH",
      job2_task1: "Supervision SIG, télédétection et analyse spatiale pour les évaluations (MSNA 2024-2025, HSM, RNA 2024, Évaluation en santé et nutrition 2024-2025).",
      job2_task2: "Gestion et analyse de données SIG et télédétection pour la production de cartes thématiques et webmaps pour la planification humanitaire.",
      job2_task3: "Conception des tableaux de bord (Power BI, R) pour la visualisation des données et la présentation des résultats.",
      job2_more: "Détail des missions",
      job2_det1: "Gestion de projets SIG, appui à la conception et à la mise en œuvre des projets.",
      job2_det2: "Soutien à la mise en œuvre des évaluations : échantillonnage, implémentation d'outils de collecte, nettoyage et analyse.",
      job2_det3: "Participation au processus de vérification et de nettoyage de données : mise à disposition d'outils de suivi qualité (scripts, cartes d'itinéraires, atlas, dashboards).",
      job2_det4: "Renforcement des capacités internes et partenaires aux outils de gestion de données et cartographie.",
      job2_det5: "Engagement avec les acteurs humanitaires et institutionnels.",
      job2_det6: "Application rigoureuse des bonnes pratiques de sécurité de l'information : gestion des droits d'accès, protection des données sensibles, contrôle des partages et respect des protocoles de confidentialité.",

      job3_date: "Mai 2023 – juin 2024", job3_title: "Assistant SIG, télédétection et données, ACTED/REACH",
      job3_task1: "Identification, conception et production de cartes thématiques, webmaps et analyses spatiales pour la planification humanitaire.",
      job3_task2: "Élaboration et implémentation d'outils de collecte de données et soutien aux évaluations (échantillonnage, nettoyage, analyse).",
      job3_task3: "Participation à la vérification et au nettoyage des données (remplissage de cleaning log, élaboration d'atlas de suivi spatial).",
      job3_task4: "Renforcement des capacités internes et partenaires aux outils de gestion de données et cartographie ; stricte confidentialité des données.",

      job4_date: "Décembre 2022 – janvier 2023 et mars – mai 2025", job4_title: "Agent cartographe, Centre National Baha'i",
      job4_task1: "Identification, localisation et représentation spatiale des zones d'intervention.",
      job4_task2: "Intégration des données de terrain et des informations sectorielles pour visualiser les activités par zone et par type d'intervention.",
      job4_task3: "Élaboration de cartes analytiques illustrant des indicateurs clés et création de supports visuels pour les rapports et présentations.",

      job5_date: "Août – septembre 2021", job5_title: "Stagiaire en SIG et télédétection, CREAF/INERA",
      job5_lieu: "Projet RAMSES II · Ouagadougou",
      job5_task1: "Inventaire forestier exhaustif : essences locales, répartition, densité, état sanitaire.",
      job5_task2: "Construction d'une base de données et d'un tableau interactif Excel de saisie et de visualisation.",
      job5_task3: "Caractérisation et typologie des parcs agroforestiers (structure, composition floristique, usage).",
      job5_task4: "Rédaction du rapport d'étude final et recommandations techniques.",

      sec_projects: "04 / Réalisations", sec_projects_title: "Projets sélectionnés",
      filter_all: "Tout", filter_gis: "SIG", filter_rs: "Télédétection", filter_data: "Data", filter_dev: "Développement",
      
      proj1_title: "MSNA 2024, 2025 & 2026",
      proj1_desc: "Échantillonnage spatial, suivi géospatial de la collecte, contrôle qualité et dashboard Shiny R pour la restitution des résultats.",
      proj1_link: "Discuter de ce projet →",
      proj2_title: "Zones inondables, Dédougou",
      proj2_desc: "Analyse multicritère hiérarchique (AHP) sur 7 facteurs, avec les pluies CHIRPS. Part de la commune : vulnérabilité très faible 8,6 %, faible 19,7 %, modérée 29,7 %, forte 28,1 %, très forte 13,9 %.",
      proj2_link: "Lire le rapport →",
      proj3_desc: "Application mobile de gestion de flotte de camions vidangeurs : authentification par rôle, notifications temps réel, supervision complète.",
      proj3_link: "Demander une démo →",

      more_projects: "Voir les autres projets (8)",
      tag_anticipatory: "Action anticipatoire", tag_spatial: "Suivi spatial", tag_journal: "Revue Géotrope",
      tag_livelihoods: "Moyens de subsistance", tag_supervised: "Classification supervisée", tag_stats: "Statistiques",
      tag_eu: "Union européenne", tag_agro: "Agroforesterie", tag_research: "Recherche", tag_rs: "Télédétection",

      list1_title: "Préparation aux catastrophes au Burkina Faso (2026-2028)",
      list1_t1: "Analyse spatiale et historique des aléas climatiques (sécheresse et inondations).",
      list1_t2: "Analyse de l'évolution de l'occupation du sol, de l'étalement urbain et des facteurs territoriaux de vulnérabilité.",
      list1_t3: "Production d'informations géospatiales pour la préparation et l'anticipation des crises.",
      list1_t4: "Contribution aux fiches d'information et aux supports analytiques.",
      list1_t5: "Participation aux sessions de révision des déclencheurs d'action anticipatoire.",
      list1_t6: "Renforcement des capacités des partenaires et autorités locales en SIG, télédétection et gestion des données.",

      list2_title: "Évaluations rapides intégrées en santé et nutrition (2024-2026)",
      list2_t1: "Codage et implémentation des outils KoboToolbox.",
      list2_t2: "Échantillonnage spatial et suivi spatial de la collecte.",
      list2_t3: "Production et mise à jour des cartes opérationnelles.",

      list3_title: "Recherche et publication scientifique",
      list3_sub: "Collaboration avec Dr Aude NIKIEMA, INSS",
      list3_quote: "« Recourir aux soins dans un contexte de mobilité forcée : les personnes déplacées internes (PDI) à Ouagadougou »",
      list3_summary: "Lire le résumé",
      list3_desc: "Au Burkina Faso, la capitale accueille depuis plusieurs années un nouveau profil de migrants : les PDI, qui ont fui leur village en raison de la dégradation sécuritaire du pays depuis 2015. L'article éclaire les pratiques de soins de ces populations à travers une méthodologie qualitative. L'automédication demeure sur les sites d'arrivée, alors que la consultation du médecin traditionnel disparaît au profit du médecin conventionnel. Le renoncement aux soins est également observé, expliqué par le manque d'insertion urbaine, la construction de réseaux sociaux précaires et de faibles moyens financiers.",
      list3_keywords: "Mots clés : Burkina Faso, Ouagadougou, recours aux soins, PDI, offre de soins",
      list3_link: "Lire l'article complet",

      list4_title: "Évaluation territoriale à Dédougou (ABA-2024)",
      list4_t1: "Implémentation du formulaire KoboToolbox.",
      list4_t2: "Analyse spatiale de l'accès aux infrastructures (santé, éducation, marché).",
      list4_t3: "Analyse de la dynamique de l'occupation des terres.",
      list4_t4: "Analyse de la susceptibilité aux inondations et cartographie de l'expansion urbaine.",

      list5_title: "Évolution de l'occupation des terres, Dédougou (2017-2023)",
      list5_desc: "Cartographie multi-temporelle à partir d'images Sentinel-2 sur trois dates (2017, 2020, 2023), avec classification supervisée par maximum de vraisemblance et validation de terrain.",
      list5_summary: "Méthodologie et rapport",
      list5_t1: "Classification supervisée d'images satellitaires (Landsat, Sentinel).",
      list5_t2: "Validation terrain avec points de contrôle.",
      list5_t3: "Analyse diachronique sur trois années et statistiques de changement.",
      list5_link: "Voir le rapport complet",

      list6_title: "Cartographie de l'étalement urbain de plusieurs villes du Burkina Faso",
      list6_desc: "Digitalisation des nouvelles constructions à partir d'images WorldView, pour mesurer l'étalement urbain et anticiper les besoins en infrastructures (eau, électricité, santé).",
      list6_summary: "Villes, périodes et méthodologie",
      list6_p: "Digitalisation manuelle ou traitement automatique selon la qualité des images sous ArcGIS Pro ; acquisition et préparation des images, détection des limites urbaines, analyse spatio-temporelle, production de cartes.",

      list7_title: "Application Shiny R d'échantillonnage",
      list7_desc: "Outil de calcul de taille d'échantillon (Cochran, stratifié, grappes, systématique, Swartz, puissance statistique) avec marge d'erreur, intervalle de confiance, proportion attendue et marge de sécurité.",
      list7_link: "Ouvrir l'application →",

      list8_title: "Cartographie et caractérisation des parcs agroforestiers à Yilou (RAMSES II, 2021)",
      list8_t1: "Inventaire forestier dans les parcs agroforestiers identifiés à Yilou (Centre-Nord).",
      list8_t2: "Identification des parcs par images satellites et tracé des centroïdes des unités d'échantillonnage.",
      list8_t3: "Relevés GPS (Garmin 64s) des points et tracés.",

      list9_title: "Autres travaux",
      list9_t1: "Susceptibilité aux inondations dans les communes de Di et Sônô (AHP, combinaison linéaire pondérée).",
      list9_t2: "Méthodologie d'analyse de la sécheresse (SPI, SPEI, VCI) pour Arbinda, Partiaga et Kompienga.",
      list9_t3: "Chaîne automatisée d'extraction d'emprises de bâtiments et de détection des changements.",

      map_title: "Villes étudiées pour l'étalement urbain",
      map_note: "La taille des cercles est proportionnelle à la population en 2022.",

      sec_edu: "05 / Formation", sec_edu_title: "Formation et certifications",
      edu_academic: "Formation académique", edu_certs: "Certifications",
      edu_master_title: "Master professionnel SIG et télédétection (SIG-AGEDD)",
      edu_master_desc: "Aménagement, gestion de l'environnement et développement durable. Université Joseph KI-ZERBO. Mention bien (17/20).",
      edu_licence_title: "Licence en géographie", edu_licence_desc: "Université Norbert Zongo.",
      edu_bac_title: "Baccalauréat, série D", edu_bac_desc: "Lycée provincial du Kourtienga.",
      
      cert1_t: "Développement mobile, niveau avancé", cert1_d: "OIF, projet D-CLIC · août – septembre 2025",
      cert2_t: "Développement mobile, niveau intermédiaire", cert2_d: "OIF, projet D-CLIC · mai – juin 2025",
      cert3_t: "Rédiger et publier un article scientifique", cert3_d: "France Université Numérique, IRD · juillet 2025",
      cert4_t: "Fondements de l'action humanitaire, suivi-évaluation, redevabilité et apprentissage", cert4_d: "Cornerstone OnDemand Foundation · février – mars 2025",
      cert5_t: "Introduction à la statistique avec R", cert5_d: "Université Paris-Saclay · septembre – octobre 2024",
      cert6_t: "The Data Scientist's Toolbox", cert6_d: "Université Johns Hopkins · février – mai 2024",

      sec_contact: "06 / Contact", sec_contact_title: "Contact et références",
      contact_coords: "Coordonnées", contact_refs: "Références", contact_note: "",
      contact_loc: "Ouagadougou, Burkina Faso",
      ref1: "Senior Data & GIS Officer, World Health Organization",
      ref2: "Data Analyst Specialist, Humanity & Inclusion (Antananarivo)",
      ref3: "Senior Data Officer, IMPACT Initiatives (RCA)",

      form_title: "Envoyer un message", form_name: "Nom complet *", form_email: "E-mail *",
      form_subject: "Sujet *", form_message: "Message *", form_submit: "Envoyer le message",
      footer_role: "Spécialiste SIG & Télédétection · Ouagadougou, Burkina Faso",
      footer_rights: "Tous droits réservés."
    },
    en: {
      skip: "Skip to content",
      nav_accueil: "Home", nav_competences: "Skills", nav_experience: "Experience",
      nav_realisations: "Projects", nav_formation: "Education", nav_contact: "Contact",
      hero_role: "GIS & Remote Sensing Specialist · Geospatial Information Management · Humanitarian Operations",
      hero_cv: "Download CV", hero_projects: "View projects",
      hero_altitude: "Altitude", hero_readout: "Loading…", hero_scroll: "Scroll",
      sec_about: "01 / About", sec_about_title: "I map risks in the Sahel to help decision-making.",
      sec_about_p1: "Specialist in Geographic Information Systems (GIS), remote sensing and geospatial information management, with over three years of experience in the humanitarian sector, particularly with ACTED/REACH Burkina Faso.",
      sec_about_p2: "I am involved in the design, implementation and supervision of GIS activities in support of humanitarian operations: MSNA, Humanitarian Situation Monitoring (HSM), Rapid Needs Assessments (RNA) and climate risk preparedness projects. I support field teams and coordinate the production of geospatial products to support decision-making.",
      stat_msna: "MSNA editions supported (2024-2026)", stat_villes: "cities mapped",
      stat_app: "mobile app developed", stat_article: "scientific article",
      sec_skills: "02 / Skills", sec_skills_title: "Technical skills",
      skills_gis: "GIS & cartography", skills_rs: "Remote sensing & spatial analysis",
      skills_data_col: "Data collection", skills_analysis: "Analysis & visualization",
      skills_dev: "Development", skills_meal: "Evaluation & MEAL",
      skills_meal_1: "Project management & monitoring", skills_meal_2: "Sampling",
      skills_meal_3: "Data quality control", skills_meal_4: "Multi-sector needs assessments",
      skills_db: "Databases", skills_office: "Office & communication", skills_lang: "Languages",
      lang_fr: "French: fluent", lang_en: "English: intermediate",

      sec_exp: "03 / Experience", sec_exp_title: "Professional experience",
      job1_date: "November 2025 – present", job1_title: "Senior GIS Officer, ACTED/REACH",
      job1_task1: "Supervising GIS, remote sensing and spatial analysis for assessments (MSNA 2025 & 2026, HSM, RNA 2025, Climate Anticipatory Action Project).",
      job1_task2: "Identification, design and production of thematic maps, webmaps and spatial analyses for humanitarian planning (Cluster, OCHA, ACTED partners).",
      job1_task3: "Development of interactive dashboards (Shiny R) and quality monitoring tools (cleaning scripts, spatial atlas, Power BI, ArcGIS Dashboard).",
      job1_task4: "Direct supervision of a GIS assistant: setting priorities, monitoring deliverables, performance evaluation and capacity building.",
      job1_more: "Detailed missions",
      job1_det1: "GIS project management, support for project design and implementation.",
      job1_det2: "Identification and selection of satellite imagery adapted to analysis needs (climate risks, land and environmental degradation, urban sprawl, land use/land cover).",
      job1_det3: "Support for the implementation of assessments: sampling, implementation of data collection tools, data cleaning and analysis.",
      job1_det4: "Participation in the implementation of data quality monitoring tools: cleaning scripts, route mapping, spatial monitoring atlas, daily field data control.",
      job1_det5: "Drafting terms of reference, methodological protocols, analysis plans, statistical visa applications.",
      job1_det6: "Support for the development and maintenance of national GIS databases and webmapping products.",
      job1_det7: "Coordination with assessment teams, IMPACT/REACH HQ, representation in national GIS/IM working groups and definition of analysis protocols.",
      job1_det8: "Capacity building for internal teams and partners in GIS tools, data management, spatial analysis and visualization tools.",
      job1_det9: "Rigorous application of information security best practices: access rights management, sensitive data protection, sharing control and compliance with confidentiality protocols.",

      job2_date: "July 2024 – March 2025 and June – October 2025", job2_title: "GIS, Remote Sensing & Data Officer, ACTED/REACH",
      job2_task1: "Supervising GIS, remote sensing and spatial analysis for assessments (MSNA 2024-2025, HSM, RNA 2024, Health & Nutrition Assessment 2024-2025).",
      job2_task2: "Management and analysis of GIS and remote sensing data for the production of thematic maps and webmaps for humanitarian planning.",
      job2_task3: "Design of dashboards (Power BI, R) for data visualization and presentation of results.",
      job2_more: "Detailed missions",
      job2_det1: "GIS project management, support for project design and implementation.",
      job2_det2: "Support for assessment implementation: sampling, implementation of data collection tools, data cleaning and analysis.",
      job2_det3: "Participation in data verification and cleaning: provision of quality monitoring tools (scripts, route maps, atlas, dashboards).",
      job2_det4: "Capacity building for internal teams and partners in data management and mapping tools.",
      job2_det5: "Engagement with humanitarian and institutional actors.",
      job2_det6: "Rigorous application of information security best practices: access rights management, sensitive data protection, sharing control and compliance with confidentiality protocols.",

      job3_date: "May 2023 – June 2024", job3_title: "GIS, Remote Sensing & Data Assistant, ACTED/REACH",
      job3_task1: "Identification, design and production of thematic maps, webmaps and spatial analyses for humanitarian planning.",
      job3_task2: "Development and implementation of data collection tools and support for assessments (sampling, data cleaning, analysis).",
      job3_task3: "Participation in data verification and cleaning (filling cleaning log, developing spatial monitoring atlas).",
      job3_task4: "Capacity building for internal teams and partners in data management and mapping tools; strict data confidentiality.",

      job4_date: "December 2022 – January 2023 and March – May 2025", job4_title: "Cartographer, National Baha'i Centre",
      job4_task1: "Identification, location and spatial representation of intervention areas.",
      job4_task2: "Integration of field data and sectoral information to visualize activities by area and type of intervention.",
      job4_task3: "Development of analytical maps illustrating key indicators and creation of visual aids for reports and presentations.",

      job5_date: "August – September 2021", job5_title: "GIS & Remote Sensing Intern, CREAF/INERA",
      job5_lieu: "RAMSES II Project · Ouagadougou",
      job5_task1: "Comprehensive forest inventory: local species, distribution, density, health status.",
      job5_task2: "Construction of a database and an interactive Excel spreadsheet for data entry and visualization.",
      job5_task3: "Characterization and typology of agroforestry parks (structure, floristic composition, use).",
      job5_task4: "Drafting of the final study report and technical recommendations.",

      sec_projects: "04 / Projects", sec_projects_title: "Selected projects",
      filter_all: "All", filter_gis: "GIS", filter_rs: "Remote sensing", filter_data: "Data", filter_dev: "Development",

      proj1_title: "MSNA 2024, 2025 & 2026",
      proj1_desc: "Spatial sampling, geospatial monitoring of data collection, quality control and Shiny R dashboard for reporting results.",
      proj1_link: "Discuss this project →",
      proj2_title: "Flood zones, Dédougou",
      proj2_desc: "Analytic Hierarchy Process (AHP) on 7 factors, with CHIRPS rainfall data. Share of the municipality: very low vulnerability 8.6%, low 19.7%, moderate 29.7%, high 28.1%, very high 13.9%.",
      proj2_link: "Read the report →",
      proj3_desc: "Mobile application for managing septic truck fleets: role-based authentication, real-time notifications, full supervision.",
      proj3_link: "Request a demo →",

      more_projects: "View other projects (8)",
      tag_anticipatory: "Anticipatory action", tag_spatial: "Spatial monitoring", tag_journal: "Geotrope Journal",
      tag_livelihoods: "Livelihoods", tag_supervised: "Supervised classification", tag_stats: "Statistics",
      tag_eu: "European Union", tag_agro: "Agroforestry", tag_research: "Research", tag_rs: "Remote sensing",

      list1_title: "Disaster Preparedness in Burkina Faso (2026-2028)",
      list1_t1: "Spatial and historical analysis of climate hazards (drought and floods).",
      list1_t2: "Analysis of land use changes, urban sprawl and territorial vulnerability factors.",
      list1_t3: "Production of geospatial information to support crisis preparedness and anticipation.",
      list1_t4: "Contribution to information sheets and analytical materials.",
      list1_t5: "Participation in review sessions for anticipatory action triggers.",
      list1_t6: "Capacity building for partners and local authorities in GIS, remote sensing and data management.",

      list2_title: "Integrated rapid health and nutrition assessments (2024-2026)",
      list2_t1: "Coding and implementation of KoboToolbox tools.",
      list2_t2: "Spatial sampling and spatial monitoring of data collection.",
      list2_t3: "Production and updating of operational maps.",

      list3_title: "Research and scientific publication",
      list3_sub: "Collaboration with Dr Aude NIKIEMA, INSS",
      list3_quote: "“Seeking care in a context of forced mobility: internally displaced persons (IDPs) in Ouagadougou”",
      list3_summary: "Read the abstract",
      list3_desc: "In Burkina Faso, the capital has been hosting a new profile of migrants for several years: IDPs, who fled their villages due to the country's security deterioration since 2015. The article sheds light on the care practices of these populations through a qualitative methodology. Self-medication remains in arrival sites, while consultation with traditional healers disappears in favor of conventional doctors. Foregoing care is also observed, explained by the lack of urban integration, the construction of precarious social networks and low financial resources.",
      list3_keywords: "Keywords: Burkina Faso, Ouagadougou, healthcare seeking, IDPs, healthcare provision",
      list3_link: "Read the full article",

      list4_title: "Territorial assessment in Dédougou (ABA-2024)",
      list4_t1: "Implementation of the KoboToolbox form.",
      list4_t2: "Spatial analysis of access to infrastructure (health, education, market).",
      list4_t3: "Analysis of land use dynamics.",
      list4_t4: "Flood susceptibility analysis and urban expansion mapping.",

      list5_title: "Land use change, Dédougou (2017-2023)",
      list5_desc: "Multi-temporal mapping from Sentinel-2 images on three dates (2017, 2020, 2023), with supervised maximum likelihood classification and field validation.",
      list5_summary: "Methodology and report",
      list5_t1: "Supervised classification of satellite images (Landsat, Sentinel).",
      list5_t2: "Field validation with control points.",
      list5_t3: "Diachronic analysis over three years and change statistics.",
      list5_link: "View the full report",

      list6_title: "Urban sprawl mapping in several cities of Burkina Faso",
      list6_desc: "Digitization of new constructions from WorldView images to measure urban sprawl and anticipate infrastructure needs (water, electricity, health).",
      list6_summary: "Cities, periods and methodology",
      list6_p: "Manual digitization or automatic processing depending on image quality in ArcGIS Pro; image acquisition and preparation, urban boundary detection, spatio-temporal analysis, map production.",

      list7_title: "Shiny R sampling application",
      list7_desc: "Sample size calculation tool (Cochran, stratified, cluster, systematic, Swartz, statistical power) with margin of error, confidence interval, expected proportion and safety margin.",
      list7_link: "Open the application →",

      list8_title: "Mapping and characterization of agroforestry parks in Yilou (RAMSES II, 2021)",
      list8_t1: "Forest inventory in identified agroforestry parks in Yilou (Centre-Nord).",
      list8_t2: "Identification of parks by satellite images and plotting of sampling unit centroids.",
      list8_t3: "GPS surveys (Garmin 64s) of points and tracks.",

      list9_title: "Other works",
      list9_t1: "Flood susceptibility in Di and Sônô municipalities (AHP, weighted linear combination).",
      list9_t2: "Drought analysis methodology (SPI, SPEI, VCI) for Arbinda, Partiaga and Kompienga.",
      list9_t3: "Automated pipeline for building footprint extraction and change detection.",

      map_title: "Cities studied for urban sprawl",
      map_note: "Circle size is proportional to the 2022 population.",

      sec_edu: "05 / Education", sec_edu_title: "Education & certifications",
      edu_academic: "Academic education", edu_certs: "Certifications",
      edu_master_title: "Professional Master's in GIS & Remote Sensing (SIG-AGEDD)",
      edu_master_desc: "Land use planning, environmental management and sustainable development. Université Joseph KI-ZERBO. Honors (17/20).",
      edu_licence_title: "Bachelor's degree in Geography", edu_licence_desc: "Université Norbert Zongo.",
      edu_bac_title: "Baccalaureate, Science track", edu_bac_desc: "Lycée provincial du Kourtienga.",

      cert1_t: "Mobile Development, Advanced Level", cert1_d: "OIF, D-CLIC project · August – September 2025",
      cert2_t: "Mobile Development, Intermediate Level", cert2_d: "OIF, D-CLIC project · May – June 2025",
      cert3_t: "Writing and Publishing a Scientific Article", cert3_d: "France Université Numérique, IRD · July 2025",
      cert4_t: "Foundations of Humanitarian Action, Monitoring & Evaluation, Accountability and Learning", cert4_d: "Cornerstone OnDemand Foundation · February – March 2025",
      cert5_t: "Introduction to Statistics with R", cert5_d: "Université Paris-Saclay · September – October 2024",
      cert6_t: "The Data Scientist's Toolbox", cert6_d: "Johns Hopkins University · February – May 2024",

      sec_contact: "06 / Contact", sec_contact_title: "Contact & references",
      contact_coords: "Contact details", contact_refs: "References", contact_note: "",
      contact_loc: "Ouagadougou, Burkina Faso",
      ref1: "Senior Data & GIS Officer, World Health Organization",
      ref2: "Data Analyst Specialist, Humanity & Inclusion (Antananarivo)",
      ref3: "Senior Data Officer, IMPACT Initiatives (CAR)",

      form_title: "Send a message", form_name: "Full name *", form_email: "Email *",
      form_subject: "Subject *", form_message: "Message *", form_submit: "Send message",
      footer_role: "GIS & Remote Sensing Specialist · Ouagadougou, Burkina Faso",
      footer_rights: "All rights reserved."
    }
  };

  (function lang () {
    var savedLang = 'fr';
    try { savedLang = localStorage.getItem('lang') || 'fr'; } catch (e) {}
    var btns = $$('.lang-switch button');
    
    function setLang(l) {
      document.documentElement.lang = l;
      btns.forEach(function (b) { b.classList.toggle('is-active', b.dataset.lang === l); });
      $$('[data-i18n]').forEach(function (el) {
        var key = el.dataset.i18n;
        if (translations[l] && translations[l][key]) {
          if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
            el.placeholder = translations[l][key];
          } else {
            el.innerHTML = translations[l][key];
          }
        }
      });
      var v = $('.readout-value');
      if (v && v.textContent === "Survolez la carte" || v.textContent === "Hover over the map") {
        if (window.matchMedia && window.matchMedia('(hover: none)').matches) {
          v.textContent = l === 'fr' ? "Ouvrez sur ordinateur" : "Open on desktop";
        } else {
          v.textContent = l === 'fr' ? "Survolez la carte" : "Hover over the map";
        }
      }
      try { localStorage.setItem('lang', l); } catch(e) {}
    }

    btns.forEach(function (b) {
      b.addEventListener('click', function () { setLang(b.dataset.lang); });
    });

    setLang(savedLang);
  })();

  (function theme () {
    var root = document.documentElement;
    var btn = $('.theme-toggle');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) {}
      var meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute('content', next === 'dark' ? '#151515' : '#F8FAFC');
    });
  })();

  (function burger () {
    var btn = $('.nav-toggle');
    var list = document.getElementById('nav-list');
    if (!btn || !list) return;
    btn.addEventListener('click', function () {
      var open = list.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(open));
    });
    list.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        list.classList.remove('is-open');
        btn.setAttribute('aria-expanded', 'false');
      }
    });
  })();

  var sections = TABS.map(function (t) { return document.getElementById(t); }).filter(Boolean);

  function setActive (id) {
    $$('[data-tab]').forEach(function (a) {
      if (a.dataset.tab === id) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a[href^="#"]') : null;
    if (!a) return;
    var id = a.getAttribute('href').slice(1);
    var el = document.getElementById(id);
    if (!el || TABS.indexOf(el.id) < 0) return;
    e.preventDefault();
    el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    try { history.replaceState(null, '', '#' + el.id); } catch (err) {}
  });

  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) setActive(en.target.id); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { spy.observe(s); });

    var carte = document.getElementById('carte');
    if (carte) {
      var mapObs = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) { initMap(); mapObs.disconnect(); }
      }, { rootMargin: '300px 0px' });
      mapObs.observe(carte);
    }
  } else {
    setActive('accueil');
    window.addEventListener('load', function () { initMap(); });
  }

  var villes = [
    ['Tougan', 13.0745, -3.0740, '2018-2024', 'Sourou', 89181, 'top'],
    ['Dédougou', 12.4685, -3.4659, '2019-2022', 'Boucle du Mouhoun', 123973, 'bottom'],
    ['Kaya', 13.1005, -1.0817, '2018-2023', 'Kuilsé', 207740, 'top'],
    ['Boussouma', 12.9097, -1.0783, '2017-2023', 'Kuilsé', 106253, 'bottom'],
    ['Kongoussi', 13.3222, -1.5262, '2017-2023', 'Kuilsé', 121595, 'left'],
    ['Pouytenga', 12.6814, -0.5777, '2017-2023', 'Nakambé', 118495, 'right'],
    ['Koupéla', 12.1857, -0.3541, '2017-2023', 'Nakambé', 91023, 'bottom']
  ];
  var mapReady = false;
  function isFr () { return document.documentElement.lang === 'fr'; }

  function initMap () {
    if (mapReady || !window.L) return;
    var el = document.getElementById('carte');
    if (!el) return;
    mapReady = true;

    var map = L.map('carte', { scrollWheelZoom: false, minZoom: 5, maxZoom: 16 });
    var isDark = function () { return document.documentElement.getAttribute('data-theme') === 'dark'; };
    var ESRI = 'https://server.arcgisonline.com/ArcGIS/rest/services/';
    var tuiles = function (nom) { return ESRI + nom + '/MapServer/tile/{z}/{y}/{x}'; };
    var urlGrisBase = function (dark) { return tuiles(dark ? 'Canvas/World_Dark_Gray_Base' : 'Canvas/World_Light_Gray_Base'); };
    var urlGrisNoms = function (dark) { return tuiles(dark ? 'Canvas/World_Dark_Gray_Reference' : 'Canvas/World_Light_Gray_Reference'); };
    var credit = 'Tiles &copy; Esri &mdash; Esri, HERE, Garmin, FAO, NOAA, USGS, OpenStreetMap contributors';

    var grisBase = L.tileLayer(urlGrisBase(isDark()), { maxZoom: 16, attribution: credit });
    var grisNoms = L.tileLayer(urlGrisNoms(isDark()), { maxZoom: 16 });
    var plan = L.layerGroup([grisBase, grisNoms]).addTo(map);

    var sat = L.tileLayer(tuiles('World_Imagery'), {
      maxZoom: 16, attribution: 'Tiles &copy; Esri &mdash; Source: Esri, Maxar, Earthstar Geographics'
    });
    var topo = L.tileLayer(tuiles('World_Topo_Map'), { maxZoom: 16, attribution: credit });

    var fonds = {};
    fonds[isFr() ? 'Plan' : 'Map'] = plan;
    fonds['Satellite'] = sat;
    fonds[isFr() ? 'Relief' : 'Topographic'] = topo;
    L.control.layers(fonds, null, { collapsed: true }).addTo(map);

    new MutationObserver(function () {
      grisBase.setUrl(urlGrisBase(isDark()));
      grisNoms.setUrl(urlGrisNoms(isDark()));
    }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    var cercles = [];
    villes.forEach(function (v) {
      var r = v[5] / 10000;
      var decalage = { top: [0, -r], bottom: [0, r], left: [-r, 0], right: [r, 0] }[v[6]] || [0, 0];
      var c = L.circleMarker([v[1], v[2]], {
        radius: r, color: '#FF4B4B', weight: 2, fillColor: '#FF4B4B', fillOpacity: 0.4
      })
        .bindPopup(function () {
          var fr = isFr();
          return '<b>' + v[0] + '</b><br>' + (fr ? 'Période' : 'Period') + ' : ' + v[3]
            + '<br>' + (fr ? 'Région' : 'Region') + ' : ' + v[4]
            + '<br>Population : ' + v[5].toLocaleString(fr ? 'fr-FR' : 'en-US')
            + (fr ? ' habitants en 2022' : ' inhabitants in 2022');
        })
        .bindTooltip(v[0], { permanent: true, direction: v[6], offset: decalage, className: 'map-city-label' })
        .addTo(map);
      cercles.push(c);
    });

    function etiquettes () {
      var visibles = map.getZoom() >= 8;
      cercles.forEach(function (c) { if (visibles) c.openTooltip(); else c.closeTooltip(); });
    }
    map.on('zoomend', etiquettes);
    map.fitBounds(L.latLngBounds(villes.map(function (v) { return [v[1], v[2]]; })), { padding: [40, 40], maxZoom: 8 });
    etiquettes();

    setTimeout(function () { map.invalidateSize(); }, 100);
  }

  (function filters () {
    var btns = $$('.filter');
    var cards = $$('.work-card');
    if (!btns.length || !cards.length) return;
    btns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        btns.forEach(function (b) { b.classList.remove('is-active'); });
        btn.classList.add('is-active');
        var f = btn.dataset.filter;
        cards.forEach(function (card) {
          var show = f === 'all' || (card.dataset.cat || '').split(' ').indexOf(f) > -1;
          card.hidden = !show;
        });
      });
    });
  })();

  (function form () {
    var f = document.getElementById('formulaire');
    if (!f) return;
    var retour = document.getElementById('retour');
    var lang = document.documentElement.lang;

    function showStatus (type, msg) {
      if (!retour) return;
      retour.className = 'form-status is-' + type;
      retour.textContent = msg;
    }

    f.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!f.reportValidity()) return;

      var d = new FormData(f);
      var corps = 'Nom : ' + d.get('nom')
                + '\nE-mail : ' + d.get('email')
                + '\n\n' + d.get('message')
                + '\n\n---\nMessage envoyé depuis le portfolio de Faisale DAMIBA';
      var subject = 'Portfolio : ' + d.get('sujet');

      if (FORMSPREE_ID) {
        showStatus('success', lang === 'fr' ? 'Envoi en cours…' : 'Sending…');
        fetch('https://formspree.io/f/' + FORMSPREE_ID, {
          method: 'POST',
          body: d,
          headers: { 'Accept': 'application/json' }
        }).then(function (res) {
          if (res.ok) {
            showStatus('success', lang === 'fr' ? 'Message envoyé. Réponse sous 48 h.' : 'Message sent. Reply within 48h.');
            f.reset();
          } else {
            throw new Error();
          }
        }).catch(function () {
          showStatus('error', lang === 'fr' ? 'Échec de l\'envoi. Écrivez-moi directement à ' + EMAIL + '.' : 'Sending failed. Write to me directly at ' + EMAIL + '.');
        });
      } else {
        showStatus('success', lang === 'fr' ? 'Votre messagerie s\'ouvre — envoyez le message depuis celle-ci.' : 'Your email client is opening — send the message from there.');
        location.href = 'mailto:' + EMAIL
          + '?subject=' + encodeURIComponent(subject)
          + '&body=' + encodeURIComponent(corps);
      }
    });
  })();

  (function reveal () {
    if (!('IntersectionObserver' in window) || reduced) return;
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('is-visible');
          obs.unobserve(en.target);
        }
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0 });
    $$('.wrap > h2, .wrap > .cols, .wrap > .stats, .skill-card, .job, .work-card, .two > div').forEach(function (el) {
      el.classList.add('reveal');
      obs.observe(el);
    });
  })();

  (function contour () {
    var canvas = document.getElementById('terrain');
    var readout = document.getElementById('readout');
    if (!canvas || !canvas.getContext) return;
    var ctx = canvas.getContext('2d');
    var valueEl = readout ? readout.querySelector('.readout-value') : null;

    if (valueEl) {
      if (window.matchMedia && window.matchMedia('(hover: none)').matches) {
        valueEl.textContent = document.documentElement.lang === 'fr' ? 'Ouvrez sur ordinateur' : 'Open on desktop';
      } else {
        valueEl.textContent = document.documentElement.lang === 'fr' ? 'Survolez la carte' : 'Hover over the map';
      }
    }

    var CELL = 16, LEVELS = 12;
    var colMaitre = '#F8FAFC', colCourbe = '#FF4B4B';
    function lireCouleurs () {
      var cs = getComputedStyle(document.documentElement);
      colMaitre = cs.getPropertyValue('--encre').trim() || colMaitre;
      colCourbe = cs.getPropertyValue('--courbe').trim() || colCourbe;
    }
    lireCouleurs();
    var w = 0, h = 0, cols, rows, dpr;
    var mouse = { x: -1, y: -1, cx: -1, cy: -1, on: false };
    var t = 0, raf = null;

    function resize () {
      w = canvas.clientWidth; h = canvas.clientHeight;
      if (!w || !h) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(w / CELL) + 1;
      rows = Math.ceil(h / CELL) + 1;
      draw();
    }

    function height (x, y) {
      var u = x / w * 4, v = y / h * 3;
      var f = 0.5 * Math.sin(1.7 * u + 0.8 * Math.sin(1.3 * v + t))
            + 0.35 * Math.sin(2.1 * v - 1.1 * u + t * 0.7)
            + 0.2 * Math.sin(3.9 * u + 3.1 * v);
      if (mouse.on) {
        var dx = x - mouse.cx, dy = y - mouse.cy;
        f += 1.1 * Math.exp(-(dx * dx + dy * dy) / (2 * 140 * 140));
      }
      return (f + 1.4) / 3.4;
    }

    function lerp (a, b, lv) { return (lv - a) / (b - a); }

    function draw () {
      if (!w) return;
      ctx.clearRect(0, 0, w, h);
      var g = [], i, j, k;
      for (j = 0; j < rows; j++) {
        g[j] = [];
        for (i = 0; i < cols; i++) g[j][i] = height(i * CELL, j * CELL);
      }
      for (k = 1; k <= LEVELS; k++) {
        var lv = k / (LEVELS + 1);
        var index = k % 4 === 0;
        ctx.beginPath();
        for (j = 0; j < rows - 1; j++) {
          for (i = 0; i < cols - 1; i++) {
            var a = g[j][i], b = g[j][i + 1], c = g[j + 1][i + 1], d = g[j + 1][i];
            var x = i * CELL, y = j * CELL, p = [];
            if ((a < lv) !== (b < lv)) p.push([x + lerp(a, b, lv) * CELL, y]);
            if ((b < lv) !== (c < lv)) p.push([x + CELL, y + lerp(b, c, lv) * CELL]);
            if ((d < lv) !== (c < lv)) p.push([x + lerp(d, c, lv) * CELL, y + CELL]);
            if ((a < lv) !== (d < lv)) p.push([x, y + lerp(a, d, lv) * CELL]);
            if (p.length >= 2) { ctx.moveTo(p[0][0], p[0][1]); ctx.lineTo(p[1][0], p[1][1]); }
            if (p.length === 4) { ctx.moveTo(p[2][0], p[2][1]); ctx.lineTo(p[3][0], p[3][1]); }
          }
        }
        ctx.strokeStyle = index ? colMaitre : colCourbe;
        ctx.globalAlpha = 0.25;
        ctx.lineWidth = index ? 1.5 : 1;
        ctx.stroke();
        ctx.globalAlpha = 1;
      }
    }

    function loop () {
      mouse.cx += (mouse.x - mouse.cx) * 0.12;
      mouse.cy += (mouse.y - mouse.cy) * 0.12;
      draw();
      var moving = Math.abs(mouse.x - mouse.cx) + Math.abs(mouse.y - mouse.cy) > 0.5;
      raf = moving ? requestAnimationFrame(loop) : null;
    }

    function onMove (e) {
      var r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      if (!mouse.on) { mouse.on = true; mouse.cx = mouse.x; mouse.cy = mouse.y; }
      if (valueEl) valueEl.textContent = Math.round(height(mouse.x, mouse.y) * 600 + 250) + ' m';
      if (!reduced && !raf) raf = requestAnimationFrame(loop);
    }

    new MutationObserver(function () { lireCouleurs(); draw(); })
      .observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    window.addEventListener('resize', resize);
    if (!reduced) {
      canvas.parentNode.addEventListener('pointermove', onMove);
      canvas.parentNode.addEventListener('pointerleave', function () {
        mouse.on = false; draw();
        if (valueEl) valueEl.textContent = document.documentElement.lang === 'fr' ? 'Survolez la carte' : 'Hover over the map';
      });
    }
    resize();
  })();

  setActive('accueil');
})();