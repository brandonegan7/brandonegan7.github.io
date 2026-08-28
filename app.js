let board = [];
let prevPrices = Object.create(null);
let seconds = 60;
let liveHits = 0;
let loading = false;
const $ = function(id) { return document.getElementById(id); };
function money(n) {
  if (n == null || Number.isNaN(n)) return "-";
  var abs = Math.abs(n);
  if (abs >= 1000000) return "$" + (n / 1000000).toFixed(2) + "M";
  if (abs >= 10000) return "$" + Math.round(n).toLocaleString("en-US");
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
function bestMarket(prices) {
  if (!prices) return null;
  var best = 0;
  Object.keys(prices).forEach(function(k) {
    var v = prices[k];
    var n = v && typeof v.market === "number" ? v.market : 0;
    if (n > best) best = n;
  });
  return best || null;
}
function seedRows() {
  board = CATALOG.map(function(c) {
    return { key:c.id, id:c.id, name:c.name, set:c.set, rarity:c.rarity, usd:c.fallback, img:c.img, source:"fallback", kind:"live", chg:0, search:(c.name+" "+c.set+" "+c.id).toLowerCase() };
  });
  GRAILS.forEach(function(g) {
    board.push({ key:g.key, id:g.key, name:g.name, set:g.set, rarity:g.rarity, usd:g.usd, img:g.img, source:"auction", kind:"grail", chg:0, search:(g.name+" "+g.set).toLowerCase() });
  });
  board.sort(function(a,b){ return b.usd-a.usd; });
}
async function loadLive() {
  if (loading) return;
  loading = true;
  $("refreshBtn").disabled = true;
  try {
    var found = {};
    for (var i=0;i<CATALOG.length;i+=6) {
      var chunk = CATALOG.slice(i,i+6);
      var q = chunk.map(function(c){ return "id:"+c.id; }).join(" OR ");
      try {
        var res = await fetch(API+"?q="+encodeURIComponent(q)+"&pageSize="+chunk.length);
        if (res.ok) {
          var json = await res.json();
          (json.data||[]).forEach(function(card){ if(card&&card.id) found[card.id]=card; });
        }
      } catch(e) {}
    }
    liveHits = 0;
    board = board.map(function(row) {
      if (row.kind !== "live") return row;
      var card = found[row.id];
      var live = card && card.tcgplayer ? bestMarket(card.tcgplayer.prices) : null;
      var next = live != null ? live : row.usd;
      var chg = typeof prevPrices[row.id] === "number" ? next - prevPrices[row.id] : 0;
      if (live != null) liveHits += 1;
      return Object.assign({}, row, { usd:next, chg:chg, source: live != null ? "live" : row.source });
    });
    board.sort(function(a,b){ return b.usd-a.usd; });
    board.forEach(function(row){ if(row.kind==="live") prevPrices[row.id]=row.usd; });
    $("liveDot").classList.toggle("off", liveHits===0);
    $("liveLabel").textContent = liveHits ? ("Live - "+liveHits+" marks") : "Cached marks";
    $("statSync").textContent = new Date().toLocaleTimeString();
    render();
  } catch(e) {
    $("liveDot").classList.add("off");
    $("liveLabel").textContent = "Feed unavailable";
    render();
  }
  loading = false;
  $("refreshBtn").disabled = false;
}
function el(tag, cls, text) {
  var n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text != null) n.textContent = text;
  return n;
}
function render() {
  var q = $("q").value.trim().toLowerCase();
  var filter = $("filter").value;
  var list = board.filter(function(r){
    if (filter==="live" && r.kind!=="live") return false;
    if (filter==="grail" && r.kind!=="grail") return false;
    if (q && r.search.indexOf(q)===-1) return false;
    return true;
  }).slice(0,100);
  $("statCount").textContent = String(list.length);
  $("statSum").textContent = money(list.reduce(function(s,r){ return s+r.usd; },0));
  $("statTop").textContent = list[0] ? money(list[0].usd) : "-";
  var root = $("rows");
  root.textContent = "";
  if (!list.length) { root.appendChild(el("div","empty","No cards match.")); return; }
  list.forEach(function(r,i){
    var row = el("div","row");
    var art = el("div", r.img ? "art" : "art missing");
    if (r.img) {
      var img = document.createElement("img");
      img.alt = r.name; img.src = r.img; img.loading = "lazy";
      img.onerror = function(){ art.classList.add("missing"); };
      art.appendChild(img);
    }
    art.appendChild(el("div","ph","No licensed English scan"));
    var info = document.createElement("div");
    var name = el("div","name", r.name);
    if (r.kind==="grail") name.appendChild(el("span","badge grail","Auction"));
    else if (r.source==="live") name.appendChild(el("span","badge","Live"));
    info.appendChild(name);
    info.appendChild(el("div","meta", r.set + (r.rarity ? " - " + r.rarity : "")));
    var chgCls = r.chg>0.004 ? "chg up" : r.chg<-0.004 ? "chg dn" : "chg";
    var chgTxt = Math.abs(r.chg)<0.005 ? "-" : ((r.chg>0?"+":"-") + money(Math.abs(r.chg)));
    row.appendChild(el("div", i<3?"rank top":"rank", String(i+1).padStart(2,"0")));
    row.appendChild(art);
    row.appendChild(info);
    row.appendChild(el("div","price", money(r.usd)));
    row.appendChild(el("div", chgCls, chgTxt));
    row.appendChild(el("div","src", r.source==="live"?"TCGPlayer": r.source==="auction"?"Public sale":"Last known"));
    root.appendChild(row);
  });
}
$("q").addEventListener("input", render);
$("filter").addEventListener("change", render);
$("refreshBtn").addEventListener("click", function(){ seconds=60; loadLive(); });
setInterval(function(){ seconds-=1; if(seconds<=0){ seconds=60; loadLive(); } $("countdown").textContent=seconds+"s"; },1000);
seedRows();
render();
loadLive();
