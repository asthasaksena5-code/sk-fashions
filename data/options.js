/* ============================================================
   SK FASHIONS: DESIGN CHOICES
   These appear in the design builder and on the garment pages.
   If the boutique cannot make something, change its
   available: true  to  available: false  and it disappears.
   "Not sure" is always offered automatically.
   ============================================================ */
window.SK_OPTIONS = {
  blouse: {
    label: "Blouse", page: "blouses.html",
    groups: [
      { id: "neck", label: "Front neckline", box: "105 88 190 170", options: [
        { id: "round", label: "Round", available: true },
        { id: "v", label: "V-neck", available: true },
        { id: "square", label: "Square", available: true },
        { id: "boat", label: "Boat", available: true },
        { id: "sweetheart", label: "Sweetheart", available: true } ] },
      { id: "sleeve", label: "Sleeves", box: "15 100 370 350", options: [
        { id: "sleeveless", label: "Sleeveless", available: true },
        { id: "cap", label: "Cap", available: true },
        { id: "elbow", label: "Elbow", available: true },
        { id: "threequarter", label: "Three-quarter", available: true },
        { id: "full", label: "Full", available: true } ] },
      { id: "back", label: "Back", box: "90 95 220 240", view: "back", options: [
        { id: "round", label: "Round", available: true },
        { id: "deepu", label: "Deep U with tie", available: true },
        { id: "keyhole", label: "Keyhole", available: true },
        { id: "closed", label: "Closed", available: true } ] },
      { id: "work", label: "Edge and finish", box: "105 88 190 170", options: [
        { id: "none", label: "Plain", available: true },
        { id: "border", label: "Border", available: true },
        { id: "embroidery", label: "Border and handwork", available: true } ] },
      { id: "closure", label: "Closing", options: [
        { id: "front", label: "Front hooks", available: true },
        { id: "back", label: "Back hooks", available: true },
        { id: "zip", label: "Side zip", available: true } ] },
      { id: "padding", label: "Padding", options: [
        { id: "none", label: "No padding", available: true },
        { id: "light", label: "Light padding", available: true } ] },
      { id: "lining", label: "Lining", options: [
        { id: "none", label: "No lining", available: true },
        { id: "full", label: "Fully lined", available: true } ] }
    ]
  },
  trouser: {
    label: "Trousers", page: "trousers.html",
    groups: [
      { id: "fit", label: "Leg shape", box: "60 40 280 450", options: [
        { id: "straight", label: "Straight", available: true },
        { id: "tapered", label: "Tapered", available: true },
        { id: "wide", label: "Wide leg", available: true } ] },
      { id: "rise", label: "Rise", box: "100 40 200 170", options: [
        { id: "high", label: "High", available: true },
        { id: "mid", label: "Mid", available: true },
        { id: "low", label: "Low", available: true } ] },
      { id: "length", label: "Length", box: "60 40 280 450", options: [
        { id: "cropped", label: "Cropped", available: true },
        { id: "ankle", label: "Ankle", available: true },
        { id: "full", label: "Full length", available: true } ] },
      { id: "pleats", label: "Front", box: "100 50 200 170", options: [
        { id: "flat", label: "Flat front", available: true },
        { id: "single", label: "Single pleat", available: true },
        { id: "double", label: "Double pleat", available: true } ] },
      { id: "pockets", label: "Pockets", box: "100 50 200 170", options: [
        { id: "slant", label: "Slant", available: true },
        { id: "patch", label: "Patch", available: true },
        { id: "none", label: "No pockets", available: true } ] },
      { id: "waistband", label: "Waistband", box: "100 40 200 170", options: [
        { id: "structured", label: "Structured", available: true },
        { id: "elastic", label: "Elastic and drawstring", available: true } ] },
      { id: "hem", label: "Hem", box: "90 330 220 160", options: [
        { id: "plain", label: "Plain", available: true },
        { id: "cuff", label: "Turned cuff", available: true } ] },
      { id: "stretch", label: "Fabric stretch", options: [
        { id: "none", label: "No stretch", available: true },
        { id: "some", label: "Some stretch", available: true } ] }
    ]
  },
  tshirt: {
    label: "Designer T-shirt", page: "designer-t-shirts.html",
    groups: [
      { id: "shape", label: "Shape", box: "40 80 320 370", options: [
        { id: "regular", label: "Regular", available: true },
        { id: "boxy", label: "Boxy", available: true },
        { id: "oversized", label: "Oversized", available: true } ] },
      { id: "neck", label: "Neckline", box: "110 85 180 130", options: [
        { id: "crew", label: "Crew", available: true },
        { id: "v", label: "V-neck", available: true },
        { id: "scoop", label: "Scoop", available: true } ] },
      { id: "sleeve", label: "Sleeves", box: "20 90 360 370", options: [
        { id: "short", label: "Short", available: true },
        { id: "elbow", label: "Elbow", available: true },
        { id: "full", label: "Full", available: true } ] },
      { id: "length", label: "Length", box: "40 80 320 380", options: [
        { id: "crop", label: "Cropped", available: true },
        { id: "regular", label: "Regular", available: true },
        { id: "long", label: "Long", available: true } ] },
      { id: "stitch", label: "Stitching", box: "150 340 110 80", options: [
        { id: "tonal", label: "Matching thread", available: true },
        { id: "contrast", label: "Contrast thread", available: true } ] }
    ]
  }
};

/* Colours in the preview. They show an idea, not actual fabric stock. */
window.SK_COLOURS = [
  { id: "wine", label: "Wine", hex: "#702c3d" },
  { id: "red", label: "Brick red", hex: "#a8433a" },
  { id: "marigold", label: "Marigold", hex: "#d09a3c" },
  { id: "green", label: "Forest green", hex: "#3a594c" },
  { id: "blue", label: "Indigo", hex: "#2f3f66" },
  { id: "rose", label: "Dusty rose", hex: "#c98f8a" },
  { id: "ivory", label: "Ivory", hex: "#efe5db" },
  { id: "black", label: "Ink", hex: "#302329" }
];
window.SK_PATTERNS = [
  { id: "plain", label: "Plain" }, { id: "booti", label: "Booti" }, { id: "leaf", label: "Block print" },
  { id: "stripe", label: "Stripe" }, { id: "check", label: "Check" }, { id: "dots", label: "Dots" }, { id: "ikat", label: "Ikat" }
];
