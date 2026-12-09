// Dining set options: plain data, no three.js, so pages can use it without loading 3D.
export const SIZES = { 4: [140, 80], 6: [180, 90], 8: [220, 100] };

const B = (tr, en) => [tr, en, en, en];
export const TOPS = {
  trav: { n: B("Travertin", "Travertine"), css: "linear-gradient(160deg,#e3d3b8,#cdb592)", map: "trav", rough: 0.5, cc: 0.15 },
  cream: { n: B("Krem lake", "Cream lacquer"), css: "linear-gradient(160deg,#f1e7d6,#ddcdb3)", color: "#ecdfc8", rough: 0.16, cc: 0.9 },
  marble: { n: B("Beyaz mermer", "White marble"), css: "linear-gradient(135deg,#f4f2ef 40%,#c9c6c1 52%,#f0eeea 60%)", map: "marble", rough: 0.18, cc: 0.9 },
  nero: { n: B("Kahve mermer", "Brown marble"), css: "linear-gradient(135deg,#3a302a 30%,#7a6450 50%,#2a2420 70%)", map: "nero", rough: 0.12, cc: 1 },
  sahara: { n: B("Siyah-altın mermer", "Black & gold marble"), css: "linear-gradient(135deg,#1d1c1c 44%,#c7a25e 50%,#1d1c1c 56%)", map: "sahara", rough: 0.14, cc: 1 },
  walnut: { n: B("Ceviz", "Walnut"), css: "linear-gradient(160deg,#7a5130,#4f331f)", map: "walnut", rough: 0.48, cc: 0.3 },
  ash: { n: B("Açık ceviz", "Light walnut"), css: "linear-gradient(160deg,#dcb486,#b4875a)", map: "ash", rough: 0.5, cc: 0.25 },
};

export const METALS = {
  gold: { n: B("Altın", "Gold"), css: "linear-gradient(135deg,#f3d58f,#b8862f)", c: "#d9aa55", r: 0.22, m: 1 },
  champ: { n: B("Şampanya", "Champagne"), css: "linear-gradient(135deg,#efe3cf,#b9a383)", c: "#d6c2a2", r: 0.28, m: 1 },
  black: { n: B("Mat siyah", "Matte black"), css: "linear-gradient(135deg,#444,#111)", c: "#1c1c1c", r: 0.5, m: 0.55 },
  chrome: { n: B("Krom", "Chrome"), css: "linear-gradient(135deg,#fff,#9ea2a8)", c: "#dedfe2", r: 0.1, m: 1 },
};

export const SETS = {
  travertino: { table: "pedestal", chair: "tub", chairOpt: { uprights: true }, top: "trav", met: "gold" },
  kafes: { table: "lattice", chair: "oval", top: "cream", met: "gold" },
  nero: { table: "plinth", chair: "tub", top: "nero", met: "gold" },
  lina: { table: "panel", chair: "wood", top: "ash", met: "gold" },
  gece: { table: "trestle", chair: "hoop", top: "sahara", met: "gold" },
};
