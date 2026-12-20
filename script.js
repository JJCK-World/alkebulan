'use strict';

/* ==========================================
   ALKEBULAN — LES MÉMOIRES DE L'AFRIQUE
   VERSION 1.2
   Copyright © 2026 Jimmy Jean Charles Kaisse
========================================== */

const themes = [
    {
        day: 'Lundi',
        icon: '👑',
        title: 'Les Couronnes d’Afrique',
        category: 'Rois et reines',
        topic: 'Souverains et dynasties',
        example: 'Scorpion Ier'
    },
    {
        day: 'Mardi',
        icon: '📜',
        title: 'Les Mémoires des anciens',
        category: 'Royaumes et empires',
        topic: 'Civilisations et histoire',
        example: 'Empire du Mali'
    },
    {
        day: 'Mercredi',
        icon: '🔥',
        title: 'Mythes et légendes',
        category: 'Mythologies',
        topic: 'Croyances et traditions orales',
        example: 'Anansi'
    },
    {
        day: 'Jeudi',
        icon: '🛡️',
        title: 'Les Guerriers d’Afrique',
        category: 'Guerriers et résistances',
        topic: 'Personnalités et résistances',
        example: 'Les guerrières du Dahomey'
    },
    {
        day: 'Vendredi',
        icon: '🗣️',
        title: 'La Voix des peuples',
        category: 'Peuples et langues',
        topic: 'Cultures, langues et écritures',
        example: 'Le kiswahili'
    },
    {
        day: 'Samedi',
        icon: '🦁',
        title: 'Afrique sauvage',
        category: 'Faune et flore',
        topic: 'Biodiversité et écosystèmes',
        example: 'Le lion'
    },
    {
        day: 'Dimanche',
        icon: '🌍',
        title: 'Les Trésors d’Afrique',
        category: 'Sciences et patrimoine',
        topic: 'Arts, savoirs et géographie',
        example: 'Tombouctou'
    }
];


/* ==========================================
   BASE DOCUMENTAIRE
========================================== */

const articles = [

    /* PRÉSENTATION */

    {
        title: 'Bienvenue sur ALKEBULAN — Les mémoires de l’Afrique',
        category: 'Présentation',
        date: '2026-12-19',
        image: 'assets/lancement.png',
        keywords: 'lancement histoire Afrique patrimoine transmission',

        excerpt: 'Un voyage documentaire à travers les âges, fondé sur la recherche, la vérification des informations et le respect des cultures africaines.',

        body: [
            'Bienvenue sur ALKEBULAN, un média indépendant consacré à la découverte, à la préservation et à la transmission du patrimoine africain.',

            'Notre ambition est de faire découvrir la richesse historique, culturelle, spirituelle, linguistique et naturelle de l’Afrique, de la préhistoire à nos jours.',

            'Chaque jour, une nouvelle thématique nous permettra d’explorer les grandes figures historiques, les civilisations, les mythologies, les peuples, les langues, la nature et les savoirs.',

            'Nos publications reposeront sur des recherches documentaires, des sources vérifiables et une distinction rigoureuse entre faits historiques, traditions orales, croyances et hypothèses.',

            'ALKEBULAN porte un nom symbolique en hommage aux mémoires de l’Afrique, à la diversité de ses peuples et à leur héritage.',

            'Notre objectif n’est pas de réinventer l’histoire, mais de la découvrir, de la comprendre et de la transmettre.',

            'Parce qu’un patrimoine que l’on transmet est un patrimoine que l’on préserve.'
        ],

        sources: [
            {
                name: 'UNESCO — Histoire générale de l’Afrique',
                url: 'https://www.unesco.org/fr/general-history-africa'
            }
        ],

        author: 'Jimmy Jean Charles Kaisse (JJCK)'
    },


    /* ======================================
       ROIS ET REINES — ANTIQUITÉ
    ====================================== */

    {
        title: 'Scorpion Ier — Aux origines de la royauté africaine',
        category: 'Rois et reines',
        date: '2026-12-20',
        image: 'assets/couverture.png',
        keywords: 'Scorpion Ier Egypte Abydos antiquite roi Nil Naqada',

        excerpt: 'À la découverte des origines de la royauté africaine, il y a plus de cinq millénaires.',

        body: [
            'Scorpion Ier est le nom attribué à un souverain présumé de l’Égypte prédynastique, à la fin du IVe millénaire avant notre ère.',

            'Bien avant la construction des grandes pyramides de Gizeh, les premières institutions royales prenaient forme dans la vallée du Nil.',

            'En 1988, une équipe dirigée par Günter Dreyer mit au jour la tombe U-j dans la nécropole d’Abydos.',

            'Cette sépulture contenait notamment un sceptre en ivoire, de nombreux récipients et de petites étiquettes inscrites.',

            'Ces inscriptions comptent parmi les plus anciens témoignages connus de l’écriture égyptienne.',

            'La tombe est généralement datée autour de 3250 à 3200 avant J.-C.',

            'Son attribution à Scorpion Ier demeure une hypothèse archéologique.',

            'Son visage, les dates exactes de son règne et les limites de son territoire restent inconnus.',

            'Il ne doit pas être confondu avec Scorpion II, un souverain présumé plus tardif.',

            'Ces découvertes témoignent de l’ancienneté des institutions politiques et des pratiques administratives dans la vallée du Nil.'
        ],

        sources: [
            {
                name: 'Oxford Academic — Les origines de l’écriture égyptienne',
                url: 'https://academic.oup.com/edited-volume/43506/chapter/364131674'
            },
            {
                name: 'Université de Chicago — Tombe U-j à Abydos',
                url: 'https://isac-idb-static.uchicago.edu/multimedia/88/oimp33.pdf'
            },
            {
                name: 'Cambridge University Press — The Birth of the State',
                url: 'https://www.cambridge.org/core/books/worlds-of-the-indian-ocean/birth-of-the-state/B1C0C980A44DFF3EC38C4FFBBA0F7D12'
            }
        ],

        author: 'ALKEBULAN — JJCK'
    },


    /* ROIS ET REINES — MOYEN ÂGE */

    {
        title: 'Mansa Moussa — Le souverain de l’Empire du Mali',
        category: 'Rois et reines',
        date: '2026-12-20',
        image: 'assets/couverture.png',
        keywords: 'Mansa Moussa Kankan Musa Mali souverain or',

        excerpt: 'Découvrez l’un des souverains les plus célèbres de l’histoire africaine.',

        body: [
            'Mansa Moussa, également appelé Kankan Moussa, gouverna l’Empire du Mali durant la première moitié du XIVe siècle.',

            'Son empire bénéficiait notamment du commerce de l’or et du sel.',

            'En 1324, son pèlerinage à La Mecque contribua à faire connaître la puissance économique du Mali au-delà de l’Afrique occidentale.',

            'Il favorisa le développement de centres culturels et intellectuels comme Tombouctou.',

            'Sa fortune exacte demeure impossible à établir avec certitude.'
        ],

        sources: [
            {
                name: 'National Geographic — Mansa Musa',
                url: 'https://education.nationalgeographic.org/resource/mansa-musa-musa-i-mali/'
            }
        ],

        author: 'ALKEBULAN — JJCK'
    },


    /* ROYAUMES ET EMPIRES */

    {
        title: 'L’Empire du Mali — Une grande puissance africaine',
        category: 'Royaumes et empires',
        date: '2026-12-20',
        image: 'assets/couverture.png',
        keywords: 'Mali Soundiata Keita Mandingue empire Sahel',

        excerpt: 'Une civilisation majeure de l’Afrique occidentale médiévale.',

        body: [
            'L’Empire du Mali naquit au XIIIe siècle sous l’impulsion de Soundiata Keïta.',

            'Vers 1235, sa victoire sur le royaume du Sosso marqua une étape majeure dans la formation de l’empire.',

            'Sa puissance reposait notamment sur les échanges commerciaux, les ressources naturelles et le contrôle de territoires stratégiques.',

            'Le commerce transsaharien reliait l’Afrique occidentale à l’Afrique du Nord.',

            'Les traditions orales mandingues préservent encore aujourd’hui la mémoire de Soundiata Keïta.'
        ],

        sources: [
            {
                name: 'Metropolitan Museum of Art',
                url: 'https://www.metmuseum.org/toah/ht/07/afu.html'
            },
            {
                name: 'British Museum — Royaumes africains',
                url: 'https://www.britishmuseum.org/sites/default/files/2024-04/African_Kingdoms_Timeline.pdf'
            }
        ],

        author: 'ALKEBULAN — JJCK'
    },


    /* MYTHOLOGIES */

    {
        title: 'Anansi — L’araignée de la sagesse et de la ruse',
        category: 'Mythologies',
        date: '2026-12-20',
        image: 'assets/couverture.png',
        keywords: 'Anansi Akan Ashanti Ghana mythologie araignee',

        excerpt: 'Une figure légendaire des traditions orales du Ghana.',

        body: [
            'Anansi est un personnage emblématique des récits traditionnels akan, notamment chez les Asante du Ghana.',

            'Souvent représenté sous la forme d’une araignée, il utilise son intelligence et sa ruse pour affronter des adversaires plus puissants.',

            'Ses aventures abordent la sagesse, la cupidité, l’ingéniosité et les conséquences de la tromperie.',

            'Ces récits ont également traversé l’Atlantique et se retrouvent dans les traditions afro-caribéennes.',

            'Il existe plusieurs versions de ces légendes, transmises et transformées au fil des générations.'
        ],

        sources: [
            {
                name: 'Smithsonian Folkways — Contes du Ghana',
                url: 'https://folkways-media.si.edu/docs/folkways/artwork/FW07710.pdf'
            }
        ],

        author: 'ALKEBULAN — JJCK'
    },


    /* GUERRIERS ET RÉSISTANCES */

    {
        title: 'Les Agojie — Les guerrières du Dahomey',
        category: 'Guerriers et résistances',
        date: '2026-12-20',
        image: 'assets/couverture.png',
        keywords: 'Agojie Dahomey Benin guerrieres Behanzin',

        excerpt: 'L’histoire des unités militaires féminines du royaume du Dahomey.',

        body: [
            'Les Agojie formaient des unités militaires féminines du royaume du Dahomey, situé principalement dans l’actuel Bénin.',

            'Elles contribuèrent à la puissance militaire du royaume aux XVIIIe et XIXe siècles.',

            'Leur histoire demeure indissociable de celle de la monarchie dahoméenne et de ses conflits.',

            'Elles participèrent notamment à la résistance contre la conquête coloniale française à la fin du XIXe siècle.',

            'Leur héritage témoigne de la place historique des femmes dans certaines institutions militaires africaines.'
        ],

        sources: [
            {
                name: 'UNESCO — Les guerrières du Dahomey',
                url: 'https://shop.unesco.org/products/the-women-soldiers-of-dahomey'
            }
        ],

        author: 'ALKEBULAN — JJCK'
    },


    /* PEUPLES ET LANGUES */

    {
        title: 'Le kiswahili — Une langue qui unit les peuples',
        category: 'Peuples et langues',
        date: '2026-12-20',
        image: 'assets/couverture.png',
        keywords: 'Swahili Kiswahili langues Afrique Kenya Tanzanie',

        excerpt: 'Découvrez une grande langue de communication africaine.',

        body: [
            'Le kiswahili appartient à la famille des langues bantoues.',

            'Son développement historique est lié aux communautés de la côte orientale africaine et à leurs échanges commerciaux.',

            'Il est aujourd’hui largement utilisé en Afrique orientale, centrale et australe.',

            'L’UNESCO célèbre la Journée mondiale du kiswahili chaque 7 juillet.',

            'Jambo : Bonjour.',

            'Asante : Merci.',

            'Rafiki : Ami.',

            'Karibu : Bienvenue.'
        ],

        sources: [
            {
                name: 'UNESCO — Journée mondiale du kiswahili',
                url: 'https://www.unesco.org/fr/days/kiswahili-language'
            }
        ],

        author: 'ALKEBULAN — JJCK'
    },


    /* FAUNE ET FLORE */

    {
        title: 'Le lion — Symbole de puissance',
        category: 'Faune et flore',
        date: '2026-12-20',
        image: 'assets/couverture.png',
        keywords: 'Lion Panthera leo savane animaux biodiversite',

        excerpt: 'À la découverte de l’un des grands félins du continent africain.',

        body: [
            'Le lion, Panthera leo, est l’un des plus grands félins du monde.',

            'Contrairement à la plupart des félins, il possède une organisation sociale fondée sur la vie en groupe.',

            'Il fréquente notamment les savanes, les prairies et les milieux boisés ouverts.',

            'Dans de nombreuses cultures, le lion représente la force, le courage et l’autorité.',

            'La disparition de ses habitats et les conflits avec les populations humaines constituent des enjeux importants pour sa conservation.'
        ],

        sources: [
            {
                name: 'UICN — Évaluation documentaire sur le lion',
                url: 'https://portals.iucn.org/library/sites/library/files/documents/CITES-007-2016-En.pdf'
            }
        ],

        author: 'ALKEBULAN — JJCK'
    },


    /* SCIENCES ET PATRIMOINE */

    {
        title: 'Tombouctou — Les mémoires du savoir africain',
        category: 'Sciences et patrimoine',
        date: '2026-12-20',
        image: 'assets/couverture.png',
        keywords: 'Tombouctou manuscrits Sankore Mali sciences',

        excerpt: 'Un patrimoine intellectuel exceptionnel transmis au fil des siècles.',

        body: [
            'Tombouctou, située dans l’actuel Mali, fut un important centre commercial, religieux et intellectuel.',

            'La ville connut un rayonnement particulièrement important aux XVe et XVIe siècles.',

            'Ses collections de manuscrits témoignent de traditions savantes portant notamment sur les mathématiques, la médecine, l’astronomie, le droit et la littérature.',

            'Les mosquées de Djingareyber, Sankoré et Sidi Yahia constituent des monuments majeurs de son patrimoine.',

            'Tombouctou est inscrite au patrimoine mondial de l’UNESCO depuis 1988.'
        ],

        sources: [
            {
                name: 'UNESCO — Patrimoine mondial de Tombouctou',
                url: 'https://whc.unesco.org/fr/list/119'
            }
        ],

        author: 'ALKEBULAN — JJCK'
    }

];


/* ==========================================
   OUTILS INTERNES
========================================== */

const $ = id => document.getElementById(id);

function el(tag, text, cls) {

    const e = document.createElement(tag);

    if (text) e.textContent = text;

    if (cls) e.className = cls;

    return e;
}

function norm(text) {

    return String(text || '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase();
}


/* ==========================================
   RUBRIQUES ET CALENDRIER
========================================== */

themes.forEach(t => {

    const option = el('option', t.category);

    option.value = t.category;

    $('categorie').append(option);

    const card = el('button', null, 'theme');

    card.type = 'button';

    card.append(
        el('span', t.icon, 'theme-icon'),
        el('strong', t.category),
        el('small', t.topic)
    );

    card.addEventListener('click', () => {

        $('categorie').value = t.category;

        $('recherche').value = '';

        render();

        $('publications').scrollIntoView({
            behavior: 'smooth'
        });

    });

    $('themes').append(card);

    const day = el('div', null, 'day');

    day.append(
        el('strong', t.day),
        el('span', t.title),
        el('small', 'Sujet prévu : ' + t.example)
    );

    $('calendrier').append(day);

});


/* ==========================================
   MOTEUR DE RECHERCHE
========================================== */

function render() {

    const query = norm(
        $('recherche').value.trim()
    );

    const category = $('categorie').value;

    const found = articles.filter(a => {

        const matchCategory =
            !category || a.category === category;

        const content = norm([
            a.title,
            a.category,
            a.keywords,
            a.excerpt,
            ...a.body
        ].join(' '));

        return matchCategory &&
            (!query || content.includes(query));

    });

    $('articles').replaceChildren();

    $('resultats').textContent =
        found.length + ' publication' +
        (found.length === 1 ? '' : 's');

    if (!found.length) {

        $('articles').append(
            el(
                'p',
                category && !query
                    ? 'Cette rubrique est en préparation.'
                    : 'Aucune publication ne correspond à cette recherche.',
                'empty'
            )
        );

        return;
    }


    /* AFFICHAGE DES PUBLICATIONS */

    found.forEach(a => {

        const article = el(
            'article',
            null,
            'article'
        );

        const img = el('img');

        img.src = a.image;

        img.alt = 'Illustration générale ALKEBULAN';

        img.loading = 'lazy';

        img.addEventListener('error', () => {

            img.hidden = true;

        }, { once: true });

        const copy = el(
            'div',
            null,
            'article-text'
        );

        const time = el(
            'time',
            new Date(a.date + 'T12:00:00Z')
                .toLocaleDateString('fr-FR', {
                    dateStyle: 'long',
                    timeZone: 'UTC'
                })
        );

        time.dateTime = a.date;

        const details = el('details');

        details.append(
            el(
                'summary',
                'Lire la publication complète'
            )
        );

        a.body.forEach(p => {

            details.append(el('p', p));

        });


        /* RÉFÉRENCES DOCUMENTAIRES */

        if (a.sources && a.sources.length) {

            details.append(
                el('h4', 'Sources documentaires')
            );

            const sourceList = el('ul');

            a.sources.forEach(source => {

                const item = el('li');

                const link = el(
                    'a',
                    source.name
                );

                link.href = source.url;

                link.target = '_blank';

                link.rel = 'noopener noreferrer';

                item.append(link);

                sourceList.append(item);

            });

            details.append(sourceList);

        }

        details.append(
            el('p', '— ' + a.author),
            el(
                'p',
                'Illustration artistique générale générée par IA.',
                'credit'
            )
        );

        copy.append(
            el('p', a.category, 'eyebrow'),
            time,
            el('h3', a.title),
            el('p', a.excerpt),
            details
        );

        article.append(img, copy);

        $('articles').append(article);

    });

}


/* ==========================================
   ÉVÉNEMENTS
========================================== */

$('recherche').addEventListener(
    'input',
    render
);

$('categorie').addEventListener(
    'change',
    render
);

render();


/* ==========================================
   MENU MOBILE
========================================== */

const button = document.querySelector(
    '.menu-button'
);

const nav = $('navigation');

button.addEventListener('click', () => {

    const open = nav.classList.toggle('open');

    button.setAttribute(
        'aria-expanded',
        String(open)
    );

});

nav.querySelectorAll('a').forEach(a => {

    a.addEventListener('click', () => {

        nav.classList.remove('open');

        button.setAttribute(
            'aria-expanded',
            'false'
        );

    });

});


/* ==========================================
   ALKEBULAN VERSION 1.2
   FIN DU PROGRAMME
   Copyright © 2026 JJCK
========================================== */
