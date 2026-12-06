/* KSL City & Taman Abad — food data (researched 2 Dec 2026).
 * Same rules as Permas: never invent prices, coordinates or hours. Unknown = null.
 * Places inside KSL City Mall are pinned at the mall (the unit is named on the card); their pins sit around the mall on the map.
 */
(function () {
  const D = (o, c) => Object.fromEntries(["sun", "mon", "tue", "wed", "thu", "fri", "sat"].map((k) => [k, o[k] !== undefined ? o[k] : c]));
  const MALL = { lat: 1.48556, lng: 103.76222 };
  const MALL_SRC = "KSL City Mall location (Wikipedia, 1°29′08″N 103°45′44″E). The pin marks the mall, not the exact unit.";
  const EATBOOK = "https://eatbook.sg/ksl-city/";
  const EB = "Eatbook KSL City food guide (19 Jun 2026)";
  const CSV = "Address and pin from place listings, supplied in Darren's ksl_restaurants.csv (4 Dec 2026).";
  const restaurants = [
    { id: "pin-wan-wan", name: "Pin Wan Wan Mini Bowl", nameZh: "拼碗碗", shortName: "Pin Wan Wan", shortNameZh: "拼碗碗", dishLabel: "Mapo Tofu", dishLabelZh: "麻婆豆腐", inMall: true,
      unit: "LG-67/68, KSL City Mall", address: "LG-67/68, KSL City Mall, 33 Jalan Seladang, Taman Abad, 80250 Johor Bahru", ...MALL, coordSource: MALL_SRC, placeId: null,
      hours: D({}, [["10:00", "22:00"]]), hoursSource: EB, hoursCheckedOn: "2026-12-02", defaultDishId: "pww-mapo", dishIds: ["pww-mapo"] },
    { id: "d-laksa", name: "D'Laksa", shortName: "D'Laksa", dishLabel: "Assam Laksa", dishLabelZh: "亚参叻沙", inMall: true,
      unit: "LG-63/64, KSL City Mall", address: "LG-63/64, KSL City Mall, 33 Jalan Seladang, Taman Abad, 80250 Johor Bahru", ...MALL, coordSource: MALL_SRC, placeId: null,
      hours: D({}, [["10:00", "22:00"]]), hoursSource: EB, hoursCheckedOn: "2026-12-02", defaultDishId: "dlaksa-assam", dishIds: ["dlaksa-assam"] },
    { id: "wang-ji-bkt", name: "Wang Ji Bak Kut Teh", shortName: "Wang Ji", dishLabel: "Bak Kut Teh", dishLabelZh: "肉骨茶", inMall: true,
      unit: "L1-98, KSL City Mall", address: "L1-98, KSL City Mall, 33 Jalan Seladang, Taman Abad, 80250 Johor Bahru", ...MALL, coordSource: MALL_SRC, placeId: null,
      hours: D({}, [["10:15", "21:45"]]), hoursSource: EB, hoursCheckedOn: "2026-12-02", defaultDishId: "wangji-bkt", dishIds: ["wangji-bkt"] },
    { id: "meng-meng-duck", name: "Meng Meng Roasted Duck", nameZh: "阿明帝皇鸭", shortName: "Meng Meng", dishLabel: "Roast Duck", dishLabelZh: "烧鸭", inMall: true,
      unit: "L2-132C, KSL City Mall", address: "L2-132C, KSL City Mall, 33 Jalan Seladang, Taman Abad, 80250 Johor Bahru", ...MALL, coordSource: MALL_SRC, placeId: null,
      hours: D({}, [["10:00", "22:00"]]), hoursSource: EB, hoursCheckedOn: "2026-12-02", defaultDishId: "mengmeng-duck", dishIds: ["mengmeng-duck"] },
    { id: "souper-tang", name: "Souper Tang", nameZh: "湯師父", shortName: "Souper Tang", dishLabel: "Signature Soup", dishLabelZh: "招牌汤锅", inMall: true,
      unit: "G-26/27/28, KSL City Mall", address: "G-26/27/28, KSL City Mall, 33 Jalan Seladang, Taman Abad, 80250 Johor Bahru", ...MALL, coordSource: MALL_SRC, placeId: null,
      hours: D({ fri: [["10:00", "22:30"]] }, [["10:00", "22:00"]]), hoursSource: EB, hoursCheckedOn: "2026-12-02", defaultDishId: "soupertang-soup", dishIds: ["soupertang-soup"] },
    { id: "yit-foh", name: "Restoran Yit Foh", nameZh: "益和云吞面", shortName: "Yit Foh", shortNameZh: "益和", dishLabel: "Wanton Mee", dishLabelZh: "云吞面",
      address: "153, Jalan Harimau, Taman Century, 80250 Johor Bahru", lat: 1.486109, lng: 103.760091, coordSource: "GPS published by Johor Kaki (johorkaki.blogspot.com, Yit Foh post)", placeId: null,
      hours: D({ thu: [] }, [["07:00", "01:00"]]), hoursSource: "Johor Kaki (updated 26 Dec 2019); Burpple listing also shows Thursday closed", hoursCheckedOn: "2026-12-02",
      hoursNote: "These hours are from 2019 and may have changed. Check before you go.", defaultDishId: "yitfoh-wtm", dishIds: ["yitfoh-wtm"] },
    { id: "yew-swee", name: "Restoran Yew Swee", nameZh: "友水", shortName: "Yew Swee", shortNameZh: "友水", dishLabel: "Curry Laksa", dishLabelZh: "咖喱叻沙",
      address: "64, Jalan Harimau Tarum, Taman Century, 80300 Johor Bahru", lat: 1.4829, lng: 103.76473, coordSource: "OpenStreetMap node “Yew Swee Laksa” (fetched 2 Dec 2026). Johor Kaki's 2012 GPS points ~260 m further north-east; OSM matches the Jalan Harimau Tarum address.", placeId: null,
      hours: D({ sun: [] }, [["07:30", "16:00"]]), hoursSource: "Johor Kaki (27 Sep 2024)", hoursCheckedOn: "2026-12-02", hoursNote: "A later listing says 8am–4pm. Closed on Sundays.",
      defaultDishId: "yewswee-laksa", dishIds: ["yewswee-laksa"] },
    { id: "ho-seng-kee", name: "Ho Seng Kee Wanton Noodle", nameZh: "何成记云吞面", shortName: "Ho Seng Kee", shortNameZh: "何成记", dishLabel: "Wantan Mee", dishLabelZh: "云吞面",
      address: "36, Jalan Harimau Tarum, Taman Abad, 80250 Johor Bahru", lat: 1.4810, lng: 103.7643, coordSource: "Approximate: centre of the Google map embedded in Johor Kaki's Dec 2025 post (shop is opposite Plaza Pelangi)", placeId: null,
      hours: D({}, [["08:00", "21:00"]]), hoursSource: "Johor Kaki (14 Dec 2025) and iPackTravel", hoursCheckedOn: "2026-12-02", defaultDishId: "hsk-wtm", dishIds: ["hsk-wtm", "hsk-porkbelly"] },
    { id: "k-fry", name: "K-Fry Urban Korean", shortName: "K-Fry", dishLabel: "Cheesy Fried Chicken", dishLabelZh: "芝士炸鸡",
      unit: "Beside the Holiday Villa hotel lobby", address: "260, Jalan Dato Sulaiman, Taman Abad, 80250 Johor Bahru", lat: 1.48694, lng: 103.76179, coordSource: "OpenStreetMap node “K FRY Urban Korean” (fetched 2 Dec 2026)", placeId: null,
      hours: D({}, [["11:00", "23:00"]]), hoursSource: EB, hoursCheckedOn: "2026-12-02", defaultDishId: "kfry-chicken", dishIds: ["kfry-chicken"] },
    { id: "yong-he", name: "Yong He Kway Teow", nameZh: "永和粿条", shortName: "Yong He", shortNameZh: "永和", dishLabel: "Kway Teow Soup", dishLabelZh: "粿条汤",
      address: "165, Jalan Harimau, Taman Century, 80250 Johor Bahru", lat: 1.486, lng: 103.76004, coordSource: "OpenStreetMap node “Kedai Makanan Yong He” (fetched 2 Dec 2026)", placeId: null,
      hours: D({ tue: [] }, [["08:00", "24:00"]]), hoursSource: EB, hoursCheckedOn: "2026-12-02", defaultDishId: "yonghe-kt", dishIds: ["yonghe-kt"] },
    // added 4 Dec 2026 from Darren's ksl_restaurants.csv (Xiaohongshu posts, Nov 2026; addresses and pins from place listings)
    { id: "chicken-pot-house", name: "Chicken Pot House", nameZh: "鸡煲王", shortName: "Chicken Pot House", shortNameZh: "鸡煲王", dishLabel: "Chicken Pot", dishLabelZh: "鸡煲",
      unit: "Opposite KSL City Mall", address: "9, Jalan Kijang, Taman Abad, 80250 Johor Bahru", lat: 1.486591, lng: 103.762509, coordSource: CSV + " The pin is the shop unit; Google may still show the old name, 有点香麻辣香锅 Tasty Hotpot.", placeId: null,
      hours: D({}, [["12:00", "02:00"]]), hoursSource: "Xiaohongshu post (28 Nov 2026)", hoursCheckedOn: "2026-12-04", defaultDishId: "cph-pot", dishIds: ["cph-pot", "cph-fish"] },
    { id: "tang-ren-xiao-chu", name: "Golden Crab Seafood Restaurant", nameZh: "唐人小厨", shortName: "Tang Ren Xiao Chu", shortNameZh: "唐人小厨", dishLabel: "Rice Set", dishLabelZh: "多菜饭", inMall: true,
      unit: "LG-FS-15, KSL City Mall", address: "LG-FS-15, KSL City Mall, 33 Jalan Seladang, Taman Abad, 80250 Johor Bahru", lat: 1.485846, lng: 103.762422, coordSource: CSV, placeId: null,
      hours: null, hoursNote: "Opens 11am (Xiaohongshu, 17 Nov 2026). Closing time not verified.", defaultDishId: "trxc-rice", dishIds: ["trxc-rice"] },
    { id: "hei-huang-bbq", name: "Hei Huang BBQ", nameZh: "海鳇铁板烧鱼", shortName: "Hei Huang", shortNameZh: "海鳇", dishLabel: "Iron-plate Fish", dishLabelZh: "铁板烧鱼",
      unit: "Taman Abad branch (not the Austin branch)", address: "176, Jalan Dato Sulaiman, Taman Abad, 80250 Johor Bahru", lat: 1.487992, lng: 103.758441, coordSource: CSV, placeId: null,
      hours: D({}, [["17:00", "02:00"]]), hoursSource: "Place listings, matching the Xiaohongshu post (15 Nov 2026)", hoursCheckedOn: "2026-12-04", defaultDishId: "hh-fish", dishIds: ["hh-fish"] },
    { id: "ban-bu-dian", name: "Ban Bu Dian Sichuan Bistro", nameZh: "先启半步颠小酒馆", shortName: "Ban Bu Dian", shortNameZh: "半步颠", dishLabel: "Tofu Fish Head", dishLabelZh: "豆腐鱼头",
      address: "323, Jalan Dato Sulaiman, Taman Century, 80250 Johor Bahru", lat: 1.487084, lng: 103.765924, coordSource: CSV, placeId: null,
      hours: null, defaultDishId: "bbd-fishhead", dishIds: ["bbd-fishhead"] },
    { id: "linn-cafe", name: "Linn Cafe", shortName: "Linn Cafe", dishLabel: "Short Rib Rice", dishLabelZh: "炭烤牛小排饭",
      address: "27, Jalan Balau, Taman Melodies, 80250 Johor Bahru", lat: 1.488346, lng: 103.761854, coordSource: CSV, placeId: null,
      hours: null, defaultDishId: "linn-rib", dishIds: ["linn-rib"] },
    // added 4 Dec 2026 at Darren's request
    { id: "oriental-kopi", name: "Oriental Kopi", nameZh: "华阳", shortName: "Oriental Kopi", shortNameZh: "华阳", dishLabel: "Kopi & Egg Tart", dishLabelZh: "咖啡蛋挞", inMall: true,
      unit: "Lot 52, Ground Floor, KSL City Mall", address: "Lot 52, Ground Floor, KSL City Mall, 33 Jalan Seladang, Taman Abad, 80250 Johor Bahru", ...MALL, coordSource: MALL_SRC + " Unit from the mybiz.com.my mall directory.", placeId: null,
      hours: D({ sat: [["08:30", "22:00"]], sun: [["08:30", "22:00"]] }, [["09:00", "22:00"]]), hoursSource: "InsiderJB listing (insiderjb.pages.dev)", hoursCheckedOn: "2026-12-04", hoursNote: "Expect a queue; it moves fast.",
      defaultDishId: "ok-kopi", dishIds: ["ok-kopi", "ok-cincau"] },
    { id: "ba-jie-bkt", name: "Ba Jie Bah Kut Teh", nameZh: "八戒肉骨茶", shortName: "Ba Jie", shortNameZh: "八戒", dishLabel: "Claypot Bak Kut Teh", dishLabelZh: "瓦煲肉骨茶", cluster: "dacheng",
      unit: "Daytime stall; the same open-air premise becomes Da Cheng Lok Lok at night", address: "284, Jalan Dato Sulaiman, Taman Abad, 80250 Johor Bahru", lat: 1.486919, lng: 103.763119,
      coordSource: "Pin of Da Cheng Lok Lok, which shares this premise (Wanderlog / Google Maps; shared premise per iPackTravel, 5 Mar 2026)", placeId: null,
      hours: D({}, [["07:30", "15:00"]]), hoursSource: "iPackTravel (5 Mar 2026)", hoursCheckedOn: "2026-12-04", defaultDishId: "bj-bone", dishIds: ["bj-bone", "bj-dry"] },
    { id: "da-cheng-lok-lok", name: "Da Cheng Lok Lok (KSL branch)", nameZh: "大成渌渌", shortName: "Da Cheng", shortNameZh: "大成", dishLabel: "Lok Lok", dishLabelZh: "渌渌", cluster: "dacheng",
      address: "284, Jalan Dato Sulaiman, Taman Abad, 80250 Johor Bahru", lat: 1.486919, lng: 103.763119, coordSource: "Google Maps pin via Wanderlog (fetched 4 Dec 2026)", placeId: "ChIJB4i94VFt2jERm_9kJqhpM8c", cid: "14353932608279478171",
      hours: D({ fri: [["18:30", "02:30"]] }, [["18:30", "02:00"]]), hoursSource: EB, hoursCheckedOn: "2026-12-04", defaultDishId: "dc-loklok", dishIds: ["dc-loklok"] },
  ];
  const dish = (o) => ({ aliases: [], ...o });
  const dishes = [
    dish({ id: "pww-mapo", restaurantId: "pin-wan-wan", name: "Mapo Tofu", nameZh: "麻婆豆腐", aliases: ["mapo", "tofu"], priceRM: 5, priceNote: "From RM5 (mini bowl)", priceSource: EB, priceSourceUrl: EATBOOK, priceCheckedOn: "2026-12-02", illustration: "ksl/dishes/mapo-tofu.webp" }),
    dish({ id: "dlaksa-assam", restaurantId: "d-laksa", name: "Assam Laksa", nameZh: "亚参叻沙", aliases: ["laksa", "asam laksa"], priceRM: 9.9, priceSource: EB, priceSourceUrl: EATBOOK, priceCheckedOn: "2026-12-02", illustration: "ksl/dishes/assam-laksa.webp" }),
    dish({ id: "wangji-bkt", restaurantId: "wang-ji-bkt", name: "Bak Kut Teh", nameZh: "肉骨茶", aliases: ["bkt"], priceRM: 16, priceNote: "RM16 per person", priceSource: EB, priceSourceUrl: EATBOOK, priceCheckedOn: "2026-12-02", illustration: "ksl/dishes/wangji-bkt.webp" }),
    dish({ id: "mengmeng-duck", restaurantId: "meng-meng-duck", name: "Roast Duck Rice", nameZh: "烧鸭饭", aliases: ["roast duck", "duck rice"], priceRM: 15.8, priceNote: "From RM15.80 with rice or noodles", priceSource: EB, priceSourceUrl: EATBOOK, priceCheckedOn: "2026-12-02", illustration: "ksl/dishes/roast-duck.webp" }),
    dish({ id: "soupertang-soup", restaurantId: "souper-tang", name: "Souper Tang Signature Soup", nameZh: "招牌汤锅", aliases: ["soup", "hotpot", "pork tripe"], priceRM: 63.9, priceNote: "From RM63.90 (sharing pot)", priceSource: EB, priceSourceUrl: EATBOOK, priceCheckedOn: "2026-12-02", illustration: "ksl/dishes/soup-pot.webp" }),
    dish({ id: "yitfoh-wtm", restaurantId: "yit-foh", name: "Wanton Mee", nameZh: "云吞面", aliases: ["wonton noodle", "wantan mee"], priceRM: null, priceNote: "Price not verified (last published price is from 2019)", illustration: "ksl/dishes/wanton-mee.webp" }),
    dish({ id: "yewswee-laksa", restaurantId: "yew-swee", name: "Curry Laksa", nameZh: "咖喱叻沙", aliases: ["laksa", "curry mee"], priceRM: 11, priceNote: "Smallest bowl, 2024 price", priceSource: "Johor Kaki (27 Sep 2024)", priceCheckedOn: "2026-12-02", illustration: "ksl/dishes/curry-laksa.webp" }),
    dish({ id: "hsk-wtm", restaurantId: "ho-seng-kee", name: "Gourmet Wantan Mee", nameZh: "高筋云吞面", aliases: ["wanton mee", "wonton noodle"], priceRM: 11.8, priceSource: EB, priceSourceUrl: EATBOOK, priceCheckedOn: "2026-12-02", illustration: "ksl/dishes/wanton-mee-hsk.webp" }),
    dish({ id: "hsk-porkbelly", restaurantId: "ho-seng-kee", name: "Pork Belly Mee", nameZh: "花肉面", aliases: [], priceRM: 18.8, priceSource: EB, priceSourceUrl: EATBOOK, priceCheckedOn: "2026-12-02", illustration: "ksl/dishes/wanton-mee-hsk.webp" }),
    dish({ id: "kfry-chicken", restaurantId: "k-fry", name: "Krazy Spicy Cheesy Fried Chicken Bumbuk", nameZh: "芝士炸鸡", aliases: ["korean fried chicken", "kfc", "fried chicken"], priceRM: 77.6, priceNote: "RM77.60++ (sharing hot plate)", priceSource: EB, priceSourceUrl: EATBOOK, priceCheckedOn: "2026-12-02", illustration: "ksl/dishes/cheesy-chicken.webp" }),
    dish({ id: "yonghe-kt", restaurantId: "yong-he", name: "Kway Teow Soup", nameZh: "粿条汤", aliases: ["kuay teow", "kway teow"], priceRM: 11, priceNote: "Small RM11 · medium RM15 · large RM20", priceSource: EB, priceSourceUrl: EATBOOK, priceCheckedOn: "2026-12-02", illustration: "ksl/dishes/kway-teow-soup.webp" }),
    dish({ id: "cph-pot", restaurantId: "chicken-pot-house", name: "Chicken Pot", nameZh: "鸡煲", aliases: ["chicken hotpot", "ji bao", "supper"], priceRM: null, illustration: "ksl/dishes/chicken-pot.webp" }),
    dish({ id: "cph-fish", restaurantId: "chicken-pot-house", name: "Wanzhou Grilled Fish", nameZh: "万州烤鱼", aliases: ["grilled fish", "kao yu"], priceRM: null, illustration: "ksl/dishes/wanzhou-fish.webp" }),
    dish({ id: "trxc-rice", restaurantId: "tang-ren-xiao-chu", name: "Rice with Dishes", nameZh: "多菜饭", aliases: ["mixed rice", "economy rice", "rice set"], priceRM: 13.9, priceNote: "RM13.90, big portions", priceSource: "Xiaohongshu post (17 Nov 2026)", priceCheckedOn: "2026-12-04", illustration: "ksl/dishes/rice-dishes.webp" }),
    dish({ id: "hh-fish", restaurantId: "hei-huang-bbq", name: "Iron-plate Fish", nameZh: "铁板烧鱼", aliases: ["hot plate fish", "bbq fish", "cereal sotong", "fried rice"], priceRM: null, illustration: "ksl/dishes/hotplate-fish.webp" }),
    dish({ id: "bbd-fishhead", restaurantId: "ban-bu-dian", name: "Tofu Fish Head", nameZh: "豆腐鱼头", aliases: ["sichuan", "fish head", "garlic vermicelli prawns"], priceRM: null, illustration: "ksl/dishes/tofu-fish-head.webp" }),
    dish({ id: "linn-rib", restaurantId: "linn-cafe", name: "Charcoal-grilled Short Rib Rice", nameZh: "炭烤牛小排饭", aliases: ["short rib", "beef rice", "ban mian"], priceRM: null, illustration: "ksl/dishes/short-rib-rice.webp" }),
    dish({ id: "ok-kopi", restaurantId: "oriental-kopi", name: "Oriental Kopi & Portuguese Egg Tart", nameZh: "华阳咖啡 · 葡式蛋挞", aliases: ["kopi", "coffee", "egg tart", "kaya toast", "nasi lemak", "kopitiam"], priceRM: null, illustration: "ksl/dishes/kopi-egg-tart.webp" }),
    dish({ id: "ok-cincau", restaurantId: "oriental-kopi", name: "Teh Cincau Ice", nameZh: "仙草冰茶", aliases: ["teh", "iced tea", "grass jelly"], priceRM: 10.5, priceSource: "InsiderJB listing (insiderjb.pages.dev)", priceCheckedOn: "2026-12-04", illustration: "ksl/dishes/teh-cincau.webp" }),
    dish({ id: "bj-bone", restaurantId: "ba-jie-bkt", name: "Signature Big Bone Bak Kut Teh", nameZh: "招牌大骨肉骨茶", aliases: ["bak kut teh", "bkt", "herbal soup", "lala bak kut teh"], priceRM: null, illustration: "ksl/dishes/bajie-bigbone.webp" }),
    dish({ id: "bj-dry", restaurantId: "ba-jie-bkt", name: "Dry Bak Kut Teh", nameZh: "干肉骨茶", aliases: ["dry bkt", "bak kut teh"], priceRM: null, illustration: "ksl/dishes/bajie-dry-bkt.webp" }),
    dish({ id: "dc-loklok", restaurantId: "da-cheng-lok-lok", name: "Lok Lok Skewers", nameZh: "渌渌串", aliases: ["lok lok", "loklok", "skewers", "supper", "wanton mee"], priceRM: 1, priceNote: "From RM1 per stick; expect RM20–40 for a meal", priceSource: "Eatbook (15 May 2025; KSL guide 19 Jun 2026)", priceCheckedOn: "2026-12-04", illustration: "ksl/dishes/lok-lok.webp" }),
  ];
  window.KSL = { restaurants, dishes, centre: { lat: 1.4853, lng: 103.7625 } };
})();
