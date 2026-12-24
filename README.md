# SK Fashions website: owner's guide

The website is plain HTML, CSS and JavaScript. There is nothing to install.
To look at it on your computer, double-click `index.html`.

| You want to change | Open this file |
|---|---|
| Phone, WhatsApp, address, hours, main photos | `data/site.js` |
| Styles in the lookbook | `data/catalogue.js` |
| Necklines, sleeves and other choices | `data/options.js` |
| Words on a page | that page, e.g. `blouses.html` |
| Colours and spacing | the first lines of `assets/css/style.css` |

## 1. Put it on GitHub

1. On github.com, choose **New repository**, name it `sk-fashions`, set it to Public.
2. Choose **uploading an existing file** and drag in everything *inside* this folder (not the folder itself). Press **Commit changes**.
3. Go to **Settings > Pages**. Under Branch choose `main` and `/ (root)`, then **Save**.
4. After a few minutes GitHub shows your website address on that page. Write it in `data/site.js` as `siteUrl`.

To edit later: open a file on GitHub, press the pencil, change it, press **Commit changes**. The website updates in a few minutes.

**Everything in the repository is public.** Never put customer details, passwords or keys in it.

## 2. Photos needed

The website already comes with 51 pictures in `images/drawings/`. They are drawings, not photos, and garments are labelled "Illustration". You can publish with them and replace them one at a time. Do not put real photos in that folder, or they will carry the label too.

Use photos of garments you made, and only people who agreed to be shown. JPG or WebP, under about 400 KB each.

**Main photos**: put in `images/site/`, then write the path in `data/site.js`.

| Name in site.js | What to photograph | Size |
|---|---|---|
| `hero` | Your best garment, on a person or dress form, with a plain background | 1600 x 2000 |
| `blouses`, `blousesBack` | One blouse: front, back | 1200 x 1500 |
| `blousesDetail` | Close-up of the neckline or handwork | 1200 x 1200 |
| `trousers`, `trousersBack` | One pair of trousers: front, back | 1200 x 1500 |
| `trousersDetail` | Close-up of the waistband or pocket | 1200 x 1200 |
| `tshirts`, `tshirtsBack` | One T-shirt: front, back | 1200 x 1500 |
| `tshirtsDetail` | Close-up of the neck rib or stitching | 1200 x 1200 |
| `processShare` | Fabric, sketches and references on a table | 1400 x 1000 |
| `processFit` | Measuring a dress form or a person | 1400 x 1000 |
| `processQuote` | Writing an order or choosing fabric | 1400 x 1000 |
| `processApprove` | A design sketch beside the finished piece | 1400 x 1000 |

**Lookbook photos**: for each style, `front`, `back` and `detail` (1200 x 1500; detail 1200 x 1200). Same wall and same light for all of them.

## 3. Add a style to the lookbook

1. Upload the photos to `images/catalogue/`. Use small letters and no spaces: `b06-front.jpg`.
2. Open `data/catalogue.js`. Copy one whole block, from `{` to `},`, and paste it before the last `];`.
3. Give it a new `id` and change the words and photo paths:

```js
  {
    id: "b06", type: "blouse", show: true,
    name: "Red silk blouse", occasion: "Festive",
    text: "One or two sentences about it.",
    photos: { front: "images/catalogue/b06-front.jpg", back: "images/catalogue/b06-back.jpg", detail: "" }, price: "",
    design: { neck: "round", sleeve: "elbow", back: "deepu", work: "border", motif: "plain", colour: "#a8433a", trim: "#d0a55c" },
    ground: "#E3C9BF"
  },
```

4. Commit. The style gets its own page, and a new `occasion` becomes a new filter.

- To hide a style, set `show: false`.
- `price` empty shows "Quote after design review". Fill it in only when the price is fixed, and say what it includes.
- If the lookbook goes blank after an edit, a comma or quote mark is missing. On GitHub, open **History** and undo the last change.

The 12 styles in the file now are samples with drawings. To replace a drawing, upload your photo to `images/catalogue/` and change the path in `photos`. Replace them with your own before you share the website.

## 4. Switch on online requests

Requests are saved in a private Google Sheet in your own Google account. Until this is done, the form says that it cannot send.

1. Create a new Google Sheet and name it "SK Fashions orders". **Do not share it publicly.**
2. Choose **Extensions > Apps Script**. Delete what is there and paste in all of `backend/google-apps-script.gs`. Save.
3. Choose `setup` in the bar at the top and press **Run**. Google asks for permission; allow it. Two tabs appear in the sheet: Requests and History.
4. Press **Deploy > New deployment > Web app**. Set *Execute as* to **Me** and *Who has access* to **Anyone**. Press **Deploy** and copy the link that ends in `/exec`.
5. Paste the link in `data/site.js` as `requestEndpoint` and commit.
6. Send a test request from the website. Check that it appears in the sheet and that its private link opens.

"Anyone" lets the website send requests in. It does not let anyone open your sheet.
If you change the script later, use **Deploy > Manage deployments > Edit > New version** so the link stays the same.

### Working with orders

- Change **Status** in the sheet, one row at a time. The customer sees it on their private link.
- The sheet refuses to skip steps: "In tailoring" is only possible after "Design approved" and "Paid".
- If you change the quote, design, fabric, pieces or measurements after sending a quote, the status returns to "Reviewing" so you get approval again.
- The customer can see: Status, Message to customer, Quote, Estimated dispatch and Courier. They cannot see Staff notes, measurements or contact details.
- Nothing is sent to the customer automatically. Message them yourself.

## 5. Before you share the website

- [ ] Shop details filled in (`data/site.js`)
- [ ] A test request sent, found in the sheet, and its private link opened
- [ ] `data/options.js`: anything you cannot make set to `available: false`
- [ ] Sample styles replaced
- [ ] `policies.html` read and corrected, then the "Draft" notice and the `robots` line removed
- [ ] FAQ answers on each page match how you really work

## 6. Left for later

From the brief: online payment, saved fit profiles, remaking a favourite garment, quote versions the customer approves online, staff logins with different access, analytics, and a sitemap (needs the final website address).
