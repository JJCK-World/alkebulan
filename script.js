'use strict';

const themes = [
    {
        day: 'Lundi',
        icon: '👑',
        title: 'Les Couronnes d’Afrique',
        category: 'Rois et reines',
        topic: 'Souverains et dynasties',
        example: 'Mansa Moussa'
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
        example: 'Guerrières du Dahomey'
    },
    {
        day: 'Vendredi',
        icon: '🗣️',
        title: 'La Voix des peuples',
        category: 'Peuples et langues',
        topic: 'Cultures, langues et écritures',
        example: 'Le swahili'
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

const articles = [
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

        author: 'Jimmy Jean Charles Kaisse (JJCK)'
    }
];

const $ = id => document.getElementById(id);

function el(tag, text, cls) {
    const e = document.createElement(tag);

    if (text) e.textContent = text;
    if (cls) e.className = cls;

    return e;
}

function norm(t) {
    return t.normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase();
}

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

        $('publications').scrollIntoView();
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

function render() {

    const query = norm($('recherche').value.trim());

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
                    ? 'Cette rubrique est en préparation. Revenez découvrir nos prochains articles.'
                    : 'Aucune publication ne correspond à cette recherche.',
                'empty'
            )
        );

        return;
    }

    found.forEach(a => {

        const article = el('article', null, 'article');

        const img = el('img');

        img.src = a.image;
        img.alt = 'Illustration artistique de la publication';
        img.loading = 'lazy';

        const copy = el('div', null, 'article-text');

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
            el('summary', 'Lire la publication complète')
        );

        a.body.forEach(p => {
            details.append(el('p', p));
        });

        details.append(
            el('p', '— ' + a.author),
            el('p', 'Illustration générée par IA.', 'credit')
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

$('recherche').addEventListener('input', render);

$('categorie').addEventListener('change', render);

render();

const button = document.querySelector('.menu-button');
const nav = $('navigation');

button.addEventListener('click', () => {

    const open = nav.classList.toggle('open');

    button.setAttribute('aria-expanded', String(open));
});

nav.querySelectorAll('a').forEach(a => {

    a.addEventListener('click', () => {

        nav.classList.remove('open');

        button.setAttribute('aria-expanded', 'false');
    });
});
