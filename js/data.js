window.PORTFOLIO_DATA = {
    profile: {
        name: "DANGNIGBE TRONLAWE BIENVENUE",
        shortName: "D. Tronlawe Bienvenue",
        initials: "DTB",
        title: "Élève ingénieur statisticien-économiste | Data Science & Machine Learning",
        location: "Rennes, France",
        email: "[MON EMAIL]",
        linkedin: "[MON LIEN LINKEDIN]",
        github: "[MON LIEN GITHUB]",
        cvUrl: "assets/docs/CV_BIENVENUE_DANGNIGBE.pdf",
        quote: "Transformer les données en connaissances, les connaissances en décisions et les modèles en solutions concrètes.",
        interests: [
            "Data Science",
            "Machine Learning & Deep Learning",
            "Intelligence artificielle",
            "Statistiques appliquées & économétrie",
            "Modélisation prédictive",
            "Analyse & valorisation des données",
            "Data Engineering",
            "Business Intelligence & Data Visualization",
            "Applications économiques & sociales"
        ]
    },

    skillCategories: [{
            code: "PY",
            title: "Programmation et manipulation de données",
            description: "Traitement de données structurées, automatisation et calcul scientifique.",
            items: [
                { name: "Python", level: "Intermédiaire" },
                { name: "R", level: "Intermédiaire" },
                { name: "SQL", level: "Intermédiaire" },
                { name: "VBA", level: "Intermédiaire" },
                { name: "Excel", level: "Intermédiaire" }
            ]
        },
        {
            code: "VZ",
            title: "Data Visualization et Business Intelligence",
            description: "Restitution visuelle claire et indicateurs d'aide à la décision.",
            items: [
                { name: "Matplotlib & Seaborn", level: "Intermédiaire" },
                { name: "ggplot2", level: "Intermédiaire" },
                { name: "Shiny", level: "Intermédiaire" },
                { name: "Power BI", level: "Intermédiaire" },
                { name: "Excel Dashboards", level: "Avancé" }
            ]
        },
        // {
        //     code: "ST",
        //     title: "Statistiques et économétrie",
        //     description: "Fondements théoriques, inférence, estimation et validation empirique.",
        //     items: [
        //         { name: "Statistique descriptive et inférentielle", level: "Avancé" },
        //         { name: "Régression linéaire et modèles généralisés", level: "Avancé" },
        //         { name: "Économétrie", level: "Avancé" },
        //         { name: "Séries temporelles", level: "Avancé" },
        //         { name: "Méthodes d'estimation", level: "Avancé" },
        //         // { name: "Simulation de Monte-Carlo", level: "Avancé" }
        //     ]
        // },
        // {
        //     code: "ML",
        //     title: "Machine Learning et Intelligence artificielle",
        //     description: "Conception, entraînement, interprétabilité et évaluation de modèles.",
        //     items: [
        //         { name: "Apprentissage supervisé", level: "Intermédiaire" },
        //         { name: "Apprentissage non supervisé", level: "Intermédiaire" },
        //         { name: "Régression et classification", level: "Intermédiaire" },
        //         { name: "Clustering & Réduction de dimension", level: "Intermédiaire" },
        //         { name: "Deep Learning & Réseaux de neurones", level: "Intermédiaire" },
        //         { name: "Évaluation et validation des modèles", level: "Intermédiaire" }
        //     ]
        // },

        {
            code: "OP",
            title: "Outils et environnements",
            description: "Reproductibilité, versioning, bases relationnelles et rédaction scientifique.",
            items: [
                { name: "Git et GitHub", level: "Avancé" },
                // { name: "Jupyter Notebook & VS Code", level: "Avancé" },
                { name: "RStudio", level: "Intermédiaire" },
                { name: "PostgreSQL", level: "Intermédiaire" },
                { name: "LaTeX", level: "Avancé" }
            ]
        }, {
            code: "MSO",
            title: "Microsoft-Office",
            description: "Rédaction de documents et de présentation",

            items: [
                { name: "MS Word", level: "Avancé" },
                { name: "MS Power-Point", level: "Avancé" },
                { name: "MS Excel + VBA", level: "Intermédiaire" },
                { name: "MS Access", level: "Intermédiaire" },
                // { name: "LaTeX", level: "Avancé" }
            ]
        }
    ],

    projects: [{
            id: "detection-objets-ml",
            title: "Système de détection automatique d'objets par Machine Learning",
            category: "ml",
            domain: "Computer Vision & ML",
            problem: "Identifier et localiser automatiquement des objets d'intérêt dans des flux ou images (champ à compléter).",
            objective: "Mettre en place un pipeline reproductible de détection et d'évaluation.",
            methodology: "Prétraitement, extraction de caractéristiques / architecture ML, validation croisée et analyse d'erreurs.",
            stack: ["Python", "PyTorch / Scikit-learn", "OpenCV", "Git"],
            // results: "Métriques à renseigner selon vos expérimentations réelles (aucun chiffre fictif).",
            github: "#",
            image: "assets/media/detection.jpg",
            details: "Fiche avec la résolution d'entrée, le jeu de données utilisé, les hyperparamètres clés et les limites observées."
        },
        {
            id: "estimation-monte-carlo",
            title: "Implémentation d'algorithmes d'estimation statistique",
            category: "stats",
            domain: "Statistique mathématique",
            problem: "Comparer les propriétés asymptotiques et en échantillon fini de plusieurs estimateurs.",
            objective: "Coder les algorithmes d'estimation et mesurer leur robustesse.",
            methodology: "Implémentation numérique, plans d'expérience et simulations de Monte-Carlo (biais, variance, EQM).",
            stack: ["R", "RStudio", "LaTeX", "Monte-Carlo"],
            // results: "Résultats de simulation à renseigner après exécution des scripts.",
            github: "#",
            details: "Hypothèses du modèle, le nombre de réplications Monte-Carlo et les graphiques de convergence."
        },
        {
            id: "modelisation-predictive",
            title: "Analyse statistique et modélisation prédictive",
            category: "ml",
            domain: "Modélisation & Économétrie",
            problem: "Prédire ou expliquer une variable cible à partir de variables socio-économiques ou techniques.",
            objective: "Comparer modèles économétriques interprétables et approches d'apprentissage automatique.",
            methodology: "Nettoyage, ingénierie de variables, sélection de modèles, tests de spécification et validation.",
            stack: ["Python", "R", "SQL", "Statsmodels"],
            // results: "Indicateurs de performance à compléter selon le jeu de données.",
            github: "#",
            details: "Métrique métier retenue, le traitement des valeurs manquantes et l'analyse de sensibilité."
        },
        {
            id: "dataviz-dashboards",
            title: "Data Visualization et tableaux de bord",
            category: "viz",
            domain: "BI & Décisionnel",
            problem: "Rendre lisibles des indicateurs complexes pour des décideurs non techniques.",
            objective: "Concevoir des vues interactives fiables et orientées pilotage.",
            methodology: "Modélisation SQL/PostgreSQL, agrégation d'indicateurs KPI et conception de tableaux de bord.",
            stack: ["Power BI", "Shiny", "SQL", "Excel"],
            // results: "Impact opérationnel et retours utilisateurs à renseigner.",
            github: "#",
            poster: "assets/media/dashboard-poster.jpg",
            details: "Fréquence de rafraîchissement, les règles de gouvernance et les captures d'écran."
        }
    ],

    education: [{
            period: "En cours : Rennes, France",
            degree: "Cycle Ingénieur Statisticien Économiste (ISE)",
            institution: "ENSAI : École Nationale de la Statistique et de l'Analyse de l'Information",
            focus: "Statistique mathématique, économétrie, Machine Learning, Data Science & ingénierie des données."
        },
        {
            period: "Étape antérieure",
            degree: "Licence professionnelle en statistique appliquée",
            institution: "Université de Parakou (Bénin)",
            focus: "Enquêtes, analyse de données, modélisation statistique et programmation."
        },
        {
            period: "Fondamentaux",
            degree: "Baccalauréat série C et D",
            institution: "Collège d'enseignement 4 de Parakou",
            focus: "Mathématiques, Physique-chimie et Biologie"
        }
    ],

    experiences: [{
            period: "Travaux de recherche",
            role: "Recherche statistique & implémentation d'algorithmes d'estimation",
            org: "Laboratoire de Recherche en Statistique de l'Université de Parakou (LaResUP)",
            summary: "Formalisation mathématique, implémentation d'estimateurs et évaluation par simulations de Monte-Carlo."
        },
        {
            period: "Projets académiques",
            role: "Projets académiques & appliqués en Machine Learning",
            org: "ENEAM de Cotonou (Bénin)",
            summary: "Préparation de données, modélisation supervisée/non supervisée, validation et restitution technique."
        }
    ],

    certifications: [
        {
            id: "DSA0014460242554",
            title: "Data Scientist associé en Python",
            issuer: "DataCamp",
            credentialId: "#",
            date: "31 Décembre 2026",
            duration: "90 hrs",
            domain: "Python",
            pdf: "https://www.datacamp.com/certificate/DSA0014460242554",
            thumb: "assets/certs/certificate.png"
        },
        {
            id: "1022254",
            title: "Data Scientist associé en Python",
            issuer: "DataCamp",
            credentialId: "#1,022,254",
            date: "29 Décembre 2026",
            duration: "90 hrs",
            domain: "Python",
            pdf: "https://www.datacamp.com/completed/statement-of-accomplishment/track/7098f3491058f4d2415c4b31b784407675d340fe?utm_medium=organic_social&utm_campaign=sharewidget&utm_content=soa",
            thumb: "assets/certs/cert_18.png"
        },
        {
            id: "51529779",
            title: "Supervised Learning with scikit-learn",
            issuer: "DataCamp",
            credentialId: "#51,529,779",
            date: "25 Décembre 2026",
            duration: "4 hrs",
            domain: "Python",
            pdf: "https://www.linkedin.com/safety/go/?url=https%3A%2F%2Fwww.datacamp.com%2Fcompleted%2Fstatement-of-accomplishment%2Fcourse%2F43a5971f4428314e509011be2173194744a46877&urlhash=Zrii&mt=PqWor71M1JLOGgAB6MyKA0ffIolr2OVxvkn36l2YlJM6C1QI6eN09n_znmgnrMyuIOapyyopZTjWQ6LmDLqy3JlmlrmnTyhNK9V5adELOTt42-RwuLXCHp9fRix4_VXi4GU_0j6JTbgxuz_iuB66Ylwi1D47xOe64h5wbVrBo8za7rs&isSdui=true&lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_certifications_details%3BrZLBAdFmSmymajHmgtUXvA%3D%3D",
            thumb: "assets/certs/cert_13.png"
        },
        {
            id: "51532433",
            title: "Unsupervised Learning in Python",
            issuer: "DataCamp",
            credentialId: "#51,532,433",
            date: "26 Décembre 2026",
            duration: "4 hrs",
            domain: "Python",
            pdf: "https://www.linkedin.com/safety/go/?url=https%3A%2F%2Fwww.datacamp.com%2Fcompleted%2Fstatement-of-accomplishment%2Fcourse%2F35b7e15cd123f1e5beb9af03e438950dfdab1f7b&urlhash=-mkN&mt=Jv-qaayfS_vONrrD8kB1li7a55Ri4djiQgKGal-Aohqh9gPcS6gQvmQL_rPg-60yvlIjRgvv-9xbv-nP3hdamOKvOntvgkJr3ZwtJ5dYjC7om5oZ1giwGD4OHhrygCyoj22gXe3g8HOsoH2HOJFX558te6nHvZkotm9bQdLsDuWZI1k&isSdui=true&lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_certifications_details%3BrZLBAdFmSmymajHmgtUXvA%3D%3D",
            thumb: "assets/certs/cert_17.png"
        },
        {
            id: "51560569",
            title: "Machine Learning with Tree-Based Models in Python",
            issuer: "DataCamp",
            credentialId: "#51,560,569",
            date: "29 Décembre 2026",
            duration: "5 hrs",
            domain: "Python",
            pdf: "https://www.linkedin.com/safety/go/?url=https%3A%2F%2Fwww.datacamp.com%2Fcompleted%2Fstatement-of-accomplishment%2Fcourse%2F952603a4602451afe3b7a5fe023eec90411befd3&urlhash=MO0x&mt=YsKWMF2erRCgbarui9J7McM96V9Ym6uNcTCj67C5AZJozuxFuco3CvQBWtzGfZdRDqI3w7n2Dvj5d43gUWsaSSvcn7Fq4w3RbjmGiPF5TEYXOFiMXsxcjswIu2SdxnODOPYQ7RFL01wkVuwS6OaGmd1KUh7T5bN0ltG75Ww6iY7YvmQ&isSdui=true&lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_certifications_details%3BrZLBAdFmSmymajHmgtUXvA%3D%3D",
            thumb: "assets/certs/cert_20.png"
        },
        {
            id: "51559137",
            title: "Experimental Design in Python",
            issuer: "DataCamp",
            credentialId: "#51,559,137",
            date: "29 Décembre 2026",
            duration: "4 hrs",
            domain: "Python",
            pdf: "https://www.linkedin.com/safety/go/?url=https%3A%2F%2Fwww.datacamp.com%2Fcompleted%2Fstatement-of-accomplishment%2Fcourse%2F11270c3e0085ae36b8877632c88f8fee030ee0d1&urlhash=W1zK&mt=ZjToAgqtOFV9Qa1X2YTDhLcrrOrCDKS9Lxj_roKNWUpBklQBRBFBQpsI4g-1x6y8lg3A-OLZ5Gv1XDt2oFl_qPWzXLDyH3AlI1TkToPNGtyM2TtiU_Lz8D5sp3xZ8q8yUCUndesDqO7Z1dbjGqGqQ5Hzhxych5pDyx_nUB9BPQqIx64&isSdui=true&lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_certifications_details%3BrZLBAdFmSmymajHmgtUXvA%3D%3D",
            thumb: "assets/certs/cert_19.png"
        },
        {
            id: "51542555",
            title: "Sampling in Python",
            issuer: "DataCamp",
            credentialId: "#51,542,555",
            date: "27 Décembre 2026",
            duration: "4 hrs",
            domain: "Python",
            pdf: "https://www.linkedin.com/safety/go/?url=https%3A%2F%2Fwww.datacamp.com%2Fcompleted%2Fstatement-of-accomplishment%2Fcourse%2Fa99751312942acb3e790eacaccb354bd0cd5b545&urlhash=TcIg&mt=VZPwu5XGZ5lS26DXqG17hiVW7fBFUKds9bY7sawuyGz8-U5hIzrd2DHEKRuJ45T6EPHv9wsgo9NV3Q8y1U3guI5Kun1udzsdzerDBTY1Pq0tWIHStt48eScsQq5NHOm3BuCMuUrLUkCv9n5fEBTpuJawrIHL8cxyRTNIbClzsStA0TY&isSdui=true&lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_certifications_details%3BrZLBAdFmSmymajHmgtUXvA%3D%3D",
            thumb: "assets/certs/cert_16.png"
        },
        {
            id: "51538513",
            title: "Working with Dates and Times in Python",
            issuer: "DataCamp",
            credentialId: "#51,538,513",
            date: "26 Décembre 2026",
            duration: "4 hrs",
            domain: "Python",
            pdf: "https://www.linkedin.com/safety/go/?url=https%3A%2F%2Fwww.datacamp.com%2Fcompleted%2Fstatement-of-accomplishment%2Fcourse%2Fcf4414eeaa8a938c8bbb5402484d5222d20c96a7&urlhash=YxeI&mt=e876t3JpLbwuoQ22OGVPpaXfzWSpUSWz-SIbneTIRdy1CiBbw44oFgoBURTGOTPxwEqa8s0d7K9Hh_n_0i-w43GOuHF9MYAYpNURcKvXPw-kSZIpcPY80NDXpMLeArNr5kbkr7cxPLAjjf6qqqsBbGL4oA0oizvSef9OBgZj7NWvlHo&isSdui=true&lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_certifications_details%3BrZLBAdFmSmymajHmgtUXvA%3D%3D",
            thumb: "assets/certs/cert_15.png"
        },

        {
            id: "51546008",
            title: "Hypothesis Testing in Python",
            issuer: "DataCamp",
            credentialId: "#51,546,008",
            date: "28 Décembre 2026",
            duration: "4 hrs",
            domain: "Python",
            pdf: "https://www.linkedin.com/safety/go/?url=https%3A%2F%2Fwww.datacamp.com%2Fcompleted%2Fstatement-of-accomplishment%2Fcourse%2Fe2ce495ba40a4507de1efe6eea95f72438f86d0a&urlhash=KdUk&mt=2ESSUW1hbNAH9DBCOgpHqfWin2gDJBcGgqwZkTlbWkhys_hnhxwUQJr2cEZEHh7Xp8qn_BIe0rYneD_TlTqIiSgzlhisGrTD2PhRSEUSkGXsVyBcIzJxSlhBzx4YO6y2070ijvSW4mbSNOEpLlzm0SIxvZY3fp2h10mV_pcp6r7cxec&isSdui=true&lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_certifications_details%3BrZLBAdFmSmymajHmgtUXvA%3D%3D",
            thumb: "assets/certs/cert_14.png"
        },

        {
            id: "46940297",
            title: "Introduction to Python",
            issuer: "DataCamp",
            credentialId: "#46,940,297",
            date: "28 mars 2026",
            duration: "4 hrs",
            domain: "Python",
            pdf: "https://www.linkedin.com/safety/go/?url=https%3A%2F%2Fwww.datacamp.com%2Fcompleted%2Fstatement-of-accomplishment%2Fcourse%2F4dcfc61a9c4e3e587bde029bb4d49705c5bf14b1&urlhash=WO3Z&mt=p73xcBMx72_t7zFDPt1i5wRVc9SAK-uJ4Aq-gZEs3idk8yZ92V_ilq0IjDUO_kRuimfNPLMYEGMKjzE4mvYkaEsQOIycZsw5gZ51uIfwi-BR-mwTNgPWUKCJCkUtLqdi5mh_EucjWeLfoeIdDPXnDXLpuyc7GLz6i1ETkAZ7tFo65-ckbOLWdjRb_YmS&isSdui=true&lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_certifications_details%3BrZLBAdFmSmymajHmgtUXvA%3D%3D",
            thumb: "assets/certs/cert_1.png"
        },
        {
            id: "47074924",
            title: "Intermediate Python",
            issuer: "DataCamp",
            credentialId: "#47,074,924",
            date: "3 avril 2026",
            duration: "4 hrs",
            domain: "Python",
            pdf: "https://www.linkedin.com/safety/go/?url=https%3A%2F%2Fwww.datacamp.com%2Fcompleted%2Fstatement-of-accomplishment%2Fcourse%2F79964532580d6121da4aec285409543caf6ea6ec&urlhash=o99R&mt=ohxXfvslgBC7SLCiNJILLddlM90Z0P-1FLMIrrldk73f5NTiAn4Ofy1bw9TJlxipJamGr6_sNWVJbrDAEY2sMi6PnZb4Em-tbE4kjVT9YPhfFNfzzBWIqLCZPyNQtK4AuzuFLe4jCzA_BGiZwVvHX0XetLX2gSgfF3SgUodkCIHSigLYcsg41VCuiMji&isSdui=true&lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_certifications_details%3BrZLBAdFmSmymajHmgtUXvA%3D%3D",
            thumb: "assets/certs/cert_2.png"
        },
        {
            id: "152579",
            title: "Data Manipulation with pandas",
            issuer: "DataCamp",
            credentialId: "#152,579",
            date: "6 avril 2026",
            duration: "4–6 hrs",
            domain: "Python",
            pdf: "https://www.linkedin.com/safety/go/?url=https%3A%2F%2Fwww.datacamp.com%2Fcompleted%2Fstatement-of-accomplishment%2Fcourse%2F0d72ed89a130ba63b3391f1dc1cffeb74075dc7f&urlhash=gxLP&mt=mrwRTh3MCWSWbVoOTkwwRv2W4l8cckctn8PsZqKij_GiAVoDlV2Wx8uDb6e2ur6J43Kw6H_VxWxmDh4Kc-skESuK1VFXUyMeubi_o3tB_tZ5KtDOSOwQ78UqXQVBkgYZhD-71eWQ_v7TE5efFDpDpzRtCNDRHiAq5ZNlrB9C0AI-i-c3gY8MpSrL_P7B&isSdui=true&lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_certifications_details%3BrZLBAdFmSmymajHmgtUXvA%3D%3D",
            thumb: "assets/certs/cert_3.png"
        },
        {
            id: "47134289",
            title: "Joining Data with pandas",
            issuer: "DataCamp",
            credentialId: "#47,134,289",
            date: "9 avril 2026",
            duration: "4 hrs",
            domain: "Python",
            pdf: "https://www.linkedin.com/safety/go/?url=https%3A%2F%2Fwww.datacamp.com%2Fcompleted%2Fstatement-of-accomplishment%2Fcourse%2Fee5c4fa7941bb28ce6fc3160b48049251e874275&urlhash=bJSm&mt=ID39DKU72xzSsIiUZ28ZjLvyKGE68AQvM4ubjdXu8ySJG4DTcEmUI14pzflcncbe3Wkh8dqmLWseoTwcmmNkWokQcmmmQaNHt_oV1DmnEjRfBOyIMAJpZD9tDyzECTcIfNVxbeWhdOdrV4YrAfu2Fl4guROjtryFEvunpR4hFPwD6sYnwiBGW6LaoC2f&isSdui=true&lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_certifications_details%3BrZLBAdFmSmymajHmgtUXvA%3D%3D",
            thumb: "assets/certs/cert_4.png"
        },
        {
            id: "47258202",
            title: "Introduction to Statistics in Python",
            issuer: "DataCamp",
            credentialId: "#47,258,202",
            date: "28 avril 2026",
            duration: "4 hrs",
            domain: "Python",
            pdf: "https://www.linkedin.com/safety/go/?url=https%3A%2F%2Fwww.datacamp.com%2Fcompleted%2Fstatement-of-accomplishment%2Fcourse%2Fadb7b75e5dfe12e99967d360de863ec2929daeb9&urlhash=fyP5&mt=27QhAedzqi0nG4XnITz5jZnN8Npjq1HyBmC4iGeOrXyX3WX56vcGz3PFpQw9i2BkD0gxXFaJjpcr3peNDaftJ5N_SZYuNwme77eiMjQLEUeAsjDjcpqOGiubSr8UmqLhGLsVwqJMUpKF_mo2Hqf3qxflAS8zZ7GIjcH9hOCg2l0s8kHiY2A9hx1XrRmw&isSdui=true&lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_certifications_details%3BrZLBAdFmSmymajHmgtUXvA%3D%3D",
            thumb: "assets/certs/cert_5.png"
        },
        {
            id: "47492223",
            title: "Introduction to Data Visualization with Matplotlib",
            issuer: "DataCamp",
            credentialId: "#47,492,223",
            date: "29 avril 2026",
            duration: "4 hrs",
            domain: "Python",
            pdf: "https://www.linkedin.com/safety/go/?url=https%3A%2F%2Fwww.datacamp.com%2Fcompleted%2Fstatement-of-accomplishment%2Fcourse%2Fa1a4476ec376c7fb4635bead5f12c18e3d61c2b5&urlhash=F4nX&mt=aFmd_23J-jtlvNYDyUsU2Zzkj6Gxsmrf0V6l6ktT2o35XUYofHhx3kNxXDD0yTnawFeezdPwlV4_al_foQ8FjKPE9PfDmZ6qMV7CzQr76gRXFq7BTE0Uu6eRddQN_5N3RMqpjeS3s4_fZaUs1AWr9gTAD8JmH7-prJZv7s67hQRPR0vM-mhHlLYHwc4Y&isSdui=true&lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_certifications_details%3BrZLBAdFmSmymajHmgtUXvA%3D%3D",
            thumb: "assets/certs/cert_6.png"
        },
        {
            id: "47520404",
            title: "Introduction to Data Visualization with Seaborn",
            issuer: "DataCamp",
            credentialId: "#47,520,404",
            date: "30 avril 2026",
            duration: "4 hrs",
            domain: "Python",
            pdf: "https://www.linkedin.com/safety/go/?url=https%3A%2F%2Fwww.datacamp.com%2Fcompleted%2Fstatement-of-accomplishment%2Fcourse%2Ffd80ec869f6543a0eb380a937bec1999cf6734f0&urlhash=sTic&mt=vtax1C8Ys_KVO0A0Y-vUieSznwBrAyhGspf43fQMOZKgGWQhKvI8SNp75SLdo0yVwlFND2OPSDrjztjf9guqKf1YYhOIpsawc8em_luc9nodV1NK1-hi2avQYXODr5QjRBv1oytldgJ7FHsnk18kU2liE1cWrPFsMnBFyVdDtQwtEO_9DMeRWWzXNXE6&isSdui=true&lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_certifications_details%3BrZLBAdFmSmymajHmgtUXvA%3D%3D",
            thumb: "assets/certs/cert_8.png"
        },
        {
            id: "47524785",
            title: "Introduction to Functions in Python",
            issuer: "DataCamp",
            credentialId: "#47,524,785",
            date: "1 mai 2026",
            duration: "3 hrs",
            domain: "Python",
            pdf: "https://www.linkedin.com/safety/go/?url=https%3A%2F%2Fwww.datacamp.com%2Fcompleted%2Fstatement-of-accomplishment%2Fcourse%2F823704f08e01a96d90653d635bd404a80a80e74b&urlhash=fTm6&mt=8MAGokllm-MjlibaUDxLyon3UZqI-UVy5aVviuLDJXxrlKuj4dBq6KkeEiqZI6zapFWge_E9ARxBAIayHpycNT2s3bjx5eRFF_hKUAkHxGSVZWHB_5e1T6WIYdKhp3AXJvULOogA4f-d-xzD7ZrkCirwjhy5JjT_iqyRqXcqxn3NlSigStQ6tms5lweO&isSdui=true&lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_certifications_details%3BrZLBAdFmSmymajHmgtUXvA%3D%3D",
            thumb: "assets/certs/cert_7.png"
        },
        {
            id: "47554202",
            title: "Exploratory Data Analysis in Python",
            issuer: "DataCamp",
            credentialId: "#47,554,202",
            date: "3 mai 2026",
            duration: "4 hrs",
            domain: "Python",
            pdf: "https://www.linkedin.com/safety/go/?url=https%3A%2F%2Fwww.datacamp.com%2Fcompleted%2Fstatement-of-accomplishment%2Fcourse%2F1fea94b2e5135542ea459080c684c36305117ac3&urlhash=pHLt&mt=knVIxieeMhmUZ_au1MTCgQzr5cRyvr5cr-d5PeAT-JaNg1aoWm70H20DTKzdV-GHN74K1liCAVs8i5OqVqUK9kxQrRA4KMWUzlAJWW5Vazq2ENcllyEcFjQ3we-JyxQeWTN_SrMlZSQQ46OFYxTwch9_ZMnBwUK0Bb3t2vqoTVl9MBI&isSdui=true&lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_certifications_details%3BrZLBAdFmSmymajHmgtUXvA%3D%3D",
            thumb: "assets/certs/cert_9.png"
        },
        {
            id: "51525272",
            title: "Introduction to Regression with statsmodels in Python",
            issuer: "DataCamp",
            credentialId: "#51,525,272",
            date: "25 Décembre 2026",
            duration: "4 hrs",
            domain: "Python",
            pdf: "https://www.linkedin.com/safety/go/?url=https%3A%2F%2Fwww.datacamp.com%2Fcompleted%2Fstatement-of-accomplishment%2Fcourse%2F6d0bb1f790f27f1f51edf81cd0bcee8cf17c4fff&urlhash=i3AV&mt=i71I4aHCEYD5ZzDogKWVTHKdLqrUgZeEqHmvIcPFFV9lxGZR6ClVXf0CrQ2OVNYZlcn10eU9JhFExlu1vToW0clBn4uzD9RLrew2ng81h0O6RWWANCCXGueAI1PZihjnl1hyMfMICNBIzQlYVfp9DGkxX9cNEOeGYyY1Wk5UH1j4dtA&isSdui=true&lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_certifications_details%3BrZLBAdFmSmymajHmgtUXvA%3D%3D",
            thumb: "assets/certs/cert_10.png"
        },
        {
            id: "51517354",
            title: "Writing Functions in Python",
            issuer: "DataCamp",
            credentialId: "#51,517,354",
            date: "24 Décembre 2026",
            duration: "4 hrs",
            domain: "Python",
            pdf: "https://www.linkedin.com/safety/go/?url=https%3A%2F%2Fwww.datacamp.com%2Fcompleted%2Fstatement-of-accomplishment%2Fcourse%2Fc7583b495b7e723a76edc08d6d73fb3a55054473&urlhash=fIC8&mt=FAA4ixdhW2pBx_vMUBNrJCtnF6uWEvuyL5faCSNr-zDQ-Gy49doXdKQTwBctsHDzW8BykHqi7YdqV5wKmdU79j843X1EK_ijR5b2wmvyc2hpkooLPVsiKyk9Ua5zvIyDbCRgoZaXKvEaZdYd2GkYGz8UxHGuMkmRuyWuPHoOKXlSJU8&isSdui=true&lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_certifications_details%3BrZLBAdFmSmymajHmgtUXvA%3D%3D",
            thumb: "assets/certs/cert_11.png"
        },
        {
            id: "48051470",
            title: "Cleaning Data in Python",
            issuer: "DataCamp",
            credentialId: "#48,051,470",
            date: "23 Décembre 2026",
            duration: "4 hrs",
            domain: "Python",
            pdf: "https://www.linkedin.com/safety/go/?url=https%3A%2F%2Fwww.datacamp.com%2Fcompleted%2Fstatement-of-accomplishment%2Fcourse%2F5bca01732a0dcd58d9f41726c35db6bd41289448&urlhash=FeP5&mt=zHa2EPW9HQ9ChsF65bs4yi8qPL7CqXbvb38i4GMVyndlG2v88vXlS2kG4wi2Dk21-yxWOmodnKOs4DgJw4ndfbxfnPaYP0fb3tYRtwt3YMckD8HG1aqIMvKtLq9GfUltnhAJHnrX8hHOpdPcdQTd4fwfnG8kDJERzLrHFB3HPercRN4&isSdui=true&lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_certifications_details%3BrZLBAdFmSmymajHmgtUXvA%3D%3D",
            thumb: "assets/certs/cert_12.png"
        }


    ],

    certificationCategories: [
        "Python",
        "Data Science",
        "Machine Learning",
        "Deep Learning",
        "SQL",
        "Cloud Computing",
        "Intelligence artificielle"
    ],

    blogCategories: [
        "Tous",
        "Analyses statistiques",
        "Réflexions Data Science",
        "Tutoriels Python & R",
        "Machine Learning",
        "Économie & Société",
        "Retours d'expérience"
    ],

    blogPosts: [{
            title: "Brouillon : Pourquoi documenter les hypothèses avant d'entraîner un modèle",
            category: "Réflexions Data Science",
            date: "À publier",
            readTime: "4 min",
            excerpt: "Espace réservé pour partager vos notes méthodologiques sur la validité des données et l'interprétabilité."
        },
        {
            title: "Brouillon : Structurer une simulation de Monte-Carlo reproductible en R",
            category: "Tutoriels Python & R",
            date: "À publier",
            readTime: "6 min",
            excerpt: "Modèle d'article pour publier vos seeds, schémas de réplication et diagnostics de convergence."
        },
        {
            title: "Brouillon : De l'économétrie classique au Machine Learning supervisé",
            category: "Analyses statistiques",
            date: "À publier",
            readTime: "5 min",
            excerpt: "Cadre de comparaison entre inférence causale, biais/variance et généralisation hors échantillon."
        }
    ]
};
