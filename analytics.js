// ==========================================
// HAZY MAY · AUDIENCE INSIGHTS
// ==========================================
//
// HOW TO UPDATE THIS PAGE
// All figures live in ANALYTICS_DATA below. Change a number here and the
// page updates itself. Nothing else needs editing.
//
// - period: shown in the source note. Add the month once you know it,
//   e.g. '30-day period · November 2026'.
// - posts: add more posts to the list to make the "typical post" figures
//   more reliable. The page works out the median automatically.
//
// ==========================================

const ANALYTICS_DATA = {

    period: '30-day period',

    overview: {
        views: 386742,
        reach: 128416,
        interactions: 8364,
        engaged: 6218,
        profileVisits: 5782,
        linkTaps: 846,
        newFollowers: 1326,
        unfollows: 112
    },

    viewsSplit: {
        followers: 28.4,
        nonFollowers: 71.6
    },

    interactions: [
        { label: 'Likes',    value: 5426 },
        { label: 'Comments', value: 684 },
        { label: 'Saves',    value: 1032 },
        { label: 'Shares',   value: 1186 },
        { label: 'Reposts',  value: 36 }
    ],

    audience: {
        age: [
            { label: '13–17', value: 0.8 },
            { label: '18–24', value: 18.2 },
            { label: '25–34', value: 46.8 },
            { label: '35–44', value: 26.4 },
            { label: '45–54', value: 5.3 },
            { label: '55–64', value: 1.8 },
            { label: '65+',   value: 0.7 }
        ],
        gender: [
            { label: 'Women', value: 78.6 },
            { label: 'Men',   value: 21.4 }
        ],
        countries: [
            { label: 'United Kingdom', value: 74.6 },
            { label: 'United States',  value: 8.2 },
            { label: 'Ireland',        value: 4.3 },
            { label: 'Australia',      value: 3.1 },
            { label: 'Canada',         value: 2.4 },
            { label: 'Other',          value: 7.4 }
        ],
        cities: [
            { label: 'Leeds',      value: 15.4 },
            { label: 'London',     value: 9.2 },
            { label: 'Manchester', value: 5.6 },
            { label: 'York',       value: 4.1 },
            { label: 'Harrogate',  value: 2.8 }
        ]
    },

    yorkshire: [
        { label: 'Leeds',                     value: 15.4 },
        { label: 'York',                      value: 4.1 },
        { label: 'Harrogate',                 value: 2.8 },
        { label: 'Sheffield',                 value: 1.9 },
        { label: 'Bradford',                  value: 1.4 },
        { label: 'Wakefield',                 value: 1.1 },
        { label: 'Other Yorkshire locations', value: 2.4 }
    ],

    // Individual posts are only used to work out the typical (median) post.
    // They are never shown on the page individually.
    posts: [
        { views: 8426,  likes: 384,  comments: 32, saves: 24,  shares: 18,  reposts: 3 },
        { views: 12783, likes: 527,  comments: 47, saves: 84,  shares: 46,  reposts: 7 },
        { views: 6842,  likes: 296,  comments: 28, saves: 19,  shares: 13,  reposts: 2 },
        { views: 32619, likes: 1182, comments: 86, saves: 147, shares: 286, reposts: 24 },
        { views: 9892,  likes: 426,  comments: 39, saves: 42,  shares: 37,  reposts: 5 }
    ]
};


// ==========================================
// CALCULATIONS
// ==========================================

function median(values) {
    const sorted = [...values].sort((a, b) => a - b);
    const mid = Math.floor(sorted.length / 2);
    return sorted.length % 2
        ? sorted[mid]
        : Math.round((sorted[mid - 1] + sorted[mid]) / 2);
}

function sum(list) {
    return list.reduce((total, item) => total + item.value, 0);
}

function round1(n) {
    return Math.round(n * 10) / 10;
}

const NUMBER_WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];

function postCountWords(n) {
    return NUMBER_WORDS[n] || String(n);
}

const D = ANALYTICS_DATA;

const TYPICAL_METRICS = [
    { key: 'views',    label: 'Views' },
    { key: 'likes',    label: 'Likes' },
    { key: 'comments', label: 'Comments' },
    { key: 'saves',    label: 'Saves' },
    { key: 'shares',   label: 'Shares' }
];

const typicalPost = {};
TYPICAL_METRICS.forEach(({ key }) => {
    typicalPost[key] = median(D.posts.map(post => post[key]));
});

const age2544 = round1(
    D.audience.age
        .filter(row => row.label === '25–34' || row.label === '35–44')
        .reduce((total, row) => total + row.value, 0)
);

const yorkshireTotal = round1(sum(D.yorkshire));
const interactionsTotal = sum(D.interactions);

// Values used by the counting numbers (data-count="...")
const COUNT_VALUES = {
    ...D.overview,
    netFollowers: D.overview.newFollowers - D.overview.unfollows,
    followersPct: D.viewsSplit.followers,
    nonFollowersPct: D.viewsSplit.nonFollowers,
    yorkshireTotal: yorkshireTotal
};
TYPICAL_METRICS.forEach(({ key }) => {
    COUNT_VALUES['typical_' + key] = typicalPost[key];
});


// ==========================================
// HELPERS
// ==========================================

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function formatNumber(value, decimals = 0) {
    return value.toLocaleString('en-GB', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals
    });
}

function formatPct(value) {
    return formatNumber(value, 1) + '%';
}

function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
}


// ==========================================
// PERIOD + SOURCE NOTES
// ==========================================

function setupPeriod() {
    const period = document.querySelector('[data-period]');
    const source = document.querySelector('[data-source]');

    if (period) period.textContent = 'Instagram Insights · ' + D.period;
    if (source) source.textContent = 'Source: Instagram Insights · ' + D.period + ' · Figures updated manually';
}


// ==========================================
// COUNTING NUMBERS
// ==========================================

function renderCount(node, value) {
    const decimals = Number(node.dataset.decimals || 0);
    const prefix = node.dataset.prefix || '';
    const suffix = node.dataset.suffix || '';
    node.textContent = prefix + formatNumber(value, decimals) + suffix;
}

function animateCount(node) {
    const target = COUNT_VALUES[node.dataset.count];
    if (typeof target !== 'number') return;

    if (prefersReducedMotion) {
        renderCount(node, target);
        return;
    }

    const duration = 1400;
    const start = performance.now();
    const decimals = Number(node.dataset.decimals || 0);
    const factor = Math.pow(10, decimals);

    function frame(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        renderCount(node, Math.round(target * eased * factor) / factor);
        if (progress < 1) requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
}

function setupCounts() {
    document.querySelectorAll('[data-count]').forEach(node => {
        const target = COUNT_VALUES[node.dataset.count];
        if (typeof target === 'number') renderCount(node, target);
        node.setAttribute('aria-label', node.textContent);
    });
}


// ==========================================
// REVEAL ON SCROLL
// ==========================================

function onFirstView(node, callback) {
    if (!('IntersectionObserver' in window)) {
        callback();
        return;
    }

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                callback();
                observer.disconnect();
            }
        });
    }, { threshold: 0.2 });

    observer.observe(node);
}

function setupReveal() {
    document.querySelectorAll('[data-reveal]').forEach(block => {
        onFirstView(block, () => {
            block.classList.add('is-visible');
            block.querySelectorAll('[data-count]').forEach(animateCount);
        });
    });
}


// ==========================================
// FOLLOWER / NON-FOLLOWER SPLIT
// ==========================================

function setupSplit() {
    const fill = document.querySelector('[data-split-fill]');
    if (fill) fill.style.setProperty('--an-split', D.viewsSplit.nonFollowers + '%');
}


// ==========================================
// AUDIENCE TABS
// ==========================================

const DEMO_CALLOUTS = {
    age: () => [formatPct(age2544), 'of my audience is aged 25\u2060–\u206044'],
    gender: () => [formatPct(D.audience.gender[0].value), 'of my audience are women'],
    countries: () => [formatPct(D.audience.countries[0].value), 'of my audience is in the United Kingdom'],
    cities: () => [formatPct(D.audience.cities[0].value), 'of my audience is in ' + D.audience.cities[0].label + ', my largest city']
};

function renderDemo(key) {
    const list = document.querySelector('[data-demo-bars]');
    const calloutValue = document.querySelector('[data-demo-callout-value]');
    const calloutLabel = document.querySelector('[data-demo-callout-label]');
    if (!list) return;

    const rows = D.audience[key];
    const max = Math.max(...rows.map(row => row.value));
    const [value, label] = DEMO_CALLOUTS[key]();

    calloutValue.textContent = value;
    calloutLabel.textContent = label;

    list.classList.remove('is-ready');
    list.innerHTML = '';

    rows.forEach((row, index) => {
        const item = el('li', 'an-bar');
        if (row.value === max) item.classList.add('is-top');

        const name = el('span', 'an-bar-label', row.label);
        const track = el('span', 'an-bar-track');
        const fill = el('span', 'an-bar-fill');
        const val = el('span', 'an-bar-value', formatPct(row.value));

        fill.style.setProperty('--an-bar', (row.value / max * 100) + '%');
        fill.style.transitionDelay = (index * 45) + 'ms';
        track.setAttribute('aria-hidden', 'true');

        track.appendChild(fill);
        item.append(name, track, val);
        list.appendChild(item);
    });

    // Let the empty bars paint, then grow them
    requestAnimationFrame(() => {
        requestAnimationFrame(() => list.classList.add('is-ready'));
    });
}

function setupDemographics() {
    const tabs = Array.from(document.querySelectorAll('.an-tab'));
    const panel = document.getElementById('an-demo-panel');
    if (!tabs.length) return;

    function select(tab, focus) {
        tabs.forEach(t => {
            const active = t === tab;
            t.setAttribute('aria-selected', String(active));
            t.tabIndex = active ? 0 : -1;
        });
        panel.setAttribute('aria-labelledby', tab.id);
        if (focus) tab.focus();
        renderDemo(tab.dataset.demo);
    }

    tabs.forEach((tab, index) => {
        tab.addEventListener('click', () => select(tab, false));
        tab.addEventListener('keydown', e => {
            let next = null;
            if (e.key === 'ArrowRight') next = tabs[(index + 1) % tabs.length];
            if (e.key === 'ArrowLeft') next = tabs[(index - 1 + tabs.length) % tabs.length];
            if (e.key === 'Home') next = tabs[0];
            if (e.key === 'End') next = tabs[tabs.length - 1];
            if (next) {
                e.preventDefault();
                select(next, true);
            }
        });
    });

    // Draw the first view when the chart scrolls into sight
    renderDemo('age');
    const list = document.querySelector('[data-demo-bars]');
    list.classList.remove('is-ready');
    onFirstView(list, () => list.classList.add('is-ready'));
}


// ==========================================
// YORKSHIRE LIST
// ==========================================

function setupYorkshire() {
    const list = document.querySelector('[data-yorkshire-list]');
    if (!list) return;

    D.yorkshire.forEach(row => {
        const item = el('li', 'an-yorkshire-row');
        item.append(
            el('span', 'an-yorkshire-place', row.label),
            el('span', 'an-yorkshire-leader'),
            el('span', 'an-yorkshire-pct', formatPct(row.value))
        );
        list.appendChild(item);
    });

    const total = el('li', 'an-yorkshire-row an-yorkshire-row--total');
    total.append(
        el('span', 'an-yorkshire-place', 'Yorkshire total'),
        el('span', 'an-yorkshire-leader'),
        el('span', 'an-yorkshire-pct', formatPct(yorkshireTotal))
    );
    list.appendChild(total);
}


// ==========================================
// ENGAGEMENT BREAKDOWN
// ==========================================

function setupEngagement() {
    const stack = document.querySelector('[data-engage-stack]');
    const legend = document.querySelector('[data-engage-legend]');
    const detail = document.querySelector('[data-engage-detail]');
    if (!stack || !legend) return;

    const container = stack.closest('.an-engage');
    const segments = [];
    const buttons = [];

    function describe(row) {
        const share = round1(row.value / interactionsTotal * 100);
        return row.label + ': ' + formatNumber(row.value) + ' · ' + formatPct(share) + ' of all interactions';
    }

    const savesShares = D.interactions
        .filter(row => row.label === 'Saves' || row.label === 'Shares')
        .reduce((total, row) => total + row.value, 0);
    const defaultText = formatNumber(interactionsTotal) + ' interactions in total · saves and shares make up '
        + formatPct(round1(savesShares / interactionsTotal * 100));

    function highlight(index) {
        container.classList.toggle('has-focus', index !== null);
        segments.forEach((seg, i) => seg.classList.toggle('is-active', i === index));
        buttons.forEach((btn, i) => {
            btn.classList.toggle('is-active', i === index);
            btn.setAttribute('aria-pressed', String(i === index));
        });
        detail.textContent = index === null ? defaultText : describe(D.interactions[index]);
    }

    let pinned = null;

    D.interactions.forEach((row, index) => {
        const share = row.value / interactionsTotal * 100;

        const seg = el('span', 'an-stack-seg an-tone-' + index);
        seg.style.setProperty('--an-seg', share + '%');
        seg.addEventListener('mouseenter', () => highlight(index));
        seg.addEventListener('mouseleave', () => highlight(pinned));
        stack.appendChild(seg);
        segments.push(seg);

        const item = el('li');
        const btn = el('button', 'an-legend-item');
        btn.type = 'button';
        btn.setAttribute('aria-pressed', 'false');

        const swatch = el('span', 'an-swatch an-tone-' + index);
        swatch.setAttribute('aria-hidden', 'true');

        btn.append(
            swatch,
            el('span', 'an-legend-label', row.label),
            el('span', 'an-legend-value', formatNumber(row.value)),
            el('span', 'an-legend-pct', formatPct(round1(share)))
        );

        btn.addEventListener('mouseenter', () => highlight(index));
        btn.addEventListener('mouseleave', () => highlight(pinned));
        btn.addEventListener('click', () => {
            pinned = pinned === index ? null : index;
            highlight(pinned);
        });

        item.appendChild(btn);
        legend.appendChild(item);
        buttons.push(btn);
    });

    highlight(null);
}


// ==========================================
// TYPICAL POST
// ==========================================

function setupTypicalPost() {
    const grid = document.querySelector('[data-typical-grid]');
    const note = document.querySelector('[data-typical-note]');
    if (!grid) return;

    TYPICAL_METRICS.forEach(({ key, label }) => {
        const cell = el('div', 'an-typical-item');
        const value = el('span', 'an-typical-value');
        value.dataset.count = 'typical_' + key;
        cell.append(value, el('span', 'an-figure-label', label));
        grid.appendChild(cell);
    });

    if (note) {
        const count = D.posts.length;
        const words = postCountWords(count);
        note.textContent = 'Median across ' + words + ' sampled post' + (count === 1 ? '' : 's')
            + ', so a single standout post doesn’t skew the picture.';
    }
}


// ==========================================
// INITIALISE
// ==========================================

function initAnalytics() {
    document.documentElement.classList.add('an-js');

    setupPeriod();
    setupTypicalPost();
    setupYorkshire();
    setupEngagement();
    setupSplit();
    setupCounts();
    setupDemographics();
    setupReveal();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAnalytics);
} else {
    initAnalytics();
}
