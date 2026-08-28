const API = "https://api.pokemontcg.io/v2/cards";
const IMG = "https://images.pokemontcg.io";
const CATALOG = [
  ["base1-4","Charizard","Base Set","Rare Holo","4",325],
  ["base1-2","Blastoise","Base Set","Rare Holo","2",180],
  ["base1-15","Venusaur","Base Set","Rare Holo","15",160],
  ["neo1-9","Lugia","Neo Genesis","Rare Holo","9",1085],
  ["neo4-107","Shining Charizard","Neo Destiny","Rare Shining","107",3999],
  ["neo4-109","Shining Mewtwo","Neo Destiny","Rare Shining","109",2200],
  ["neo4-113","Shining Tyranitar","Neo Destiny","Rare Shining","113",4250],
  ["ex15-100","Charizard Gold Star","EX Dragon Frontiers","Rare Holo Star","100",4000],
  ["ex8-107","Rayquaza Gold Star","EX Deoxys","Rare Holo Star","107",3519],
  ["pop5-17","Umbreon Gold Star","POP Series 5","Rare Holo Star","17",2292],
  ["pop5-16","Espeon Gold Star","POP Series 5","Rare Holo Star","16",2000],
  ["sv8pt5-161","Umbreon ex","Prismatic Evolutions","Special Illustration Rare","161",1473],
  ["sv3-223","Charizard ex","Obsidian Flames","Special Illustration Rare","223",145],
  ["swsh7-215","Umbreon VMAX","Evolving Skies","Rare Secret","215",420],
  ["base6-11","Gengar","Legendary Collection","Rare Holo","11",1800],
  ["gym2-2","Blaine's Charizard","Gym Challenge","Rare Holo","2",700],
  ["neo2-13","Umbreon","Neo Discovery","Rare Holo","13",500]
].map(function(row) {
  var id = row[0];
  var dash = id.indexOf("-");
  return {id:id,name:row[1],set:row[2],rarity:row[3],number:row[4],fallback:row[5],img: IMG + "/" + id.slice(0,dash) + "/" + id.slice(dash+1) + ".png"};
});
const GRAILS = [
  { key: "grail-illustrator", name: "Pikachu Illustrator", set: "CoroCoro Promo 1998", rarity: "Trophy PSA 10 last public sale", usd: 16492000, img: "" },
  { key: "grail-1st-zard", name: "Charizard graded 1st Edition band", set: "Base Set PSA 10 comps", rarity: "Auction comps", usd: 550000, img: IMG + "/base1/4.png" }
];
