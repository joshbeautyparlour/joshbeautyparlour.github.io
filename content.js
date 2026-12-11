/* =====================================================================
   JOSH BEAUTY PARLOUR — EDIT YOUR WEBSITE HERE
   =====================================================================
   This is the ONLY file you need to change for everyday updates:
   services, prices, offers, photos, phone number and opening hours.

   Simple rules while editing:
   - Change only the words between the quote marks "like this".
   - Keep every comma and bracket where it is.
   - "bn" is the Bangla text, "en" is the English text.
   - Save the file, then refresh the website to see your change.
   ===================================================================== */

window.SITE = {

  /* ---------- 1. BUSINESS DETAILS (confirmed by you) ---------- */
  business: {
    name: { bn: "জোশ বিউটি পার্লার", en: "JOSH Beauty Parlour" },
    town: { bn: "বাগেরহাট", en: "Bagerhat" },
    address: {
      bn: "পশু হাসপাতাল রোড, ডা. আবুল কালাম আজাদের পুরাতন ক্লিনিকের দুই বাড়ি আগে, বাগেরহাট",
      en: "Poshu Hospital Road, two houses before Dr. Abul Kalam Azad's Old Clinic, Bagerhat"
    },
    hours: { bn: "প্রতিদিন সকাল ৭টা থেকে রাত ১০টা", en: "Every day, 7:00 AM – 10:00 PM" },
    womenOnly: { bn: "শুধুমাত্র মহিলাদের জন্য", en: "For women only" },
    phoneDisplay: "+880 1781-484756",
    phone: "+8801781484756",          // used by the Call button
    whatsapp: "8801781484756",        // country code + number, no + or spaces
    facebook: "https://www.facebook.com/profile.php?id=100047803736041",
    map: { lat: 22.66434, lng: 89.79115 }
  },

  /* ---------- 2. OFFERS ----------
     No offer is shown while this list is empty: [ ]
     To add an offer, copy the example below, remove the // marks,
     and write your offer. It will appear at the very top of the
     homepage and an "Offers" page will appear in the menu.

     offers: [
       {
         title:   { bn: "অফারের নাম",       en: "Offer name" },
         details: { bn: "অফারের বিস্তারিত",  en: "Offer details" },
         validUntil: { bn: "৩১ ডিসেম্বর পর্যন্ত", en: "Until 31 December" }
       }
     ],
  */
  offers: [],

  /* ---------- 3. SERVICES AND PRICES ----------
     price: leave as "" to show "Contact us for price".
     When you have a verified price, write it, e.g. price: "৳ 500".
     note: optional short description; leave "" for none.
     photos: the pictures for this service, from section 4. You can list
       as many as you like, e.g. photos: ["bridal", "bridal2", "bridal3"].
       Visitors can slide through them and tap to see them full screen.
     To add a service, copy one whole { ... } block and change it.  */
  services: [
    { name: { bn: "হেয়ারকাট",        en: "Haircut" },         price: "", note: { bn: "", en: "" }, photos: ["haircut", "hairtreatment"] },
    { name: { bn: "ফেসিয়াল",          en: "Facial" },          price: "", note: { bn: "", en: "" }, photos: ["facial", "spa"] },
    { name: { bn: "মেকআপ",           en: "Makeup" },          price: "", note: { bn: "", en: "" }, photos: ["makeup", "bridal"] },
    { name: { bn: "ব্রাইডাল প্যাকেজ",   en: "Bridal package" },  price: "", note: { bn: "", en: "" }, photos: ["bridal", "makeup", "team"] },
    { name: { bn: "হেয়ার ট্রিটমেন্ট",   en: "Hair treatment" },  price: "", note: { bn: "", en: "" }, photos: ["hairtreatment", "haircut"] },
    { name: { bn: "থ্রেডিং",          en: "Threading" },       price: "", note: { bn: "", en: "" }, photos: ["threading", "facial"] },
    { name: { bn: "স্পা",             en: "Spa" },             price: "", note: { bn: "", en: "" }, photos: ["spa", "facial"] }
  ],

  /* ---------- 4. PHOTOS ----------
     Every picture is a file in the "images" folder.
     To use your own photo:
       1. Put your photo in the "images" folder (e.g. bridal.jpg).
       2. Change file: to the new name, e.g. file: "images/bridal.jpg".
       3. Change sample: true  to  sample: false  (this removes the
          "Sample image" label).
     replaceWith tells you what kind of real photo fits that spot.  */
  photos: {
    hero:          { file: "images/hero.svg",          sample: true, replaceWith: { bn: "পার্লারের ভেতরের ছবি (আয়না ও চেয়ারসহ)", en: "a photo of your parlour interior with the mirrors and chairs" } },
    storefront:    { file: "images/storefront.svg",    sample: true, replaceWith: { bn: "পার্লারের সামনের দিক ও সাইনবোর্ডের ছবি", en: "a photo of your parlour front and signboard" } },
    haircut:       { file: "images/haircut.svg",       sample: true, replaceWith: { bn: "আপনার করা হেয়ারকাট বা স্টাইলের ছবি", en: "a haircut or hairstyle you have done" } },
    facial:        { file: "images/facial.svg",        sample: true, replaceWith: { bn: "আপনার ফেসিয়াল রুম বা ফেসিয়াল চলাকালীন ছবি", en: "your facial room or a facial in progress" } },
    makeup:        { file: "images/makeup.svg",        sample: true, replaceWith: { bn: "আপনার করা মেকআপের ছবি", en: "a makeup look you have done" } },
    bridal:        { file: "images/bridal.svg",        sample: true, replaceWith: { bn: "আপনার করা ব্রাইডাল মেকআপের ছবি (কনের অনুমতি নিয়ে)", en: "your own bridal makeup work (with the bride's permission)" } },
    hairtreatment: { file: "images/hairtreatment.svg", sample: true, replaceWith: { bn: "হেয়ার ট্রিটমেন্টের আগে-পরের বা চলাকালীন ছবি", en: "a hair treatment in progress or a before-and-after" } },
    threading:     { file: "images/threading.svg",     sample: true, replaceWith: { bn: "থ্রেডিং চলাকালীন ছবি", en: "threading in progress" } },
    spa:           { file: "images/spa.svg",           sample: true, replaceWith: { bn: "আপনার স্পা বা রিল্যাক্সেশন এরিয়ার ছবি", en: "your spa or relaxation area" } },
    team:          { file: "images/team.svg",          sample: true, replaceWith: { bn: "আপনার টিমের কাজের ছবি (তাদের অনুমতি নিয়ে)", en: "your team at work (with their permission)" } }
  },

  /* To add MORE photos: copy one line above, give it a new name
     (e.g. bridal2), and point file: to your new photo. Then add that
     name to a service's photos list or to the gallery list below. */

  /* Pictures that slide behind the big heading at the top of the homepage. */
  heroSlides: ["hero", "bridal", "spa", "makeup"],

  /* Pictures shown on the Gallery page, in this order. */
  gallery: ["bridal", "makeup", "haircut", "facial", "spa", "threading", "hairtreatment", "team", "storefront", "hero"]
};
