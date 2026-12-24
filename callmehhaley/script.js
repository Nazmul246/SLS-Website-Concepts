{
const STORE = "https://www.callmehhaley.com/products/";
const cut = n => `images/cut/${n}.webp`;
const cdn = f => `images/variants/${f.split("?")[0]}`;
const isStudio = src => src.startsWith("images/variants/");
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const heartSvg = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20S3.5 15 3.5 9A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8.5 2c0 6-8.5 11-8.5 11Z"/></svg>';

/* ---------- Currency ---------- */
const FLAGS = {
  USD: '<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="#fff"/><path fill="#d22f27" d="M0 0h24v3H0zm0 6h24v3H0zm0 6h24v3H0zm0 6h24v3H0z"/><rect width="12" height="12" fill="#1e50a0"/></svg>',
  CAD: '<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="#fff"/><path fill="#d22f27" d="M0 0h6v24H0zm18 0h6v24h-6zM12 6l1.5 4h3l-2.3 2 .9 3.5L12 13.7 8.9 15.5l.9-3.5L7.5 10h3z"/></svg>',
  EUR: '<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="#1e50a0"/><circle cx="12" cy="12" r="6" fill="none" stroke="#ffd02e" stroke-width="2" stroke-dasharray="1.5 3.2"/></svg>',
  GBP: '<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="#1e50a0"/><path stroke="#fff" stroke-width="4" d="M0 0l24 24M24 0L0 24M12 0v24M0 12h24"/><path stroke="#d22f27" stroke-width="2" d="M12 0v24M0 12h24"/></svg>'
};
const CURRENCIES = {
  USD: { sym: "$", rate: 1 },
  CAD: { sym: "CA$", rate: 1.38 },
  EUR: { sym: "€", rate: 0.92 },
  GBP: { sym: "£", rate: 0.79 }
};
let currency = "USD";
try { const c = localStorage.getItem("cmh-curr"); if (CURRENCIES[c]) currency = c; } catch {}
const money = n => {
  const { sym, rate } = CURRENCIES[currency] || CURRENCIES.USD;
  return sym + (n * rate).toFixed(2);
};

/* ---------- Color & Variant Helpers ---------- */
const TINT = { moon: "#dccfff", fairy: "#ffc4e6", boba: "#ffd9b8", rain: "#b9e6ff", gold: "#ffe88f", mint: "#c3f2da" };
const HEX = {
  "Light Pink": "#f7c5d8", "Pink": "#f9bcc6", "Baby Pink": "#f7b8cc", "Soft Pink": "#fbd7df",
  "Charity Pink": "#f497b8", "Azalea": "#f26ba7", "Heliconia": "#e6397d", "Berry": "#b92f78",
  "White": "#f8f9fa", "Ash": "#e6e7e1", "Athletic Heather": "#d4d6d5", "Sport Grey": "#b7b9bd",
  "Heather Dust": "#dcd3c9", "Dark Heather": "#595b60", "Asphalt": "#575755", "Black Heather": "#2c2d30",
  "Black": "#17171a", "Light Blue": "#add6eb", "Baby Blue": "#a5d3ec", "Carolina Blue": "#7ca9d9",
  "Heather Carolina Blue": "#85aed7", "Heather Columbia Blue": "#95bcde", "Heather Aqua": "#74c2cd",
  "Aqua": "#1090b5", "Teal": "#1d8a8a", "Glossy White": "#eef6ff"
};
const cols = (firstName, firstSrc, extras) => [
  { n: firstName, c: HEX[firstName], src: firstSrc },
  ...Object.entries(extras).map(([n, src]) => ({ n, c: HEX[n], src: src.includes("/") ? src : cdn(src) }))
];

const products = [
  {
    id: "fairy-hoodie", name: "Rainbow Fairy Hoodie", type: "hoodie", tint: TINT.fairy,
    adult: ["callmehhaley-rainbow-fairy-hoodie", 54.99],
    kids: ["kids-youth-callmehhaley-rainbow-fairy-hoodie", 54.99],
    adultColors: cols("Light Pink", cut("fairy-hoodie"), {
      "Black": "unisex-heavy-blend-hoodie-black-front-6b1b4297b5025.jpg?v=1796948654",
      "Heliconia": "unisex-heavy-blend-hoodie-heliconia-front-6b1b4297b5713.jpg?v=1796948654",
      "Carolina Blue": "unisex-heavy-blend-hoodie-carolina-blue-front-6b1b4297b692c.jpg?v=1796948654",
      "Azalea": "unisex-heavy-blend-hoodie-azalea-front-6b1b4297b7e33.jpg?v=1796948654",
      "Light Blue": "unisex-heavy-blend-hoodie-light-blue-front-6b1b4297b94ce.jpg?v=1796948654",
      "Ash": "unisex-heavy-blend-hoodie-ash-front-6b1b4297bb537.jpg?v=1796948654",
      "White": "unisex-heavy-blend-hoodie-white-front-6b1b4297be041.jpg?v=1796948654"
    }),
    kidsColors: cols("Light Pink", cut("fairy-hoodie"), {
      "Black": "youth-heavy-blend-hoodie-black-front-6b1b3e97cd178.jpg?v=1796947623",
      "Dark Heather": "youth-heavy-blend-hoodie-dark-heather-front-6b1b3e97cd27a.jpg?v=1796947622",
      "Carolina Blue": "youth-heavy-blend-hoodie-carolina-blue-front-6b1b3e97cd395.jpg?v=1796947623",
      "Sport Grey": "youth-heavy-blend-hoodie-sport-grey-front-6b1b3e97cd510.jpg?v=1796947623",
      "White": "youth-heavy-blend-hoodie-white-front-6b1b3e97cd785.jpg?v=1796947623"
    })
  },
  {
    id: "moon-hoodie", name: "Sleepy Moon Hoodie", type: "hoodie", tint: TINT.moon,
    adult: ["callmehhaley-sleepy-moon-hoodie", 59.99],
    kids: ["kids-youth-callmehhaley-sleepy-moon-hoodie", 54.99],
    kidsImg: "youth-moon-hoodie",
    adultColors: cols("Light Pink", cut("moon-hoodie"), {
      "Black": "unisex-heavy-blend-hoodie-black-front-6b1668899278b.jpg?v=1796630695",
      "Heliconia": "unisex-heavy-blend-hoodie-heliconia-front-6b16688992e09.jpg?v=1796630695",
      "Carolina Blue": "unisex-heavy-blend-hoodie-carolina-blue-front-6b1668899397c.jpg?v=1796630695",
      "Azalea": "unisex-heavy-blend-hoodie-azalea-front-6b16688994a43.jpg?v=1796630695",
      "Light Blue": "unisex-heavy-blend-hoodie-light-blue-front-6b16688996057.jpg?v=1796630695",
      "Ash": "unisex-heavy-blend-hoodie-ash-front-6b16688997fcb.jpg?v=1796630695",
      "White": "unisex-heavy-blend-hoodie-white-front-6b1668899a856.jpg?v=1796630695"
    }),
    kidsColors: cols("Light Pink", cut("youth-moon-hoodie"), {
      "Black": "youth-heavy-blend-hoodie-black-front-6b1668ca166a8.jpg?v=1796630745",
      "Dark Heather": "youth-heavy-blend-hoodie-dark-heather-front-6b1668ca1677a.jpg?v=1796630745",
      "Carolina Blue": "youth-heavy-blend-hoodie-carolina-blue-front-6b1668ca16864.jpg?v=1796630745",
      "Sport Grey": "youth-heavy-blend-hoodie-sport-grey-front-6b1668ca1699d.jpg?v=1796630745",
      "White": "youth-heavy-blend-hoodie-white-front-6b1668ca16b4b.jpg?v=1796630745"
    })
  },
  {
    id: "boba-hoodie", name: "Boba Time Hoodie", type: "hoodie", tint: TINT.boba,
    adult: ["callmehhaley-boba-time-hoodie", 54.99],
    kids: ["kids-youth-callmehhaley-boba-time-hoodie", 54.99],
    adultColors: cols("Light Pink", cut("boba-hoodie"), {
      "Black": "unisex-heavy-blend-hoodie-black-front-6b1b43e9bc457.jpg?v=1796948991",
      "Heliconia": "unisex-heavy-blend-hoodie-heliconia-front-6b1b43e9bcae2.jpg?v=1796948991",
      "Carolina Blue": "unisex-heavy-blend-hoodie-carolina-blue-front-6b1b43e9bd857.jpg?v=1796948991",
      "Azalea": "unisex-heavy-blend-hoodie-azalea-front-6b1b43e9be9ee.jpg?v=1796948991",
      "Light Blue": "unisex-heavy-blend-hoodie-light-blue-front-6b1b43e9c006a.jpg?v=1796948991",
      "Ash": "unisex-heavy-blend-hoodie-ash-front-6b1b43e9c1fa2.jpg?v=1796948991",
      "White": "unisex-heavy-blend-hoodie-white-front-6b1b43e9c491a.jpg?v=1796948991"
    }),
    kidsColors: cols("Light Pink", cut("boba-hoodie"), {
      "Black": "youth-heavy-blend-hoodie-black-front-6b1b3eec4ed07.jpg?v=1796947706",
      "Dark Heather": "youth-heavy-blend-hoodie-dark-heather-front-6b1b3eec4edd0.jpg?v=1796947706",
      "Carolina Blue": "youth-heavy-blend-hoodie-carolina-blue-front-6b1b3eec4eecf.jpg?v=1796947706",
      "Sport Grey": "youth-heavy-blend-hoodie-sport-grey-front-6b1b3eec4f00b.jpg?v=1796947707",
      "White": "youth-heavy-blend-hoodie-white-front-6b1b3eec4f199.jpg?v=1796947707"
    })
  },
  {
    id: "rain-hoodie", name: "Rainy Day Hoodie", type: "hoodie", tint: TINT.rain,
    adult: ["callmehhaley-rainy-day-hoodie", 54.99],
    kids: ["kids-youth-callmehhaley-rainy-day-hoodie", 54.99],
    adultColors: cols("Light Pink", cut("rain-hoodie"), {
      "Black": "unisex-heavy-blend-hoodie-black-front-6b125eff7fe80.jpg?v=1796366103",
      "Heliconia": "unisex-heavy-blend-hoodie-heliconia-front-6b125eff80643.jpg?v=1796366103",
      "Carolina Blue": "unisex-heavy-blend-hoodie-carolina-blue-front-6b125eff813d9.jpg?v=1796366103",
      "Azalea": "unisex-heavy-blend-hoodie-azalea-front-6b125eff82585.jpg?v=1796366103",
      "Light Blue": "unisex-heavy-blend-hoodie-light-blue-front-6b125eff843e0.jpg?v=1796366103",
      "Ash": "unisex-heavy-blend-hoodie-ash-front-6b125eff870e5.jpg?v=1796366104",
      "White": "unisex-heavy-blend-hoodie-white-front-6b125eff8bf55.jpg?v=1796366104"
    }),
    kidsColors: cols("Light Pink", cut("rain-hoodie"), {
      "Black": "youth-heavy-blend-hoodie-black-front-6b125e5aa73ee.jpg?v=1796365929",
      "Dark Heather": "youth-heavy-blend-hoodie-dark-heather-front-6b125e5aa74bb.jpg?v=1796365928",
      "Carolina Blue": "youth-heavy-blend-hoodie-carolina-blue-front-6b125e5aa759c.jpg?v=1796365929",
      "Sport Grey": "youth-heavy-blend-hoodie-sport-grey-front-6b125e5aa76d8.jpg?v=1796365929",
      "White": "youth-heavy-blend-hoodie-white-front-6b125e5aa7882.jpg?v=1796365928"
    })
  },
  {
    id: "moon-tee", name: "Sleepy Moon Shirt", type: "tee", tint: TINT.moon,
    adult: ["callmehhaley-sleepy-moon-shirt", 24.99],
    kids: ["youth-short-sleeve-t-shirt-3", 24.99],
    adultColors: cols("Pink", cut("moon-tee"), {
      "Black Heather": "unisex-staple-t-shirt-black-heather-front-6b1668319c48d.jpg?v=1796630597",
      "Charity Pink": "unisex-staple-t-shirt-charity-pink-front-6b1668319d13e.jpg?v=1796630597",
      "Heather Aqua": "unisex-staple-t-shirt-heather-aqua-front-6b1668319ea97.jpg?v=1796630597",
      "Teal": "unisex-staple-t-shirt-teal-front-6b166831a0c62.jpg?v=1796630597",
      "Heather Carolina Blue": "unisex-staple-t-shirt-heather-carolina-blue-front-6b166831a389d.jpg?v=1796630597",
      "Athletic Heather": "unisex-staple-t-shirt-athletic-heather-front-6b166831a70e4.jpg?v=1796630597",
      "Baby Blue": "unisex-staple-t-shirt-baby-blue-front-6b166831ac34f.jpg?v=1796630597",
      "Soft Pink": "unisex-staple-t-shirt-soft-pink-front-6b166831b2480.jpg?v=1796630597",
      "White": "unisex-staple-t-shirt-white-front-6b166831b9111.jpg?v=1796630597"
    }),
    kidsColors: cols("Pink", cut("moon-tee"), {
      "Black": "youth-staple-tee-black-front-6b166784535ea.jpg?v=1796630422",
      "Berry": "youth-staple-tee-berry-front-6b166784537d8.jpg?v=1796630422",
      "Heather Columbia Blue": "youth-staple-tee-heather-columbia-blue-front-6b16678453aca.jpg?v=1796630422",
      "Heather Dust": "youth-staple-tee-heather-dust-front-6b16678453f15.jpg?v=1796630422",
      "White": "youth-staple-tee-white-front-6b166784544e1.jpg?v=1796630422"
    })
  },
  {
    id: "fairy-tee", name: "Rainbow Fairy Shirt", type: "tee", tint: TINT.fairy,
    adult: ["callmehhaley-rainbow-fairy-shirt", 24.99],
    kids: ["kids-youth-callmehhaley-rainbow-fairy-shirt", 24.99],
    adultColors: cols("Pink", cut("fairy-tee"), {
      "Black Heather": "unisex-staple-t-shirt-black-heather-front-6b1b433db9cc6.jpg?v=1796948809",
      "Charity Pink": "unisex-staple-t-shirt-charity-pink-front-6b1b433dba75c.jpg?v=1796948809",
      "Heather Aqua": "unisex-staple-t-shirt-heather-aqua-front-6b1b433dbc070.jpg?v=1796948809",
      "Teal": "unisex-staple-t-shirt-teal-front-6b1b433dbe2ef.jpg?v=1796948809",
      "Heather Carolina Blue": "unisex-staple-t-shirt-heather-carolina-blue-front-6b1b433dc0ec8.jpg?v=1796948809",
      "Athletic Heather": "unisex-staple-t-shirt-athletic-heather-front-6b1b433dc4811.jpg?v=1796948809",
      "Baby Blue": "unisex-staple-t-shirt-baby-blue-front-6b1b433dc99ab.jpg?v=1796948809",
      "Soft Pink": "unisex-staple-t-shirt-soft-pink-front-6b1b433dcfada.jpg?v=1796948809",
      "White": "unisex-staple-t-shirt-white-front-6b1b433dd65cb.jpg?v=1796948809"
    }),
    kidsColors: cols("Pink", cut("fairy-tee"), {
      "Black": "youth-staple-tee-black-front-6b1b447f7a068.jpg?v=1796949133",
      "Berry": "youth-staple-tee-berry-front-6b1b447f7a301.jpg?v=1796949133",
      "Heather Columbia Blue": "youth-staple-tee-heather-columbia-blue-front-6b1b447f7a5de.jpg?v=1796949133",
      "Heather Dust": "youth-staple-tee-heather-dust-front-6b1b447f7aabf.jpg?v=1796949133",
      "White": "youth-staple-tee-white-front-6b1b447f7b0d3.jpg?v=1796949133"
    })
  },
  {
    id: "cloud-tee", name: "Cloud Castle T-Shirt", type: "tee", tint: TINT.rain,
    adult: ["callmehhaley-castle-t-shirt", 24.99],
    kids: ["youth-short-sleeve-t-shirt-2", 24.99],
    more: ["images/cloud-worn.jpg"],
    adultColors: cols("Pink", cut("cloud-tee"), {
      "Charity Pink": "unisex-staple-t-shirt-charity-pink-front-692fda35c4838.jpg?v=1765571698",
      "Heather Carolina Blue": "unisex-staple-t-shirt-heather-carolina-blue-front-692fda35c6d0d.jpg?v=1765571698",
      "Soft Pink": "unisex-staple-t-shirt-soft-pink-front-692fda35d24bb.jpg?v=1765571698",
      "White": "unisex-staple-t-shirt-white-front-692fda35e0889.jpg?v=1765571698"
    }),
    kidsColors: cols("Pink", cut("cloud-tee"), {
      "Athletic Heather": cut("cloud-heather"),
      "Black": "youth-staple-tee-black-front-69321d64a09d2.jpg?v=1765571725",
      "Berry": "youth-staple-tee-berry-front-69321d64a0955.jpg?v=1765571725",
      "Heather Columbia Blue": "youth-staple-tee-heather-columbia-blue-front-69321d64a0b3b.jpg?v=1765571725",
      "Heather Dust": "youth-staple-tee-heather-dust-front-69321d64a0bb1.jpg?v=1765571725"
    })
  },
  {
    id: "boba-tee", name: "Boba Time Shirt", type: "tee", tint: TINT.boba,
    adult: ["callmehhaley-boba-time-shirt", 24.99],
    kids: ["kids-youth-callmehhaley-boba-time-shirt", 24.99],
    adultColors: cols("Pink", cut("boba-tee"), {
      "Black Heather": "unisex-staple-t-shirt-black-heather-front-6b1b41d603f90.jpg?v=1796948456",
      "Charity Pink": "unisex-staple-t-shirt-charity-pink-front-6b1b41d604c56.jpg?v=1796948456",
      "Heather Aqua": "unisex-staple-t-shirt-heather-aqua-front-6b1b41d6064e9.jpg?v=1796948456",
      "Teal": "unisex-staple-t-shirt-teal-front-6b1b41d60885a.jpg?v=1796948456",
      "Heather Carolina Blue": "unisex-staple-t-shirt-heather-carolina-blue-front-6b1b41d60b546.jpg?v=1796948456",
      "Athletic Heather": "unisex-staple-t-shirt-athletic-heather-front-6b1b41d60eec1.jpg?v=1796948456",
      "Baby Blue": "unisex-staple-t-shirt-baby-blue-front-6b1b41d61426e.jpg?v=1796948456",
      "Soft Pink": "unisex-staple-t-shirt-soft-pink-front-6b1b41d61a2b5.jpg?v=1796948456",
      "White": "unisex-staple-t-shirt-white-front-6b1b41d621623.jpg?v=1796948456"
    }),
    kidsColors: cols("Pink", cut("boba-tee"), {
      "Black": "youth-staple-tee-black-front-6b1b443c160fc.jpg?v=1796949066",
      "Berry": "youth-staple-tee-berry-front-6b1b443c164b5.jpg?v=1796949066",
      "Heather Columbia Blue": "youth-staple-tee-heather-columbia-blue-front-6b1b443c168f7.jpg?v=1796949066",
      "Heather Dust": "youth-staple-tee-heather-dust-front-6b1b443c16e20.jpg?v=1796949066",
      "White": "youth-staple-tee-white-front-6b1b443c174b8.jpg?v=1796949066"
    })
  },
  {
    id: "rain-tee", name: "Rainy Day Shirt", type: "tee", tint: TINT.rain,
    adult: ["callmehhaley-rainy-day-shirt", 24.99],
    kids: ["kids-youth-callmehhaley-rainy-day-shirt", 24.99],
    adultColors: cols("Pink", cut("rain-tee"), {
      "Black Heather": "unisex-staple-t-shirt-black-heather-front-6b125f905c731.jpg?v=1796366244",
      "Charity Pink": "unisex-staple-t-shirt-charity-pink-front-6b125f905e517.jpg?v=1796366243",
      "Heather Aqua": "unisex-staple-t-shirt-heather-aqua-front-6b125f905ffc6.jpg?v=1796366243",
      "Teal": "unisex-staple-t-shirt-teal-front-6b125f9062276.jpg?v=1796366243",
      "Heather Carolina Blue": "unisex-staple-t-shirt-heather-carolina-blue-front-6b125f9064e92.jpg?v=1796366243",
      "Athletic Heather": "unisex-staple-t-shirt-athletic-heather-front-6b125f906cdaf.jpg?v=1796366243",
      "Baby Blue": "unisex-staple-t-shirt-baby-blue-front-6b125f9074533.jpg?v=1796366243",
      "Soft Pink": "unisex-staple-t-shirt-soft-pink-front-6b125f907a45a.jpg?v=1796366243",
      "White": "unisex-staple-t-shirt-white-front-6b125f9080e94.jpg?v=1796366243"
    }),
    kidsColors: cols("Pink", cut("rain-tee"), {
      "Black": "youth-staple-tee-black-front-6b12603672249.jpg?v=1796366409",
      "Berry": "youth-staple-tee-berry-front-6b126036724e7.jpg?v=1796366409",
      "Heather Columbia Blue": "youth-staple-tee-heather-columbia-blue-front-6b12603672882.jpg?v=1796366409",
      "Heather Dust": "youth-staple-tee-heather-dust-front-6b12603672ece.jpg?v=1796366409",
      "White": "youth-staple-tee-white-front-6b1260367349d.jpg?v=1796366409"
    })
  },
  {
    id: "flower-pink", name: "Flower Lounging T-Shirt", type: "tee", tint: TINT.mint,
    adult: ["unisex-t-shirt-1", 24.99],
    kids: ["youth-short-sleeve-t-shirt-1", 24.99],
    more: ["images/flower-worn.jpg"],
    adultSizes: ["XS", "S", "M", "L", "XL", "2XL", "3XL", "4XL"],
    adultColors: cols("Pink", cut("flower-pink"), {
      "Aqua": cut("flower-aqua"),
      "Ash": cut("flower-ash"),
      "Asphalt": cut("flower-asphalt"),
      "Berry": cut("flower-berry"),
      "Black": cut("flower-black"),
      "Athletic Heather": "unisex-staple-t-shirt-athletic-heather-front-6900406b9c9d7.jpg?v=1765572323",
      "Baby Blue": "unisex-staple-t-shirt-baby-blue-front-6900406b9cc19.jpg?v=1765572323"
    }),
    kidsColors: cols("Pink", cut("flower-pink"), {
      "Black": "youth-staple-tee-black-front-69321d641a60a.jpg?v=1765572048",
      "Berry": "youth-staple-tee-berry-front-69321d641a58c.jpg?v=1765572048",
      "Heather Columbia Blue": "youth-staple-tee-heather-columbia-blue-front-69321d641a772.jpg?v=1765572048",
      "Heather Dust": "youth-staple-tee-heather-dust-front-69321d641a7ea.jpg?v=1765572048",
      "White": "youth-staple-tee-white-front-69321d641ac93.jpg?v=1765572048"
    })
  },
  {
    id: "pocket-tee", name: "Pocket Mini Haley Shirt", type: "tee", tint: TINT.gold,
    adult: ["callmehhaley-pocket-square-mini-haley-shirt", 24.99],
    kids: ["kids-youth-callmehhaley-pocket-square-haley-shirt", 24.99],
    adultColors: cols("Pink", cut("pocket-tee"), {
      "Black Heather": "unisex-staple-t-shirt-black-heather-front-6b125ffc39a99.jpg?v=1796366352",
      "Charity Pink": "unisex-staple-t-shirt-charity-pink-front-6b125ffc3a695.jpg?v=1796366352",
      "Heather Aqua": "unisex-staple-t-shirt-heather-aqua-front-6b125ffc3bea2.jpg?v=1796366352",
      "Teal": "unisex-staple-t-shirt-teal-front-6b125ffc3e044.jpg?v=1796366352",
      "Heather Carolina Blue": "unisex-staple-t-shirt-heather-carolina-blue-front-6b125ffc40a2b.jpg?v=1796366352",
      "Athletic Heather": "unisex-staple-t-shirt-athletic-heather-front-6b125ffc43f94.jpg?v=1796366352",
      "Baby Blue": "unisex-staple-t-shirt-baby-blue-front-6b125ffc48b5d.jpg?v=1796366352",
      "Soft Pink": "unisex-staple-t-shirt-soft-pink-front-6b125ffc4e49c.jpg?v=1796366352",
      "White": "unisex-staple-t-shirt-white-front-6b125ffc549dd.jpg?v=1796366352"
    }),
    kidsColors: cols("Pink", cut("pocket-tee"), {
      "Black": "youth-staple-tee-black-front-6b125d92913cf.jpg?v=1796365728",
      "Berry": "youth-staple-tee-berry-front-6b125d92915d2.jpg?v=1796365728",
      "Heather Columbia Blue": "youth-staple-tee-heather-columbia-blue-front-6b125d9291863.jpg?v=1796365728",
      "Heather Dust": "youth-staple-tee-heather-dust-front-6b125d9291c6d.jpg?v=1796365728",
      "White": "youth-staple-tee-white-front-6b125d9292216.jpg?v=1796365728"
    })
  },
  {
    id: "beanie", name: "Bear Ear Beanie", type: "acc", tint: TINT.fairy,
    adult: ["cuffed-beanie", 24.99],
    sizes: ["One size"],
    colors: cols("Baby Pink", cut("beanie"), {
      "Black": "cuffed-beanie-black-front-692fd496d61bc.jpg?v=1764742870",
      "White": "cuffed-beanie-white-front-692fd496d62bc.jpg?v=1764742870"
    })
  },
  {
    id: "dad-hat", name: "Dad Hat", type: "acc", tint: TINT.rain,
    adult: ["dad-hat", 24.99],
    sizes: ["One size (adjustable)"],
    colors: cols("Pink", cut("dad-hat"), {
      "Black": "classic-dad-hat-black-front-6900406bb0edd.jpg?v=1764741194",
      "Light Blue": "classic-dad-hat-light-blue-front-6900406bb1ff2.jpg?v=1764741194",
      "White": "classic-dad-hat-white-front-6900406bb22dd.jpg?v=1761624453"
    })
  },
  {
    id: "stickers", name: "Sticker Reaction Sheet", type: "acc", tint: TINT.gold,
    adult: ["callmehhaley-sticker-reaction-sheet", 7.99],
    sizes: ["1 Sheet (5 stickers)"],
    colors: [{ n: "Glossy White", c: HEX["Glossy White"], src: cut("stickers") }]
  }
];

const byId = id => products.find(p => p.id === id);
const sizeOf = {};                       // active range ("adult" | "kids") per product
const colorOf = {};                      // selected color index per product & range
const pickedSizeOf = {};                 // selected size label per product

const range = p => p[sizeOf[p.id]] ? sizeOf[p.id] : (p.adult ? "adult" : "kids");
const colorsFor = (p, r) => (r === "kids" ? p.kidsColors : p.adultColors) || p.colors;
const colKey = (p, r) => `${p.id}:${r}`;
const getColorIdx = (p, r) => {
  const list = colorsFor(p, r), idx = colorOf[colKey(p, r)] || 0;
  return idx < list.length ? idx : 0;
};
const sizesFor = (p, r) => {
  if (p.sizes) return p.sizes;
  if (r === "adult" && p.adultSizes) return p.adultSizes;
  return p.type === "hoodie"
    ? (r === "kids" ? ["S", "M", "L", "XL"] : ["S", "M", "L", "XL", "2XL", "3XL", "4XL", "5XL"])
    : (r === "kids" ? ["S", "M", "L", "XL"] : ["XS", "S", "M", "L", "XL", "2XL", "3XL", "4XL", "5XL"]);
};
const getSize = (p, r) => {
  const list = sizesFor(p, r), cur = pickedSizeOf[p.id];
  return list.includes(cur) ? cur : (list.includes("M") ? "M" : list[0]);
};
const pick = p => {
  const r = range(p), [handle, price] = p[r];
  const list = colorsFor(p, r), colIdx = getColorIdx(p, r), col = list[colIdx] || list[0];
  return { r, handle, price, url: STORE + handle, img: col.src, col, colIdx, list };
};

/* ---------- Wishlist & Bag, saved in this browser ---------- */
const byHandle = h => { for (const p of products) for (const r of ["adult", "kids"]) if (p[r] && p[r][0] === h) return { p, r }; };
let favs = [];
try { const s = JSON.parse(localStorage.getItem("cmh-favs")); if (Array.isArray(s)) favs = s.filter(byHandle); } catch {}
function saveFavs() {
  try { localStorage.setItem("cmh-favs", JSON.stringify(favs)); } catch {}
  $("#favCount").textContent = favs.length;
  $("#favCount").hidden = !favs.length;
  $$("[data-heart]").forEach(b => b.setAttribute("aria-pressed", favs.includes(pick(byId(b.dataset.heart)).handle)));
}
const flip = h => { favs = favs.includes(h) ? favs.filter(x => x !== h) : [...favs, h]; saveFavs(); };
function drawFavs() {
  $("#favList").innerHTML = favs.length ? favs.map(h => {
    const { p, r } = byHandle(h);
    const list = colorsFor(p, r);
    return `<div class="fi" style="--t:${p.tint}"><img src="${list[0].src}" alt=""><a href="${STORE + h}" target="_blank" rel="noopener">${p.name}${r === "kids" ? ", kids" : ""}<span>${money(p[r][1])}</span></a><button class="icon" data-drop="${h}" aria-label="Remove ${p.name}">×</button></div>`;
  }).join("") : '<div class="empty"><i class="face f3"></i><p>Nothing here yet. Tap the heart on anything you love.</p></div>';
}

let bag = [];
try { const b = JSON.parse(localStorage.getItem("cmh-bag")); if (Array.isArray(b)) bag = b.filter(x => byId(x.id)); } catch {}
function saveBag() {
  try { localStorage.setItem("cmh-bag", JSON.stringify(bag)); } catch {}
  const totalQty = bag.reduce((s, x) => s + x.qty, 0);
  $("#bagCount").textContent = totalQty;
  $("#bagCount").hidden = !totalQty;
}
function addToBag(p) {
  const v = pick(p), sz = getSize(p, v.r);
  const key = `${p.id}|${v.r}|${v.col.n}|${sz}`;
  const found = bag.find(x => x.key === key);
  if (found) found.qty += 1;
  else bag.push({ key, id: p.id, r: v.r, color: v.col.n, size: sz, img: v.img, price: v.price, url: v.url, qty: 1 });
  saveBag();
  toast(`Added ${p.name} (${v.col.n}, ${sz}) to bag`);
}
function drawBag() {
  if (!bag.length) {
    $("#bagList").innerHTML = '<div class="empty"><i class="face f2"></i><p>Your bag is empty. Open any item and tap Add to bag.</p></div>';
    $("#bagFoot").hidden = true;
    return;
  }
  $("#bagList").innerHTML = bag.map((x, i) => {
    const p = byId(x.id);
    const rangeLbl = p.adult && p.kids ? (x.r === "kids" ? "Kids · " : "Adult · ") : "";
    return `<div class="fi" style="--t:${p.tint}">
      <img src="${x.img}" alt="">
      <div class="fi-txt">
        <a href="${x.url}" target="_blank" rel="noopener">${p.name}</a>
        <span class="fi-meta">${rangeLbl}${x.color} · ${x.size}</span>
        <span>${money(x.price)}</span>
        <div class="qty">
          <button data-bagqty="${i}" data-d="-1" aria-label="Decrease quantity">−</button>
          <b>${x.qty}</b>
          <button data-bagqty="${i}" data-d="1" aria-label="Increase quantity">+</button>
        </div>
      </div>
      <button class="icon" data-bagdrop="${i}" aria-label="Remove ${p.name}">×</button>
    </div>`;
  }).join("");
  const sub = bag.reduce((s, x) => s + x.price * x.qty, 0);
  $("#bagFoot").hidden = false;
  $("#bagFoot").innerHTML = `<div class="bag-sub"><span>Subtotal</span><strong>${money(sub)}</strong></div><a class="btn gold" href="https://www.callmehhaley.com/cart" target="_blank" rel="noopener">Checkout on store</a>`;
}

let toastT;
function toast(t) { const e = $("#toast"); e.textContent = t; e.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(() => e.classList.remove("on"), 2400); }

/* ---------- Shop grid ---------- */
const cats = [["all", "Everything", "fairy-hoodie"], ["hoodie", "Hoodies", "boba-hoodie"], ["tee", "Tees", "rain-tee"], ["kids", "Kids sizes", "cloud-tee"], ["adult", "Adult sizes", "moon-hoodie"], ["acc", "Hats & stickers", "beanie"]];
const words = { hoodie: "hoodie", tee: "tee t-shirt shirt", acc: "accessories hat beanie stickers" };
let filter = "all";
$("#cats").innerHTML = cats.map(([k, n, i]) => `<button data-filter="${k}"><img src="${cut(i)}" alt="">${n}</button>`).join("");

const cardInner = p => {
  const v = pick(p), shown = v.list.slice(0, 5), extra = v.list.length - shown.length;
  return `<button class="pic" data-view="${p.id}" aria-label="View ${p.name}"><img class="${isStudio(v.img) ? "studio" : ""}" src="${v.img}" alt="${p.name} in ${v.col.n}" loading="lazy"></button>
    <button class="icon heart" data-heart="${p.id}" aria-label="Save ${p.name} to wishlist" aria-pressed="${favs.includes(v.handle)}">${heartSvg}</button>
    <div class="info"><h3>${p.name}</h3><b>${money(v.price)}</b></div>
    ${v.list.length > 1 ? `<div class="card-sw" role="group" aria-label="${p.name} colours">${shown.map((c, i) => `<button data-cardcol="${i}" data-p="${p.id}" aria-label="${c.n}" title="${c.n}" aria-pressed="${i === v.colIdx}" style="background:${c.c}"></button>`).join("")}${extra > 0 ? `<span>+${extra}</span>` : ""}</div>` : ""}
    <div class="foot">${p.adult && p.kids
      ? `<div class="tog" role="group" aria-label="Size range">${["adult", "kids"].map(r => `<button data-r="${r}" data-p="${p.id}" aria-pressed="${v.r === r}">${r === "adult" ? "Adult" : "Kids"}</button>`).join("")}</div>`
      : `<span class="only">${p.type === "acc" ? (p.id === "stickers" ? "5 stickers" : "One size") : p.adult ? "Adult sizes" : "Kids sizes"}</span>`}
      <button class="view" data-view="${p.id}">View</button></div>`;
};
function drawGrid() {
  const q = $("#hq").value.trim().toLowerCase();
  const list = products.filter(p => (
    filter === "all" ||
    (filter === "kids" ? p.kids : filter === "adult" ? p.adult : p.type === filter)
  ) && (p.name + " " + words[p.type]).toLowerCase().includes(q));
  const html = list.map(p => `<article class="card" data-card="${p.id}" style="--t:${p.tint}">${cardInner(p)}</article>`);
  if (filter === "all" && !q) html.splice(6, 0, `<div class="tile"><img src="images/cloud-worn.jpg" alt="Haley pointing at the Cloud Castle T-shirt" loading="lazy"><button class="btn white" data-view="cloud-tee">See the Cloud Castle tee</button></div>`);
  $("#grid").innerHTML = html.join("");
  $("#none").hidden = list.length > 0;
  $$("#cats button").forEach(b => b.setAttribute("aria-pressed", b.dataset.filter === filter));
}
function setFilter(f) {
  filter = f;
  $("#hq").value = "";
  products.forEach(p => sizeOf[p.id] = f === "kids" ? "kids" : (p.adult ? "adult" : "kids"));
  drawGrid();
}

/* ---------- Product pop-up ---------- */
function sizeNote(p, r, sz) {
  const ch = charts[`${r}-${p.type}`];
  if (!ch) return p.id === "dad-hat" ? "Adjustable strap · Antique brass buckle" : p.id === "beanie" ? "Approx. 12 in (30 cm) cuffed knit" : "Kiss-cut glossy vinyl · 5 stickers";
  const [head, rows] = ch.in, row = rows.find(x => x[0] === sz);
  if (!row) return "";
  return `${head[1]} ${row[1]} in · ${head[2]} ${row[2]} in${row[3] ? ` · ${head[3]} ${row[3]} in` : ""}`;
}
let activeQuickId = null;
function drawQuick(p) {
  activeQuickId = p.id;
  const v = pick(p);
  const imgs = [...new Set([...v.list.map(c => c.src), ...(p.more || [])])];
  const sizes = sizesFor(p, v.r), activeSz = getSize(p, v.r);
  pickedSizeOf[p.id] = activeSz;
  const saved = favs.includes(v.handle);
  const imgCls = isStudio(v.img) ? "studio" : (v.img.endsWith(".jpg") ? "photo" : "");
  $("#quickBody").innerHTML = `<div class="q" style="--t:${p.tint}">
    <div class="q-pic"><img id="qImg" class="${imgCls}" src="${v.img}" alt="${p.name} in ${v.col.n}">${imgs.length > 1 ? `<div class="th">${imgs.map((s, i) => `<button data-img="${s}" aria-label="Photo ${i + 1}" aria-pressed="${s === v.img}"><img src="${s}" alt=""></button>`).join("")}</div>` : ""}</div>
    <div class="q-txt">
      <div class="q-head"><h2>${p.name}</h2><span class="pr">${money(v.price)}</span></div>
      ${p.adult && p.kids ? `<div class="tog" role="group" aria-label="Size range">${["adult", "kids"].map(r => `<button data-r="${r}" data-p="${p.id}" aria-pressed="${v.r === r}">${r === "adult" ? "Adult" : "Kids"}</button>`).join("")}</div>` : ""}
      <div class="q-opt">
        <span class="q-lbl">Colour: <strong id="qColName">${v.col.n}</strong></span>
        <div class="q-cols" role="group" aria-label="Choose colour">${v.list.map((c, i) => `<button data-qcol="${i}" data-p="${p.id}" aria-label="${c.n}" title="${c.n}" aria-pressed="${i === v.colIdx}" style="background:${c.c}"></button>`).join("")}</div>
      </div>
      <div class="q-opt">
        <span class="q-lbl">Size: <strong id="qSzName">${activeSz}</strong></span>
        <div class="q-sizes" role="group" aria-label="Choose size">${sizes.map(sz => `<button data-qsz="${sz}" data-p="${p.id}" aria-pressed="${sz === activeSz}">${sz}</button>`).join("")}</div>
        <span class="q-hint" id="qSzHint">${sizeNote(p, v.r, activeSz)}</span>
      </div>
      <div class="q-acts">
        <button class="btn gold" data-addbag="${p.id}">Add to bag</button>
        <a class="btn white" id="qBuy" href="${v.url}" target="_blank" rel="noopener">Store page</a>
        <button class="icon q-fav" data-heart="${p.id}" aria-label="${saved ? "Remove from wishlist" : "Save to wishlist"}" aria-pressed="${saved}">${heartSvg}</button>
      </div>
      ${p.type === "acc" ? "" : `<button class="link" data-guide="${v.r}-${p.type}">Check the size guide</button>`}
    </div></div>`;
}

/* ---------- Hero print picker ---------- */
const prints = [["fairy", "Rainbow Fairy"], ["moon", "Sleepy Moon"], ["boba", "Boba Time"], ["rain", "Rainy Day"]];
$("#prints").innerHTML = prints.map(([k, n], i) => `<button data-print="${k}" aria-label="${n}" title="${n}" aria-pressed="${!i}" style="background-image:url(images/${k}-hoodie.jpg)"></button>`).join("");
const replay = e => { e.classList.remove("swap"); void e.offsetWidth; e.classList.add("swap"); };
let activePrint = "fairy";
function setPrint(k, anim = true) {
  if (anim === false && activePrint === k && $("#heroTag").textContent) {
    const p = byId(k + "-hoodie");
    $("#heroTag").innerHTML = `<strong>${p.name}</strong><span>${money(p.adult[1])}</span>`;
    return;
  }
  activePrint = k;
  const p = byId(k + "-hoodie"), h = $("#heroHood"), t = $("#heroTee");
  h.src = cut(p.id); h.alt = p.name + " in light pink"; t.src = cut(k + "-tee");
  if (anim) { replay(h); replay(t); }
  $("#heroTag").href = STORE + p.adult[0];
  $("#heroTag").innerHTML = `<strong>${p.name}</strong><span>${money(p.adult[1])}</span>`;
  $$("#prints button").forEach(b => b.setAttribute("aria-pressed", b.dataset.print === k));
}

/* ---------- Dress-up ---------- */
const slots = {
  top: { label: "Top", el: "#sTop", list: products.filter(p => p.type !== "acc"), i: 2 },
  hat: { label: "Hat", el: "#sHat", list: [byId("beanie"), byId("dad-hat"), null], i: 0 },
  sheet: { label: "Stickers", el: "#sSheet", list: [byId("stickers"), null], i: 0 }
};
const arrow = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d < 0 ? "m15 5-7 7 7 7" : "m9 5 7 7-7 7"}"/></svg>`;
$("#slots").innerHTML = Object.entries(slots).map(([k, s]) => `<div class="slot"><button data-slot="${k}" data-d="-1" aria-label="Previous ${s.label}">${arrow(-1)}</button><div aria-live="polite"><strong id="n-${k}"></strong><span id="c-${k}"></span></div><button data-slot="${k}" data-d="1" aria-label="Next ${s.label}">${arrow(1)}</button></div>`).join("");
const first = p => p.adult || p.kids;
const worn = () => Object.values(slots).map(s => s.list[s.i]).filter(Boolean);
function drawSlot(k, move) {
  const s = slots[k], p = s.list[s.i], e = $(s.el);
  e.hidden = !p;
  if (p) { e.src = cut(p.id); e.alt = p.name; if (move) replay(e); }
  $("#n-" + k).textContent = p ? p.name : "No " + s.label.toLowerCase();
  $("#c-" + k).textContent = p ? money(first(p)[1]) : "Skip this one";
  $("#total").textContent = money(worn().reduce((a, x) => a + first(x)[1], 0));
}

/* ---------- Flower tee colours ---------- */
const flowers = [["pink", "Pink", "#f9bcc6"], ["aqua", "Aqua", "#1090b5"], ["ash", "Ash", "#e6e7e1"], ["asphalt", "Asphalt", "#575755"], ["berry", "Berry", "#b92f78"], ["black", "Black", "#17171a"]];
$("#sw").innerHTML = flowers.map(([k, n, c], i) => `<button data-flower="${i}" aria-label="${n}" title="${n}" aria-pressed="${!i}" style="background:${c}"></button>`).join("");

/* ---------- Size guide (numbers from the store's own charts) ---------- */
const HW = ["Size", "Length", "Width", "Sleeve"], TW = ["Size", "Length", "Width"];
const S8 = ["S", "M", "L", "XL", "2XL", "3XL", "4XL", "5XL"];
const zip = (s, ...c) => s.map((x, i) => [x, ...c.map(a => a[i])]);
const charts = {
  "adult-hoodie": { n: "Adult hoodie", img: "moon-hoodie", in: [HW, zip(S8, [27,28,29,30,31,32,33,34], [20,22,24,26,28,30,32,34], ["33½","34½","35½","36½","37½","38½","39½","40½"])], cm: [HW, zip(S8, [68.6,71,73.7,76.2,78.7,81.3,83.8,86.4], [50.8,56,61,66,71,76.2,81.3,86.4], [85,87.6,90.2,92.7,95.3,97.8,100.3,103])] },
  "adult-tee": { n: "Adult tee", img: "boba-tee", in: [TW, zip(["XS", ...S8], [27,28,29,30,31,32,33,34,35], ["16½",18,20,22,24,26,28,30,32])], cm: [TW, zip(["XS", ...S8], [68.6,71,73.7,76.2,78.7,81.3,83.8,86.4,89], [42,45.7,50.8,56,61,66,71,76.2,81.3])] },
  "kids-hoodie": { n: "Kids hoodie", img: "youth-moon-hoodie", in: [HW, zip(S8.slice(0,4), ["21¼","22½",24,"25½"], [17,18,19,20], ["26½","27¾","30¼",33])], cm: [HW, zip(S8.slice(0,4), [54,57.2,61,64.8], [43.2,45.7,48.3,50.8], [67.3,70.5,76.8,83.8])] },
  "kids-tee": { n: "Kids tee", img: "cloud-tee", in: [["Size", "Length", "Chest"], zip(S8.slice(0,4), ["20⅞","22⅛","23⅜","24⅜"], ["28–32","32–36","36–38","38–40"])], cm: [TW, zip(S8.slice(0,4), [53,56.2,59.4,62], [38.7,41.3,43.8,46.4])] }
};
let fit = "adult-hoodie", unit = "in", row = "M";
$("#fitType").innerHTML = Object.entries(charts).map(([k, c]) => `<button data-fit="${k}">${c.n}</button>`).join("");
function drawFit() {
  const c = charts[fit], [head, rows] = c[unit];
  const r = rows.find(x => x[0] === row) || rows[1];
  row = r[0];
  $("#fitImg").src = cut(c.img); $("#fitImg").alt = c.n;
  $("#fitL").textContent = `${r[1]} ${unit}`;
  $("#fitW").textContent = `${head[2] === "Chest" ? "Chest " : ""}${r[2]} ${unit}`;
  $("#fitHead").innerHTML = `<tr>${head.map(h => `<th scope="col">${h}</th>`).join("")}</tr>`;
  $("#fitBody").innerHTML = rows.map(x => `<tr data-row="${x[0]}" class="${x === r ? "on" : ""}"><td><button class="pickrow" aria-pressed="${x === r}">${x[0]}</button></td>${x.slice(1).map(v => `<td>${v}</td>`).join("")}</tr>`).join("");
  $$("#fitType button").forEach(b => b.setAttribute("aria-pressed", b.dataset.fit === fit));
  $$("#fitUnit button").forEach(b => b.setAttribute("aria-pressed", b.dataset.u === unit));
}

function refreshPrices() {
  $("#currFlag").innerHTML = FLAGS[currency];
  $("#currency").value = currency;
  $("#currencyMob").value = currency;
  $("#labPrice").textContent = money(24.99);
  drawGrid();
  setPrint(activePrint, false);
  Object.keys(slots).forEach(k => drawSlot(k));
  if ($("#quick").open && activeQuickId) drawQuick(byId(activeQuickId));
  if ($("#fav").open) drawFavs();
  if ($("#bag").open) drawBag();
}

/* ---------- Hover live-updates (hero prints & card colour swatches) ---------- */
$("#prints").addEventListener("pointerover", e => {
  const b = e.target.closest("[data-print]");
  if (b && e.pointerType === "mouse" && b.dataset.print !== activePrint) setPrint(b.dataset.print);
});
const setHeroTag = id => {
  const p = byId(id);
  $("#heroTag").href = STORE + p.adult[0];
  $("#heroTag").innerHTML = `<strong>${p.name}</strong><span>${money(p.adult[1])}</span>`;
};
$("#heroHood").addEventListener("pointerenter", e => { if (e.pointerType === "mouse") setHeroTag(activePrint + "-hoodie"); });
$("#heroTee").addEventListener("pointerenter", e => { if (e.pointerType === "mouse") setHeroTag(activePrint + "-tee"); });
$("#heroHood").addEventListener("click", () => { drawQuick(byId(activePrint + "-hoodie")); $("#quick").showModal(); });
$("#heroTee").addEventListener("click", () => { drawQuick(byId(activePrint + "-tee")); $("#quick").showModal(); });
$("#grid").addEventListener("pointerover", e => {
  const b = e.target.closest("[data-cardcol]");
  if (!b || e.pointerType !== "mouse") return;
  const p = byId(b.dataset.p), r = range(p), idx = +b.dataset.cardcol;
  if (getColorIdx(p, r) === idx) return;
  colorOf[colKey(p, r)] = idx;
  const v = pick(p), img = b.closest(".card")?.querySelector(".pic img");
  if (img) { img.src = v.img; img.alt = `${p.name} in ${v.col.n}`; img.className = isStudio(v.img) ? "studio" : ""; }
  b.closest(".card-sw")?.querySelectorAll("button").forEach((sw, i) => sw.setAttribute("aria-pressed", i === idx));
});

/* ---------- Clicks & Interactions ---------- */
const closeNav = () => { $("#nav").classList.remove("open"); $("#menuBtn").setAttribute("aria-expanded", "false"); };
const toggleSearch = show => {
  const hs = $("#headSearch");
  const open = typeof show === "boolean" ? show : hs.hidden;
  hs.hidden = !open;
  $("#searchBtn").setAttribute("aria-expanded", String(open));
  if (open) { closeNav(); $("#hq").focus({ preventScroll: true }); }
};
document.addEventListener("keydown", e => { if (e.key === "Escape") { closeNav(); toggleSearch(false); } });
document.addEventListener("click", e => {
  if (e.target.tagName === "DIALOG") return e.target.close();
  if ($("#nav").classList.contains("open") && !e.target.closest("#nav, #menuBtn")) closeNav();
  const tr = e.target.closest("[data-row]");
  if (tr) { row = tr.dataset.row; drawFit(); $(`[data-row="${row}"] button`).focus({ preventScroll: true }); return; }
  const t = e.target.closest("button,a");
  if (!t) return;
  const d = t.dataset;
  if (d.filter) setFilter(d.filter);
  if (d.view) { drawQuick(byId(d.view)); $("#quick").showModal(); }
  if (d.heart) { const v = pick(byId(d.heart)); flip(v.handle); toast(favs.includes(v.handle) ? "Saved to your wishlist" : "Removed from your wishlist"); }
  if (d.addbag) { addToBag(byId(d.addbag)); }
  if (d.r) {
    const p = byId(d.p), inPop = t.closest("#quick");
    sizeOf[p.id] = d.r;
    const card = $(`[data-card="${p.id}"]`);
    if (card) card.innerHTML = cardInner(p);
    if (inPop) drawQuick(p);
    $(`${inPop ? "#quick" : "#grid"} [data-p="${p.id}"][data-r="${d.r}"]`)?.focus({ preventScroll: true });
  }
  if (d.cardcol !== undefined) {
    const p = byId(d.p), r = range(p);
    colorOf[colKey(p, r)] = +d.cardcol;
    const card = $(`[data-card="${p.id}"]`);
    if (card) card.innerHTML = cardInner(p);
    $(`[data-card="${p.id}"] [data-cardcol="${d.cardcol}"]`)?.focus({ preventScroll: true });
  }
  if (d.qcol !== undefined) {
    const p = byId(d.p), r = range(p);
    colorOf[colKey(p, r)] = +d.qcol;
    const v = pick(p), card = $(`[data-card="${p.id}"]`);
    if (card) card.innerHTML = cardInner(p);
    $("#qColName").textContent = v.col.n;
    const qi = $("#qImg");
    qi.src = v.img;
    qi.alt = `${p.name} in ${v.col.n}`;
    qi.className = isStudio(v.img) ? "studio" : (v.img.endsWith(".jpg") ? "photo" : "");
    $$("#quick .q-cols button").forEach((b, i) => b.setAttribute("aria-pressed", i === +d.qcol));
    $$("#quick .th button").forEach(b => b.setAttribute("aria-pressed", b.dataset.img === v.img));
  }
  if (d.qsz !== undefined) {
    const p = byId(d.p), r = range(p);
    pickedSizeOf[p.id] = d.qsz;
    $("#qSzName").textContent = d.qsz;
    $("#qSzHint").textContent = sizeNote(p, r, d.qsz);
    $$("#quick .q-sizes button").forEach(b => b.setAttribute("aria-pressed", b.dataset.qsz === d.qsz));
  }
  if (d.img) {
    const qi = $("#qImg");
    qi.src = d.img;
    qi.className = isStudio(d.img) ? "studio" : (d.img.endsWith(".jpg") ? "photo" : "");
    $$("#quick .th button").forEach(b => b.setAttribute("aria-pressed", b.dataset.img === d.img));
  }
  if (d.drop) { flip(d.drop); drawFavs(); }
  if (d.bagqty !== undefined) {
    const i = +d.bagqty, next = bag[i].qty + +d.d;
    if (next <= 0) bag.splice(i, 1); else bag[i].qty = next;
    saveBag(); drawBag();
  }
  if (d.bagdrop !== undefined) { bag.splice(+d.bagdrop, 1); saveBag(); drawBag(); }
  if (d.print) setPrint(d.print);
  if (d.slot) { const s = slots[d.slot]; s.i = (s.i + +d.d + s.list.length) % s.list.length; drawSlot(d.slot, true); }
  if (d.flower) {
    const [k, n] = flowers[d.flower];
    $("#labImg").src = cut("flower-" + k); $("#labImg").alt = `Flower Lounging T-shirt in ${n.toLowerCase()}`;
    $("#labName").textContent = n;
    $$("#sw button").forEach(b => b.setAttribute("aria-pressed", b === t));
  }
  if (d.fit) { fit = d.fit; drawFit(); }
  if (d.u) { unit = d.u; drawFit(); }
  if (d.guide) { $("#quick").close(); fit = d.guide; drawFit(); $("#sizes").scrollIntoView(); }
  if (t.classList.contains("x")) t.closest("dialog").close();
  if (t.closest("#nav") && t.tagName === "A") closeNav();
});

$("#menuBtn").addEventListener("click", e => { toggleSearch(false); e.currentTarget.setAttribute("aria-expanded", $("#nav").classList.toggle("open")); });
$("#searchBtn").addEventListener("click", () => toggleSearch());
$("#closeSearch").addEventListener("click", () => toggleSearch(false));
$("#headSearchForm").addEventListener("submit", e => {
  e.preventDefault();
  filter = "all";
  drawGrid();
  $("#shop").scrollIntoView();
});
$("#hq").addEventListener("input", () => { filter = "all"; drawGrid(); });
$("#favBtn").addEventListener("click", () => { drawFavs(); $("#fav").showModal(); });
$("#bagBtn").addEventListener("click", () => { drawBag(); $("#bag").showModal(); });
const onCurr = e => {
  currency = e.target.value;
  try { localStorage.setItem("cmh-curr", currency); } catch {}
  refreshPrices();
};
$("#currency").addEventListener("change", onCurr);
$("#currencyMob").addEventListener("change", onCurr);
$("#clear").addEventListener("click", () => setFilter("all"));
$("#shuffle").addEventListener("click", () => Object.entries(slots).forEach(([k, s]) => {
  const n = k === "top" ? s.list.length : s.list.filter(Boolean).length;
  s.i = n > 1 ? (s.i + 1 + Math.floor(Math.random() * (n - 1))) % n : 0;
  drawSlot(k, true);
}));
$("#saveLook").addEventListener("click", () => {
  worn().forEach(p => { const h = first(p)[0]; if (!favs.includes(h)) favs.push(h); });
  saveFavs(); toast("Look saved to your wishlist");
});
$("#newsForm").addEventListener("submit", e => {
  e.preventDefault();
  const email = $("#newsEmail").value.trim();
  if (!email) return;
  $("#newsMsg").textContent = `Thanks for joining, ${email}! Watch your inbox for Wave drops.`;
  $("#newsMsg").hidden = false;
  $("#newsEmail").value = "";
  toast("Subscribed to the email list!");
});

setFilter("all"); saveFavs(); saveBag(); drawFit(); refreshPrices();
}