const z2 = (C) =>
  "data:image/svg+xml;charset=utf-8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><ellipse cx="100" cy="172" rx="62" ry="7" fill="#234b64" opacity=".09"/>' +
      C +
      "</svg>",
  );
const db = z2(`
  <defs><pattern id="gingham" width="32" height="32" patternUnits="userSpaceOnUse">
  <rect width="32" height="32" fill="#fff8df"/><path d="M0 8h32M8 0v32" stroke="#008c85" stroke-width="16" opacity=".62"/>
  </pattern></defs>
  <g transform="matrix(.85 .35 -.55 .57 73 49)">
    <rect y="7" width="133" height="125" rx="6" fill="#156764"/>
    <rect width="133" height="125" rx="6" fill="url(#gingham)" stroke="#287d79" stroke-width="3"/>
    <path d="M7 126v12m12-12v12m12-12v12m12-12v12m12-12v12m12-12v12m12-12v12m12-12v12m12-12v12m12-12v12m12-12v12" stroke="#176361" stroke-width="5"/>
    <path d="M0 24L133 24" stroke="#155251" opacity=".25" stroke-width="15"/>
    <rect x="-5" y="-10" width="142" height="34" rx="15" fill="url(#gingham)" stroke="#247572" stroke-width="3"/>
    <ellipse cx="129" cy="7" rx="12" ry="17" fill="#ffeccd" stroke="#247572" stroke-width="4"/>
    <path d="M132 17Q122 14 125 4T133 7" stroke="#247572" fill="none" stroke-width="4"/>
  </g>`);
const Nb = z2(`
  <ellipse cx="100" cy="122" rx="87" ry="33" fill="#ae5d19"/>
  <ellipse cx="100" cy="117" rx="87" ry="33" fill="#f4b74a"/>
  <ellipse cx="100" cy="114" rx="76" ry="27" fill="none" stroke="#d38b29" stroke-width="3" stroke-dasharray="4 3"/>
  <path d="M48 109Q47 45 95 45Q152 41 152 109Q104 139 48 109" fill="#ffce6b"/>
  <path d="M106 46Q145 46 152 109L113 122Q134 64 106 46" fill="#df8e25"/>
  <path d="M49 86Q98 109 150 86L152 109Q100 137 48 109Z" fill="#9e3926"/>
  <path d="M117 106Q151 126 169 114L161 131Q137 131 117 106" fill="#a32c24"/>
  <path d="M117 105Q86 77 91 114Q94 127 117 105Q148 119 142 88Q137 80 117 105" fill="#de5033"/>
  <circle cx="117" cy="105" r="7" fill="#ff8e51"/>`);
const qb = z2(`
  <g transform="rotate(23 100 100)">
  <path d="M100 17V161q0 20-16 20q-13 0-13-15" fill="none" stroke="#60442f" stroke-width="8" stroke-linecap="round"/>
  <path d="M13 97Q21 29 100 27Q174 29 187 97Q169 82 152 98Q123 82 100 99Q74 81 49 98Q29 83 13 97" fill="#c93b55"/>
  <path d="M49 95Q54 38 100 27Q75 51 81 89Q68 82 49 95M100 27Q147 34 152 95Q130 82 119 89Q120 50 100 27" fill="#ffe0c0"/>
  <path d="M13 97Q29 83 49 98Q74 81 100 99Q123 82 152 98Q169 82 187 97" fill="none" stroke="#a52747" stroke-width="4"/>
  </g>`);
const Fb = z2(`
  <g transform="rotate(33 100 100)">
    <path d="M87 102C38 75 64 10 100 10C141 10 159 79 113 102L116 171Q100 198 84 171Z" fill="#965025"/>
    <path d="M89 98C47 79 60 12 100 12C137 12 148 77 109 98L111 170Q100 185 88 170Z" fill="#de9956"/>
    <ellipse cx="100" cy="56" rx="29" ry="38" fill="#ffcb83"/>
    <path d="M82 41Q74 66 90 78M96 29Q85 54 100 80M110 29Q105 49 115 66" fill="none" stroke="#dda15d" stroke-width="3" stroke-linecap="round"/>
    <circle cx="100" cy="164" r="5" fill="#713c20"/>
  </g>`);
const picnicItems = [
  [db, "돗자리"],
  [Nb, "모자"],
  [qb, "양산"],
  [Fb, "주걱"],
];
const logo = "./images/001.png";
// CSS variables resolve relative paths against the stylesheet.
const awning = new URL("./images/002.png", document.baseURI).href;
const tofu = "./images/003.png";
const apple = "./images/004.png";
const milk = "./images/005.png";
const onion = "./images/006.png";
const umbrella = "./images/007.png";
const basket = "./images/008.png";
const mirror = "./images/009.png";
const raincoat = "./images/010.png";
export {
  picnicItems,
  logo,
  awning,
  tofu,
  apple,
  milk,
  onion,
  umbrella,
  basket,
  mirror,
  raincoat,
};
