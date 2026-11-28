// PriceLedger Ultra deal board: every row is one checked price.
// Row shape: [productKey, title, store, category, sale, usual, verdict, checkedWIB, source]
// store: 0 Amazon 1 Best Buy 2 Target 3 Walmart 4 Costco 5 Newegg 6 Kohl's 7 Home Depot
// category: 0 TV 1 Audio 2 Computing 3 Gaming 4 Home 5 Kitchen 6 Toys 7 Fashion
// verdict: 0 NEW LOW 1 STRONG 2 GOOD 3 WAIT 4 FAKE SALE
// checked: time on 28 Nov 2026, WIB. source: index into SOURCES.
// All 91 prices were read from live Black Friday roundups and store listings on 28 Nov 2026.

export const STORES = ["Amazon", "Best Buy", "Target", "Walmart", "Costco", "Newegg", "Kohl's", "Home Depot"];
export const CATS = ["TV", "Audio", "Computing", "Gaming", "Home", "Kitchen", "Toys", "Fashion"];
export const VERDICTS = ["NEW LOW", "STRONG", "GOOD", "WAIT", "FAKE SALE"];
export const SOURCES = ["The Shortcut", "CNN Underscored", "PopSci", "Yahoo Shopping", "Tom's Guide", "NY Post", "WalletHub", "Walmart ad", "20SomethingFin", "PhillyVoice"];
export const CHECK_DAY = "28 Nov 2026";

export const DEALS = [
["lg-b6-48","LG 48in B6 OLED TV",1,0,599,1199,0,"11:02",4],
["lg-c6-65","LG 65in C6 OLED TV",1,0,1400,2700,0,"11:05",0],
["lg-c6-65","LG 65in C6 OLED TV",3,0,1350,2700,1,"11:07",7],
["lg-c6-55","LG 55in C6 OLED TV",1,0,999,1999,0,"11:06",4],
["sam-s84h-65","Samsung 65in S84H OLED TV",1,0,899,2099,0,"11:08",4],
["his-qd5-98","Hisense 98in QD5 TV",1,0,800,2500,0,"11:10",0],
["tcl-qm8l-75","TCL 75in QM8L Mini-LED TV",0,0,1397,2999,0,"11:12",4],
["tcl-qm8l-75","TCL 75in QM8L Mini-LED TV",1,0,1397,2999,1,"11:28",4],
["tcl-qm7l-98","TCL 98in QM7L Mini-LED TV",0,0,1998,4000,1,"11:14",2],
["his-u7-75","Hisense 75in U7 Mini-LED TV",0,0,998,2000,1,"11:15",2],
["sam-frame-65","Samsung 65in Frame QLED TV",0,0,898,1498,1,"11:17",2],
["sam-qn70f-85","Samsung 85in Neo QLED TV",0,0,1100,1698,1,"11:19",2],
["onn-43","onn. 43in 1080p Smart TV",3,0,89,178,0,"11:21",0],
["sam-u8000-65","Samsung 65in U8000H Crystal TV",4,0,300,538,0,"11:23",6],
["his-qd7-100","Hisense 100in QD7 4K TV",4,0,1000,1499,2,"11:25",9],
["ember-55","Amazon Ember 55in 4K TV",0,0,279,459,1,"11:27",4],
["airpods-pro-3","Apple AirPods Pro 3",0,1,149,249,0,"10:48",0],
["airpods-pro-3","Apple AirPods Pro 3",3,1,149,249,0,"10:49",0],
["airpods-pro-3","Apple AirPods Pro 3",1,1,149,249,0,"10:50",0],
["bose-qc","Bose QuietComfort Headphones",0,1,169,359,0,"10:52",3],
["beats-solo-4","Beats Solo 4 Headphones",1,1,100,200,0,"10:54",3],
["beats-solo-4","Beats Solo 4 Headphones",3,1,89,200,0,"10:55",7],
["beats-studio-pro","Beats Studio Pro Headphones",0,1,140,300,0,"10:57",2],
["sony-xm5","Sony WH-1000XM5 Headphones",1,1,170,400,0,"10:59",1],
["sony-xm5","Sony WH-1000XM5 Headphones",0,1,170,400,1,"11:00",1],
["sony-xm6","Sony WH-1000XM6 Headphones",1,1,348,450,2,"11:01",1],
["bose-flex","Bose SoundLink Flex 2 Speaker",0,1,99,149,2,"11:03",2],
["bose-micro","Bose SoundLink Micro 2 Speaker",0,1,79,129,1,"11:04",2],
["sony-ult","Sony ULT Field 1 Speaker",0,1,68,140,0,"11:07",2],
["sonos-beam","Sonos Beam Gen 2 + Sub Mini",0,1,738,998,2,"11:09",2],
["klipsch-sub","Klipsch R-120SW Subwoofer",0,1,265,599,0,"11:11",2],
["airpods-4","Apple AirPods 4",0,1,89,130,2,"11:13",7],
["airpods-4","Apple AirPods 4",3,1,89,130,2,"11:16",7],
["mba-m5","Apple MacBook Air M5 13in",0,2,1049,1299,2,"11:30",3],
["mac-mini-m6","Apple Mac Mini M6",0,2,779,899,3,"11:31",8],
["ipad-a16","Apple iPad A16 11in",0,2,379,449,2,"11:32",0],
["ipad-a16","Apple iPad A16 11in",3,2,379,449,2,"11:33",3],
["ipad-a16","Apple iPad A16 11in",2,2,379,449,2,"11:34",0],
["ipad-mini-a17","Apple iPad mini A17 Pro",0,2,484,599,2,"11:36",8],
["ipad-pro-m5","Apple iPad Pro M5 11in",0,2,1099,1199,3,"11:37",8],
["lenovo-chrome","Lenovo IdeaPad Slim 3 Chromebook",1,2,189,420,0,"11:39",1],
["asus-cx14","Asus Chromebook Plus CX14",1,2,329,599,0,"11:40",1],
["lenovo-yoga","Lenovo Yoga Slim 7x Laptop",1,2,1000,1400,2,"11:41",1],
["gal-s26u","Samsung Galaxy S26 Ultra",0,2,950,1400,2,"11:43",0],
["gal-s26u","Samsung Galaxy S26 Ultra",1,2,950,1400,2,"11:44",0],
["gal-s26fe","Samsung Galaxy S26 FE",0,2,500,700,2,"11:46",8],
["pixel-11xl","Google Pixel 11 Pro XL",1,2,899,1299,2,"11:48",1],
["pixel-11xl","Google Pixel 11 Pro XL",0,2,899,1299,2,"11:49",1],
["pixel-watch-5","Google Pixel Watch 5",0,2,300,400,2,"11:51",8],
["gal-watch-8","Samsung Galaxy Watch 8",0,2,200,350,1,"11:52",8],
["mx-master","Logitech MX Master 3S Mouse",3,2,90,120,2,"11:54",3],
["switch2-bundle","Nintendo Switch 2 + Mario Kart",3,3,499,550,2,"10:40",0],
["switch2-bundle","Nintendo Switch 2 + Mario Kart",2,3,500,550,2,"10:41",9],
["switch2-bundle","Nintendo Switch 2 + Mario Kart",4,3,520,550,3,"10:42",9],
["ps5-dualsense","PS5 DualSense Controller",3,3,54,75,2,"10:44",7],
["ps5-fortnite","PS5 Digital Fortnite Edition",3,3,663,750,3,"10:45",3],
["fc27","EA Sports FC 27 PS5",0,3,29,69,0,"10:47",4],
["madden27","Madden NFL 27 PS5",0,3,30,70,0,"10:48",8],
["hogwarts","Hogwarts Legacy PS5",3,3,15,60,0,"10:50",7],
["gta5","Grand Theft Auto V PS5",3,3,15,30,1,"10:51",7],
["just-dance","Just Dance 2026 Switch",3,3,15,40,0,"10:52",7],
["gran-turismo","Gran Turismo 7 PS5",3,3,30,70,1,"10:53",7],
["dyson-v9","Dyson V9 Motorbar Vacuum",3,4,270,600,0,"12:02",3],
["dyson-v9","Dyson V9 Motorbar Vacuum",1,4,270,600,0,"12:03",1],
["dyson-v8","Dyson V8 Cyclone Vacuum",1,4,300,400,2,"12:05",1],
["dyson-v8","Dyson V8 Cyclone Vacuum",0,4,300,400,2,"12:06",1],
["roomba-105","iRobot Roomba 105 Vac/Mop",0,4,169,320,0,"12:08",3],
["roomba-105","iRobot Roomba 105 Vac/Mop",3,4,169,320,0,"12:09",3],
["wyze-doorbell","Wyze Duo Cam Video Doorbell",7,4,66,114,1,"12:11",6],
["echo-spot","Amazon Echo Spot (2nd gen)",0,4,84,219,4,"12:13",4],
["ring-2k","Ring Battery Doorbell 2K",0,4,40,100,0,"12:15",3],
["fire-stick","Amazon Fire TV Stick 4K",0,4,20,60,0,"12:17",0],
["fire-stick","Amazon Fire TV Stick 4K",1,4,20,60,0,"12:18",0],
["kindle-pp","Amazon Kindle Paperwhite",0,4,130,200,1,"12:20",1],
["kindle-pp","Amazon Kindle Paperwhite",2,4,130,200,1,"12:21",1],
["osmo-pocket","DJI Osmo Pocket 3 Creator",0,4,466,629,2,"12:23",2],
["ninja-crispi","Ninja Crispi Air Fryer 4-qt",3,5,89,180,0,"12:30",7],
["ninja-slushi","Ninja SLUSHi Drink Maker",3,5,169,300,1,"12:32",7],
["ninja-slushi","Ninja SLUSHi Drink Maker",0,5,169,300,1,"12:33",7],
["ninja-af-pro","Ninja Air Fryer Pro",0,5,79,130,1,"12:35",8],
["vitamix-5200","Vitamix 5200 Blender",0,5,300,500,1,"12:37",8],
["crockpot-7","Crock-Pot 7-qt Slow Cooker",3,5,32,80,0,"12:39",3],
["ninja-grand","Ninja Grand Kitchen System",3,5,84,150,1,"12:41",7],
["beautiful-sc","Beautiful 2-pack Slow Cooker",3,5,15,40,0,"12:43",7],
["lego-falcon","LEGO Star Wars Millennium Falcon",3,6,261,290,3,"12:50",7],
["lego-supra","LEGO Technic Toyota Supra MK4",3,6,30,48,1,"12:52",7],
["lego-luigi","LEGO Mario Kart Luigi & Mach 8",3,6,135,170,2,"12:54",7],
["mk-crossbody","Michael Kors Chain Crossbody",3,7,65,278,0,"12:56",3],
["tonies-puppy","Tonies Playtime Puppy Starter Set",6,6,100,150,2,"12:58",6],
["ryobi-box","Ryobi Link Medium Tool Box",7,4,39,92,0,"13:00",6],
["abs-pc","ABS Cyclone Aqua Gaming PC",5,2,1600,1780,2,"13:02",6],
];

// Store search links: each deal links to the store's own search for the product.
const SEARCH = [
  ["https://www.amazon.com/s?k=", ""],
  ["https://www.bestbuy.com/site/searchpage.jsp?st=", ""],
  ["https://www.target.com/s?searchTerm=", ""],
  ["https://www.walmart.com/search?q=", ""],
  ["https://www.costco.com/CatalogSearch?dept=All&keyword=", ""],
  ["https://www.newegg.com/p/pl?d=", ""],
  ["https://www.kohls.com/search.jsp?search=", ""],
  ["https://www.homedepot.com/s/", ""],
];
export function storeLink(store, title) {
  return SEARCH[store][0] + encodeURIComponent(title);
}

// Verdict notes: why each signal means what it says. Shown on detail pages.
export const VERDICT_NOTE = [
  "Lowest price seen anywhere this season — below every earlier sale, not just below list.",
  "A deep, genuine cut: 35%+ off a real usual price, or hundreds of dollars saved.",
  "A real saving, but modest: worth buying if you need it now, not a reason to rush.",
  "Barely a cut, or the same price seen cheaper before — wait for Cyber Monday.",
  "The 'was' price is inflated: this item's real usual price is lower than the sale claims.",
];
