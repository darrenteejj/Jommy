var PJ = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // core.ts
  var core_exports = {};
  __export(core_exports, {
    BUDGET_RM: () => BUDGET_RM,
    CONDO_CRANES: () => CONDO_CRANES,
    CONDO_SITE_RING: () => CONDO_SITE_RING,
    GOLF_RING: () => GOLF_RING,
    ISLAND_RING: () => ISLAND_RING,
    NEARBY_RADIUS_M: () => NEARBY_RADIUS_M,
    PARKLAND_CRANES: () => PARKLAND_CRANES,
    PERMAS_JAYA_CENTRE: () => PERMAS_JAYA_CENTRE,
    ROAD_STUBS: () => ROAD_STUBS,
    buildPins: () => buildPins,
    commercialGridRing: () => commercialGridRing,
    constructionSiteGeoJSON: () => constructionSiteGeoJSON,
    directionsUrl: () => directionsUrl,
    dishes: () => dishes,
    distanceM: () => distanceM,
    fmtDistance: () => fmtDistance,
    golfGeoJSON: () => golfGeoJSON,
    hoursSummary: () => hoursSummary,
    inCommercialGrid: () => inCommercialGrid,
    inConstructionSite: () => inConstructionSite,
    inFocusZone: () => inFocusZone,
    inGolfCourse: () => inGolfCourse,
    inIsland: () => inIsland,
    inLandmarkFootprint: () => inLandmarkFootprint,
    inNewShoppingStreet: () => inNewShoppingStreet,
    inVacantLot: () => inVacantLot,
    klClock: () => klClock,
    landmarkFootprints: () => landmarkFootprints,
    landmarks: () => landmarks,
    mapsPlaceUrl: () => mapsPlaceUrl,
    newStreetGroundGeoJSON: () => newStreetGroundGeoJSON,
    newStreetRoads: () => newStreetRoads,
    newStreetShopBlocks: () => newStreetShopBlocks,
    norm: () => norm,
    onGolfEdge: () => onGolfEdge,
    openState: () => openState,
    pinDishLabel: () => pinDishLabel,
    pinShopLabel: () => pinShopLabel,
    restaurants: () => restaurants,
    suggestions: () => suggestions,
    vacantLotsGeoJSON: () => vacantLotsGeoJSON
  });

  // ../../src-zip/permas-food-map/src/data/food.ts
  var PERMAS_JAYA_CENTRE = { lat: 1.497, lng: 103.8151 };
  var STARKLY = {
    name: "Starkly Positive Travels",
    channelUrl: "https://www.youtube.com/@StarklyPositive"
  };
  var VIDEO_DEC_2025 = {
    url: "https://www.youtube.com/watch?v=XLUwrF4mbA0",
    title: "JB Day Trip \u2014 Local Food, Massage & Christmas Shopping | Permas Jaya (uploaded 13 Dec 2025)"
  };
  var VIDEO_APR_2025 = {
    url: "https://www.youtube.com/watch?v=U_MbqMg71pI",
    title: "Day Trip to JB - Permas Jaya | Malaysian Food in Johor Bahru (uploaded 26 Apr 2025, filmed Jul 2024)"
  };
  var restaurants = [
    {
      id: "br-food-court",
      name: "BR Food Court",
      nameZh: "\u65B0\u56FD\u82B1\u7F8E\u98DF\u9601",
      shortName: "BR Food Court",
      shortNameZh: "\u65B0\u56FD\u82B1",
      dishLabel: "Roti Canai",
      dishLabelZh: "\u5370\u5EA6\u714E\u997C",
      unit: "Roti canai stall (Malay stall) inside the food court \u2014 signboard \u201CKedai Makanan Dan Minuman BR\u201D",
      address: "44, Jalan Permas 10/5, Bandar Baru Permas Jaya, 81750 Masai, Johor",
      lat: 1.4977601,
      lng: 103.8135863,
      coordSource: "Google Maps place linked in the creator's video description; matches Google listing",
      placeId: "ChIJgV7M_Zhs2jERTsk-NskaMoI",
      hours: {
        sun: [["06:00", "01:00"]],
        mon: [["06:00", "00:00"]],
        tue: [["06:00", "00:00"]],
        wed: [["06:00", "00:00"]],
        thu: [["06:00", "00:00"]],
        fri: [["06:00", "00:00"]],
        sat: [["06:00", "00:00"]]
      },
      hoursSource: "Google Maps listing (food court hours)",
      hoursCheckedOn: "2026-11-29",
      hoursNote: "These are the food court's hours. The roti canai stall's own hours are not published and may be shorter (it was filmed at breakfast).",
      defaultDishId: "roti-canai-br",
      dishIds: ["roti-canai-br"]
    },
    {
      id: "sin-soon-li",
      name: "Sin Soon Li",
      nameZh: "\u65B0\u987A\u5229\u9762\u7C89\u7CBF",
      shortName: "Sin Soon Li",
      shortNameZh: "\u65B0\u987A\u5229",
      dishLabel: "Mee Hoon Kueh",
      dishLabelZh: "\u9762\u7C89\u7CBF",
      unit: "Shop unit No. 11 (Restoran Sin Soon Li), Jalan Permas 10",
      address: "11, Jalan Permas 10, Bandar Baru Permas Jaya, 81750 Masai, Johor",
      lat: 1.4967981,
      lng: 103.8151919,
      coordSource: "Google Maps listing; storefront matches the signboard in the video",
      placeId: "ChIJu0yVt5hs2jERY0gZCqsh8zQ",
      hours: {
        sun: [["08:00", "20:00"]],
        mon: [["08:00", "20:00"]],
        tue: [["08:00", "20:00"]],
        wed: [["08:00", "20:00"]],
        thu: [["08:00", "20:00"]],
        fri: [["08:00", "20:00"]],
        sat: [["08:00", "20:00"]]
      },
      hoursSource: "Google Maps listing",
      hoursCheckedOn: "2026-11-29",
      hoursNote: "Older guides list Tuesday as a rest day. Google currently shows open daily.",
      defaultDishId: "mhk-soup-ssl",
      dishIds: ["mhk-soup-ssl", "mhk-dry-ssl"]
    },
    {
      id: "jiang-feng-bkt",
      name: "Jiang Feng Bak Kut Teh",
      nameZh: "\u6C5F\u8C50\u8089\u9AA8\u8336",
      shortName: "Jiang Feng",
      shortNameZh: "\u6C5F\u8C50",
      dishLabel: "Bak Kut Teh",
      dishLabelZh: "\u8089\u9AA8\u8336",
      unit: "Corner shop, 18 Jalan Permas Jaya 10/6 (beside the Renaissance hotel)",
      address: "18, Jalan Permas Jaya 10/6, Bandar Baru Permas Jaya, 81750 Masai, Johor",
      lat: 1.4955635,
      lng: 103.8135834,
      coordSource: "Google Maps listing (Permas Jaya outlet)",
      placeId: "ChIJ-8sseKJs2jERi66nhjtXDT0",
      hours: {
        sun: [["08:30", "20:30"]],
        mon: [["08:30", "20:30"]],
        tue: [],
        wed: [["08:30", "20:30"]],
        thu: [["08:30", "20:30"]],
        fri: [["08:30", "20:30"]],
        sat: [["08:30", "20:30"]]
      },
      hoursSource: "Google Maps listing; JB City Guide agrees (closed Tuesday)",
      hoursCheckedOn: "2026-11-29",
      defaultDishId: "claypot-bkt-jf",
      dishIds: ["claypot-bkt-jf", "yam-rice-jf"]
    },
    // ───────────── 小红书 (Xiaohongshu) picks — verified on Google Maps, checked 2026-11-29 ─────────────
    {
      id: "uncle-heng-ribs",
      name: "Uncle Heng Dry-Steam Pork Ribs",
      nameZh: "\u5E78\u53D4\u5E72\u84B8\u6392\u9AA8",
      shortName: "Uncle Heng",
      shortNameZh: "\u5E78\u53D4",
      dishLabel: "Steamed Pork Ribs",
      dishLabelZh: "\u84B8\u6392\u9AA8",
      address: "5, Jalan Permas 10/6B, Bandar Baru Permas Jaya, 81750 Masai, Johor",
      lat: 1.498253,
      lng: 103.8141667,
      coordSource: "Google Maps listing (\u5730\u5740 matches the address in the \u5C0F\u7EA2\u4E66 post)",
      placeId: "ChIJb-wnK71t2jERaeFBFFcC8-U",
      hours: {
        sun: [["11:00", "22:00"]],
        mon: [["11:00", "22:00"]],
        tue: [["11:00", "22:00"]],
        wed: [],
        thu: [["11:00", "22:00"]],
        fri: [["11:00", "22:00"]],
        sat: [["11:00", "22:00"]]
      },
      hoursSource: "Google Maps listing (11 am\u201310 pm; Wednesday shown as closed). The \u5C0F\u7EA2\u4E66 post also says 11 am\u201310 pm",
      hoursCheckedOn: "2026-11-29",
      hoursNote: "Opened around 16 Nov 2026 \u2014 a new shop, so hours may still change.",
      xhsUrl: "https://www.rednote.com/search_result?keyword=%E5%B9%B8%E5%8F%94%E5%B9%B2%E8%92%B8%E6%8E%92%E9%AA%A8",
      xhsKind: "search",
      defaultDishId: "xs-ribs-chilli",
      dishIds: ["xs-ribs-chilli", "xs-saltfish-patty", "xs-sauna-prawns"]
    },
    {
      id: "wanri-noodle-permas",
      name: "Wanri Noodle (Permas)",
      nameZh: "\u6E7E\u91CC\u9762",
      shortName: "Wanri",
      shortNameZh: "\u6E7E\u91CC\u9762",
      dishLabel: "Oyster Mee Sua",
      dishLabelZh: "\u86B5\u4ED4\u9762\u7EBF",
      address: "48, Jalan Permas 10/5, Bandar Baru Permas Jaya, 81750 Masai, Johor",
      lat: 1.4977146,
      lng: 103.8132493,
      coordSource: "Moved onto the shop row on the north side of Jalan Permas 10/5, just west of 10/6, as marked by Darren against the Google satellite view (29 Nov 2026). Google listing \u201CWanri Noodle \u7063\u88E1\u9762 (Permas)\u201D; address matches the brand's own Permas Jaya opening post",
      placeId: "ChIJ2fHR2u5t2jERYOBuTF5WjIQ",
      hours: {
        sun: [["11:30", "22:30"]],
        mon: [["11:30", "22:00"]],
        tue: [["11:30", "22:00"]],
        wed: [["11:30", "22:00"]],
        thu: [["11:30", "22:00"]],
        fri: [["11:30", "22:30"]],
        sat: [["11:30", "22:30"]]
      },
      hoursSource: "Google Maps listing; matches the brand's Permas Jaya post (Mon\u2013Thu to 10 pm, Fri\u2013Sun to 10:30 pm)",
      hoursCheckedOn: "2026-11-29",
      hoursNote: "Last orders one hour before closing.",
      xhsUrl: "https://www.rednote.com/search_result?keyword=%E6%B9%BE%E9%87%8C%E9%9D%A2%20Permas%20Jaya",
      xhsKind: "search",
      defaultDishId: "wr-oyster-mee-sua",
      dishIds: ["wr-oyster-mee-sua", "wr-signature-noodle", "wr-lu-rou-fan"]
    },
    {
      id: "bei-shang-nan-xia",
      name: "Bei Shang Nan Xia (Permas Jaya)",
      nameZh: "\u5317\u4E0A\u5357\u4E0B",
      shortName: "Bei Shang Nan Xia",
      shortNameZh: "\u5317\u4E0A\u5357\u4E0B",
      label: "\u5317\u4E0A\u5357\u4E0B",
      dishLabel: "Lu Rou Fan",
      dishLabelZh: "\u9C81\u8089\u996D",
      unit: "Ground-floor unit G-29, Block A3 \u2014 Maybank block, next to J&T (per the \u5C0F\u7EA2\u4E66 post)",
      address: "G-29, Block A3, Jalan Permas Utara, Bandar Baru Permas Jaya, 81750 Masai, Johor",
      lat: 1.4965368,
      lng: 103.8167817,
      coordSource: "Google Maps listing \u201C\u5317\u4E0A\u5357\u4E0B PERMAS JAYA\u201D; address matches the foodpanda listing",
      placeId: "ChIJaRmPPh5t2jERcPOpzmp6ehg",
      hours: {
        sun: [["11:00", "20:00"]],
        mon: [["11:00", "20:00"]],
        tue: [["11:00", "20:00"]],
        wed: [["11:00", "20:00"]],
        thu: [["11:00", "20:00"]],
        fri: [["11:00", "20:00"]],
        sat: [["11:00", "20:00"]]
      },
      hoursSource: "Google Maps listing (11 am\u20138 pm daily)",
      hoursCheckedOn: "2026-11-29",
      hoursNote: "foodpanda's delivery window is slightly shorter (11:30 am\u20137:30 pm).",
      xhsUrl: "https://www.rednote.com/discovery/item/6a782f690000000002003c00",
      xhsKind: "post",
      defaultDishId: "bsnx-lu-rou-fan",
      dishIds: ["bsnx-lu-rou-fan", "bsnx-egg-crepe"]
    },
    {
      id: "jia-cheng-mhk",
      name: "Jia Cheng Handmade Fishball Noodle (Permas Jaya)",
      nameZh: "\u5609\u8BDA\u9762\u7C89\u7CD5",
      shortName: "Jia Cheng",
      shortNameZh: "\u5609\u8BDA",
      dishLabel: "Mee Hoon Kueh",
      dishLabelZh: "\u9762\u7C89\u7CD5",
      address: "1, Jalan Permas 10/5, Bandar Baru Permas Jaya, 81750 Masai, Johor",
      lat: 1.4974525,
      lng: 103.815003,
      coordSource: "Google Maps listing (street address matches foodpanda's Permas Jaya listing)",
      placeId: "ChIJ_9s1WwBt2jERs349bUi42VA",
      hours: {
        sun: [["09:00", "21:30"]],
        mon: [["09:00", "21:30"]],
        tue: [["09:00", "21:30"]],
        wed: [["09:00", "21:30"]],
        thu: [["09:00", "21:30"]],
        fri: [["09:00", "21:30"]],
        sat: [["09:00", "21:30"]]
      },
      hoursSource: "Google Maps listing (9 am\u20139:30 pm daily)",
      hoursCheckedOn: "2026-11-29",
      hoursNote: "foodpanda's delivery window is shorter (9 am\u20138:30 pm, Tue\u2013Sun). The \u5C0F\u7EA2\u4E66 post spells the name \u5609\u57CE; the shop signs it \u5609\u8BDA.",
      xhsUrl: "https://www.rednote.com/search_result?keyword=%E5%98%89%E8%AF%9A%E9%9D%A2%E7%B2%89%E7%B3%95",
      xhsKind: "search",
      defaultDishId: "jc-mhk-soup",
      dishIds: ["jc-mhk-soup", "jc-mhk-dry"]
    },
    {
      id: "atelier-bean",
      name: "Atelier Bean Coffee",
      shortName: "Atelier Bean",
      dishLabel: "Vienna Coffee",
      dishLabelZh: "\u7EF4\u4E5F\u7EB3\u5496\u5561",
      address: "45, Jalan Permas 10/5, Bandar Baru Permas Jaya, 81750 Masai, Johor",
      lat: 1.49741,
      lng: 103.81354,
      coordSource: "Third-party place pin (exa.ai library, 1.49741, 103.81354) for Atelier Bean Coffee at 45, Jalan Permas 10/5; sits ~40 m south of the verified BR Food Court pin at no. 44 on the same street. Nominatim reverse lands on the adjoining Jalan Permas 10/6 corner. No OSM node and the Google pin could not be scraped this turn.",
      placeId: null,
      hours: {
        sun: [["09:00", "20:00"]],
        mon: [["09:00", "20:00"]],
        tue: [["09:00", "20:00"]],
        wed: [["09:00", "20:00"]],
        thu: [["09:00", "20:00"]],
        fri: [["09:00", "20:00"]],
        sat: [["09:00", "20:00"]]
      },
      hoursSource: "Google-mirroring listings (exa.ai library; TripZilla, Jun 2026) \u2014 daily 9am\u20138pm",
      hoursCheckedOn: "2026-11-29",
      defaultDishId: "atelier-vienna",
      dishIds: ["atelier-vienna", "atelier-latte"]
    },
    {
      id: "thai-hom",
      name: "Thai Hom",
      nameZh: "\u6CF0\u9999",
      shortName: "Thai Hom",
      shortNameZh: "\u6CF0\u9999",
      dishLabel: "Tom Yum",
      dishLabelZh: "\u51AC\u9634\u529F",
      address: "62, Jalan Permas 10/7, Bandar Baru Permas Jaya, 81750 Masai, Johor",
      lat: 1.4961339,
      lng: 103.8127808,
      coordSource: "OSM node 13983086503 (Nominatim), matches the Google short-link address",
      placeId: null,
      hours: {
        sun: [["10:00", "22:00"]],
        mon: [["10:00", "22:00"]],
        tue: [["10:00", "22:00"]],
        wed: [["10:00", "22:00"]],
        thu: [["10:00", "22:00"]],
        fri: [["10:00", "22:00"]],
        sat: [["10:00", "22:00"]]
      },
      hoursSource: "OSM opening_hours Mo-Su 10:00-22:00; confirmed by the restaurant's own July 2026 posts and Tripadvisor (\u201Copen daily / until 10pm\u201D)",
      hoursCheckedOn: "2026-11-29",
      defaultDishId: "thai-hom-tomyum",
      dishIds: ["thai-hom-tomyum"]
    },
    {
      id: "kiang",
      name: "Kiang Restaurant",
      nameZh: "\u5341\u4E94\u697C\u4E9A\u575A",
      shortName: "Kiang",
      shortNameZh: "\u4E9A\u575A",
      dishLabel: "Mee Pok",
      dishLabelZh: "\u9762\u8584",
      address: "18, Jalan Permas 10, Bandar Baru Permas Jaya, 81750 Masai, Johor",
      lat: 1.4958384,
      lng: 103.8155018,
      coordSource: "OSM node 3937328773 (Nominatim \u201CRestoran Kiang\u201D); address matches the Google short link and food blogs",
      placeId: null,
      hours: {
        sun: [["07:00", "17:00"]],
        mon: [["07:00", "17:00"]],
        tue: [["07:00", "17:00"]],
        wed: [],
        thu: [["07:00", "17:00"]],
        fri: [["07:00", "17:00"]],
        sat: [["07:00", "17:00"]]
      },
      hoursSource: "Google-mirroring listing (7am\u20135pm, closed Wednesday) and ipacktravel blog (4 Jun 2026)",
      hoursCheckedOn: "2026-11-29",
      defaultDishId: "kiang-mee-pok",
      dishIds: ["kiang-mee-pok"]
    },
    {
      id: "on-kee",
      name: "On Kee Restaurant",
      nameZh: "\u5B89\u8BB0\u697C",
      shortName: "On Kee",
      shortNameZh: "\u5B89\u8BB0\u697C",
      dishLabel: "Herbal Chicken",
      address: "84, Jalan Permas 10, Bandar Baru Permas Jaya, 81750 Masai, Johor",
      lat: 1.499512,
      lng: 103.815509,
      coordSource: "Wanderlog place page (1.499512, 103.815509), also cited by a third-party library pin. The Google short link resolves to On Kee Restaurant \u5B89\u8BB0\u697C at 84, Jalan Permas 10 (the user wrote \u201COnn Kee\u201D; the listing spells it On Kee). Nominatim reverse at this point names 102, Jalan Permas 10 (One Two Eat Cafe), one terrace north \u2014 the pin follows the published On Kee coordinate, not an interpolated house number.",
      placeId: null,
      hours: {
        sun: [["11:30", "15:00"], ["17:30", "22:30"]],
        mon: [["11:30", "15:00"], ["17:30", "22:30"]],
        tue: [["11:30", "15:00"], ["17:30", "22:30"]],
        wed: [["11:30", "15:00"], ["17:30", "22:30"]],
        thu: [["11:30", "15:00"], ["17:30", "22:30"]],
        fri: [["11:30", "15:00"], ["17:30", "22:30"]],
        sat: [["11:30", "15:00"], ["17:30", "22:30"]]
      },
      hoursSource: "Wanderlog hours (appear to mirror Google): daily 11:30am\u20133pm and 5:30\u201310:30pm",
      hoursCheckedOn: "2026-11-29",
      hoursNote: "Tripadvisor (business-claimed) lists 11:00am\u20133:00pm and 5:30\u201310:00pm. We follow the Google-mirroring Wanderlog times and note the 30-minute difference.",
      defaultDishId: "on-kee-herbal-chicken",
      dishIds: ["on-kee-herbal-chicken"]
    },
    {
      id: "shi-wah-bkt",
      name: "Restoran Shi Wah",
      nameZh: "\u53E4\u6765\u4E16\u534E\u8089\u9AA8\u8336",
      shortName: "Shi Wah",
      shortNameZh: "\u4E16\u534E",
      dishLabel: "Bak Kut Teh",
      dishLabelZh: "\u8089\u9AA8\u8336",
      unit: "Corner shop near AEON Permas Jaya's north entrance",
      address: "5, Jalan Permas 9/5, Bandar Baru Permas Jaya, 81750 Masai, Johor",
      lat: 1.497796,
      lng: 103.819621,
      coordSource: "Placed by Darren on the map (30 Nov 2026): corner of Jalan Permas 9/3 and 9/5, at the end of the shop row by AEON's north car park",
      placeId: null,
      hours: {
        sun: [["08:30", "16:30"]],
        mon: [["08:30", "16:30"]],
        tue: [["08:30", "16:30"]],
        wed: [["08:30", "16:30"]],
        thu: [["08:30", "16:30"]],
        fri: [["08:30", "16:30"]],
        sat: [["08:30", "16:30"]]
      },
      hoursSource: "Google listing via Wanderlog; iPackTravel (2025) agrees, daily 8:30am\u20134:30pm",
      hoursCheckedOn: "2026-11-29",
      hoursNote: "Some guides say it closes on alternate Mondays. Call ahead on a Monday.",
      defaultDishId: "bkt-shi-wah",
      dishIds: ["bkt-shi-wah"]
    },
    {
      id: "anna-noodle-house",
      name: "Anna Noodle House",
      nameZh: "\u5B89\u5A1C\u9EB5\u98DF",
      shortName: "Anna Noodle",
      shortNameZh: "\u5B89\u5A1C",
      dishLabel: "Mee Hoon Kueh",
      dishLabelZh: "\u9762\u7C89\u7CBF",
      address: "60, Jalan Permas 10/7, Bandar Baru Permas Jaya, 81750 Masai, Johor",
      lat: 1.496198,
      lng: 103.812882,
      coordSource: "Google Maps place link on the Wanderlog listing for \u5B89\u5A1C\u9EB5\u98DF (Darren shared the Google Maps place, 30 Nov 2026)",
      placeId: null,
      hours: {
        sun: [["09:00", "21:00"]],
        mon: [["09:00", "21:00"]],
        tue: [["09:00", "21:00"]],
        wed: [["09:00", "21:00"]],
        thu: [["09:00", "21:00"]],
        fri: [["09:00", "21:00"]],
        sat: [["09:00", "21:00"]]
      },
      hoursSource: "Google listing via Wanderlog",
      hoursCheckedOn: "2026-11-30",
      defaultDishId: "anna-mhk",
      dishIds: ["anna-mhk"]
    },
    {
      id: "dshanghai-permas",
      name: "D'Shanghai Dim Sum",
      nameZh: "\u5927\u4E0A\u6D77\u70B9\u5FC3",
      shortName: "D'Shanghai",
      shortNameZh: "\u5927\u4E0A\u6D77",
      dishLabel: "Xiao Long Bao",
      dishLabelZh: "\u5C0F\u7B3C\u5305",
      address: "G-56, Jalan Permas 15/1, Bandar Baru Permas Jaya, 81750 Masai, Johor",
      lat: 1.493697,
      lng: 103.822465,
      coordSource: "Google Maps place link on the Wanderlog listing (place named by Darren, 30 Nov 2026)",
      placeId: null,
      hours: {
        sun: [["07:00", "15:30"]],
        mon: [["07:00", "15:30"]],
        tue: [["07:00", "15:30"]],
        wed: [["07:00", "15:30"]],
        thu: [["07:00", "15:30"]],
        fri: [["07:00", "15:30"]],
        sat: [["07:00", "15:30"]]
      },
      hoursSource: "D'Shanghai's own outlets page (dshanghaimy.com)",
      hoursCheckedOn: "2026-11-30",
      defaultDishId: "dshanghai-xlb",
      dishIds: ["dshanghai-xlb"]
    },
    {
      id: "old-street-2",
      name: "Old Street 2",
      nameZh: "\u8001\u8857\u574A\u7F8E\u98DF\u96012",
      shortName: "Old Street 2",
      shortNameZh: "\u8001\u8857\u574A2",
      dishLabel: "Char Kway Teow",
      dishLabelZh: "\u7092\u7CBF\u6761",
      unit: "Char kway teow stall inside the night food court",
      address: "30, Jalan Permas 11, Bandar Baru Permas Jaya, 81750 Masai, Johor",
      lat: 1.497945,
      lng: 103.812247,
      coordSource: "Google Maps place link on the Wanderlog listing (place named by Darren, 30 Nov 2026)",
      placeId: null,
      hours: {
        sun: [["16:00", "01:00"]],
        mon: [["16:00", "01:00"]],
        tue: [["16:00", "01:00"]],
        wed: [["16:00", "01:00"]],
        thu: [["16:00", "01:00"]],
        fri: [["16:00", "01:00"]],
        sat: [["16:00", "01:00"]]
      },
      hoursSource: "Google listing via Wanderlog (4pm\u20131am daily)",
      hoursCheckedOn: "2026-11-30",
      hoursNote: "These are the food court's hours. Older guides list 4pm\u20133am or 5pm\u20131am, and the char kway teow stall's own hours aren't published.",
      defaultDishId: "os2-ckt",
      dishIds: ["os2-ckt"]
    },
    {
      id: "honbin-seafood",
      name: "Honbin Seafood Restaurant",
      nameZh: "\u5B8F\u8FD0\u6D77\u9C9C",
      shortName: "Honbin",
      shortNameZh: "\u5B8F\u8FD0",
      dishLabel: "Steamed Fish",
      dishLabelZh: "\u84B8\u9C7C",
      unit: "Zi char seafood restaurant (\u5B8F\u8FD0\u6D77\u9C9C\u5496\u54E9\u9C7C\u5934\u9910\u9986)",
      address: "2, Jalan Permas 1/3, Bandar Baru Permas Jaya, 81750 Masai, Johor",
      lat: 1.517583,
      lng: 103.821069,
      coordSource: "Johor Kaki GPS for the restaurant (place named by Darren, 30 Nov 2026)",
      placeId: null,
      hours: {
        sun: [["12:00", "00:00"]],
        mon: [["12:00", "00:00"]],
        tue: [],
        wed: [["12:00", "00:00"]],
        thu: [["12:00", "00:00"]],
        fri: [["12:00", "00:00"]],
        sat: [["12:00", "00:00"]]
      },
      hoursSource: "Johor Kaki (July 2024 visit): 12 noon to 12 midnight, closed Tuesdays",
      hoursCheckedOn: "2026-11-30",
      hoursNote: "Hours are from a 2024 food blog; call ahead to confirm.",
      defaultDishId: "honbin-steamed-fish",
      dishIds: ["honbin-steamed-fish"]
    },
    {
      id: "ropudon",
      name: "Ropudon",
      nameZh: "\u8089\u5C71\u306E\u9738\u4E3C",
      shortName: "Ropudon",
      shortNameZh: "\u8089\u5C71\u306E\u9738\u4E3C",
      dishLabel: "Ropudon",
      dishLabelZh: "\u9738\u4E3C",
      unit: "LG-08, Block A",
      address: "LG-08, Block A, Permas City, Jalan Permas Utara, Bandar Baru Permas Jaya, 81750 Masai, Johor",
      lat: 1.511654,
      lng: 103.817844,
      coordSource: "Read off Darren's Google Maps screenshot (30 Nov 2026), measured from The Toast's published GPS on the same screen; accurate to about 10 m",
      placeId: null,
      hours: {
        sun: [["12:00", "21:30"]],
        mon: [["12:00", "21:30"]],
        tue: [["12:00", "21:30"]],
        wed: [["12:00", "21:30"]],
        thu: [["12:00", "21:30"]],
        fri: [["12:00", "22:30"]],
        sat: [["12:00", "22:30"]]
      },
      hoursSource: "foodpanda listing",
      hoursCheckedOn: "2026-11-30",
      defaultDishId: "ropudon-don",
      dishIds: ["ropudon-don"]
    },
    {
      id: "warakuya-permas",
      name: "Warakuya Japanese Restaurant",
      nameZh: "\u548C\u4E50\u5C4B",
      shortName: "Warakuya",
      shortNameZh: "\u548C\u4E50\u5C4B",
      dishLabel: "Salmon Sashimi",
      dishLabelZh: "\u4E09\u6587\u9C7C\u523A\u8EAB",
      address: "Lot 205912, 1, Jalan Permas Utara, Bandar Baru Permas Jaya, 81750 Masai, Johor",
      lat: 1.5127398,
      lng: 103.8172916,
      coordSource: "Google Maps place pin for this outlet, read with a headless browser on 8 Dec 2026",
      placeId: null,
      hours: {"sun": [["12:00", "23:00"]], "mon": [["12:00", "23:00"]], "tue": [["12:00", "23:00"]], "wed": [["12:00", "23:00"]], "thu": [["12:00", "23:00"]], "fri": [["12:00", "23:00"]], "sat": [["12:00", "23:00"]]},
      hoursSource: "Google Maps listing, read with a headless browser on 8 Dec 2026",
      hoursCheckedOn: "2026-12-08",
      defaultDishId: "warakuya-salmon-sashimi",
      dishIds: ["warakuya-salmon-sashimi"]
    },
    {
      id: "moxie-permas-city",
      name: "Moxie Dining",
      shortName: "Moxie",
      dishLabel: "Truffle Mushroom Soup",
      dishLabelZh: "\u677E\u9732\u8611\u83C7\u6C64",
      unit: "Level 4, unit 04-38",
      address: "04-38, Blok A, Permas City, Kawasan Perdagangan Permas Utara, Jalan Permas Utara, Bandar Baru Permas Jaya, 81750 Masai, Johor",
      lat: 1.5123506,
      lng: 103.8175216,
      coordSource: "Google Maps place pin for this outlet, read with a headless browser on 8 Dec 2026",
      placeId: null,
      hours: null,
      hoursNote: "Opening hours aren't published online.",
      defaultDishId: "moxie-truffle-soup",
      dishIds: ["moxie-truffle-soup"]
    },
    {
      id: "fifty-ii",
      name: "fifty.ii",
      shortName: "fifty.ii",
      dishLabel: "Handmade Pasta",
      dishLabelZh: "\u624B\u5DE5\u610F\u9762",
      unit: "Small pasta bar with a kitchen counter",
      address: "52, Jalan Permas 15/1, Bandar Baru Permas Jaya, 81750 Masai, Johor",
      lat: 1.4936833,
      lng: 103.8222692,
      coordSource: "Google Maps place pin for fifty.ii, read via Chrome on 7 Dec 2026",
      placeId: null,
      hours: {"sun": [["17:00", "23:00"]], "mon": null, "tue": null, "wed": [["17:00", "23:00"]], "thu": [["17:00", "23:00"]], "fri": [["17:00", "23:00"]], "sat": [["17:00", "23:00"]]},
      hoursSource: "Google Maps listing, read via Chrome on 7 Dec 2026",
      hoursCheckedOn: "2026-12-07",
      defaultDishId: "fifty-pasta",
      dishIds: ["fifty-pasta"]
    },
    {
      id: "uncle-pou-wok",
      name: "Uncle Pou Wok Hokkien Mee",
      nameZh: "\u88dc\u944a\u4f6c\u798f\u5efa\u9762",
      shortName: "Uncle Pou Wok",
      shortNameZh: "\u88dc\u944a\u4f6c",
      dishLabel: "Hokkien Mee",
      dishLabelZh: "\u798f\u5efa\u9762",
      address: "44, Jalan Permas 9/2, Bandar Baru Permas Jaya, 81750 Masai, Johor",
      lat: 1.4994444,
      lng: 103.8191667,
      coordSource: "Google Maps place pin for this listing, read via Chrome on 7 Dec 2026 (requested by Darren)",
      placeId: null,
      hours: {"sun": [["11:30", "22:00"]], "mon": [["11:30", "22:00"]], "tue": [["11:30", "22:00"]], "wed": [["11:30", "22:00"]], "thu": [["11:30", "22:00"]], "fri": [["11:30", "22:00"]], "sat": [["11:30", "22:00"]]},
      hoursSource: "Google Maps listing, read via Chrome on 7 Dec 2026",
      hoursCheckedOn: "2026-12-07",
      defaultDishId: "pouwok-hokkien-mee",
      dishIds: ["pouwok-hokkien-mee"]
    },
    {
      id: "sang-heng",
      name: "Kedai Makanan Sang Heng",
      nameZh: "\u7521\u8208\u8336\u9910\u5ba4",
      shortName: "Sang Heng",
      shortNameZh: "\u7521\u8208",
      dishLabel: "Fishball Noodles",
      dishLabelZh: "\u6f6e\u5dde\u9c7c\u5706\u9762",
      unit: "Moved here from Jalan Tan Hiok Nee in August 2023",
      address: "16, Jalan Permas 9/2, Bandar Baru Permas Jaya, 81750 Masai, Johor",
      lat: 1.4984088,
      lng: 103.8191858,
      coordSource: "Google Maps place pin for this listing, read via Chrome on 7 Dec 2026 (requested by Darren)",
      placeId: null,
      hours: {"sun": [["07:30", "16:00"]], "mon": null, "tue": [["07:30", "16:00"]], "wed": [["07:30", "16:00"]], "thu": [["07:30", "16:00"]], "fri": [["07:30", "16:00"]], "sat": [["07:30", "16:00"]]},
      hoursSource: "Google Maps listing, read via Chrome on 7 Dec 2026",
      hoursCheckedOn: "2026-12-07",
      defaultDishId: "sangheng-fishball-noodles",
      dishIds: ["sangheng-fishball-noodles"]
    },
    {
      id: "godma-laksa",
      name: "Godma Penang Asam Laksa",
      nameZh: "\u69df\u57ce\u5e72\u5988\u4e9a\u53c1\u62c9\u6c99",
      shortName: "Godma",
      shortNameZh: "\u5e72\u5988",
      dishLabel: "Asam Laksa",
      dishLabelZh: "\u4e9a\u53c1\u53fb\u6c99",
      unit: "Home-run stall at the front porch",
      address: "149, Jalan Permas 1, Bandar Baru Permas Jaya, 81750 Masai, Johor",
      lat: 1.516634,
      lng: 103.82171,
      coordSource: "Johor Kaki (johorkaki.blogspot.com) GPS for the stall; Darren's Google Maps link could not be opened to cross-check (13 Dec 2026)",
      placeId: null,
      hours: null,
      hoursNote: "Johor Kaki's July 2024 visit lists 11am to 6pm; the rest day is not confirmed (Fridays were off in 2016).",
      hoursSource: "Johor Kaki, updated 26 Jul 2024",
      hoursCheckedOn: "2026-12-13",
      defaultDishId: "godma-asam-laksa",
      dishIds: ["godma-asam-laksa"]
    },
    {
      id: "chai-ji-fish-soup",
      name: "Chai Ji Fish Soup",
      nameZh: "\u8d22\u8bb0\u9c7c\u6c64",
      shortName: "Chai Ji",
      shortNameZh: "\u8d22\u8bb0",
      dishLabel: "Fish Soup",
      dishLabelZh: "\u9c7c\u7247\u6c64",
      unit: "Air-conditioned shop",
      address: "27, Jalan Permas 10/5, Bandar Baru Permas Jaya, 81750 Masai, Johor",
      lat: 1.4974694,
      lng: 103.8142563,
      coordSource: "Google Maps place pin for this listing, read via Chrome on 7 Dec 2026 (requested by Darren)",
      placeId: null,
      hours: {"sun": [["10:00", "23:00"]], "mon": [["10:00", "23:00"]], "tue": [["10:00", "23:00"]], "wed": [["10:00", "23:00"]], "thu": [["10:00", "23:00"]], "fri": [["10:00", "23:00"]], "sat": [["10:00", "23:00"]]},
      hoursSource: "Google Maps listing, read via Chrome on 7 Dec 2026",
      hoursCheckedOn: "2026-12-07",
      defaultDishId: "chaiji-fish-soup",
      dishIds: ["chaiji-fish-soup"]
    },
    {
      id: "nijyumaru-permas",
      name: "Nijyumaru Japanese Restaurant",
      shortName: "Nijyumaru",
      dishLabel: "Sashimi",
      dishLabelZh: "\u523a\u8eab\u62fc\u76d8",
      address: "24, Jalan Permas 10/5, Bandar Baru Permas Jaya, 81750 Masai, Johor",
      lat: 1.4977752,
      lng: 103.8143936,
      coordSource: "Google Maps place pin for this listing, read via Chrome on 7 Dec 2026 (requested by Darren)",
      placeId: null,
      hours: {"sun": [["11:30", "14:30"], ["16:00", "22:00"]], "mon": [["11:30", "14:30"], ["16:00", "22:00"]], "tue": [["11:30", "14:30"], ["16:00", "22:00"]], "wed": [["11:30", "14:30"], ["16:00", "22:00"]], "thu": [["11:30", "14:30"], ["16:00", "22:00"]], "fri": [["11:30", "14:30"], ["16:00", "22:00"]], "sat": [["11:30", "14:30"], ["16:00", "22:00"]]},
      hoursSource: "Google Maps listing, read via Chrome on 7 Dec 2026",
      hoursCheckedOn: "2026-12-07",
      defaultDishId: "nijyumaru-sashimi",
      dishIds: ["nijyumaru-sashimi"]
    },
    {
      id: "changtara-thai",
      name: "Changtara Thai Cuisine",
      shortName: "Changtara",
      dishLabel: "Tom Yum",
      dishLabelZh: "\u51ac\u9634\u529f",
      address: "5, Jalan Permas 10/2, Bandar Baru Permas Jaya, 81750 Johor Bahru, Johor",
      lat: 1.4954683,
      lng: 103.8160407,
      coordSource: "Google Maps place pin for this listing, read via Chrome on 7 Dec 2026 (requested by Darren)",
      placeId: null,
      hours: {"sun": [["11:30", "22:30"]], "mon": [["11:30", "22:30"]], "tue": [["11:30", "22:30"]], "wed": [["11:30", "22:30"]], "thu": [["11:30", "22:30"]], "fri": [["11:30", "22:30"]], "sat": [["11:30", "22:30"]]},
      hoursSource: "Google Maps listing, read via Chrome on 7 Dec 2026",
      hoursCheckedOn: "2026-12-07",
      defaultDishId: "changtara-tomyum",
      dishIds: ["changtara-tomyum"]
    },
    {
      id: "hongdae-ip-gu",
      name: "Hongdae Ip Gu",
      shortName: "Hongdae Ip Gu",
      dishLabel: "Korean BBQ",
      dishLabelZh: "\u97e9\u5f0f\u70e4\u8089",
      address: "46, Jalan Permas 10/7, Bandar Baru Permas Jaya, 81750 Masai, Johor",
      lat: 1.496197,
      lng: 103.8132658,
      coordSource: "Google Maps place pin for this listing, read via Chrome on 7 Dec 2026 (requested by Darren)",
      placeId: null,
      hours: {"sun": [["12:00", "22:00"]], "mon": [["12:00", "15:00"], ["17:00", "22:00"]], "tue": [["12:00", "15:00"], ["17:00", "22:00"]], "wed": [["12:00", "15:00"], ["17:00", "22:00"]], "thu": [["12:00", "15:00"], ["17:00", "00:00"]], "fri": [["12:00", "15:00"], ["17:00", "22:00"]], "sat": [["12:00", "22:00"]]},
      hoursSource: "Google Maps listing, read via Chrome on 7 Dec 2026",
      hoursCheckedOn: "2026-12-07",
      hoursNote: "Google's Friday entry is garbled (it also lists 12am\u201310am), and Thursday dinner runs to midnight. Check before a late visit.",
      defaultDishId: "hongdae-kbbq",
      dishIds: ["hongdae-kbbq"]
    },
    {
      id: "senibong-bay-seafood",
      name: "Senibong Bay Seafood",
      nameZh: "\u6d45\u6c34\u6e7e\u6d77\u756a\u6751",
      shortName: "Senibong Bay",
      shortNameZh: "\u6d45\u6c34\u6e7e",
      dishLabel: "Salted Egg Crab",
      dishLabelZh: "\u54b8\u86cb\u87f9",
      unit: "Waterfront, pork-free, live band some evenings",
      address: "Lot 120714, Kampung Senibong, Permas Jaya, 81750 Masai, Johor",
      lat: 1.4865293,
      lng: 103.8129702,
      coordSource: "Google Maps place pin for this listing, read via Chrome on 7 Dec 2026 (requested by Darren)",
      placeId: null,
      hours: {"sun": [["12:00", "15:00"], ["17:00", "23:00"]], "mon": [["12:00", "15:00"], ["17:00", "23:00"]], "tue": [["12:00", "15:00"], ["17:00", "23:00"]], "wed": [["12:00", "15:00"], ["17:00", "23:00"]], "thu": [["12:00", "15:00"], ["17:00", "23:00"]], "fri": [["12:00", "15:00"], ["17:00", "23:00"]], "sat": [["12:00", "15:00"], ["17:00", "23:00"]]},
      hoursSource: "Google Maps listing, read via Chrome on 7 Dec 2026",
      hoursCheckedOn: "2026-12-07",
      defaultDishId: "senibong-bay-crab",
      dishIds: ["senibong-bay-crab"]
    },
    {
      id: "selera-senibong",
      name: "Selera Senibong Seafood (SSS)",
      shortName: "Selera Senibong",
      dishLabel: "Sambal Stingray",
      dishLabelZh: "\u53c2\u5df4\u9b54\u9b3c\u9c7c",
      unit: "Malay seafood by the water; pick your seafood at the front",
      address: "Gerai No. 1, Kampung Senibong, Permas Jaya, 81750 Masai, Johor",
      lat: 1.4848705,
      lng: 103.8176984,
      coordSource: "Google Maps place pin for this listing, read via Chrome on 7 Dec 2026 (requested by Darren)",
      placeId: null,
      hours: {"sun": [["16:00", "00:30"]], "mon": [["16:00", "00:30"]], "tue": [["16:00", "00:30"]], "wed": [["16:00", "00:30"]], "thu": [["16:00", "00:30"]], "fri": [["16:00", "00:30"]], "sat": [["16:00", "00:30"]]},
      hoursSource: "Google Maps listing, read via Chrome on 7 Dec 2026",
      hoursCheckedOn: "2026-12-07",
      hoursNote: "Opens 4pm and closes 12:30am, past midnight.",
      defaultDishId: "sss-sambal-stingray",
      dishIds: ["sss-sambal-stingray"]
    },
    {
      id: "reset-rule-cafe",
      name: "Reset Rule Cafe",
      shortName: "Reset Rule",
      dishLabel: "Chilli Crab Pasta",
      dishLabelZh: "\u8fa3\u6912\u87f9\u610f\u9762",
      unit: "Two floors with a sunroom",
      address: "01-29, Block A, Permas City, Jalan Permas Utara, Bandar Baru Permas Jaya, 81750 Johor Bahru, Johor",
      lat: 1.5118275,
      lng: 103.8174908,
      coordSource: "Google Maps place pin for this exact outlet, read with a headless browser on 8 Dec 2026 (requested by Darren)",
      placeId: null,
      hours: {"sun": [["10:30", "19:00"]], "mon": [["09:00", "18:00"]], "tue": [["09:00", "18:00"]], "wed": [["09:00", "18:00"]], "thu": [["09:00", "18:00"]], "fri": [["10:30", "00:00"]], "sat": [["10:30", "19:00"]]},
      hoursSource: "Google Maps listing, read with a headless browser on 8 Dec 2026",
      hoursCheckedOn: "2026-12-08",
      hoursNote: "Google's Saturday entry also lists 12am\u20137am (carry-over from a late Friday). Check before an early visit.",
      defaultDishId: "resetrule-chillicrab-pasta",
      dishIds: ["resetrule-chillicrab-pasta"]
    },
    {
      id: "kotaku-coffee",
      name: "Kota'ku Coffee",
      shortName: "Kota'ku",
      dishLabel: "Iced Latte",
      dishLabelZh: "\u51b0\u62ff\u94c1",
      address: "2111, Jalan Permas Utara, Bandar Baru Permas Jaya, 81750 Masai, Johor",
      lat: 1.5126167,
      lng: 103.8167944,
      coordSource: "Google Maps place pin for this exact outlet, read with a headless browser on 8 Dec 2026 (requested by Darren)",
      placeId: null,
      hours: {"sun": [["17:00", "00:00"]], "mon": [["17:00", "00:00"]], "tue": [["17:00", "00:00"]], "wed": null, "thu": [["17:00", "00:00"]], "fri": [["17:00", "00:00"]], "sat": [["17:00", "00:00"]]},
      hoursSource: "Google Maps listing, read with a headless browser on 8 Dec 2026",
      hoursCheckedOn: "2026-12-08",
      hoursNote: "Evening coffee bar: opens 5pm, closed Wednesdays.",
      defaultDishId: "kotaku-iced-latte",
      dishIds: ["kotaku-iced-latte"]
    },
    {
      id: "m5-cafe",
      name: "M5 Cafe",
      shortName: "M5 Cafe",
      dishLabel: "Themed Brunch",
      dishLabelZh: "\u4e3b\u9898\u65e9\u5348\u9910",
      unit: "Mickey Mouse-themed cafe",
      address: "01-06, Block A, Permas City, Jalan Permas Utara, Bandar Baru Permas Jaya, 81750 Masai, Johor",
      lat: 1.5116427,
      lng: 103.8178709,
      coordSource: "Google Maps place pin for this exact outlet, read with a headless browser on 8 Dec 2026 (requested by Darren)",
      placeId: null,
      hours: {"sun": [["10:00", "22:00"]], "mon": [["10:00", "22:00"]], "tue": [["10:00", "22:00"]], "wed": [["10:00", "22:00"]], "thu": null, "fri": [["10:00", "22:00"]], "sat": [["10:00", "22:00"]]},
      hoursSource: "Google Maps listing, read with a headless browser on 8 Dec 2026",
      hoursCheckedOn: "2026-12-08",
      defaultDishId: "m5-pancakes",
      dishIds: ["m5-pancakes"]
    },
    {
      id: "edwards-permas-city",
      name: "Edward's Urban Fish & Chips",
      shortName: "Edward's",
      dishLabel: "Fish & Chips",
      dishLabelZh: "\u70b8\u9c7c\u85af\u6761",
      address: "01-03, Blok A, Permas City, Jalan Permas Utara, Bandar Baru Permas Jaya, 81750 Masai, Johor",
      lat: 1.5113262,
      lng: 103.8178677,
      coordSource: "Google Maps place pin for this exact outlet, read with a headless browser on 8 Dec 2026 (requested by Darren)",
      placeId: null,
      hours: {"sun": [["12:00", "22:00"]], "mon": [["12:00", "22:00"]], "tue": [["12:00", "22:00"]], "wed": [["12:00", "22:00"]], "thu": [["12:00", "22:00"]], "fri": [["12:00", "22:00"]], "sat": [["12:00", "22:00"]]},
      hoursSource: "Google Maps listing, read with a headless browser on 8 Dec 2026",
      hoursCheckedOn: "2026-12-08",
      defaultDishId: "edwards-fish-chips",
      dishIds: ["edwards-fish-chips"]
    },
    {
      id: "sugar-lips-permas",
      name: "Sugar Lips",
      shortName: "Sugar Lips",
      dishLabel: "Rainbow Waffle",
      dishLabelZh: "\u5f69\u8679\u534e\u592b\u997c",
      unit: "Rainbow alpaca dessert cafe",
      address: "LG-14, Blok A, Permas City, Jalan Permas Utara, Bandar Baru Permas Jaya, 81750 Masai, Johor",
      lat: 1.5120841,
      lng: 103.817501,
      coordSource: "Google Maps place pin for this exact outlet, read with a headless browser on 8 Dec 2026 (requested by Darren)",
      placeId: null,
      hours: {"sun": [["13:00", "23:00"]], "mon": null, "tue": null, "wed": null, "thu": null, "fri": [["13:00", "23:00"]], "sat": [["13:00", "23:00"]]},
      hoursSource: "Google Maps listing, read with a headless browser on 8 Dec 2026",
      hoursCheckedOn: "2026-12-08",
      hoursNote: "Open Friday to Sunday only.",
      defaultDishId: "sugarlips-rainbow-waffle",
      dishIds: ["sugarlips-rainbow-waffle"]
    },
    {
      id: "suriyan-kitchen",
      name: "Suriyan Kitchen",
      shortName: "Suriyan",
      dishLabel: "Biryani",
      dishLabelZh: "\u5370\u5ea6\u9999\u996d",
      address: "PTD 209400, Lot 205954, Jalan Permas Utara, Bandar Baru Permas Jaya, 81750 Masai, Johor",
      lat: 1.5125818,
      lng: 103.8162689,
      coordSource: "Google Maps place pin for this exact outlet, read with a headless browser on 8 Dec 2026 (requested by Darren)",
      placeId: null,
      hours: {"sun": [["11:00", "23:00"]], "mon": [["11:00", "23:00"]], "tue": [["11:00", "23:00"]], "wed": [["11:00", "23:00"]], "thu": [["11:00", "23:00"]], "fri": [["11:00", "23:00"]], "sat": [["11:00", "23:00"]]},
      hoursSource: "Google Maps listing, read with a headless browser on 8 Dec 2026",
      hoursCheckedOn: "2026-12-08",
      defaultDishId: "suriyan-biryani",
      dishIds: ["suriyan-biryani"]
    },
    {
      id: "the-toast-permas",
      name: "The Toast",
      nameZh: "\u571f\u53f8\u574a",
      shortName: "The Toast",
      shortNameZh: "\u571f\u53f8\u574a",
      dishLabel: "Egg Mayo Toast",
      dishLabelZh: "\u86cb\u6c99\u62c9\u5410\u53f8",
      address: "Lot 2110, Jalan Permas Utara, Bandar Baru Permas Jaya, 81750 Masai, Johor",
      lat: 1.5127881,
      lng: 103.8176979,
      coordSource: "Google Maps place pin for this exact outlet, read with a headless browser on 8 Dec 2026 (requested by Darren)",
      placeId: null,
      hours: {"sun": [["07:30", "20:30"]], "mon": [["07:30", "20:30"]], "tue": [["07:30", "20:30"]], "wed": [["07:30", "20:30"]], "thu": [["07:30", "20:30"]], "fri": [["07:30", "20:30"]], "sat": [["07:30", "20:30"]]},
      hoursSource: "Google Maps listing, read with a headless browser on 8 Dec 2026",
      hoursCheckedOn: "2026-12-08",
      defaultDishId: "toast-eggmayo",
      dishIds: ["toast-eggmayo"]
    },
    {
      id: "sheng-yan",
      name: "Restoran Sheng Yan",
      shortName: "Sheng Yan",
      dishLabel: "Chinese Supper",
      dishLabelZh: "\u4e2d\u5f0f\u5bb5\u591c",
      address: "LG-18, Blok A, Permas City, Jalan Permas Utara, Bandar Baru Permas Jaya, 81750 Masai, Johor",
      lat: 1.5122685,
      lng: 103.8174957,
      coordSource: "Google Maps place pin for this exact outlet, read with a headless browser on 8 Dec 2026 (requested by Darren)",
      placeId: null,
      hours: {"sun": [["15:00", "00:00"]], "mon": [["15:00", "00:00"]], "tue": [["15:00", "00:00"]], "wed": [["15:00", "00:00"]], "thu": null, "fri": [["15:00", "00:00"]], "sat": [["15:00", "00:00"]]},
      hoursSource: "Google Maps listing, read with a headless browser on 8 Dec 2026",
      hoursCheckedOn: "2026-12-08",
      defaultDishId: "shengyan-supper",
      dishIds: ["shengyan-supper"]
    },
    {
      id: "9-food-street",
      name: "9 Food Street",
      shortName: "9 Food Street",
      dishLabel: "Hawker Food Court",
      dishLabelZh: "\u7f8e\u98df\u4e2d\u5fc3",
      address: "Jalan Permas Utara 1, Bandar Baru Permas Jaya, 81750 Masai, Johor",
      lat: 1.5128699,
      lng: 103.8167162,
      coordSource: "Google Maps place pin for this exact outlet, read with a headless browser on 8 Dec 2026 (requested by Darren)",
      placeId: null,
      hours: null,
      hoursNote: "Opening hours aren't listed on Google.",
      defaultDishId: "9foodstreet-tray",
      dishIds: ["9foodstreet-tray"]
    }
  ];
  var dishes = [
    {
      id: "roti-canai-br",
      restaurantId: "br-food-court",
      name: "Roti canai with dhal",
      nameZh: "\u5370\u5EA6\u714E\u997C",
      dishLabel: "Roti Canai",
      dishLabelZh: "\u5370\u5EA6\u714E\u997C",
      aliases: ["roti canai", "roti chanai", "roti prata", "prata", "dhal", "dal", "\u5370\u5EA6\u714E\u997C", "\u5370\u5EA6\u714E\u9905"],
      blurb: "Crispy-style roti canai from the Malay stall, filmed at breakfast.",
      priceRM: null,
      priceNote: "No current price published for this stall.",
      illustration: "dishes/roti-canai.webp",
      creator: STARKLY,
      videoUrl: VIDEO_DEC_2025.url,
      videoTitle: VIDEO_DEC_2025.title,
      timestampSec: 43,
      timestampNote: "0:43 \u2014 BR signboard, then the roti canai stall (narration at 0:59)",
      sourceStatus: "creator-confirmed",
      sourceNote: "Footage shows the \u201CKedai Makanan Dan Minuman BR\u201D signboard and the roti canai being made; description links this BR Food Court Google Maps place."
    },
    {
      id: "mhk-soup-ssl",
      restaurantId: "sin-soon-li",
      name: "Mee hoon kueh (soup)",
      nameZh: "\u9762\u7C89\u7CBF\uFF08\u6C64\uFF09",
      dishLabel: "Mee Hoon Kueh",
      dishLabelZh: "\u9762\u7C89\u7CBF",
      aliases: ["mee hoon kueh", "mee hoon kuih", "mi hun kueh", "\u9762\u7C89\u7CBF", "\u9EB5\u7C89\u7CBF", "\u9762\u7C89\u7CBF\u6C64", "soup mee hoon kueh"],
      blurb: "Clear soup with pork slices, meatballs, sayur manis and crispy anchovies.",
      priceRM: 13.5,
      priceSource: "foodpanda delivery menu (dine-in may be lower)",
      priceSourceUrl: "https://www.foodpanda.my/restaurant/vgng/xin-shun-li-mian-fen-guo-sin-soon-li-restaurant",
      priceCheckedOn: "2026-11-29",
      illustration: "dishes/mee-hoon-kueh-soup.webp",
      creator: STARKLY,
      videoUrl: VIDEO_APR_2025.url,
      videoTitle: VIDEO_APR_2025.title,
      timestampSec: 43,
      timestampNote: "0:43 \u2014 chapter \u201CBreakfast in Permas Jaya\u201D (signboard, then the soup bowl at ~0:56)",
      sourceStatus: "creator-confirmed",
      sourceNote: "Video captions name the shop and show its \u65B0\u987A\u5229\u9762\u7C89\u7CBF signboard; description: \u201CMee hoon kueh at Sin Soon Lee, Permas Jaya\u201D."
    },
    {
      id: "mhk-dry-ssl",
      restaurantId: "sin-soon-li",
      name: "Dry mee hoon kueh",
      nameZh: "\u5E72\u635E\u9762\u7C89\u7CBF",
      dishLabel: "Mee Hoon Kueh \xB7 Dry",
      dishLabelZh: "\u5E72\u635E\u9762\u7C89\u7CBF",
      aliases: ["dry mee hoon kueh", "dry mee hoon kuih", "mee hoon kueh dry", "\u5E72\u635E\u9762\u7C89\u7CBF", "\u5E72\u9762\u7C89\u7CBF", "\u4E7E\u6488\u9EB5\u7C89\u7CBF"],
      blurb: "The dry, soy-tossed version \u2014 the creator's friend ordered this one.",
      priceRM: 15,
      priceSource: "foodpanda delivery menu (dine-in may be lower)",
      priceSourceUrl: "https://www.foodpanda.my/restaurant/vgng/xin-shun-li-mian-fen-guo-sin-soon-li-restaurant",
      priceCheckedOn: "2026-11-29",
      illustration: "dishes/mee-hoon-kueh-dry.webp",
      creator: STARKLY,
      videoUrl: VIDEO_APR_2025.url,
      videoTitle: VIDEO_APR_2025.title,
      timestampSec: 77,
      timestampNote: "1:17 \u2014 \u201CMy friend ordered the dry version\u201D",
      sourceStatus: "creator-confirmed",
      sourceNote: "Shown on screen and narrated at 1:17."
    },
    {
      id: "claypot-bkt-jf",
      restaurantId: "jiang-feng-bkt",
      name: "Claypot bak kut teh",
      nameZh: "\u7802\u7172\u8089\u9AA8\u8336",
      dishLabel: "Bak Kut Teh",
      dishLabelZh: "\u8089\u9AA8\u8336",
      aliases: ["bak kut teh", "bkt", "claypot bkt", "rou gu cha", "\u8089\u9AA8\u8336", "\u7802\u7172\u8089\u9AA8\u8336", "\u74E6\u7172\u8089\u9AA8\u8336"],
      blurb: "Herbal pork rib soup in a claypot with tofu skin, mushrooms and garlic.",
      priceRM: null,
      priceNote: "No current price published (a 2025 blog paid RM16 per person; not re-verified).",
      illustration: "dishes/claypot-bak-kut-teh.webp",
      creator: STARKLY,
      videoUrl: VIDEO_APR_2025.url,
      videoTitle: VIDEO_APR_2025.title,
      timestampSec: 362,
      timestampNote: "6:02 \u2014 \u201CDinner was at Jiang Feng Rou Gu Cha\u201D (\u6C5F\u8C50\u8089\u9AA8\u8336 signboard)",
      sourceStatus: "creator-confirmed",
      sourceNote: "Captions name the shop, \u6C5F\u8C50\u8089\u9AA8\u8336 signboard on screen; description places it in Permas Jaya."
    },
    {
      id: "yam-rice-jf",
      restaurantId: "jiang-feng-bkt",
      name: "Yam rice",
      nameZh: "\u828B\u5934\u996D",
      dishLabel: "Yam Rice",
      dishLabelZh: "\u828B\u5934\u996D",
      aliases: ["yam rice", "taro rice", "\u828B\u5934\u996D", "\u828B\u982D\u98EF"],
      blurb: "Savoury taro rice \u2014 order it on the side to soak up the broth.",
      priceRM: null,
      priceNote: "No current price published.",
      illustration: "dishes/yam-rice.webp",
      creator: STARKLY,
      videoUrl: VIDEO_APR_2025.url,
      videoTitle: VIDEO_APR_2025.title,
      timestampSec: 398,
      timestampNote: "6:38 \u2014 \u201CI had it with yam rice\u201D",
      sourceStatus: "creator-confirmed",
      sourceNote: "Shown on screen and narrated at 6:38; description: \u201CClaypot bak kut teh with yam rice\u201D."
    },
    // ───────────── 小红书 picks ─────────────
    {
      id: "xs-ribs-chilli",
      restaurantId: "uncle-heng-ribs",
      name: "Dry-steamed ribs with chopped chilli",
      nameZh: "\u5E72\u84B8\u5241\u6912\u6392\u9AA8",
      dishLabel: "Steamed Pork Ribs",
      dishLabelZh: "\u84B8\u6392\u9AA8",
      aliases: ["dry steamed ribs", "steamed pork ribs", "pork ribs", "ribs", "chopped chilli ribs", "chilli ribs", "\u5E72\u84B8\u6392\u9AA8", "\u5241\u6912\u6392\u9AA8", "\u6392\u9AA8", "\u5E72\u84B8\u5241\u6912\u6392\u9AA8"],
      blurb: "The shop's signature: pork ribs dry-steamed (no water) with chopped chilli.",
      priceRM: null,
      priceNote: "No price published yet (new shop; not on delivery apps).",
      illustration: "dishes/gz-ribs-chilli.webp",
      sourceStatus: "xhs-recommended",
      sourceNote: "Named in the \u5C0F\u7EA2\u4E66 post; shop confirmed on Google Maps."
    },
    {
      id: "xs-saltfish-patty",
      restaurantId: "uncle-heng-ribs",
      name: "Dry-steamed pork patty with salted fish",
      nameZh: "\u5E72\u84B8\u6885\u9999\u54B8\u9C7C\u8089\u997C",
      dishLabel: "Salted Fish Patty",
      dishLabelZh: "\u54B8\u9C7C\u8089\u997C",
      aliases: ["salted fish pork patty", "steamed pork patty", "pork patty", "minced pork patty", "meat patty", "\u8089\u997C", "\u54B8\u9C7C\u8089\u997C", "\u6885\u9999\u54B8\u9C7C\u8089\u997C", "\u5E72\u84B8\u8089\u997C"],
      priceRM: null,
      priceNote: "No price published yet.",
      illustration: "dishes/gz-saltfish-patty.webp",
      sourceStatus: "xhs-recommended",
      sourceNote: "Named in the \u5C0F\u7EA2\u4E66 post."
    },
    {
      id: "xs-sauna-prawns",
      restaurantId: "uncle-heng-ribs",
      name: "Sauna prawns",
      nameZh: "\u6851\u62FF\u867E",
      dishLabel: "Sauna Prawns",
      dishLabelZh: "\u6851\u62FF\u867E",
      aliases: ["sauna prawn", "steamed prawns", "steamed prawn", "prawns", "prawn", "shrimp", "\u6851\u62FF\u867E", "\u84B8\u867E"],
      priceRM: null,
      priceNote: "No price published yet.",
      illustration: "dishes/sauna-prawns.webp",
      sourceStatus: "xhs-recommended",
      sourceNote: "Named in the \u5C0F\u7EA2\u4E66 post."
    },
    {
      id: "wr-signature-noodle",
      restaurantId: "wanri-noodle-permas",
      name: "Signature noodles (Taiwanese dry tossed noodles)",
      nameZh: "\u9500\u9B42\u9762",
      dishLabel: "Signature Noodles",
      dishLabelZh: "\u9500\u9B42\u9762",
      aliases: ["signature noodle", "taiwanese noodles", "taiwan noodles", "xiao hun mian", "wanri noodle", "dry noodles", "dry tossed noodles", "tossed noodles", "taiwanese dry noodles", "\u5E72\u62CC\u9762", "\u4E7E\u62CC\u9EB5", "\u9500\u9B42\u9762", "\u92B7\u9B42\u9EB5", "\u53F0\u5F0F\u9500\u9B42\u9762"],
      blurb: "Springy noodles tossed in braised-pork sauce. The \u5C0F\u7EA2\u4E66 post mentions a free noodle refill.",
      priceRM: null,
      priceNote: "Not verified for the Permas branch. (The post says mains from 9.9, currency not stated; other Wanri branches list this dish at RM13.90 on foodpanda.)",
      illustration: "dishes/wanri-signature-noodle.webp",
      sourceStatus: "xhs-recommended",
      sourceNote: "Named in the \u5C0F\u7EA2\u4E66 post; shop confirmed on Google Maps."
    },
    {
      id: "wr-lu-rou-fan",
      restaurantId: "wanri-noodle-permas",
      name: "Taiwanese braised pork rice",
      nameZh: "\u5364\u8089\u996D",
      dishLabel: "Lu Rou Fan",
      dishLabelZh: "\u5364\u8089\u996D",
      aliases: ["braised pork rice", "lu rou fan", "lor bak png", "minced pork rice", "taiwanese rice", "\u5364\u8089\u996D", "\u6EF7\u8089\u98EF", "\u8089\u71E5\u996D"],
      priceRM: null,
      priceNote: "Not verified for the Permas branch.",
      illustration: "dishes/lu-rou-fan.webp",
      sourceStatus: "xhs-recommended",
      sourceNote: "Named in the \u5C0F\u7EA2\u4E66 post."
    },
    {
      id: "wr-fengjia-chicken",
      restaurantId: "wanri-noodle-permas",
      name: "Fengjia chicken cutlet",
      nameZh: "\u9022\u7532\u9E21\u6392",
      dishLabel: "Chicken Cutlet",
      dishLabelZh: "\u9022\u7532\u9E21\u6392",
      aliases: ["feng jia chicken chop", "fengjia chicken chop", "chicken cutlet", "chicken chop", "taiwan chicken chop", "taiwanese fried chicken", "\u9E21\u6392", "\u9022\u7532\u96DE\u6392", "\u9022\u7532\u9E21\u6392"],
      priceRM: null,
      priceNote: "Not verified for the Permas branch.",
      illustration: "dishes/fengjia-chicken-cutlet.webp",
      sourceStatus: "xhs-recommended",
      sourceNote: "Named in the \u5C0F\u7EA2\u4E66 post."
    },
    {
      id: "bsnx-lu-rou-fan",
      restaurantId: "bei-shang-nan-xia",
      name: "Braised pork rice (Taiwanese canteen)",
      nameZh: "\u9C81\u8089\u996D",
      dishLabel: "Lu Rou Fan",
      dishLabelZh: "\u9C81\u8089\u996D",
      aliases: ["braised pork rice", "lu rou fan", "lor bak png", "taiwanese bento", "taiwan bento", "taiwanese rice", "\u9C81\u8089\u996D", "\u5364\u8089\u996D", "\u6EF7\u8089\u98EF", "\u53F0\u6E7E\u4FBF\u5F53", "\u4FBF\u5F53"],
      blurb: "Mild-flavoured Taiwanese canteen food. Small dining room \u2014 free black tea and water, no other drinks sold (per the \u5C0F\u7EA2\u4E66 post).",
      priceRM: null,
      priceNote: "Not verified in-store. foodpanda lists RM23.90 for delivery (marked \u201Cfor reference only\u201D), which looks inflated.",
      illustration: "dishes/bsnx-lurou-tray.webp",
      sourceStatus: "xhs-recommended",
      sourceNote: "The \u5C0F\u7EA2\u4E66 post covers the shop (Taiwanese canteen/bento); dish taken from the foodpanda menu."
    },
    {
      id: "bsnx-egg-crepe",
      restaurantId: "bei-shang-nan-xia",
      name: "Taiwanese egg crepe (cheese)",
      nameZh: "\u8D77\u53F8\u86CB\u997C",
      dishLabel: "Egg Crepe",
      dishLabelZh: "\u8D77\u53F8\u86CB\u997C",
      aliases: ["egg crepe", "cheese egg crepe", "danbing", "dan bing", "taiwanese egg pancake", "\u86CB\u997C", "\u8D77\u53F8\u86CB\u997C", "\u53F0\u5F0F\u86CB\u997C"],
      priceRM: null,
      priceNote: "Not verified in-store (foodpanda delivery prices only, which look inflated).",
      illustration: "dishes/egg-crepe.webp",
      sourceStatus: "xhs-recommended",
      sourceNote: "From the shop's foodpanda menu."
    },
    {
      id: "jc-mhk-soup",
      restaurantId: "jia-cheng-mhk",
      name: "Mee hoon kueh (fishball soup)",
      nameZh: "\u9762\u7C89\u7CD5",
      dishLabel: "Mee Hoon Kueh",
      dishLabelZh: "\u9762\u7C89\u7CD5",
      aliases: ["mee hoon kueh", "mee hoon kuih", "mi hun kueh", "mee hoon kueh soup", "fishball noodle", "\u9762\u7C89\u7CD5", "\u9762\u7C89\u7CBF", "\u9762\u7C89\u7CD5\u6C64", "\u9EB5\u7C89\u7CD5"],
      blurb: "Handmade torn flat noodles in light broth with fish balls.",
      priceRM: 15.5,
      priceSource: "foodpanda delivery menu (dine-in may be lower)",
      priceSourceUrl: "https://www.foodpanda.my/restaurant/a3fy/jia-cheng-shou-gong-yu-yuan-mian-fen-guo-jia-cheng-handmake-noodles-permas-jaya",
      priceCheckedOn: "2026-11-29",
      illustration: "dishes/jc-mhk-soup.webp",
      sourceStatus: "xhs-recommended",
      sourceNote: "Named in the \u5C0F\u7EA2\u4E66 post; shop confirmed on Google Maps and foodpanda."
    },
    {
      id: "jc-mhk-dry",
      restaurantId: "jia-cheng-mhk",
      name: "Dry mee hoon kueh",
      nameZh: "\u5E72\u635E\u9762\u7C89\u7CD5",
      dishLabel: "Mee Hoon Kueh \xB7 Dry",
      dishLabelZh: "\u5E72\u635E\u9762\u7C89\u7CD5",
      aliases: ["dry mee hoon kueh", "dry mee hoon kuih", "mee hoon kueh dry", "dry noodles", "\u5E72\u635E\u9762", "\u5E72\u635E\u9762\u7C89\u7CD5", "\u5E72\u635E\u9762\u7C89\u7CBF", "\u4E7E\u6488\u9EB5\u7C89\u7CD5"],
      blurb: "The dry, sauce-tossed version with fish balls.",
      priceRM: 15.9,
      priceSource: "foodpanda delivery menu (dine-in may be lower)",
      priceSourceUrl: "https://www.foodpanda.my/restaurant/a3fy/jia-cheng-shou-gong-yu-yuan-mian-fen-guo-jia-cheng-handmake-noodles-permas-jaya",
      priceCheckedOn: "2026-11-29",
      illustration: "dishes/jc-mhk-dry.webp",
      sourceStatus: "xhs-recommended",
      sourceNote: "Named in the \u5C0F\u7EA2\u4E66 post (\u5E72\u635E\u9762); shop confirmed on Google Maps and foodpanda."
    },
    {
      id: "atelier-vienna",
      restaurantId: "atelier-bean",
      name: "Vienna coffee",
      nameZh: "\u7EF4\u4E5F\u7EB3\u5496\u5561",
      dishLabel: "Vienna Coffee",
      dishLabelZh: "\u7EF4\u4E5F\u7EB3\u5496\u5561",
      aliases: ["vienna coffee", "vienna", "einspanner", "iced vienna", "cream coffee", "coffee", "\u7EF4\u4E5F\u7EB3\u5496\u5561", "\u7DAD\u4E5F\u7D0D\u5496\u5561"],
      blurb: "Iced coffee over milk under a thick cream cap dusted with cocoa.",
      priceRM: null,
      priceNote: "No verified price for the Vienna coffee.",
      illustration: "dishes/atelier-vienna.webp",
      sourceStatus: "maps-verified",
      sourceNote: "Signature drink named by Darren, 29 Nov 2026 (photo from OpenRice)."
    },
    {
      id: "atelier-latte",
      restaurantId: "atelier-bean",
      name: "Latte",
      nameZh: "\u62FF\u94C1",
      dishLabel: "Latte",
      dishLabelZh: "\u62FF\u94C1",
      aliases: ["latte", "cafe latte", "caff\xE8 latte", "coffee", "coffee cup", "\u62FF\u94C1", "\u62FF\u9435", "\u5496\u5561", "latte art"],
      blurb: "Specialty coffee in a Korean-studio-style caf\xE9; green tea and chocolate lattes are also regularly mentioned.",
      priceRM: 15,
      priceSource: "Visitor receipt reported on Lemon8 (Chocolate Latte and Green Tea Latte both RM15)",
      priceSourceUrl: "https://www.lemon8-app.com/@tinateo02261314/7484830429326246408",
      priceCheckedOn: "2026-11-29",
      priceNote: "A visitor bill, not an official menu. The Atelier Breakfast set is reported at RM29 on the same post.",
      illustration: "dishes/atelier-latte.webp",
      sourceStatus: "maps-verified",
      sourceNote: "Venue from the user's Google short link (Atelier Bean Coffee, 45 Jalan Permas 10/5). Pin shows a latte, as requested; listings also highlight a green tea latte and the Atelier Breakfast set."
    },
    {
      id: "thai-hom-tomyum",
      restaurantId: "thai-hom",
      name: "Tom yum",
      nameZh: "\u51AC\u9634\u529F",
      dishLabel: "Tom Yum",
      dishLabelZh: "\u51AC\u9634\u529F",
      aliases: ["tom yum", "tom yam", "tom yum kung", "tom yum seafood", "thai soup", "\u51AC\u9634\u529F", "\u51AC\u852D\u529F", "\u4E1C\u708E", "\u6771\u708E", "\u9178\u8FA3\u867E\u6C64"],
      blurb: "The house tom yum \u2014 the first dish the restaurant itself promotes, ahead of pineapple fried rice and pad Thai.",
      priceRM: null,
      priceNote: "No verified \xE0-la-carte price for the tom yum. A lunch set (main + drink) was advertised at RM16.80++ in 2026, which is a promo, not this dish's price.",
      illustration: "dishes/thai-hom-tomyum.webp",
      sourceStatus: "maps-verified",
      sourceNote: "Venue from the user's Google short link (THAI HOM \u6CF0\u9999, 62 Jalan Permas 10/7). Tom yum is the lead dish on the restaurant's own July 2026 posts; a Lemon8 visit also highlights the tom yum seafood soup."
    },
    {
      id: "kiang-mee-pok",
      restaurantId: "kiang",
      name: "Signature mee pok (dry)",
      nameZh: "\u7279\u5236\u9762\u8584",
      dishLabel: "Mee Pok",
      dishLabelZh: "\u9762\u8584",
      aliases: ["mee pok", "mee poh", "bak chor mee", "char siew mee pok", "dry mee pok", "\u7279\u5236\u4E01\u9762", "\u4E01\u9762", "\u9762\u8584", "\u9EB5\u8584", "\u5E72\u9762", "\u5341\u4E94\u697C\u4E9A\u575A"],
      blurb: "Dry-tossed homemade mee pok with char siew, served with a small bowl of soup \u2014 the default noodle when you don't specify.",
      priceRM: 8,
      priceSource: "Dine-in menu photographed in a 21 Sep 2026 review: Signature Mee Pok (Dry, Small) = RM8.00",
      priceSourceUrl: "https://solofoodreviews.blogspot.com/2026/09/restoran-kiang.html",
      priceCheckedOn: "2026-11-29",
      priceNote: "Small dry signature. Foodpanda delivery lists a higher \u201Cfrom RM11.12\u201D mee pok, which is not used here.",
      illustration: "dishes/kiang-mee-pok.webp",
      sourceStatus: "maps-verified",
      sourceNote: "Venue from the user's Google short link (Kiang Restaurant \u5341\u4E94\u697C\u4E9A\u575A\u7279\u5236\u4E01\u9762, \u8584, \u7CBF\u689D\u6C64). Blogs (ipacktravel, Jun 2026; solofoodreviews, Sep 2026) identify the dry mee pok / \u7279\u5236\u5E72\u9762 as the signature."
    },
    {
      id: "on-kee-herbal-chicken",
      restaurantId: "on-kee",
      name: "Herbal chicken",
      dishLabel: "Herbal Chicken",
      aliases: ["herbal chicken", "claypot herbal chicken", "chinese herbal chicken", "chicken soup", "\u836F\u6750\u9E21", "\u836F\u81B3\u9E21", "\u85E5\u6750\u96DE"],
      blurb: "The house signature: chicken braised with Chinese herbs, red dates and mushrooms in a claypot.",
      priceRM: null,
      priceNote: "No current verified price for this dish.",
      illustration: "dishes/on-kee-herbal-chicken.webp",
      sourceStatus: "maps-verified",
      sourceNote: "Venue from the user's Google short link (On Kee Restaurant \u5B89\u8BB0\u697C, 84 Jalan Permas 10). Signature dish named by Darren, 29 Nov 2026."
    },
    {
      id: "bkt-shi-wah",
      restaurantId: "shi-wah-bkt",
      name: "Bak kut teh (Kulai Sze Hwa style)",
      nameZh: "\u8089\u9AA8\u8336",
      dishLabel: "Bak Kut Teh",
      dishLabelZh: "\u8089\u9AA8\u8336",
      aliases: ["bak kut teh", "bkt", "rou gu cha", "pork rib soup", "shi wah", "sze hwa", "kulai bak kut teh", "\u8089\u9AA8\u8336", "\u4E16\u534E", "\u53E4\u6765\u4E16\u534E"],
      blurb: "Pork ribs, tail or trotters in a light herbal broth, served in separate bowls with you tiao.",
      priceRM: null,
      priceNote: "No current price published.",
      illustration: "dishes/bak-kut-teh-white-bowl.webp",
      sourceStatus: "maps-verified",
      sourceNote: "Added by Darren from Google Maps, 29 Nov 2026."
    },
    {
      id: "anna-mhk",
      restaurantId: "anna-noodle-house",
      name: "Mee hoon kueh",
      nameZh: "\u9762\u7C89\u7CBF",
      dishLabel: "Mee Hoon Kueh",
      dishLabelZh: "\u9762\u7C89\u7CBF",
      aliases: ["mee hoon kueh", "mee hoon kuay", "mee hun kueh", "handmade noodles", "dry pan mee", "anna", "\u9762\u7C89\u7CBF", "\u677F\u9762", "\u5B89\u5A1C"],
      blurb: "Hand-torn flour noodles; the shop is known for its handmade noodles and homemade chilli.",
      priceRM: null,
      priceNote: "No current price published.",
      illustration: "dishes/anna-mhk.webp",
      sourceStatus: "maps-verified",
      sourceNote: "Venue named by Darren, 30 Nov 2026; dishes from Wanderlog and JohorNow write-ups."
    },
    {
      id: "dshanghai-xlb",
      restaurantId: "dshanghai-permas",
      name: "Xiao long bao",
      nameZh: "\u704C\u6C64\u5C0F\u7B3C\u5305",
      dishLabel: "Xiao Long Bao",
      dishLabelZh: "\u5C0F\u7B3C\u5305",
      aliases: ["xiao long bao", "xlb", "soup dumpling", "dim sum", "dimsum", "d'shanghai", "dshanghai", "\u5C0F\u7B3C\u5305", "\u5C0F\u7C60\u5305", "\u70B9\u5FC3", "\u5927\u4E0A\u6D77"],
      blurb: "The house signature: thin-skinned soup dumplings, steamed in a bamboo basket.",
      priceRM: null,
      priceNote: "No current price published.",
      illustration: "dishes/dshanghai-xlb.webp",
      sourceStatus: "maps-verified",
      sourceNote: "Signature dish per D'Shanghai's own site; venue named by Darren, 30 Nov 2026."
    },
    {
      id: "os2-ckt",
      restaurantId: "old-street-2",
      name: "Char kway teow",
      nameZh: "\u7092\u7CBF\u6761",
      dishLabel: "Char Kway Teow",
      dishLabelZh: "\u7092\u7CBF\u6761",
      aliases: ["char kway teow", "char kuey teow", "ckt", "fried kway teow", "fried flat noodles", "old street", "\u7092\u7CBF\u6761", "\u7092\u7CBF\u689D", "\u8001\u8857\u574A"],
      blurb: "Wok-fried flat rice noodles with egg, prawns and bean sprouts.",
      priceRM: null,
      priceNote: "No current price published.",
      illustration: "dishes/old-street-ckt.webp",
      sourceStatus: "maps-verified",
      sourceNote: "Dish named by Darren, 30 Nov 2026 (photo from him)."
    },
    {
      id: "honbin-steamed-fish",
      restaurantId: "honbin-seafood",
      name: "Steamed fish",
      nameZh: "\u84B8\u9C7C",
      dishLabel: "Steamed Fish",
      dishLabelZh: "\u84B8\u9C7C",
      aliases: ["steamed fish", "steamed catfish", "fish", "zi char", "seafood", "curry fish head", "honbin", "\u5B8F\u8FD0", "\u84B8\u9C7C", "\u5496\u55B1\u9C7C\u5934"],
      blurb: "Whole steamed fish in soy, topped with fried garlic, coriander and spring onion.",
      priceRM: null,
      priceNote: "Seasonal fish \u2014 priced by weight; no current price published.",
      illustration: "dishes/honbin-steamed-fish.webp",
      sourceStatus: "maps-verified",
      sourceNote: "Signature dish named by Darren, 30 Nov 2026; Johor Kaki writes up its steamed catfish."
    },
    {
      id: "wr-oyster-mee-sua",
      restaurantId: "wanri-noodle-permas",
      name: "Oyster mee sua",
      nameZh: "\u86B5\u4ED4\u9762\u7EBF",
      dishLabel: "Oyster Mee Sua",
      dishLabelZh: "\u86B5\u4ED4\u9762\u7EBF",
      aliases: ["oyster mee sua", "oyster misua", "oyster vermicelli", "mee sua", "misua", "taiwanese oyster noodles", "\u86B5\u4ED4\u9762\u7EBF", "\u86B5\u4ED4\u9EB5\u7DDA", "\u9762\u7EBF"],
      blurb: "Taiwanese thick vermicelli soup with oysters, braised pork intestine and fried pork.",
      priceRM: null,
      priceNote: "No verified price for the Permas branch.",
      illustration: "dishes/wanri-oyster-mee-sua.webp",
      sourceStatus: "maps-verified",
      sourceNote: "Dish named by Darren, 30 Nov 2026."
    },
    {
      id: "ropudon-don",
      restaurantId: "ropudon",
      name: "Charcoal-grilled donburi",
      nameZh: "\u70AD\u70E4\u9738\u4E3C",
      dishLabel: "Ropudon",
      dishLabelZh: "\u9738\u4E3C",
      aliases: ["ropudon", "donburi", "don", "rice bowl", "japanese rice bowl", "unagi", "eel", "pork jowl", "chashu", "\u8089\u5C71\u306E\u9738\u4E3C", "\u9738\u4E3C", "\u4E3C\u996D"],
      blurb: "Mega-sized charcoal-grilled donburi \u2014 pork, chicken or eel over rice with an onsen egg and ikura.",
      priceRM: null,
      priceNote: "Prices seen in a 2025 review (around RM35\u201342 a bowl) are not confirmed as current.",
      illustration: "dishes/ropudon.webp",
      sourceStatus: "maps-verified",
      sourceNote: "Place and dish named by Darren, 30 Nov 2026; address from the restaurant's Facebook page."
    },
    {
      id: "warakuya-salmon-sashimi",
      restaurantId: "warakuya-permas",
      name: "Salmon sashimi",
      nameZh: "\u4E09\u6587\u9C7C\u523A\u8EAB",
      dishLabel: "Salmon Sashimi",
      dishLabelZh: "\u4E09\u6587\u9C7C\u523A\u8EAB",
      aliases: ["salmon sashimi", "sashimi", "salmon", "raw fish", "japanese", "sushi", "warakuya", "\u548C\u4E50\u5C4B", "\u523A\u8EAB", "\u4E09\u6587\u9C7C"],
      blurb: "Thick-cut salmon sashimi from a popular, value-for-money Japanese chain.",
      priceRM: null,
      priceNote: "No current price published.",
      illustration: "dishes/warakuya-salmon-sashimi.webp",
      sourceStatus: "maps-verified",
      sourceNote: "Place and dish named by Darren, 30 Nov 2026; address from FooTinder and Burpple listings."
    },
    {
      id: "moxie-truffle-soup",
      restaurantId: "moxie-permas-city",
      name: "Truffle mushroom soup",
      nameZh: "\u677E\u9732\u8611\u83C7\u6C64",
      dishLabel: "Truffle Mushroom Soup",
      dishLabelZh: "\u677E\u9732\u8611\u83C7\u6C64",
      aliases: ["truffle mushroom soup", "mushroom soup", "truffle soup", "soup", "western", "moxie", "\u8611\u83C7\u6C64", "\u677E\u9732"],
      blurb: "Creamy mushroom soup with truffle oil and croutons.",
      priceRM: null,
      priceNote: "No current price published.",
      illustration: "dishes/moxie-soup.webp",
      sourceStatus: "maps-verified",
      sourceNote: "Place and dish named by Darren, 30 Nov 2026."
    },
    {
      id: "fifty-pasta",
      restaurantId: "fifty-ii",
      name: "Handmade pasta",
      nameZh: "\u624B\u5DE5\u610F\u9762",
      dishLabel: "Handmade Pasta",
      dishLabelZh: "\u624B\u5DE5\u610F\u9762",
      aliases: ["handmade pasta", "pasta", "fresh pasta", "pappardelle", "italian", "mushroom pasta", "fifty", "fifty.ii", "\u610F\u9762", "\u610F\u5927\u5229\u9762"],
      blurb: "Fresh pasta made in-house, here with seared mushrooms in a creamy sauce.",
      priceRM: null,
      priceNote: "No current price published.",
      illustration: "dishes/fifty-pasta.webp",
      sourceStatus: "maps-verified",
      sourceNote: "Place and dish named by Darren, 30 Nov 2026; umai describes it as a pasta bar known for handcrafted pasta."
    },
    {
      id: "pouwok-hokkien-mee",
      restaurantId: "uncle-pou-wok",
      name: "KL-style Hokkien mee",
      nameZh: "\u798f\u5efa\u7092\u9762",
      dishLabel: "Hokkien Mee",
      dishLabelZh: "\u798f\u5efa\u9762",
      aliases: ["hokkien mee", "kl hokkien mee", "hokkien noodles", "black noodles", "fried noodles", "pork lard", "uncle pou wok", "pou wok", "\u798f\u5efa\u9762", "\u798f\u5efa\u7092\u9762", "\u88dc\u944a\u4f6c", "\u8865\u9505\u4f6c"],
      blurb: "Thick yellow noodles fried dark in soy sauce with pork lard crisps; reviewers rate it among the best KL-style Hokkien mee in JB.",
      priceRM: null,
      priceNote: "No current price published.",
      illustration: "dishes/pouwok-hokkien-mee.webp",
      sourceStatus: "maps-verified",
      sourceNote: "This Permas shop is Uncle Pou Wok's first outlet (Johor Kaki); Hokkien mee is the signature across reviews (Johor Kaki, Wanderlog, FooTinder)."
    },
    {
      id: "sangheng-fishball-noodles",
      restaurantId: "sang-heng",
      name: "Teochew fishball noodles",
      nameZh: "\u6f6e\u5dde\u9c7c\u5706\u9762",
      dishLabel: "Fishball Noodles",
      dishLabelZh: "\u6f6e\u5dde\u9c7c\u5706\u9762",
      aliases: ["fishball noodles", "fish ball noodles", "teochew noodles", "mee pok", "kuey teow soup", "braised duck", "sang heng", "\u7521\u8208", "\u7521\u5174", "\u9c7c\u5706\u9762", "\u6f6e\u5dde\u9762"],
      blurb: "Old-school Teochew noodles with handmade fishballs, served since 1960; add Teochew braised duck or pork on the side.",
      priceRM: null,
      priceNote: "No current price published.",
      illustration: "dishes/sangheng-fishball-noodles.webp",
      sourceStatus: "maps-verified",
      sourceNote: "iPackTravel (Oct 2025) and Wanderlog review summaries."
    },
    {
      id: "godma-asam-laksa",
      restaurantId: "godma-laksa",
      name: "Penang asam laksa with whole sardines",
      nameZh: "\u69df\u57ce\u4e9a\u53c1\u53fb\u6c99",
      dishLabel: "Asam Laksa",
      dishLabelZh: "\u4e9a\u53c1\u53fb\u6c99",
      aliases: ["asam laksa", "assam laksa", "penang laksa", "laksa", "sardine laksa", "godma", "\u5e72\u5988", "\u4e9a\u53c1\u53fb\u6c99", "\u69df\u57ce\u53fb\u6c99", "\u53fb\u6c99"],
      blurb: "Home-cooked Penang-style laksa: a savoury, spicy fish broth with big whole sardines, bunga kantan and cucumber. Ask for haeko to adjust it.",
      priceRM: null,
      priceNote: "No current price published.",
      illustration: "dishes/godma-asam-laksa.webp",
      sourceStatus: "maps-verified",
      sourceNote: "Johor Kaki review (2016, revisited Jul 2024): big sardines, browner savoury-spicy broth, bunga kantan; video sent by Darren."
    },
    {
      id: "chaiji-fish-soup",
      restaurantId: "chai-ji-fish-soup",
      name: "Sliced fish soup with fried pork",
      nameZh: "\u9c7c\u7247\u6c64\u914d\u70b8\u732a\u8089",
      dishLabel: "Fish Soup",
      dishLabelZh: "\u9c7c\u7247\u6c64",
      aliases: ["fish soup", "sliced fish soup", "fish slice soup", "fried pork", "crispy pork", "chai ji", "\u8d22\u8bb0", "\u9c7c\u6c64", "\u9c7c\u7247\u6c64", "\u70b8\u732a\u8089"],
      blurb: "Clear, sweet fish-bone broth with thick fresh fish slices; pair it with the crispy fried pork.",
      priceRM: null,
      priceNote: "No current price published.",
      illustration: "dishes/chaiji-fish-soup.webp",
      sourceStatus: "maps-verified",
      sourceNote: "InsiderJB review (fish soup the crowd-puller); Google review topics: fish soup, sliced fish soup, fried pork."
    },
    {
      id: "nijyumaru-sashimi",
      restaurantId: "nijyumaru-permas",
      name: "Assorted sashimi",
      nameZh: "\u523a\u8eab\u62fc\u76d8",
      dishLabel: "Sashimi",
      dishLabelZh: "\u523a\u8eab\u62fc\u76d8",
      aliases: ["sashimi", "sashimi platter", "salmon sashimi", "sushi", "japanese", "maki", "bento", "nijyumaru", "nijumaru", "\u523a\u8eab", "\u65e5\u672c\u6599\u7406"],
      blurb: "Fresh assorted sashimi; regulars also order the makis, bento sets and grilled salmon belly.",
      priceRM: null,
      priceNote: "No current price published.",
      illustration: "dishes/nijyumaru-sashimi.webp",
      sourceStatus: "maps-verified",
      sourceNote: "Wanderlog and Burpple review summaries (fresh sashimi, maki, bento)."
    },
    {
      id: "changtara-tomyum",
      restaurantId: "changtara-thai",
      name: "Tom yum hot pot",
      nameZh: "\u51ac\u9634\u529f\u706b\u9505",
      dishLabel: "Tom Yum",
      dishLabelZh: "\u51ac\u9634\u529f",
      aliases: ["tom yum", "tom yam", "tomyum", "thai", "green curry", "pineapple fried rice", "mango sticky rice", "pandan chicken", "changtara", "\u51ac\u9634\u529f", "\u6cf0\u56fd\u83dc"],
      blurb: "Spicy-sour tom yum with prawns; mango sticky rice, green curry and pineapple fried rice are the other favourites.",
      priceRM: null,
      priceNote: "No current price published.",
      illustration: "dishes/changtara-tomyum-pot.webp",
      sourceStatus: "maps-verified",
      sourceNote: "No independent food review found; dish taken from Google review topics (tom yum is the most-mentioned dish, in 94 reviews)."
    },
    {
      id: "hongdae-kbbq",
      restaurantId: "hongdae-ip-gu",
      name: "Charcoal Korean BBQ",
      nameZh: "\u97e9\u5f0f\u70ad\u70e4",
      dishLabel: "Korean BBQ",
      dishLabelZh: "\u97e9\u5f0f\u70e4\u8089",
      aliases: ["korean bbq", "kbbq", "korean barbecue", "samgyeopsal", "pork belly", "marinated pork", "kimchi", "tofu stew", "hongdae", "ip gu", "\u97e9\u5f0f\u70e4\u8089", "\u97e9\u56fd\u70e4\u8089"],
      blurb: "Table-top charcoal grills; staff grill the pork belly and marinated pork for you, and the seafood tofu stew is a hit.",
      priceRM: null,
      priceNote: "No current price published.",
      illustration: "dishes/hongdae-kbbq.webp",
      sourceStatus: "maps-verified",
      sourceNote: "Johor Kaki (2019) and Cavin Teo (Dec 2023) reviews."
    },
    {
      id: "senibong-bay-crab",
      restaurantId: "senibong-bay-seafood",
      name: "Salted egg crab",
      nameZh: "\u54b8\u86cb\u87f9",
      dishLabel: "Salted Egg Crab",
      dishLabelZh: "\u54b8\u86cb\u87f9",
      aliases: ["salted egg crab", "crab", "chilli crab", "seafood", "zi char", "rich people's fried rice", "senibong", "senibong bay", "\u6d45\u6c34\u6e7e", "\u54b8\u86cb\u87f9", "\u6d77\u9c9c"],
      blurb: "Sea-view Chinese seafood; the salted egg crab is the standout, with 'rich people's fried rice' on the side.",
      priceRM: null,
      priceNote: "No current price published.",
      illustration: "dishes/senibong-bay-salted-egg-crab.webp",
      sourceStatus: "maps-verified",
      sourceNote: "Wanderlog review summaries; InsiderJB notes the no-pork, no-lard kitchen."
    },
    {
      id: "sss-sambal-stingray",
      restaurantId: "selera-senibong",
      name: "Sambal stingray",
      nameZh: "\u53c2\u5df4\u9b54\u9b3c\u9c7c",
      dishLabel: "Sambal Stingray",
      dishLabelZh: "\u53c2\u5df4\u9b54\u9b3c\u9c7c",
      aliases: ["stingray", "ikan pari", "ikan bakar", "sambal", "malay seafood", "tom yam", "salted egg crab", "butter prawn", "sotong goreng tepung", "selera senibong", "sss", "\u53c2\u5df4", "\u9b54\u9b3c\u9c7c"],
      blurb: "Malay waterfront seafood: choose your catch, then have it with sambal; stingray, tom yam and salted egg crab come up most in reviews.",
      priceRM: null,
      priceNote: "No current price published.",
      illustration: "dishes/sss-sambal-stingray.webp",
      sourceStatus: "maps-verified",
      sourceNote: "Wanderlog review summaries; Google review topics: tom yum (48), salted egg crab (46), sambal (37), stingray (16)."
    },
    {
      id: "resetrule-chillicrab-pasta",
      restaurantId: "reset-rule-cafe",
      name: "Chilli crab pasta",
      nameZh: "\u8fa3\u6912\u87f9\u610f\u9762",
      dishLabel: "Chilli Crab Pasta",
      dishLabelZh: "\u8fa3\u6912\u87f9\u610f\u9762",
      aliases: ["chilli crab pasta", "pasta", "brunch", "coffee", "bumblebee coffee", "tiramisu", "egg mayo sourdough", "reset rule", "cafe"],
      blurb: "Brunch-and-coffee spot; reviewers single out the chilli crab pasta, honey-sweet Bumblebee coffee and a semi-frozen tiramisu.",
      priceRM: null,
      priceNote: "No current price published.",
      illustration: "dishes/resetrule-chillicrab-pasta.webp",
      sourceStatus: "maps-verified",
      sourceNote: "InsiderJB review summary (chilli crab pasta, Bumblebee coffee, tiramisu)."
    },
    {
      id: "kotaku-iced-latte",
      restaurantId: "kotaku-coffee",
      name: "Iced latte",
      nameZh: "\u51b0\u62ff\u94c1",
      dishLabel: "Iced Latte",
      dishLabelZh: "\u51b0\u62ff\u94c1",
      aliases: ["coffee", "latte", "iced latte", "night coffee", "kotaku", "kota'ku", "\u5496\u5561"],
      blurb: "A small evening coffee bar, open 5pm to midnight. Only 11 Google reviews so far, so no signature dish is established yet.",
      priceRM: null,
      priceNote: "No current price published.",
      illustration: "dishes/kotaku-iced-latte.webp",
      sourceStatus: "maps-verified",
      sourceNote: "No independent review found; icon shows coffee, its listed category."
    },
    {
      id: "m5-pancakes",
      restaurantId: "m5-cafe",
      name: "Themed cafe brunch",
      nameZh: "\u4e3b\u9898\u65e9\u5348\u9910",
      dishLabel: "Themed Brunch",
      dishLabelZh: "\u4e3b\u9898\u65e9\u5348\u9910",
      aliases: ["cafe", "brunch", "pancakes", "mickey", "disney", "themed cafe", "kids", "m5"],
      blurb: "A fully Mickey Mouse-themed cafe with character-shaped food; reviews praise the photos and generous portions rather than one dish.",
      priceRM: null,
      priceNote: "No current price published.",
      illustration: "dishes/m5-pancakes.webp",
      sourceStatus: "maps-verified",
      sourceNote: "InsiderJB review (no single signature dish named)."
    },
    {
      id: "edwards-fish-chips",
      restaurantId: "edwards-permas-city",
      name: "Fish and chips",
      nameZh: "\u70b8\u9c7c\u85af\u6761",
      dishLabel: "Fish & Chips",
      dishLabelZh: "\u70b8\u9c7c\u85af\u6761",
      aliases: ["fish and chips", "fish & chips", "barramundi", "western", "edward's", "edwards", "\u70b8\u9c7c\u85af\u6761"],
      blurb: "Fresh, chunky fish in a thin crispy batter, served with three dipping sauces.",
      priceRM: null,
      priceNote: "No current price published.",
      illustration: "dishes/edwards-fish-chips.webp",
      sourceStatus: "maps-verified",
      sourceNote: "FooTinder and Wanderlog review summaries."
    },
    {
      id: "sugarlips-rainbow-waffle",
      restaurantId: "sugar-lips-permas",
      name: "Rainbow waffle with gelato",
      nameZh: "\u5f69\u8679\u534e\u592b\u997c",
      dishLabel: "Rainbow Waffle",
      dishLabelZh: "\u5f69\u8679\u534e\u592b\u997c",
      aliases: ["dessert", "waffle", "rainbow cake", "gelato", "alpaca", "alpaca cafe", "sugar lips", "\u751c\u54c1"],
      blurb: "Malaysia's first rainbow alpaca cafe: colourful waffles and cakes piled with toppings, plus time with the alpacas.",
      priceRM: null,
      priceNote: "No current price published.",
      illustration: "dishes/sugarlips-rainbow-waffle.webp",
      sourceStatus: "maps-verified",
      sourceNote: "Secret Singapore feature on the Permas City outlet."
    },
    {
      id: "suriyan-biryani",
      restaurantId: "suriyan-kitchen",
      name: "Country chicken biryani",
      nameZh: "\u571f\u9e21\u5370\u5ea6\u9999\u996d",
      dishLabel: "Biryani",
      dishLabelZh: "\u5370\u5ea6\u9999\u996d",
      aliases: ["biryani", "briyani", "indian", "country chicken", "tawa fish", "curry", "suriyan", "\u5370\u5ea6"],
      blurb: "Indian kitchen known for its biryanis (country chicken is a favourite) and tawa fried fish.",
      priceRM: null,
      priceNote: "No current price published.",
      illustration: "dishes/suriyan-biryani.webp",
      sourceStatus: "maps-verified",
      sourceNote: "Wanderlog review summary."
    },
    {
      id: "toast-eggmayo",
      restaurantId: "the-toast-permas",
      name: "Wholemeal egg mayo toast",
      nameZh: "\u86cb\u6c99\u62c9\u5410\u53f8",
      dishLabel: "Egg Mayo Toast",
      dishLabelZh: "\u86cb\u6c99\u62c9\u5410\u53f8",
      aliases: ["toast", "egg mayo", "kaya toast", "kopi", "breakfast", "mee siam", "otak otak", "nasi lemak", "the toast", "\u571f\u53f8\u574a", "\u5410\u53f8"],
      blurb: "Nanyang kopitiam: the egg mayo toast is the famous one, with mee siam and otak otak as the other must-order.",
      priceRM: null,
      priceNote: "No current price published.",
      illustration: "dishes/toast-eggmayo.webp",
      sourceStatus: "maps-verified",
      sourceNote: "Johor Kaki (egg mayo toast) and Wanderlog review summaries."
    },
    {
      id: "shengyan-supper",
      restaurantId: "sheng-yan",
      name: "Chinese dinner and supper",
      nameZh: "\u4e2d\u5f0f\u665a\u9910\u5bb5\u591c",
      dishLabel: "Chinese Supper",
      dishLabelZh: "\u4e2d\u5f0f\u5bb5\u591c",
      aliases: ["chinese", "supper", "dinner", "sheng yan", "restaurant"],
      blurb: "Chinese restaurant open from 3pm to midnight. No food review found yet, so no signature dish is named.",
      priceRM: null,
      priceNote: "No current price published.",
      illustration: "dishes/shengyan-supper.webp",
      sourceStatus: "maps-verified",
      sourceNote: "No independent review found; icon is a generic Chinese meal."
    },
    {
      id: "9foodstreet-tray",
      restaurantId: "9-food-street",
      name: "Hawker stalls",
      nameZh: "\u5c0f\u8d29\u7f8e\u98df",
      dishLabel: "Hawker Food Court",
      dishLabelZh: "\u7f8e\u98df\u4e2d\u5fc3",
      aliases: ["food court", "hawker", "chicken rice", "noodles", "satay", "9 food street", "\u7f8e\u98df\u4e2d\u5fc3"],
      blurb: "A food court of hawker stalls. Only 6 Google reviews so far, so no standout stall is established.",
      priceRM: null,
      priceNote: "No current price published.",
      illustration: "dishes/9foodstreet-tray.webp",
      sourceStatus: "maps-verified",
      sourceNote: "No independent review found; icon shows a food-court tray."
    }
  ];

  // ../../src-zip/permas-food-map/src/lib/hours.ts
  var TZ = "Asia/Kuala_Lumpur";
  var DAYS = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
  function klClock(date) {
    const parts = new Intl.DateTimeFormat("en-GB", {
      timeZone: TZ,
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23"
    }).formatToParts(date);
    const get = (t) => {
      var _a, _b;
      return (_b = (_a = parts.find((p) => p.type === t)) == null ? void 0 : _a.value) != null ? _b : "";
    };
    const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
    const minutes = Number(get("hour")) * 60 + Number(get("minute"));
    return { day, minutes };
  }
  var toMin = (hhmm) => {
    const [h, m] = hhmm.split(":").map(Number);
    return h * 60 + (m || 0);
  };
  function spans(ranges) {
    return ranges.map(([o, c]) => {
      const s = toMin(o);
      let e = toMin(c);
      if (e <= s) e += 1440;
      return [s, e];
    });
  }
  function openState(hours, date = /* @__PURE__ */ new Date()) {
    var _a, _b;
    if (!hours) return { known: false };
    const { day, minutes } = klClock(date);
    const today = spans((_a = hours[DAYS[day]]) != null ? _a : []);
    const yesterday = spans((_b = hours[DAYS[(day + 6) % 7]]) != null ? _b : []);
    for (const [s, e] of today) {
      if (minutes >= s && minutes < e) return { known: true, open: true, label: `Open \xB7 closes ${fmt(e)}` };
    }
    for (const [s, e] of yesterday) {
      if (e > 1440 && minutes < e - 1440 && minutes >= s - 1440) {
        return { known: true, open: true, label: `Open \xB7 closes ${fmt(e)}` };
      }
    }
    const next = today.map(([s]) => s).filter((s) => s > minutes).sort((a, b) => a - b)[0];
    return { known: true, open: false, label: next !== void 0 ? `Closed \xB7 opens ${fmt(next)}` : "Closed now" };
  }
  function fmt(min) {
    const m = (min % 1440 + 1440) % 1440;
    const h = Math.floor(m / 60);
    const mm = m % 60;
    if (m === 0) return "midnight";
    const suffix = h >= 12 ? "pm" : "am";
    const h12 = h % 12 === 0 ? 12 : h % 12;
    return mm ? `${h12}:${String(mm).padStart(2, "0")}${suffix}` : `${h12}${suffix}`;
  }
  function hoursSummary(hours) {
    if (!hours) return [];
    const names = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    return [1, 2, 3, 4, 5, 6, 0].map((i) => {
      var _a;
      const r = (_a = hours[DAYS[i]]) != null ? _a : [];
      return {
        day: names[i],
        text: r.length ? r.map(([o, c]) => `${fmt(toMin(o))}\u2013${fmt(toMin(c))}`).join(", ") : "Closed"
      };
    });
  }

  // ../../src-zip/permas-food-map/src/lib/geo.ts
  function distanceM(a, b) {
    const R = 6371e3;
    const toRad = (d) => d * Math.PI / 180;
    const dLat = toRad(b.lat - a.lat);
    const dLng = toRad(b.lng - a.lng);
    const s = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(s));
  }
  function fmtDistance(m) {
    if (m < 1e3) return `${Math.round(m / 10) * 10} m`;
    return `${(m / 1e3).toFixed(1)} km`;
  }
  function directionsUrl(dest, placeId) {
    const p = new URLSearchParams({ api: "1", destination: `${dest.lat},${dest.lng}`, travelmode: "walking" });
    if (placeId) p.set("destination_place_id", placeId);
    return `https://www.google.com/maps/dir/?${p.toString()}`;
  }
  function mapsPlaceUrl(dest, placeId) {
    const p = new URLSearchParams({ api: "1", query: `${dest.lat},${dest.lng}` });
    if (placeId) p.set("query_place_id", placeId);
    return `https://www.google.com/maps/search/?${p.toString()}`;
  }

  // ../../src-zip/permas-food-map/src/lib/select.ts
  var NEARBY_RADIUS_M = 600;
  var BUDGET_RM = 20;
  function norm(s) {
    return s.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[\s\-_'’·.,()（）]/g, "");
  }
  function dishMatches(d, q) {
    var _a;
    const n = norm(q);
    if (!n) return true;
    return [d.name, (_a = d.nameZh) != null ? _a : "", ...d.aliases].some((t) => norm(t).includes(n));
  }
  function matchScore(d, q) {
    var _a;
    const n = norm(q);
    let best = 0;
    for (const t of [d.name, (_a = d.nameZh) != null ? _a : "", ...d.aliases]) {
      const v = norm(t);
      if (v === n) best = Math.max(best, 3);
      else if (v.startsWith(n)) best = Math.max(best, 2);
      else if (v.includes(n)) best = Math.max(best, 1);
    }
    return best;
  }
  function buildPins(restaurants2, dishes2, f, origin, now) {
    const byId = new Map(dishes2.map((d) => [d.id, d]));
    const out = [];
    for (const r of restaurants2) {
      const open = openState(r.hours, now);
      if (f.openNow && !(open.known && open.open)) continue;
      const distance = distanceM(origin, r);
      if (f.nearby && distance > NEARBY_RADIUS_M) continue;
      const venueDishes = r.dishIds.map((id) => byId.get(id)).filter((d) => !!d).slice(0, 3);
      let eligible = venueDishes.filter((d) => {
        if (f.underRM20 && !(d.priceRM !== null && d.priceRM < BUDGET_RM)) return false;
        if (f.query && !dishMatches(d, f.query)) return false;
        return true;
      });
      if (!eligible.length) continue;
      if (f.query) eligible = [...eligible].sort((a, b) => matchScore(b, f.query) - matchScore(a, f.query));
      const signature = eligible.find((d) => d.id === r.defaultDishId);
      let dish = signature != null ? signature : eligible[0];
      if (f.query && signature && matchScore(eligible[0], f.query) > matchScore(signature, f.query)) dish = eligible[0];
      eligible = [dish, ...eligible.filter((d) => d.id !== dish.id)];
      out.push({ restaurant: r, dish, eligible, distance, open, swapped: dish.id !== r.defaultDishId });
    }
    return out.sort((a, b) => a.distance - b.distance);
  }
  function suggestions(pins, query) {
    if (!norm(query)) return [];
    const out = [];
    for (const p of pins) for (const d of p.eligible) out.push({ dish: d, restaurant: p.restaurant });
    return out.sort((a, b) => matchScore(b.dish, query) - matchScore(a.dish, query)).slice(0, 6);
  }

  // ../../src-zip/permas-food-map/src/lib/labels.ts
  var isLatin = (s) => !/[㐀-鿿]/.test(s);
  function pinShopLabel(r) {
    var _a, _b;
    const override = (_a = r.label) == null ? void 0 : _a.trim();
    if (override && isLatin(override)) return override;
    return ((_b = r.shortName) != null ? _b : r.name).trim();
  }
  function pinDishLabel(r, d) {
    const isHero = d.id === r.defaultDishId;
    return (isHero && r.dishLabel || d.dishLabel || d.name).trim();
  }

  // ../../src-zip/permas-food-map/src/data/golf.ts
  var GOLF_LABEL = "Permas Jaya Golf & Country Club";
  var GOLF_LABEL_LL = { lng: 103.81285, lat: 1.49348 };
  var GOLF_RING = [
    [103.8141542, 1.4939697],
    [103.815266, 1.4935743],
    [103.8155879, 1.4931882],
    [103.8160908, 1.4929149],
    [103.8161385, 1.4927244],
    [103.8157882, 1.4923165],
    [103.8148666, 1.491218],
    [103.8144895, 1.4908017],
    [103.814177, 1.4903193],
    [103.8137014, 1.4905869],
    [103.8113916, 1.4906466],
    [103.8109756, 1.4901803],
    [103.8109032, 1.4883792],
    [103.8100962, 1.4883798],
    [103.8098727, 1.4904597],
    [103.8097998, 1.4910116],
    [103.8089736, 1.4909841],
    [103.8082158, 1.4904964],
    [103.8079812, 1.4902441],
    [103.8078716, 1.4897303],
    [103.8065726, 1.489263],
    [103.8064308, 1.4894826],
    [103.8066347, 1.4900511],
    [103.8067355, 1.4904374],
    [103.806463, 1.4907107],
    [103.8054652, 1.4909841],
    [103.8049867, 1.4910702],
    [103.8044664, 1.4915046],
    [103.8041874, 1.4918103],
    [103.8045481, 1.4921328],
    [103.8047466, 1.4923235],
    [103.8048306, 1.4923756],
    [103.8052568, 1.4922785],
    [103.8056806, 1.4921978],
    [103.8060692, 1.492152],
    [103.8067688, 1.4920995],
    [103.8071466, 1.4920942],
    [103.8075197, 1.4921029],
    [103.8080404, 1.4921666],
    [103.8085564, 1.4922537],
    [103.8092848, 1.492457],
    [103.8111555, 1.4931779],
    [103.8120509, 1.4935158],
    [103.8130626, 1.4938089],
    [103.8135691, 1.4939159],
    [103.8141542, 1.4939697]
  ];
  function inRing(p, ring) {
    let inside = false;
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const [xi, yi] = ring[i];
      const [xj, yj] = ring[j];
      if (yi > p[1] !== yj > p[1] && p[0] < (xj - xi) * (p[1] - yi) / (yj - yi + 0) + xi) inside = !inside;
    }
    return inside;
  }
  function inGolfCourse(lng, lat) {
    return inRing([lng, lat], GOLF_RING);
  }
  var M_LAT = 110574;
  var mLng = (lat) => 111320 * Math.cos(lat * Math.PI / 180);
  function distToRing(lng, lat) {
    const kx = mLng(lat), ky = M_LAT;
    let best = Infinity;
    for (let i = 1; i < GOLF_RING.length; i++) {
      const a = GOLF_RING[i - 1], b = GOLF_RING[i];
      const abx = (b[0] - a[0]) * kx, aby = (b[1] - a[1]) * ky;
      const apx = (lng - a[0]) * kx, apy = (lat - a[1]) * ky;
      const len2 = abx * abx + aby * aby || 1;
      const t = Math.max(0, Math.min(1, (apx * abx + apy * aby) / len2));
      const d = Math.hypot(apx - abx * t, apy - aby * t);
      if (d < best) best = d;
    }
    return best;
  }
  function onGolfEdge(lng, lat, maxM = 16) {
    return inGolfCourse(lng, lat) && distToRing(lng, lat) <= maxM;
  }
  function circle(lng, lat, r, n = 12) {
    const kx = mLng(lat), ky = M_LAT;
    const out = [];
    for (let i = 0; i <= n; i++) {
      const a = i / n * Math.PI * 2;
      out.push([lng + Math.cos(a) * r / kx, lat + Math.sin(a) * r / ky]);
    }
    return out;
  }
  function bufferLine(line, halfM) {
    if (line.length < 2) return null;
    const lat0 = line[0][1];
    const kx = mLng(lat0), ky = M_LAT;
    const left = [], right = [];
    for (let i = 0; i < line.length; i++) {
      const a = line[Math.max(0, i - 1)], b = line[i], c = line[Math.min(line.length - 1, i + 1)];
      const dx = (c[0] - a[0]) * kx, dy = (c[1] - a[1]) * ky;
      const len = Math.hypot(dx, dy) || 1;
      const nx = -dy / len, ny = dx / len;
      left.push([b[0] + nx * halfM / kx, b[1] + ny * halfM / ky]);
      right.push([b[0] - nx * halfM / kx, b[1] - ny * halfM / ky]);
    }
    const ring = [...left, ...right.reverse()];
    ring.push(ring[0]);
    return ring;
  }
  function feat(part, color, b, h, ring) {
    return {
      type: "Feature",
      properties: { part, color, b, h },
      geometry: { type: "Polygon", coordinates: [ring] }
    };
  }
  var HOLES = [
    // 1 par 4 ~385 y — west along the inside of the north edge
    [[103.8118, 1.4932], [103.81, 1.4925], [103.8087, 1.492]],
    // 2 par 3 ~150 y — short drop into the west hook
    [[103.8074, 1.4919], [103.80635, 1.49105]],
    // 3 par 5 ~515 y — long hole down the south hook (the "leg" on the GolfCore map)
    [[103.8107, 1.4928], [103.81095, 1.4912], [103.8109, 1.4897], [103.81085, 1.48865]],
    // 4 par 4 ~375 y — back up the hook, staying in the narrow south arm
    [[103.8107, 1.4889], [103.8108, 1.49025], [103.8117, 1.4917]],
    // 5 par 3 ~155 y — mid-course short hole
    [[103.8127, 1.4922], [103.8138, 1.49155]],
    // 6 par 4 ~385 y — into the east lobe
    [[103.812, 1.4931], [103.8137, 1.4924], [103.81515, 1.4919]],
    // 7 par 5 ~460 y — along the north-east edge toward the right-hand cluster
    [[103.8117, 1.4932], [103.8134, 1.4935], [103.8148, 1.4933], [103.8157, 1.4928]],
    // 8 par 4 ~375 y — east-lobe return with bunkers around the green
    [[103.8157, 1.49255], [103.8149, 1.4915], [103.81425, 1.4905]],
    // 9 par 4 ~295 y — home toward the north edge / clubhouse
    [[103.8134, 1.4911], [103.8124, 1.492], [103.8119, 1.4929]]
  ];
  function golfGeoJSON() {
    const features = [];
    features.push(feat("rough", "#3fa34a", 1.2, 1.9, GOLF_RING));
    for (const hole of HOLES) {
      const fw = bufferLine(hole, 16);
      if (fw) features.push(feat("fairway", "#8fd96a", 1.9, 2.28, fw));
      const lat0 = hole[0][1];
      const kx = mLng(lat0), ky = M_LAT;
      let acc = 0;
      for (let i = 1; i < hole.length; i++) {
        const a = hole[i - 1], b = hole[i];
        const seg = Math.hypot((b[0] - a[0]) * kx, (b[1] - a[1]) * ky);
        const ux2 = (b[0] - a[0]) * kx / (seg || 1), uy2 = (b[1] - a[1]) * ky / (seg || 1);
        for (let t = 1.5; t < seg - 1; t += 7) {
          const p0 = [a[0] + ux2 * t / kx, a[1] + uy2 * t / ky];
          const p1 = [a[0] + ux2 * (t + 3.2) / kx, a[1] + uy2 * (t + 3.2) / ky];
          const stripe = bufferLine([p0, p1], 13);
          if (stripe) features.push(feat("stripe", "#a8e878", 2.22, 2.4, stripe));
        }
        acc += seg;
      }
      const green = hole[hole.length - 1];
      const tee = hole[0];
      features.push(feat("green", "#7cf07a", 2.3, 2.75, circle(green[0], green[1], 9.5, 14)));
      features.push(feat("tee", "#9fe07a", 2.1, 2.42, circle(tee[0], tee[1], 5.2, 10)));
      const gx = mLng(green[1]), gy = M_LAT;
      const vx = tee[0] - green[0], vy = tee[1] - green[1];
      const vlen = Math.hypot(vx * gx, vy * gy) || 1;
      const ux = vx * gx / vlen, uy = vy * gy / vlen;
      const px = -uy, py = ux;
      for (const [s, along] of [[1, 11], [-1, 8]]) {
        const bx = green[0] + (ux * along + px * 11 * s) / gx;
        const by = green[1] + (uy * along + py * 11 * s) / gy;
        if (inGolfCourse(bx, by)) features.push(feat("bunker", "#efdc9a", 2.15, 2.55, circle(bx, by, 4.6, 10)));
      }
      const pole = circle(green[0], green[1], 0.22, 6);
      features.push(feat("flag-pole", "#f4f1ea", 2.75, 8.2, pole));
      const flag = bufferLine([
        [green[0], green[1]],
        [green[0] + 1.6 / gx, green[1] + 0.15 / gy]
      ], 0.35);
      if (flag) features.push(feat("flag", "#e23a2b", 7.2, 8.2, flag));
    }
    return { type: "FeatureCollection", features };
  }

  // ../../src-zip/permas-food-map/src/data/constructionSite.ts
  var CONDO_SITE_NOTE = "hand-drawn from user Street View / satellite, 29 Nov 2026 \u2014 condo under construction (OSM still tagged landuse=grass)";
  var CONDO_SITE_LABEL = "Condo under construction";
  var CONDO_SITE_LABEL_LL = { lng: 103.81592, lat: 1.49758 };
  var CONDO_SITE_RING = [
    [103.8155087, 1.4980148],
    [103.8154578, 1.4979692],
    [103.8154598, 1.4971712],
    [103.8155027, 1.4971203],
    [103.8163509, 1.4971192],
    [103.8163804, 1.4971434],
    [103.8163858, 1.4979772],
    [103.8163644, 1.4980094],
    [103.8155087, 1.4980148]
  ];
  var M_LAT2 = 110574;
  var mLng2 = (lat) => 111320 * Math.cos(lat * Math.PI / 180);
  function inConstructionSite(lng, lat) {
    const ring = CONDO_SITE_RING;
    let inside = false;
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const [xi, yi] = ring[i], [xj, yj] = ring[j];
      if (yi > lat !== yj > lat && lng < (xj - xi) * (lat - yi) / (yj - yi) + xi) inside = !inside;
    }
    return inside;
  }
  var CONDO_CRANES = [
    { id: "condo-crane-sw", lng: 103.81572, lat: 1.49738, mastH: 58, jibM: 36, counterM: 11, phase: 0.35 },
    { id: "condo-crane-se", lng: 103.81618, lat: 1.49736, mastH: 66, jibM: 40, counterM: 12, phase: 2.1 },
    { id: "condo-crane-n", lng: 103.81595, lat: 1.49782, mastH: 72, jibM: 42, counterM: 12, phase: 4 }
  ];
  function feat2(part, color, b, h, ring) {
    return {
      type: "Feature",
      properties: { part, color, b, h, note: CONDO_SITE_NOTE },
      geometry: { type: "Polygon", coordinates: [ring] }
    };
  }
  function rect(cx, cy, w, d, angle = 0) {
    const kx = mLng2(cy), ky = M_LAT2;
    const hw = w / 2, hd = d / 2;
    const c = Math.cos(angle), s = Math.sin(angle);
    const corners = [[-hw, -hd], [hw, -hd], [hw, hd], [-hw, hd], [-hw, -hd]];
    return corners.map(([x, y]) => [cx + (x * c - y * s) / kx, cy + (x * s + y * c) / ky]);
  }
  function circle2(cx, cy, r, sides = 10) {
    const kx = mLng2(cy), ky = M_LAT2;
    const out = [];
    for (let i = 0; i <= sides; i++) {
      const a = i / sides * Math.PI * 2;
      out.push([cx + Math.cos(a) * r / kx, cy + Math.sin(a) * r / ky]);
    }
    return out;
  }
  function hoardingStrips(ring, widthM) {
    const strips = [];
    for (let i = 1; i < ring.length; i++) {
      const a = ring[i - 1], b = ring[i];
      const kx = mLng2((a[1] + b[1]) / 2), ky = M_LAT2;
      const dx = (b[0] - a[0]) * kx, dy = (b[1] - a[1]) * ky;
      const len = Math.hypot(dx, dy);
      if (len < 0.6) continue;
      let nx = dy / len, ny = -dx / len;
      const mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
      const inward = [mid[0] + nx * 2 / kx, mid[1] + ny * 2 / ky];
      if (!inConstructionSite(inward[0], inward[1])) {
        nx = -nx;
        ny = -ny;
      }
      const p = (pt, o) => [pt[0] + nx * o / kx, pt[1] + ny * o / ky];
      strips.push([p(a, 0.05), p(b, 0.05), p(b, widthM), p(a, widthM), p(a, 0.05)]);
    }
    return strips;
  }
  function craneMastRing(c) {
    return rect(c.lng, c.lat, 2.2, 2.2, 0.2);
  }
  function constructionSiteGeoJSON() {
    const features = [];
    features.push(feat2("earth", "#c4a06a", 1.05, 1.55, CONDO_SITE_RING));
    features.push(feat2("earth", "#b38a52", 1.55, 1.78, rect(103.81578, 1.49755, 28, 18, 0.05)));
    features.push(feat2("earth", "#a67b48", 1.55, 1.82, rect(103.81612, 1.49768, 22, 16, -0.1)));
    features.push(feat2("podium", "#d5d1c9", 1.6, 3.15, rect(103.81592, 1.49778, 42, 24, 0.02)));
    features.push(feat2("podium", "#c9c5bd", 3.15, 3.5, rect(103.81592, 1.49778, 40, 22, 0.02)));
    for (const strip of hoardingStrips(CONDO_SITE_RING, 0.75)) {
      features.push(feat2("hoarding", "#1E6BB8", 1.05, 3.55, strip));
    }
    const cabins = [
      [103.8157, 1.49722, 0, "#e8eef4"],
      [103.81588, 1.49722, 0, "#3a7ca5"],
      [103.81606, 1.49722, 0, "#e8eef4"],
      [103.81622, 1.49722, 0, "#dfe6ee"]
    ];
    for (const [x, y, a, col] of cabins) {
      features.push(feat2("cabin", col, 1.6, 4.4, rect(x, y, 8.2, 3.4, a)));
      features.push(feat2("cabin", "#b7bcc2", 4.4, 4.7, rect(x, y, 8.4, 3.6, a)));
    }
    const stacks = [
      [103.81562, 1.4975, 4.2, 2.4, "#c4a46a", 1.6],
      [103.81564, 1.49762, 3.4, 2, "#8a9098", 1.3],
      [103.81628, 1.49752, 4, 2.2, "#c4a46a", 1.8],
      [103.81626, 1.49764, 3.2, 1.8, "#7a8088", 1.15],
      [103.81574, 1.49768, 3, 2, "#b8935c", 1.4]
    ];
    for (const [x, y, w, d, col, h] of stacks) {
      features.push(feat2("stack", col, 1.6, 1.6 + h + 0.4, rect(x, y, w, d, 0.15)));
    }
    for (const [x, y, r, h] of [[103.8162, 1.49788, 2.1, 9.2], [103.81628, 1.49788, 1.7, 7.6]]) {
      features.push(feat2("silo", "#c5cad0", 1.6, h + 1.2, circle2(x, y, r * 1.15, 10)));
      features.push(feat2("silo", "#adb3ba", h + 1.2, h + 2.6, circle2(x, y, r * 0.62, 8)));
    }
    for (const c of CONDO_CRANES) {
      features.push(feat2("crane-mast", "#e8a021", 1.05, c.mastH, craneMastRing(c)));
      features.push(feat2("crane-mast", "#d4921c", 1.05, 5.2, rect(c.lng, c.lat, 3, 3, 0.2)));
      features.push(feat2("crane-cab", "#f0b429", c.mastH - 3.4, c.mastH + 0.6, rect(c.lng, c.lat, 3.8, 2.8, 0.2)));
    }
    return { type: "FeatureCollection", features };
  }

  // ../../src-zip/permas-food-map/src/data/landmarks.ts
  function circle3(lng, lat, radiusM, n = 10) {
    const mPerDegLat = 110574;
    const mPerDegLng3 = 111320 * Math.cos(lat * Math.PI / 180);
    const ring = [];
    for (let i = 0; i < n; i++) {
      const a = 2 * Math.PI * i / n;
      ring.push([lng + Math.cos(a) * radiusM / mPerDegLng3, lat + Math.sin(a) * radiusM / mPerDegLat]);
    }
    ring.push(ring[0]);
    return ring;
  }
  function orientedRect(lng, lat, alongM, acrossM, halfAlong, halfAcross, headingRad) {
    const mPerDegLat = 110574;
    const mPerDegLng3 = 111320 * Math.cos(lat * Math.PI / 180);
    const ca = Math.cos(headingRad), sa = Math.sin(headingRad);
    const ring = [];
    for (const [a, c] of [
      [alongM + halfAlong, acrossM + halfAcross],
      [alongM + halfAlong, acrossM - halfAcross],
      [alongM - halfAlong, acrossM - halfAcross],
      [alongM - halfAlong, acrossM + halfAcross]
    ]) {
      ring.push([lng + (a * ca - c * sa) / mPerDegLng3, lat + (a * sa + c * ca) / mPerDegLat]);
    }
    ring.push(ring[0]);
    return ring;
  }
  var PARKLAND_PIN = { lng: 103.80155866749696, lat: 1.4947526377880507 };
  var PARKLAND_HDG = -28.7 * Math.PI / 180;
  var parklandPodium = orientedRect(PARKLAND_PIN.lng, PARKLAND_PIN.lat, 0, 2, 38, 22, PARKLAND_HDG);
  var parklandCoreW1 = orientedRect(PARKLAND_PIN.lng, PARKLAND_PIN.lat, -26, 5, 10, 8, PARKLAND_HDG);
  var parklandCoreW2 = orientedRect(PARKLAND_PIN.lng, PARKLAND_PIN.lat, -10, 5, 10, 8, PARKLAND_HDG);
  var parklandCoreE = orientedRect(PARKLAND_PIN.lng, PARKLAND_PIN.lat, 20, 5, 11, 8, PARKLAND_HDG);
  function parklandPoint(alongM, acrossM) {
    const mPerDegLat = 110574;
    const mPerDegLng3 = 111320 * Math.cos(PARKLAND_PIN.lat * Math.PI / 180);
    const ca = Math.cos(PARKLAND_HDG), sa = Math.sin(PARKLAND_HDG);
    return {
      lng: PARKLAND_PIN.lng + (alongM * ca - acrossM * sa) / mPerDegLng3,
      lat: PARKLAND_PIN.lat + (alongM * sa + acrossM * ca) / mPerDegLat
    };
  }
  var craneW = parklandPoint(-38, 16);
  var craneE = parklandPoint(34, 16);
  var PARKLAND_CRANES = [
    { id: "parkland-crane-w", lng: craneW.lng, lat: craneW.lat, mastH: 114, jibM: 52, counterM: 14, phase: 0.4 },
    { id: "parkland-crane-e", lng: craneE.lng, lat: craneE.lat, mastH: 106, jibM: 48, counterM: 12, phase: 2.3 }
  ];
  function craneMastRing2(c) {
    return orientedRect(c.lng, c.lat, 0, 0, 1.3, 1.3, PARKLAND_HDG);
  }
  var greentreePodium = [
    [103.8143763, 1.495246],
    [103.8143572, 1.4950747],
    [103.8144109, 1.4948429],
    [103.8152036, 1.495092],
    [103.8152728, 1.4951543],
    [103.8152642, 1.4952373],
    [103.8151793, 1.4952598],
    [103.8143763, 1.495246]
  ];
  var greentreeTower = [
    [103.8151187, 1.4952529],
    [103.8151331, 1.4950873],
    [103.8146139, 1.4950422],
    [103.8145995, 1.4952077],
    [103.8151187, 1.4952529]
  ];
  var aeonMall = [
    [103.8195077, 1.4965345],
    [103.8195142, 1.4954517],
    [103.8181297, 1.495453],
    [103.8172404, 1.4954516],
    [103.8172427, 1.4956777],
    [103.8172448, 1.4958811],
    [103.8178905, 1.4958828],
    [103.8178933, 1.496399],
    [103.8181097, 1.4963986],
    [103.8181101, 1.4965433],
    [103.8190785, 1.4965372],
    [103.8191962, 1.4965365],
    [103.8191975, 1.4967525],
    [103.8195091, 1.4967506],
    [103.8195077, 1.4965345]
  ];
  var aeonCube = [
    [103.8181281, 1.4965253],
    [103.8182539, 1.4965253],
    [103.8182539, 1.4963996],
    [103.8181281, 1.4963996],
    [103.8181281, 1.4965253]
  ];
  var aeonStem = [
    [103.818164, 1.4964894],
    [103.8182179, 1.4964894],
    [103.8182179, 1.4964355],
    [103.818164, 1.4964355],
    [103.818164, 1.4964894]
  ];
  var AEON_PINK = "#B5007F";
  var straitsCompound = [
    [103.814177, 1.4903193],
    [103.8137014, 1.4905869],
    [103.8113916, 1.4906466],
    [103.8109757, 1.4902065],
    [103.8109756, 1.4901803],
    [103.8109653, 1.4880991],
    [103.8119117, 1.4884234],
    [103.8122998, 1.488491],
    [103.8126726, 1.488457],
    [103.8132378, 1.4882123],
    [103.8138923, 1.4898338],
    [103.814177, 1.4903193]
  ];
  var straitsTowers = [
    { id: "sv-t1", way: 508450242, ring: [[103.8129945, 1.4895266], [103.81314, 1.4895254], [103.81314, 1.4895726], [103.8132487, 1.489573], [103.8132502, 1.4894789], [103.8132801, 1.4894787], [103.8132799, 1.4894076], [103.8134767, 1.4894054], [103.8134792, 1.4892693], [103.8132925, 1.4892723], [103.8132922, 1.4892213], [103.8131841, 1.4892215], [103.8131824, 1.4893247], [103.8131276, 1.4893249], [103.8131272, 1.4893739], [103.8129936, 1.4893755], [103.8129945, 1.4895266]], core: [[103.8130132, 1.4895158], [103.8131513, 1.4895069], [103.8131488, 1.4895528], [103.813245, 1.4895516], [103.8132423, 1.4894587], [103.813267, 1.4894615], [103.8132586, 1.4894039], [103.8134551, 1.4894047], [103.8134598, 1.4892788], [103.8132814, 1.4892909], [103.8132838, 1.4892413], [103.8131882, 1.4892428], [103.813192, 1.4893441], [103.8131445, 1.4893384], [103.8131481, 1.4893792], [103.8130151, 1.4893776], [103.8130132, 1.4895158]] },
    { id: "sv-t2", way: 508450243, ring: [[103.812466, 1.4901554], [103.8126114, 1.4901542], [103.8126114, 1.4902014], [103.8127201, 1.4902018], [103.8127217, 1.4901077], [103.8127516, 1.4901075], [103.8127514, 1.4900364], [103.8129482, 1.4900342], [103.8129507, 1.4898981], [103.812764, 1.4899011], [103.8127637, 1.4898501], [103.8126556, 1.4898504], [103.8126539, 1.4899535], [103.8125991, 1.4899537], [103.8125987, 1.4900028], [103.8124651, 1.4900043], [103.812466, 1.4901554]], core: [[103.8124847, 1.4901446], [103.8126227, 1.4901357], [103.8126202, 1.4901816], [103.8127164, 1.4901804], [103.8127138, 1.4900875], [103.8127385, 1.4900903], [103.8127301, 1.4900328], [103.8129266, 1.4900335], [103.8129313, 1.4899076], [103.8127529, 1.4899197], [103.8127553, 1.4898701], [103.8126597, 1.4898717], [103.8126635, 1.4899729], [103.812616, 1.4899672], [103.8126196, 1.4900081], [103.8124866, 1.4900064], [103.8124847, 1.4901446]] },
    { id: "sv-t3", way: 508450244, ring: [[103.8121888, 1.4901572], [103.8120434, 1.4901549], [103.812043, 1.4902021], [103.8119343, 1.4902017], [103.8119335, 1.4901076], [103.8119035, 1.4901071], [103.8119043, 1.4900361], [103.8117075, 1.4900325], [103.811706, 1.4898963], [103.8118927, 1.4899007], [103.8118934, 1.4898497], [103.8120015, 1.4898507], [103.8120024, 1.4899539], [103.8120572, 1.4899545], [103.8120572, 1.4900035], [103.8121908, 1.4900061], [103.8121888, 1.4901572]], core: [[103.8121702, 1.4901462], [103.8120323, 1.4901363], [103.8120343, 1.4901822], [103.8119382, 1.4901803], [103.8119416, 1.4900875], [103.8119167, 1.49009], [103.8119256, 1.4900326], [103.8117291, 1.490032], [103.8117253, 1.4899059], [103.8119037, 1.4899194], [103.8119017, 1.4898697], [103.8119972, 1.489872], [103.8119927, 1.4899733], [103.8120402, 1.4899678], [103.8120363, 1.4900087], [103.8121693, 1.490008], [103.8121702, 1.4901462]] },
    { id: "sv-t4", way: 508450245, ring: [[103.8116105, 1.4895424], [103.8114651, 1.4895402], [103.8114648, 1.4895874], [103.8113561, 1.489587], [103.8113552, 1.4894928], [103.8113253, 1.4894924], [103.8113261, 1.4894214], [103.8111293, 1.4894177], [103.8111278, 1.4892816], [103.8113145, 1.489286], [103.8113151, 1.4892349], [103.8114232, 1.489236], [103.8114241, 1.4893391], [103.8114789, 1.4893397], [103.811479, 1.4893888], [103.8116126, 1.4893913], [103.8116105, 1.4895424]], core: [[103.8115919, 1.4895314], [103.811454, 1.4895216], [103.8114561, 1.4895675], [103.81136, 1.4895656], [103.8113633, 1.4894727], [103.8113385, 1.4894753], [103.8113474, 1.4894179], [103.8111509, 1.4894172], [103.8111471, 1.4892912], [103.8113255, 1.4893047], [103.8113234, 1.4892549], [103.8114189, 1.4892573], [103.8114144, 1.4893585], [103.8114619, 1.4893531], [103.811458, 1.4893939], [103.8115911, 1.4893932], [103.8115919, 1.4895314]] },
    { id: "sv-t5", way: 508450246, ring: [[103.8128928, 1.4889897], [103.8127474, 1.4889875], [103.812747, 1.4890347], [103.8126383, 1.4890343], [103.8126375, 1.4889401], [103.8126075, 1.4889397], [103.8126083, 1.4888687], [103.8124115, 1.488865], [103.81241, 1.4887289], [103.8125967, 1.4887333], [103.8125974, 1.4886823], [103.8127055, 1.4886833], [103.8127064, 1.4887864], [103.8127612, 1.488787], [103.8127612, 1.4888361], [103.8128948, 1.4888386], [103.8128928, 1.4889897]], core: [[103.8128742, 1.4889787], [103.8127363, 1.4889689], [103.8127383, 1.4890148], [103.8126422, 1.4890129], [103.8126456, 1.48892], [103.8126207, 1.4889226], [103.8126296, 1.4888652], [103.8124331, 1.4888645], [103.8124293, 1.4887385], [103.8126077, 1.488752], [103.8126057, 1.4887023], [103.8127012, 1.4887046], [103.8126967, 1.4888058], [103.8127442, 1.4888004], [103.8127402, 1.4888413], [103.8128733, 1.4888405], [103.8128742, 1.4889787]] },
    { id: "sv-t6", way: 508450247, ring: [[103.8116879, 1.488986], [103.8118333, 1.4889848], [103.8118333, 1.489032], [103.811942, 1.4890324], [103.8119435, 1.4889383], [103.8119735, 1.4889381], [103.8119732, 1.488867], [103.81217, 1.4888648], [103.8121725, 1.4887287], [103.8119858, 1.4887317], [103.8119855, 1.4886807], [103.8118774, 1.488681], [103.8118758, 1.4887841], [103.8118209, 1.4887843], [103.8118205, 1.4888334], [103.8116869, 1.4888349], [103.8116879, 1.488986]], core: [[103.8117066, 1.4889752], [103.8118446, 1.4889663], [103.8118421, 1.4890122], [103.8119383, 1.489011], [103.8119356, 1.4889181], [103.8119604, 1.4889209], [103.8119519, 1.4888634], [103.8121484, 1.4888641], [103.8121531, 1.4887382], [103.8119747, 1.4887503], [103.8119771, 1.4887007], [103.8118815, 1.4887023], [103.8118854, 1.4888036], [103.8118378, 1.4887978], [103.8118414, 1.4888387], [103.8117084, 1.488837], [103.8117066, 1.4889752]] }
  ];
  var straitsClub = [
    [103.812278, 1.4897538],
    [103.8121521, 1.4898128],
    [103.8120738, 1.4897017],
    [103.8121936, 1.4896324],
    [103.8121836, 1.4896147],
    [103.8122407, 1.489573],
    [103.8123669, 1.4895705],
    [103.8124502, 1.4896027],
    [103.8124427, 1.4896209],
    [103.8125693, 1.4896903],
    [103.8125073, 1.4898241],
    [103.8123772, 1.4897552],
    [103.8123778, 1.4898207],
    [103.8124385, 1.4898211],
    [103.812436, 1.4900435],
    [103.8122281, 1.4900427],
    [103.8122234, 1.4898271],
    [103.8122813, 1.4898242],
    [103.812278, 1.4897538]
  ];
  var straitsPoolBig = [
    [103.8122442, 1.489445],
    [103.812151, 1.4894256],
    [103.8121376, 1.4894177],
    [103.8121265, 1.4894091],
    [103.8121174, 1.4893995],
    [103.8121109, 1.4893891],
    [103.8121043, 1.489377],
    [103.8120993, 1.4893638],
    [103.8120971, 1.4893501],
    [103.8120967, 1.4893358],
    [103.8120998, 1.4893177],
    [103.8121075, 1.4893002],
    [103.8121167, 1.4892851],
    [103.8121306, 1.4892731],
    [103.8121467, 1.4892631],
    [103.8121664, 1.4892568],
    [103.8122053, 1.489252],
    [103.8122198, 1.4892158],
    [103.8122315, 1.4892024],
    [103.8122454, 1.489189],
    [103.8122608, 1.4891771],
    [103.8122773, 1.4891682],
    [103.8122968, 1.4891631],
    [103.812318, 1.4891615],
    [103.8123393, 1.4891638],
    [103.8123588, 1.489169],
    [103.8123774, 1.4891785],
    [103.8123953, 1.4891889],
    [103.8124125, 1.489203],
    [103.8124266, 1.4892179],
    [103.8124448, 1.4892466],
    [103.812472, 1.4892486],
    [103.8124938, 1.4892532],
    [103.8125121, 1.4892619],
    [103.8125281, 1.4892748],
    [103.8125428, 1.4892904],
    [103.8125529, 1.4893087],
    [103.8125598, 1.489329],
    [103.8125614, 1.4893492],
    [103.8125579, 1.4893723],
    [103.8125468, 1.489393],
    [103.8125321, 1.4894119],
    [103.8125098, 1.4894223],
    [103.8124253, 1.4894437],
    [103.8124111, 1.4894184],
    [103.8123899, 1.4893948],
    [103.812364, 1.4893804],
    [103.8123322, 1.4893743],
    [103.8123015, 1.4893839],
    [103.8122765, 1.4894005],
    [103.8122557, 1.4894199],
    [103.8122442, 1.489445]
  ];
  var straitsPoolSmall = [
    [103.8121234, 1.4894644],
    [103.8121324, 1.4894799],
    [103.8121361, 1.4894974],
    [103.8121341, 1.4895152],
    [103.8121265, 1.4895314],
    [103.8121142, 1.4895445],
    [103.8120985, 1.489553],
    [103.8120808, 1.4895562],
    [103.8120631, 1.4895536],
    [103.8120461, 1.4895448],
    [103.812033, 1.4895308],
    [103.8120254, 1.4895133],
    [103.8120241, 1.4894942],
    [103.8120292, 1.4894758],
    [103.8120403, 1.4894602],
    [103.812056, 1.4894492],
    [103.8120744, 1.4894441],
    [103.8120935, 1.4894454],
    [103.81211, 1.4894525],
    [103.8121234, 1.4894644]
  ];
  var straitsDeck = [
    [103.8121876, 1.4895581],
    [103.8120493, 1.4895001],
    [103.812031, 1.489485],
    [103.812016, 1.4894697],
    [103.8120036, 1.4894534],
    [103.8119943, 1.4894366],
    [103.811985, 1.4894172],
    [103.8119777, 1.4893963],
    [103.8119737, 1.4893749],
    [103.811972, 1.4893526],
    [103.8119742, 1.4893242],
    [103.8119818, 1.4892963],
    [103.8119916, 1.4892714],
    [103.8120068, 1.4892504],
    [103.8120249, 1.4892313],
    [103.8120472, 1.4892164],
    [103.8120928, 1.4891952],
    [103.8121292, 1.489128],
    [103.8121534, 1.4891031],
    [103.8121821, 1.4890796],
    [103.8122131, 1.4890599],
    [103.8122453, 1.4890458],
    [103.8122822, 1.4890373],
    [103.8123219, 1.4890349],
    [103.8123618, 1.4890392],
    [103.8123984, 1.4890488],
    [103.8124339, 1.4890653],
    [103.8124674, 1.4890852],
    [103.8124997, 1.4891117],
    [103.8125258, 1.4891401],
    [103.8125594, 1.4891943],
    [103.8125902, 1.4892053],
    [103.8126145, 1.4892175],
    [103.8126349, 1.4892343],
    [103.8126526, 1.4892564],
    [103.8126683, 1.4892815],
    [103.8126787, 1.4893098],
    [103.8126851, 1.4893404],
    [103.8126854, 1.4893705],
    [103.8126794, 1.489405],
    [103.8126649, 1.4894367],
    [103.8126456, 1.4894666],
    [103.8126184, 1.4894863],
    [103.8125051, 1.4895416],
    [103.8124941, 1.4895135],
    [103.8124726, 1.4894902],
    [103.8124354, 1.4894847],
    [103.8123659, 1.4894963],
    [103.8122821, 1.489509],
    [103.8122301, 1.4895182],
    [103.8121982, 1.4895325],
    [103.8121876, 1.4895581]
  ];
  var straitsGuard = [
    [103.8140377, 1.4902243],
    [103.8141006, 1.4902243],
    [103.8141006, 1.4902696],
    [103.8140377, 1.4902696],
    [103.8140377, 1.4902243]
  ];
  var straitsCanopy = [
    [103.814027, 1.490216],
    [103.8141113, 1.490216],
    [103.8141113, 1.4902779],
    [103.814027, 1.4902779],
    [103.814027, 1.490216]
  ];
  var straitsPalms = [
    [103.8122248, 1.4894838],
    [103.8120709, 1.4894054],
    [103.8120567, 1.4893199],
    [103.8121255, 1.489243],
    [103.8122445, 1.4891369],
    [103.8123724, 1.4891278],
    [103.8124841, 1.4892287],
    [103.8125858, 1.4892874],
    [103.8125873, 1.489408],
    [103.8121093, 1.4895856],
    [103.8119901, 1.4894906]
  ];
  var SV_WHITE = "#f3f1ec";
  var SV_GREY = "#c5c9d0";
  var SV_STEP = "#c8ccd1";
  var SV_CAP = "#eeece7";
  var SV_POOL = "#2eb8b4";
  var SV_DECK = "#c97b52";
  function straitsTowerParts(id, ring, core) {
    return [
      { id: `${id}-shaft`, kind: "tower", ring, base: 0, height: 60, color: SV_WHITE },
      { id: `${id}-core`, kind: "tower", ring: core, base: 0, height: 60, color: SV_GREY },
      { id: `${id}-step`, kind: "crown", ring, base: 60, height: 63, color: SV_STEP },
      { id: `${id}-cap`, kind: "crown", ring: core, base: 63, height: 65.5, color: SV_CAP }
    ];
  }
  var shellLot = [
    [103.8041874, 1.4918103],
    [103.8038697, 1.4921294],
    [103.8038435, 1.4925159],
    [103.8039367, 1.492713],
    [103.8048306, 1.4923756],
    [103.8047466, 1.4923235],
    [103.8045481, 1.4921328],
    [103.8041874, 1.4918103]
  ];
  var shellCanopy = [
    [103.8040387, 1.4923207],
    [103.8041658, 1.4922821],
    [103.8041729, 1.4923055],
    [103.8043294, 1.4922618],
    [103.8042776, 1.4921033],
    [103.8039899, 1.4921958],
    [103.8040387, 1.4923207]
  ];
  var shellFascia = [
    [103.8040352, 1.4923228],
    [103.8041662, 1.4922862],
    [103.8041736, 1.4923095],
    [103.8043334, 1.4922622],
    [103.8042802, 1.4921002],
    [103.803986, 1.4921947],
    [103.8040352, 1.4923228]
  ];
  var shellColumns = [
    [[103.8040029, 1.4921164], [103.8040164, 1.4921164], [103.8040164, 1.49213], [103.8040029, 1.49213], [103.8040029, 1.4921164]],
    [[103.8043029, 1.4921164], [103.8043164, 1.4921164], [103.8043164, 1.49213], [103.8043029, 1.49213], [103.8043029, 1.4921164]],
    [[103.8043029, 1.492294], [103.8043164, 1.492294], [103.8043164, 1.4923076], [103.8043029, 1.4923076], [103.8043029, 1.492294]],
    [[103.8040029, 1.492294], [103.8040164, 1.492294], [103.8040164, 1.4923076], [103.8040029, 1.4923076], [103.8040029, 1.492294]]
  ];
  var petronasLot = [
    [103.800674, 1.4942555],
    [103.8013009, 1.4939147],
    [103.800883, 1.4932074],
    [103.8003681, 1.4937968],
    [103.800674, 1.4942555]
  ];
  var petronasCanopy = [
    [103.8005636, 1.4937074],
    [103.800696, 1.4936383],
    [103.800711, 1.4936738],
    [103.8008885, 1.4935804],
    [103.8009627, 1.4937162],
    [103.8009365, 1.4937312],
    [103.8009851, 1.4938244],
    [103.8010409, 1.493791],
    [103.801075, 1.4938648],
    [103.8006984, 1.4940679],
    [103.8006607, 1.4939978],
    [103.8007022, 1.4939756],
    [103.8005636, 1.4937074]
  ];
  var petronasFascia = [
    [103.8005598, 1.4937061],
    [103.8006934, 1.4936352],
    [103.8007082, 1.4936708],
    [103.8008896, 1.4935765],
    [103.8009662, 1.4937141],
    [103.80094, 1.4937291],
    [103.8009891, 1.4938251],
    [103.8010449, 1.4937909],
    [103.8010789, 1.4938659],
    [103.8006967, 1.4940716],
    [103.8006581, 1.4940009],
    [103.8006999, 1.4939789],
    [103.8005598, 1.4937061]
  ];
  var petronasColumns = [
    [[103.8005766, 1.4935935], [103.8005901, 1.4935935], [103.8005901, 1.4936071], [103.8005766, 1.4936071], [103.8005766, 1.4935935]],
    [[103.8010485, 1.4935935], [103.801062, 1.4935935], [103.801062, 1.4936071], [103.8010485, 1.4936071], [103.8010485, 1.4935935]],
    [[103.8010485, 1.4940412], [103.801062, 1.4940412], [103.801062, 1.4940548], [103.8010485, 1.4940548], [103.8010485, 1.4940412]],
    [[103.8005766, 1.4940412], [103.8005901, 1.4940412], [103.8005901, 1.4940548], [103.8005766, 1.4940548], [103.8005766, 1.4940412]]
  ];
  var mcdonaldsUnit = [
    [103.8154611, 1.495225],
    [103.8156659, 1.495225],
    [103.8156659, 1.495387],
    [103.8154611, 1.495387],
    [103.8154611, 1.495225]
  ];
  var mcdonaldsYellow = [
    [103.8154611, 1.495225],
    [103.81556, 1.495225],
    [103.81556, 1.49529],
    [103.8154611, 1.49529],
    [103.8154611, 1.495225]
  ];
  var REN_WHITE = "#f6f5f2";
  var REN_GLAZE = "#c8d7e4";
  var REN_CAP = "#eceae6";
  var renaissanceFootprint = [
    [103.8126712, 1.4948509],
    [103.8132872, 1.494994],
    [103.8133136, 1.4958766],
    [103.8132664, 1.4959121],
    [103.8128232, 1.4959119],
    [103.8127698, 1.4958738],
    [103.8126864, 1.495875],
    [103.8126836, 1.4957992],
    [103.8127757, 1.4957979],
    [103.8127745, 1.4956976],
    [103.8127743, 1.4956766],
    [103.8126623, 1.4956855],
    [103.8126627, 1.4954233],
    [103.8127742, 1.4954304],
    [103.8127717, 1.4953508],
    [103.8127701, 1.4952989],
    [103.8126118, 1.4953035],
    [103.812609, 1.4951839],
    [103.8125985, 1.4951837],
    [103.8125955, 1.4950134],
    [103.8126819, 1.4950141],
    [103.8126808, 1.4949385],
    [103.8126503, 1.4949299],
    [103.8126712, 1.4948509]
  ];
  var landmarks = [
    {
      id: "greentree-hotel",
      name: "GreenTree Hotel",
      // East of the podium, so the tag stays on-screen in the default −90° bearing (east is toward the bottom).
      label: { lng: 103.81542, lat: 1.49505 },
      parts: [
        { id: "gt-podium", kind: "podium", ring: greentreePodium, base: 0, height: 22, color: "#c9bba8" },
        { id: "gt-tower", kind: "tower", ring: greentreeTower, base: 22, height: 70, color: "#d7c6ab" },
        { id: "gt-crown", kind: "crown", ring: greentreeTower, base: 70, height: 73.5, color: "#78b140" }
      ]
    },
    {
      id: "aeon-permas-jaya",
      name: "AEON Permas Jaya",
      // West edge, facing the food-map side of the mall.
      label: { lng: 103.81715, lat: 1.49595 },
      parts: [
        { id: "aeon-body", kind: "body", ring: aeonMall, base: 0, height: 11, color: "#d4cec3" },
        { id: "aeon-band", kind: "band", ring: aeonMall, base: 11, height: 13.4, color: AEON_PINK },
        { id: "aeon-roof", kind: "roof", ring: aeonMall, base: 13.4, height: 14.2, color: "#b8b3ab" },
        { id: "aeon-stem", kind: "stem", ring: aeonStem, base: 14.2, height: 20, color: "#4a4744" },
        { id: "aeon-cube", kind: "cube", ring: aeonCube, base: 20, height: 33, color: AEON_PINK }
      ]
    },
    {
      id: "straits-view",
      name: "Straits View",
      // North edge, facing the food-map / GreenTree side of the compound.
      label: { lng: 103.81285, lat: 1.49082 },
      parts: [
        { id: "sv-deck", kind: "deck", ring: straitsDeck, base: 0, height: 0.4, color: SV_DECK },
        { id: "sv-pool-big", kind: "pool", ring: straitsPoolBig, base: 0, height: 0.2, color: SV_POOL },
        { id: "sv-pool-spa", kind: "pool", ring: straitsPoolSmall, base: 0, height: 0.2, color: "#3cc4c0" },
        { id: "sv-club", kind: "body", ring: straitsClub, base: 0, height: 8, color: "#e8e0d4" },
        { id: "sv-club-roof", kind: "roof", ring: straitsClub, base: 8, height: 9, color: "#d4cec3" },
        { id: "sv-guard", kind: "body", ring: straitsGuard, base: 0, height: 3.2, color: "#4a4e55" },
        { id: "sv-canopy", kind: "crown", ring: straitsCanopy, base: 3.2, height: 4, color: "#3a3d42" },
        ...straitsTowers.flatMap((t) => straitsTowerParts(t.id, t.ring, t.core)),
        ...straitsPalms.flatMap((p, i) => [
          { id: `sv-palm-${i}-t`, kind: "palm-trunk", ring: circle3(p[0], p[1], 0.55, 8), base: 0, height: 5.4, color: "#8b5a3a" },
          { id: `sv-palm-${i}-f`, kind: "palm-frond", ring: circle3(p[0], p[1], 2.4, 8), base: 5.2, height: 7.1, color: "#6fb25a" }
        ])
      ]
    },
    {
      id: "shell-ecp",
      name: "Shell",
      label: { lng: 103.80416, lat: 1.49205 },
      parts: [
        ...shellColumns.map((ring, i) => ({ id: `shell-col-${i}`, kind: "stem", ring, base: 0, height: 4.2, color: "#f4f1ea" })),
        { id: "shell-fascia", kind: "band", ring: shellFascia, base: 4, height: 4.8, color: "#E31C23" },
        { id: "shell-canopy", kind: "crown", ring: shellCanopy, base: 4.7, height: 5.8, color: "#FFD100" }
      ]
    },
    {
      id: "petronas-bayu-senibong",
      name: "Petronas",
      label: { lng: 103.80083, lat: 1.49355 },
      parts: [
        ...petronasColumns.map((ring, i) => ({ id: `petronas-col-${i}`, kind: "stem", ring, base: 0, height: 4.2, color: "#f4f7f6" })),
        { id: "petronas-fascia", kind: "band", ring: petronasFascia, base: 4, height: 4.8, color: "#f7fbfa" },
        { id: "petronas-canopy", kind: "crown", ring: petronasCanopy, base: 4.7, height: 5.8, color: "#00A3A1" }
      ]
    },
    {
      id: "mcdonalds-permas",
      name: "McDonald's",
      label: { lng: 103.81535, lat: 1.49518 },
      parts: [
        { id: "mcd-body", kind: "body", ring: mcdonaldsUnit, base: 0, height: 5.6, color: "#f3efe6" },
        { id: "mcd-band", kind: "band", ring: mcdonaldsUnit, base: 5.6, height: 6.9, color: "#DA291C" },
        { id: "mcd-yellow", kind: "cube", ring: mcdonaldsYellow, base: 5.6, height: 7.6, color: "#FFC72C" }
      ]
    },
    {
      id: "renaissance-johor-bahru",
      name: "Renaissance",
      // South façade, toward the coastal food-map side of the hotel.
      label: { lng: 103.8129, lat: 1.49478 },
      parts: [
        { id: "ren-s0", kind: "body", ring: renaissanceFootprint, base: 0, height: 9, color: REN_WHITE },
        { id: "ren-g0", kind: "band", ring: renaissanceFootprint, base: 9, height: 11, color: REN_GLAZE },
        { id: "ren-s1", kind: "body", ring: renaissanceFootprint, base: 11, height: 21, color: REN_WHITE },
        { id: "ren-g1", kind: "band", ring: renaissanceFootprint, base: 21, height: 23, color: REN_GLAZE },
        { id: "ren-s2", kind: "body", ring: renaissanceFootprint, base: 23, height: 33, color: REN_WHITE },
        { id: "ren-g2", kind: "band", ring: renaissanceFootprint, base: 33, height: 35, color: REN_GLAZE },
        { id: "ren-s3", kind: "body", ring: renaissanceFootprint, base: 35, height: 45, color: REN_WHITE },
        { id: "ren-g3", kind: "band", ring: renaissanceFootprint, base: 45, height: 47, color: REN_GLAZE },
        { id: "ren-s4", kind: "body", ring: renaissanceFootprint, base: 47, height: 51, color: REN_WHITE },
        { id: "ren-cap", kind: "roof", ring: renaissanceFootprint, base: 51, height: 53, color: REN_CAP }
      ]
    },
    {
      id: "parkland-by-the-river",
      name: "Parkland",
      label: { lng: parklandPoint(0, -24).lng, lat: parklandPoint(0, -24).lat },
      parts: [
        { id: "parkland-podium", kind: "podium", ring: parklandPodium, base: 0, height: 6.5, color: "#9a9c9a" },
        { id: "parkland-blue-band", kind: "band", ring: parklandPodium, base: 2.4, height: 6.6, color: "#1E6BB8" },
        { id: "parkland-podium-mesh", kind: "crown", ring: parklandPodium, base: 6.5, height: 10.2, color: "#6b8f6a" },
        { id: "parkland-core-w1", kind: "tower", ring: parklandCoreW1, base: 10.2, height: 82, color: "#8b8d8b" },
        { id: "parkland-core-w2", kind: "tower", ring: parklandCoreW2, base: 10.2, height: 82, color: "#8b8d8b" },
        { id: "parkland-mesh-w1", kind: "crown", ring: parklandCoreW1, base: 82, height: 90, color: "#3d5c3a" },
        { id: "parkland-mesh-w2", kind: "crown", ring: parklandCoreW2, base: 82, height: 90, color: "#3d5c3a" },
        { id: "parkland-core-e", kind: "tower", ring: parklandCoreE, base: 10.2, height: 73, color: "#8b8d8b" },
        { id: "parkland-mesh-e", kind: "crown", ring: parklandCoreE, base: 73, height: 80, color: "#3d5c3a" },
        ...PARKLAND_CRANES.map((c) => ({
          id: `${c.id}-mast`,
          kind: "stem",
          ring: craneMastRing2(c),
          base: 0,
          height: c.mastH,
          color: "#e8a021"
        }))
      ]
    },
    {
      id: "permas-jaya-golf-club",
      name: GOLF_LABEL,
      label: { lng: GOLF_LABEL_LL.lng, lat: GOLF_LABEL_LL.lat },
      parts: []
    },
    {
      // Small label only; site geometry lives in constructionSite.ts.
      id: "permas-10-condo-site",
      name: CONDO_SITE_LABEL,
      label: { lng: CONDO_SITE_LABEL_LL.lng, lat: CONDO_SITE_LABEL_LL.lat },
      parts: []
    }
  ];
  var landmarkFootprints = [greentreePodium, aeonMall, straitsCompound, shellLot, petronasLot, mcdonaldsUnit, parklandPodium, renaissanceFootprint, GOLF_RING, CONDO_SITE_RING];
  function inLandmarkFootprint(lng, lat) {
    const p = [lng, lat];
    return landmarkFootprints.some((ring) => {
      let inside = false;
      for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
        const [xi, yi] = ring[i];
        const [xj, yj] = ring[j];
        if (yi > p[1] !== yj > p[1] && p[0] < (xj - xi) * (p[1] - yi) / (yj - yi + 0) + xi) inside = !inside;
      }
      return inside;
    });
  }

  // ../../src-zip/permas-food-map/src/data/newShoppingStreet.ts
  var NEW_STREET_NOTE = "hand-drawn from user satellite screenshot, 29 Nov 2026";
  var NEW_STREET_BBOX = { w: 103.8124, s: 1.49765, e: 103.81525, n: 1.49986 };
  function inNewShoppingStreet(lng, lat) {
    return lng >= NEW_STREET_BBOX.w && lng <= NEW_STREET_BBOX.e && lat >= NEW_STREET_BBOX.s && lat <= NEW_STREET_BBOX.n;
  }
  var rect2 = (x0, y0, x1, y1) => [
    [x0, y0],
    [x1, y0],
    [x1, y1],
    [x0, y1],
    [x0, y0]
  ];
  var W0 = 103.8125;
  var W1 = 103.813355;
  var M0 = 103.813427;
  var M1 = 103.814281;
  var E0 = 103.814353;
  var E1 = 103.815208;
  var R3S = 1.49768;
  var R3N = 1.497912;
  var R2S = 1.498;
  var R2N = 1.4983;
  var R1S = 1.49836;
  var R1N = 1.49862;
  var ROAD_10_4 = 1.4987;
  var BLOCKS = [
    // South of 10/4 — west column: built out now (Darren, 29 Nov 2026), same style as the rest
    { id: "w-r1", ring: rect2(W0, R1S, W1, R1N), kind: "shop" },
    { id: "w-r2", ring: rect2(W0, R2S, W1, R2N), kind: "shop" },
    { id: "w-r3", ring: rect2(W0, R3S, W1, R3N), kind: "shop" },
    // Middle column completed (Uncle Heng in r2)
    { id: "m-r1", ring: rect2(M0, R1S, M1, R1N), kind: "shop" },
    { id: "m-r2", ring: rect2(M0, R2S, M1, R2N), kind: "shop", uncleHeng: true },
    // South-middle already in OSM (way 1252396553) — redrawn to match the satellite row
    { id: "m-r3", ring: [
      [103.8135354, 1.4979126],
      [103.8142594, 1.497911],
      [103.8142589, 1.4976803],
      [103.8135698, 1.4976817],
      [103.8135351, 1.4977477],
      [103.8135354, 1.4979126]
    ], kind: "shop" },
    // East column completed
    { id: "e-r1", ring: rect2(E0, R1S, E1, R1N), kind: "shop" },
    { id: "e-r2", ring: rect2(E0, R2S, E1, R2N), kind: "shop" },
    // South-east already in OSM (way 370714611)
    { id: "e-r3", ring: [
      [103.8152062, 1.4979019],
      [103.8152078, 1.4976864],
      [103.8143582, 1.4976802],
      [103.8143567, 1.4978957],
      [103.8152062, 1.4979019]
    ], kind: "shop" },
    // North of 10/4, east half, just south of Jalan Permas 10/3 (OSM way 436554173)
    { id: "ne-terrace", ring: [
      [103.8151971, 1.4997587],
      [103.8151716, 1.4997812],
      [103.8144149, 1.4997827],
      [103.814415, 1.499574],
      [103.8151992, 1.4995699],
      [103.8151971, 1.4997587]
    ], kind: "shop" }
  ];
  var SCRUB_RING = rect2(103.81248, 1.49872, 103.81438, 1.49985);
  function newStreetShopBlocks() {
    return BLOCKS.filter((b) => b.kind === "shop").map((b) => ({
      id: b.id,
      ring: b.ring,
      h: 14,
      silver: 1,
      uncleHeng: b.uncleHeng
    }));
  }
  function newStreetSandyRings() {
    return BLOCKS.filter((b) => b.kind === "sand").map((b) => b.ring);
  }
  function newStreetRoads() {
    const xW = 103.8124, xE = 103.81528;
    return [
      { pts: [[xW, ROAD_10_4], [xE, ROAD_10_4]], cls: "residential", name: "Jalan Permas 10/4" },
      // N–S lanes between columns
      { pts: [[103.81339, R3S], [103.81339, ROAD_10_4]], cls: "service" },
      { pts: [[103.814317, R3S], [103.814317, ROAD_10_4]], cls: "service" },
      // E–W lanes between rows
      { pts: [[W0, 1.497956], [E1, 1.497956]], cls: "service" },
      { pts: [[W0, 1.49833], [E1, 1.49833]], cls: "service" }
    ];
  }
  function newStreetGroundGeoJSON() {
    const features = [
      {
        type: "Feature",
        properties: { kind: "scrub", color: "#8eaa5e", b: 1.05, h: 1.5, note: NEW_STREET_NOTE },
        geometry: { type: "Polygon", coordinates: [SCRUB_RING] }
      }
    ];
    for (const ring of newStreetSandyRings()) {
      features.push({
        type: "Feature",
        properties: { kind: "sand", color: "#e6d0a0", b: 1.05, h: 1.5, note: NEW_STREET_NOTE },
        geometry: { type: "Polygon", coordinates: [ring] }
      });
    }
    return { type: "FeatureCollection", features };
  }

  // ../../src-zip/permas-food-map/src/data/vacantLots.ts
  var VACANT_LOTS = [
    { id: 542345294, kind: "brownfield", ring: [
      [103.8036887, 1.4893308],
      [103.8037299, 1.4888634],
      [103.8040049, 1.488616],
      [103.8039362, 1.4874201],
      [103.8045824, 1.4867191],
      [103.8039087, 1.4866228],
      [103.8044999, 1.4859768],
      [103.804885, 1.4855507],
      [103.8051875, 1.4853445],
      [103.805148, 1.4849924],
      [103.80627, 1.4850726],
      [103.8064135, 1.4827357],
      [103.8068445, 1.4826076],
      [103.8071213, 1.4824452],
      [103.8074309, 1.4826501],
      [103.8081585, 1.4829473],
      [103.8084789, 1.4830047],
      [103.8087826, 1.4829508],
      [103.8091514, 1.482973],
      [103.809734, 1.4828627],
      [103.810685, 1.4831107],
      [103.8109735, 1.4831222],
      [103.811262, 1.4831336],
      [103.811549, 1.4831325],
      [103.8118961, 1.4833362],
      [103.8120978, 1.4835085],
      [103.8124789, 1.4842097],
      [103.8126587, 1.4844771],
      [103.8127337, 1.484933],
      [103.8127448, 1.4851259],
      [103.8124345, 1.4853613],
      [103.812137, 1.4856869],
      [103.8104916, 1.4865183],
      [103.810293, 1.4860898],
      [103.810609, 1.4859307],
      [103.8102656, 1.4852709],
      [103.809211, 1.4858017],
      [103.8093132, 1.4859959],
      [103.8090718, 1.4861172],
      [103.8086706, 1.4862344],
      [103.8085765, 1.4865295],
      [103.8083708, 1.4873467],
      [103.8084095, 1.4876297],
      [103.8083087, 1.4877411],
      [103.8060357, 1.4889046],
      [103.8036887, 1.4893308]
    ] },
    { id: 542345295, kind: "construction", ring: [
      [103.7992691, 1.4946436],
      [103.798761, 1.4949636],
      [103.7985027, 1.4944073],
      [103.7982631, 1.4938762],
      [103.7981485, 1.4935149],
      [103.7983009, 1.4934636],
      [103.7980748, 1.4925728],
      [103.7979152, 1.4919346],
      [103.7978022, 1.4910371],
      [103.7977224, 1.4904787],
      [103.7976758, 1.4898537],
      [103.7976891, 1.4894482],
      [103.7978421, 1.4891092],
      [103.7979152, 1.488564],
      [103.7983142, 1.4875668],
      [103.7990524, 1.4868156],
      [103.7999635, 1.4865164],
      [103.8001783, 1.4865149],
      [103.8005655, 1.4873143],
      [103.8008012, 1.4883914],
      [103.801121, 1.4890393],
      [103.8011631, 1.4894517],
      [103.8009022, 1.4898977],
      [103.8006665, 1.4902258],
      [103.8010116, 1.4903436],
      [103.8011379, 1.490655],
      [103.8016766, 1.4906129],
      [103.8022238, 1.4907812],
      [103.8012052, 1.4920771],
      [103.7992691, 1.4946436]
    ] },
    { id: 795436822, kind: "construction", ring: [
      [103.8157598, 1.4874225],
      [103.8161024, 1.4873729],
      [103.8162497, 1.4873351],
      [103.8163859, 1.4872868],
      [103.8168538, 1.487062],
      [103.8172133, 1.4869032],
      [103.8157598, 1.4874225]
    ] },
    // OSM way 1252396548 "Permas Avenue" (construction) omitted: a 29 Nov 2026
    // user satellite screenshot shows green/scrub and new terraces here instead.
    // See src/data/newShoppingStreet.ts.
    { id: 1499399526, kind: "construction", ring: [
      [103.8240404, 1.486974],
      [103.8239978, 1.4864995],
      [103.8239535, 1.486005],
      [103.8239102, 1.4855213],
      [103.8240404, 1.486974]
    ] },
    { id: 1499399527, kind: "construction", ring: [
      [103.825873, 1.4875156],
      [103.825629, 1.4871016],
      [103.8253803, 1.4866797],
      [103.8251329, 1.4862598],
      [103.8248952, 1.4858564],
      [103.825873, 1.4875156]
    ] },
    { id: 1499399528, kind: "construction", ring: [
      [103.8257815, 1.4892266],
      [103.825112, 1.4879529],
      [103.8248603, 1.4875436],
      [103.8246035, 1.4871261],
      [103.8244781, 1.4869222],
      [103.8240404, 1.486974],
      [103.8233462, 1.4870562],
      [103.8257815, 1.4892266]
    ] },
    { id: 1499399530, kind: "construction", ring: [
      [103.8232363, 1.4860755],
      [103.8239535, 1.486005],
      [103.8247088, 1.4859307],
      [103.8248026, 1.485906],
      [103.8248952, 1.4858564],
      [103.8253605, 1.4855735],
      [103.8232363, 1.4860755]
    ] },
    { id: 1499399531, kind: "construction", ring: [
      [103.8232684, 1.4865709],
      [103.8239978, 1.4864995],
      [103.8248612, 1.486415],
      [103.8251329, 1.4862598],
      [103.8258563, 1.4858466],
      [103.8232684, 1.4865709]
    ] }
  ];
  function vacantLotsGeoJSON() {
    return {
      type: "FeatureCollection",
      features: VACANT_LOTS.map((lot) => {
        var _a;
        return {
          type: "Feature",
          properties: { id: lot.id, name: (_a = lot.name) != null ? _a : "", kind: lot.kind },
          geometry: { type: "Polygon", coordinates: [lot.ring] }
        };
      })
    };
  }
  function inRing2(p, ring) {
    let inside = false;
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const [xi, yi] = ring[i];
      const [xj, yj] = ring[j];
      if (yi > p[1] !== yj > p[1] && p[0] < (xj - xi) * (p[1] - yi) / (yj - yi + 0) + xi) inside = !inside;
    }
    return inside;
  }
  function inVacantLot(lng, lat) {
    const p = [lng, lat];
    return VACANT_LOTS.some((lot) => inRing2(p, lot.ring));
  }

  // ../../src-zip/permas-food-map/src/data/boundary.geojson
  var boundary_default = {
    type: "FeatureCollection",
    name: "permas-jaya-island",
    features: [
      {
        type: "Feature",
        properties: {
          name: "Permas Jaya",
          "name:en": "Permas Jaya",
          "name:ms": "Bandar Baru Permas Jaya",
          source: "OSM relation 17254528 (Nominatim polygon_geojson), hand-extended 2026-11-29",
          osm_relation: 17254528,
          wikidata: "Q7169303",
          note: "Base is OpenStreetMap relation 17254528 (boundary=place, place=suburb, official_name=Bandar Baru Permas Jaya). The official ring follows the north side of Jalan Pantai / the East Coast Parkway at the south-west and so excludes the JB-bound highway side, the Petronas and Shell stations, Parkland By The River just north of the highway, The Straits View Condominium, and the Kampung Senibong village node. Those were added by a documented westward/southward extension: west edge along the greenery east of Sungai Tebrau (leaving Waves @ Marina Cove / Polo Park, west of the river, outside); south to the Johor Strait including Kampung Senibong; east edge unchanged so Senibong Cove (relation 17254536) stays outside."
        },
        geometry: {
          type: "Polygon",
          coordinates: [
            [
              [
                103.8229011,
                1.48485
              ],
              [
                103.8229011,
                1.4853767
              ],
              [
                103.8250005,
                1.4851311
              ],
              [
                103.8254181,
                1.4852716
              ],
              [
                103.8274845,
                1.4859665
              ],
              [
                103.8286403,
                1.4874116
              ],
              [
                103.8278074,
                1.4908707
              ],
              [
                103.8252326,
                1.4922689
              ],
              [
                103.8279043,
                1.4985661
              ],
              [
                103.8287272,
                1.5013013
              ],
              [
                103.8287311,
                1.5027478
              ],
              [
                103.8286042,
                1.5075596
              ],
              [
                103.8286295,
                1.5094798
              ],
              [
                103.8287184,
                1.5100612
              ],
              [
                103.828748,
                1.5115692
              ],
              [
                103.8241416,
                1.5116283
              ],
              [
                103.8232658,
                1.5116396
              ],
              [
                103.8223943,
                1.5134517
              ],
              [
                103.8222652,
                1.5137203
              ],
              [
                103.8241152,
                1.516947
              ],
              [
                103.8207417,
                1.5195373
              ],
              [
                103.8205123,
                1.5197134
              ],
              [
                103.8200021,
                1.5190251
              ],
              [
                103.819361,
                1.5183204
              ],
              [
                103.8192015,
                1.5182949
              ],
              [
                103.8179256,
                1.5176572
              ],
              [
                103.8176705,
                1.5175233
              ],
              [
                103.8172749,
                1.5170354
              ],
              [
                103.8165828,
                1.5160533
              ],
              [
                103.8164281,
                1.5157929
              ],
              [
                103.8163499,
                1.5152402
              ],
              [
                103.8153834,
                1.5135343
              ],
              [
                103.8153917,
                1.5129283
              ],
              [
                103.8153805,
                1.5127847
              ],
              [
                103.8145229,
                1.5125631
              ],
              [
                103.8140504,
                1.5120372
              ],
              [
                103.8154315,
                1.5108803
              ],
              [
                103.8159979,
                1.5106498
              ],
              [
                103.8162851,
                1.5103461
              ],
              [
                103.8168256,
                1.5112598
              ],
              [
                103.8180248,
                1.5106411
              ],
              [
                103.8179557,
                1.5054395
              ],
              [
                103.8175668,
                1.504198
              ],
              [
                103.8164939,
                1.5015543
              ],
              [
                103.816282,
                1.5015409
              ],
              [
                103.8160326,
                1.5015945
              ],
              [
                103.8151984,
                1.5013425
              ],
              [
                103.8139552,
                1.5009124
              ],
              [
                103.8122973,
                1.500339
              ],
              [
                103.8093027,
                1.4991842
              ],
              [
                103.8063403,
                1.496476
              ],
              [
                103.804,
                1.4956
              ],
              [
                103.8025,
                1.49525
              ],
              [
                103.8013,
                1.4955
              ],
              [
                103.8002,
                1.4955
              ],
              [
                103.799,
                1.49525
              ],
              [
                103.79845,
                1.4947
              ],
              [
                103.7982,
                1.4938
              ],
              [
                103.79825,
                1.4929
              ],
              [
                103.7987,
                1.4919
              ],
              [
                103.8002,
                1.49135
              ],
              [
                103.802,
                1.4912
              ],
              [
                103.8046,
                1.49115
              ],
              [
                103.8038,
                1.4904
              ],
              [
                103.8042,
                1.4892
              ],
              [
                103.808,
                1.4882
              ],
              [
                103.8104,
                1.4876
              ],
              [
                103.8128,
                1.4874
              ],
              [
                103.8160805,
                1.4872881
              ],
              [
                103.818,
                1.48485
              ],
              [
                103.8229011,
                1.48485
              ]
            ]
          ]
        }
      }
    ]
  };

  // ../../src-zip/permas-food-map/src/data/boundary.ts
  var M_PER_DEG_LAT = 110574;
  var mPerDegLng = (lat) => 111320 * Math.cos(lat * Math.PI / 180);
  var feat3 = boundary_default.features[0];
  var ISLAND_RING = feat3.geometry.coordinates[0].map((c) => [c[0], c[1]]);
  function ringBBox(ring) {
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (const [x, y] of ring) {
      x0 = Math.min(x0, x);
      y0 = Math.min(y0, y);
      x1 = Math.max(x1, x);
      y1 = Math.max(y1, y);
    }
    return [x0, y0, x1, y1];
  }
  var ISLAND_BBOX = ringBBox(ISLAND_RING);
  function inRing3(p, ring) {
    let inside = false;
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const [xi, yi] = ring[i];
      const [xj, yj] = ring[j];
      if (yi > p[1] !== yj > p[1] && p[0] < (xj - xi) * (p[1] - yi) / (yj - yi) + xi) inside = !inside;
    }
    return inside;
  }
  function inIsland(lng, lat, bufferM = 0) {
    if (bufferM === 0) return inRing3([lng, lat], ISLAND_RING);
    const [x0, y0, x1, y1] = ISLAND_BBOX;
    const kx = mPerDegLng(lat);
    const padX = (Math.abs(bufferM) + 20) / kx;
    const padY = (Math.abs(bufferM) + 20) / M_PER_DEG_LAT;
    if (lng < x0 - padX || lng > x1 + padX || lat < y0 - padY || lat > y1 + padY) return false;
    const inside = inRing3([lng, lat], ISLAND_RING);
    if (bufferM >= 0) {
      if (inside) return true;
      return distToRing2([lng, lat], ISLAND_RING, kx) <= bufferM;
    }
    if (!inside) return false;
    return distToRing2([lng, lat], ISLAND_RING, kx) >= -bufferM;
  }
  function distToRing2(p, ring, kx) {
    let best = Infinity;
    for (let i = 1; i < ring.length; i++) {
      const ax = ring[i - 1][0], ay = ring[i - 1][1], bx = ring[i][0], by = ring[i][1];
      const dx = (bx - ax) * kx, dy = (by - ay) * M_PER_DEG_LAT;
      const len2 = dx * dx + dy * dy;
      const t = len2 < 1e-9 ? 0 : Math.max(0, Math.min(1, ((p[0] - ax) * kx * dx + (p[1] - ay) * M_PER_DEG_LAT * dy) / len2));
      const d = Math.hypot((p[0] - (ax + (bx - ax) * t)) * kx, (p[1] - (ay + (by - ay) * t)) * M_PER_DEG_LAT);
      if (d < best) best = d;
    }
    return best;
  }
  var ROAD_STUBS = [
    // Lebuhraya Pantai Timur Johor Bahru / ECP, westbound carriageway
    [[103.7991872, 1.495289], [103.7988354, 1.4954469], [103.7980097, 1.4957834], [103.797285, 1.4960311], [103.7962925, 1.4963413], [103.7955343, 1.4965501], [103.795362, 1.496591]],
    // ECP, the other carriageway
    [[103.7994018, 1.4953337], [103.7988813, 1.4955559], [103.7980509, 1.4958736], [103.7972994, 1.4961534], [103.7963403, 1.4964593], [103.7955841, 1.4966624]],
    // Jalan Permas Utara, north tip
    [[103.8205732, 1.5196667], [103.8229234, 1.5229785]],
    // Lebuhraya Pasir Gudang, north-west from the island tip
    [[103.8205123, 1.5197134], [103.8204877, 1.5200177], [103.8200125, 1.5203858], [103.8195226, 1.5207653], [103.8191265, 1.5210722], [103.8186267, 1.5214594], [103.818218, 1.5217759], [103.8176817, 1.5221914], [103.8175237, 1.5223138]],
    [[103.8205123, 1.5197134], [103.8205715, 1.5201067], [103.8195557, 1.5208987], [103.8192539, 1.521134], [103.8191635, 1.5212045], [103.8176873, 1.5223555]],
    // Lebuhraya Pasir Gudang, south-east from the island tip
    [[103.8205123, 1.5197134], [103.8210304, 1.5195973], [103.823096, 1.5179581], [103.823789, 1.5174082]],
    [[103.8205123, 1.5197134], [103.8210859, 1.5197056], [103.8238254, 1.5175619]],
    // Jalan Permas Barat, east edge
    [[103.8285814, 1.5115713], [103.8288407, 1.5156326]],
    [[103.8286932, 1.5115699], [103.8290974, 1.5156192]]
  ];

  // ../../src-zip/permas-food-map/src/data/commercialGrid.ts
  var COMMERCIAL_GRID_BBOX = [
    103.8107135,
    1.4940662,
    103.8168111,
    1.501692
  ];
  function inCommercialGrid(lng, lat) {
    const [x0, y0, x1, y1] = COMMERCIAL_GRID_BBOX;
    return lng >= x0 && lng <= x1 && lat >= y0 && lat <= y1;
  }
  function commercialGridRing() {
    const [x0, y0, x1, y1] = COMMERCIAL_GRID_BBOX;
    return [[x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0]];
  }

  // ../../src-zip/permas-food-map/src/data/focusZones.ts
  var FOCUS_BUFFER_M = 220;
  var M_PER_DEG_LAT2 = 110574;
  var mPerDegLng2 = (lat) => 111320 * Math.cos(lat * Math.PI / 180);
  function seeds() {
    const out = [];
    for (const r of restaurants) out.push({ lng: r.lng, lat: r.lat });
    for (const lm of landmarks) out.push({ lng: lm.label.lng, lat: lm.label.lat });
    for (const ring of landmarkFootprints) {
      if (!ring.length) continue;
      let x = 0, y = 0;
      for (const [lng, lat] of ring) {
        x += lng;
        y += lat;
      }
      out.push({ lng: x / ring.length, lat: y / ring.length });
      const step = Math.max(1, Math.floor(ring.length / 6));
      for (let i = 0; i < ring.length; i += step) out.push({ lng: ring[i][0], lat: ring[i][1] });
    }
    return out;
  }
  var SEEDS = seeds();
  function inFocusZone(lng, lat) {
    if (inGolfCourse(lng, lat)) return true;
    const kx = mPerDegLng2(lat);
    const r2 = FOCUS_BUFFER_M * FOCUS_BUFFER_M;
    for (const s of SEEDS) {
      const dx = (lng - s.lng) * kx;
      const dy = (lat - s.lat) * M_PER_DEG_LAT2;
      if (dx * dx + dy * dy <= r2) return true;
    }
    return false;
  }
  return __toCommonJS(core_exports);
})();
