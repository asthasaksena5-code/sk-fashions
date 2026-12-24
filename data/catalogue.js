/* ============================================================
   SK FASHIONS: CATALOGUE
   One { ... } block = one style in the lookbook.

   TO ADD A STYLE: copy a whole block, from { to }, , paste it
   below, give it a new id, change the words, save. Done.

   id        must be unique, small letters, no spaces
   type      "blouse", "trouser" or "tshirt"
   occasion  any word: it becomes a filter in the lookbook
   photos    put files in images/catalogue/ and write the path, e.g.
             front: "images/catalogue/b01-front.jpg"
             The sample styles use drawings from images/drawings/.
             Change the path to your own photo when you have one.
             Leave "" and the website draws it from "design".
   price     leave "" to show "Quote after design review"
   show      false hides the style without deleting it
   design    what the drawing looks like (choices are in options.js)
   ground    colour behind the drawing
   ============================================================ */
window.SK_CATALOGUE = [
  {
    id: "b01", type: "blouse", show: true,
    name: "Sweetheart booti blouse", occasion: "Festive",
    text: "A sweetheart neckline with elbow sleeves and a worked edge. Made to sit under a silk or tissue sari.",
    photos: { front: "images/drawings/b01-front.jpg", back: "images/drawings/b01-back.jpg", detail: "images/drawings/b01-detail.jpg" }, price: "",
    design: { neck: "sweetheart", sleeve: "elbow", back: "deepu", work: "embroidery", motif: "booti", colour: "#8a1f3c", ink: "#d9a960", trim: "#d9a960" },
    ground: "#E3C9BF"
  },
  {
    id: "t01", type: "trouser", show: true,
    name: "Pleated wide-leg trouser", occasion: "Work",
    text: "High rise, double pleats and a wide leg that falls clean from the hip.",
    photos: { front: "images/drawings/t01-front.jpg", back: "images/drawings/t01-back.jpg", detail: "images/drawings/t01-detail.jpg" }, price: "",
    design: { fit: "wide", rise: "high", length: "full", pleats: "double", pockets: "slant", waistband: "structured", hem: "plain", motif: "twill", colour: "#cdb48c", ink: "#8d7345" },
    ground: "#3A594C"
  },
  {
    id: "b02", type: "blouse", show: true,
    name: "Deep-back ikat blouse", occasion: "Wedding guest",
    text: "Plain from the front, open at the back, closed with a tie and tassels.",
    photos: { front: "images/drawings/b02-front.jpg", back: "images/drawings/b02-back.jpg", detail: "images/drawings/b02-detail.jpg" }, price: "",
    design: { neck: "round", sleeve: "threequarter", back: "deepu", work: "border", motif: "ikat", colour: "#a8433a", ink: "#f0cf9a", trim: "#c99a4e" },
    ground: "#D9B679", cover: "back"
  },
  {
    id: "s01", type: "tshirt", show: true,
    name: "Boxy pocket T-shirt", occasion: "Everyday",
    text: "A short, square cut with a chest pocket and contrast stitching.",
    photos: { front: "images/drawings/s01-front.jpg", back: "images/drawings/s01-back.jpg", detail: "images/drawings/s01-detail.jpg" }, price: "",
    design: { shape: "boxy", neck: "crew", sleeve: "short", length: "regular", stitch: "contrast", motif: "plain", colour: "#efe5db", trim: "#b99361", ink: "#8a5634", pocket: true },
    ground: "#702C3D"
  },
  {
    id: "b03", type: "blouse", show: true,
    name: "Boat-neck block print blouse", occasion: "Everyday",
    text: "Sleeveless with a wide, shallow neckline. An easy partner for a plain cotton sari.",
    photos: { front: "images/drawings/b03-front.jpg", back: "images/drawings/b03-back.jpg", detail: "images/drawings/b03-detail.jpg" }, price: "",
    design: { neck: "boat", sleeve: "sleeveless", back: "round", work: "border", motif: "leaf", colour: "#d09a3c", ink: "#7c3d14", trim: "#702c3d" },
    ground: "#3A594C"
  },
  {
    id: "t02", type: "trouser", show: true,
    name: "Tapered check trouser", occasion: "Work",
    text: "Room at the thigh, narrow at the ankle, finished with a turned cuff.",
    photos: { front: "images/drawings/t02-front.jpg", back: "images/drawings/t02-back.jpg", detail: "images/drawings/t02-detail.jpg" }, price: "",
    design: { fit: "tapered", rise: "mid", length: "ankle", pleats: "single", pockets: "slant", waistband: "structured", hem: "cuff", motif: "check", colour: "#6d6470", ink: "#cbb9b4" },
    ground: "#E3C9BF"
  },
  {
    id: "b04", type: "blouse", show: true,
    name: "Keyhole-back silk blouse", occasion: "Wedding guest",
    text: "Full sleeves and a square front, with a single keyhole opening at the back.",
    photos: { front: "images/drawings/b04-front.jpg", back: "images/drawings/b04-back.jpg", detail: "images/drawings/b04-detail.jpg" }, price: "",
    design: { neck: "square", sleeve: "full", back: "keyhole", work: "border", motif: "plain", colour: "#2f3f66", trim: "#d0a55c" },
    ground: "#D3D9CB", cover: "back"
  },
  {
    id: "s02", type: "tshirt", show: true,
    name: "V-neck elbow-sleeve top", occasion: "Everyday",
    text: "A relaxed, oversized shape with a contrast rib and longer sleeves.",
    photos: { front: "images/drawings/s02-front.jpg", back: "images/drawings/s02-back.jpg", detail: "images/drawings/s02-detail.jpg" }, price: "",
    design: { shape: "oversized", neck: "v", sleeve: "elbow", length: "regular", stitch: "contrast", motif: "plain", colour: "#3a594c", trim: "#b99361" },
    ground: "#E3C9BF"
  },
  {
    id: "t03", type: "trouser", show: true,
    name: "Straight pinstripe trouser", occasion: "Work",
    text: "A flat front and a straight leg, made for long days at a desk.",
    photos: { front: "images/drawings/t03-front.jpg", back: "images/drawings/t03-back.jpg", detail: "images/drawings/t03-detail.jpg" }, price: "",
    design: { fit: "straight", rise: "mid", length: "full", pleats: "flat", pockets: "slant", waistband: "structured", hem: "plain", motif: "pinstripe", colour: "#333a55", ink: "#9aa3c4" },
    ground: "#D9B679"
  },
  {
    id: "b05", type: "blouse", show: true,
    name: "Cap-sleeve green blouse", occasion: "Festive",
    text: "A clean V-neck with cap sleeves and a woven gold edge.",
    photos: { front: "images/drawings/b05-front.jpg", back: "images/drawings/b05-back.jpg", detail: "images/drawings/b05-detail.jpg" }, price: "",
    design: { neck: "v", sleeve: "cap", back: "keyhole", work: "border", motif: "dots", colour: "#2f5a49", ink: "#cfa95c", trim: "#d0a55c" },
    ground: "#702C3D"
  },
  {
    id: "s03", type: "tshirt", show: true,
    name: "Colour-panel T-shirt", occasion: "Everyday",
    text: "Two fabrics joined in one straight seam, with the length cut to suit you.",
    photos: { front: "images/drawings/s03-front.jpg", back: "images/drawings/s03-back.jpg", detail: "images/drawings/s03-detail.jpg" }, price: "",
    design: { shape: "regular", neck: "crew", sleeve: "short", length: "long", stitch: "tonal", motif: "plain", colour: "#b5503f", panel: "#5d2130" },
    ground: "#D3D9CB"
  },
  {
    id: "t04", type: "trouser", show: true,
    name: "Drawstring wide trouser", occasion: "Everyday",
    text: "An elastic waist with a drawstring and a cropped, easy leg.",
    photos: { front: "images/drawings/t04-front.jpg", back: "images/drawings/t04-back.jpg", detail: "images/drawings/t04-detail.jpg" }, price: "",
    design: { fit: "wide", rise: "high", length: "cropped", pleats: "flat", pockets: "patch", waistband: "elastic", hem: "plain", motif: "stripe", colour: "#efe5db", ink: "#702c3d" },
    ground: "#702C3D"
  }
];
