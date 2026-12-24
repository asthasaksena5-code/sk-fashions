/* ============================================================
   SK FASHIONS: SHOP DETAILS
   Change text between the quote marks, then save.
   Anything left empty ("") stays hidden on the website.
   ============================================================ */
window.SK_SITE = {
  name: "SK Fashions",

  // CONTACT. WhatsApp: country code + number, digits only, e.g. "919876543210"
  whatsapp: "",
  phone: "",            // shown as written, e.g. "+91 98765 43210"
  email: "",
  address: "",          // full shop address
  hours: "",            // e.g. "Monday to Saturday, 11 am to 8 pm"
  instagram: "",        // full link, e.g. "https://www.instagram.com/yourpage"

  // WEBSITE ADDRESS, once you have it, e.g. "https://www.skfashions.in"
  siteUrl: "",

  // ENQUIRY FORM. Paste the Google Apps Script link here (see README, part 4).
  requestEndpoint: "",

  // MAIN PHOTOS. Put the photo in images/site/ and write its path here,
  // e.g. hero: "images/site/hero.jpg". The files in images/drawings/ are
  // drawings to use until then; they are labelled "Illustration" on the site.
  images: {
    hero: "images/drawings/hero.jpg",            // home page, main picture        (portrait, 1600 x 2000)
    blouses: "images/drawings/blouses-front.jpg",         // blouse page, front             (1200 x 1500)
    blousesBack: "images/drawings/blouses-back.jpg",     // blouse page, back              (1200 x 1500)
    blousesDetail: "images/drawings/blouses-detail.jpg",   // blouse page, close-up          (1200 x 1200)
    trousers: "images/drawings/trousers-front.jpg",
    trousersBack: "images/drawings/trousers-back.jpg",
    trousersDetail: "images/drawings/trousers-detail.jpg",
    tshirts: "images/drawings/tshirts-front.jpg",
    tshirtsBack: "images/drawings/tshirts-back.jpg",
    tshirtsDetail: "images/drawings/tshirts-detail.jpg",
    processShare: "images/drawings/process-share.jpg",    // the four "how it works" pictures (1400 x 1000)
    processFit: "images/drawings/process-fit.jpg",
    processQuote: "images/drawings/process-quote.jpg",
    processApprove: "images/drawings/process-approve.jpg"
  }
};
