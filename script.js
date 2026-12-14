// One item = "Name|price". A + after the price means "and above".
// To change a price, edit it here only.
const MENU = [
  { id: "attiekeh", tab: "Attiekeh", photos: ["attiekeh-chicken", "attiekeh-goat", "attiekeh-feast", "attiekeh-grill"], groups: {
    "Solo selection": ["Attiekeh & chicken/wings|180", "Attiekeh & goat|220+", "Attiekeh & pork|200+", "Attiekeh & fish|220+", "Attiekeh & shrimp|220", "Attiekeh & half boiler chicken|300", "Attiekeh & whole boiler chicken|360"],
    "Double delights": ["Goat & chicken/wings|380", "Fish & chicken/wings|380", "Goat & half boiler|400", "Goat & fish|400+", "Shrimp & goat|400", "Shrimp & fish|400+"],
    "Triple temptation": ["Goat, shrimp & chicken/wings|480", "Goat, pork & chicken/wings|480", "Shrimp, goat & fish|480", "Any 3 proteins of your choice|480"],
    "Fabulous four": ["Shrimp, goat, wings & pork|500", "Shrimp, goat, fish & wings|500+", "Any 4 proteins of your choice|500"] } },
  { id: "couscous", tab: "Couscous", photos: ["couscous"], groups: {
    "Couscous": ["Chicken/wings & salad|180", "Goat & salad|220", "Fish & salad|220+", "Pork & salad|200", "Shrimp & salad|220"] } },
  { id: "fried-rice", tab: "Fried rice", photos: ["fried-rice-shrimp", "fried-rice-fish", "fried-rice-plate", "fried-rice-goat"], groups: {
    "Solo selection": ["Chicken/wings|180", "Pork & salad|200", "Goat & salad|220", "Fish & salad|220+", "Shrimp|220", "Half boiler chicken & salad|300", "Whole boiler chicken & salad|360"],
    "Double delights": ["Goat & chicken/wings|400", "Goat & half country fowl|400", "Goat, fish & salad|400", "Any 2 proteins of your choice|400+"],
    "Triple temptation": ["Goat, shrimp & chicken/wings|480", "Goat, pork, wings & salad|480", "Shrimp, goat, fish & salad|480", "Any 3 proteins of your choice|480+"],
    "Fabulous four": ["Shrimp, goat, pork & chicken/wings|550", "Shrimp, goat, fish & chicken/wings|550", "Any 4 proteins of your choice|550+"] } },
  { id: "potato", tab: "Potato salad", photos: ["potato-salad"], groups: {
    "Potato salad": ["With shredded chicken or meat|200", "With whole chicken leg|250", "With grilled fish|250+", "With goat|250+", "With shrimp|250", "With half country fowl|300", "With whole country fowl|350"] } },
  { id: "african", tab: "African dishes", photos: ["egusi", "cassava-leaf", "fish-stew"], groups: {
    "Rice": ["Cassava leaf, palm oil or oil|75", "Potato leaf, palm oil or oil|75", "Krainkrain|75", "Palm oil fry|120", "Fry soup|120", "Palm kernel (banga) soup|85", "Stew beans|90", "Stew green|90", "Pepper soup|210"],
    "Swallow, with foofoo or eba": ["Okra soup|80", "Obiata|80", "Egusi soup|80", "Sawa soup|80", "Bitter soup|80", "Palm kernel (banga) soup|85", "3 balls and sauce of your choice|210"] } },
  { id: "bites", tab: "Quick bites", photos: ["burger", "shawarma", "philly", "burger-meal"], groups: {
    "Sandwiches and burgers": ["Philadelphia|100", "Tapalapa sandwich|85", "Goat barbecue sandwich|120", "Pork barbecue sandwich|100", "Chicken shawarma|85", "Beef shawarma|100", "Regular cheese burger|100", "Double steak burger & cheese|150", "Double crispy chicken burger & cheese|125", "Cheese & egg burger, regular|115", "Double cheese & egg burger|135"],
    "Meal deals": ["Regular cheese burger & fries|140", "Shawarma & fries|125", "Tapalapa sandwich & fries|125"] } },
  { id: "noodles", tab: "Noodles", photos: ["noodles"], groups: {
    "Noodles": ["With shrimp|220", "With chicken/wings & sausage|180", "With fish & sausage|220", "With pork & sausage|200", "With goat & sausage|220"] } },
  { id: "spaghetti", tab: "Spaghetti", photos: ["spaghetti"], groups: {
    "Spaghetti": ["With sausage & chicken/wings|180", "Bolognese|250", "With sausage & shrimp|200", "With sausage & fish|220+", "With sausage & goat|220+"] } },
  { id: "pizza", tab: "Pizza", photos: ["pizza"], groups: {
    "Pizza": ["Chicken, meat, sausage or pork, regular|200", "Chicken, meat, sausage or pork, large|250", "Chicken, meat, sausage or pork, family|400", "Seafood or goat BBQ, regular|220", "Small combo|220", "Regular combo|245", "Large combo|275", "Pepperoni, regular|200", "Pizza meal with a chocolate drink|220"] } },
  { id: "special", tab: "Special menu", photos: ["grilled-fish", "mashed-chicken", "chicken-fries", "breakfast"], groups: {
    "Specials": ["Mashed potato, crunchy cheese chicken breast & vegetables|250", "Mashed potato, butter grilled boneless fish & vegetables|250", "Grilled fish with plantain, sweet potato masala fries or French fries|220", "Chicken & French fries with vegetable salad|180", "Chicken & sweet potato masala fries with vegetable salad|180", "Grilled wings with fries and salad|180", "English breakfast: eggs, sausage, baked beans & vegetables|200", "Creamy cheese & garlic pasta, shrimp or chicken|220", "Salone salad: sardine, egg, luncheon meat, baked beans|200", "Salone salad with chicken|250", "Vegetable salad|150"] } },
  { id: "platters", tab: "Platters", photos: ["seafood-platter", "grill-platter"], groups: {
    "Platters": ["Seafood: lobster, shrimp, fish, crab, octopus, plantain, salad, and fried rice, couscous or attiekeh|750", "Kan Kan Kan: grilled goat, beef and chicken, French salad, plantain or fries|750+", "Tomato grill: pork, wings, crab, fish balls, fried rice, salad, masala fries|750+"],
    "Big boy platters, with masala fries, salad and fried rice, attiekeh or couscous": ["A whole goat|5,000+", "A whole pork|2,500+", "A dozen country fowl|3,500+"] } },
  { id: "extras", tab: "Extras", photos: [], groups: {
    "Extras": ["Fried rice|100", "White rice|40", "Gari|50", "Goat|100", "Pork|100", "Fish|100+", "Chicken/wings|100", "French fries|55", "Masala fries|55", "Plantain|55", "Extra pepper|10", "Extra mayonnaise cream|10"],
    "Takeaway bowls": ["Regular foil|10", "Medium foil|15", "Plastic foil|15", "Large foil|25", "Large plastic foil|25"] } },
  { id: "drinks", tab: "Drinks", photos: ["juices", "coffee"], groups: {
    "Fresh fruit blends": ["Orange juice|75", "Pineapple juice|75", "Tropical juice|70", "Detox green juice (apple, cucumber, lime)|70"],
    "Mocktails": ["Salone trash can|65", "Virgin mojito|65", "Coconut lemonade|65", "Apple ginger sparkle|65", "Apple mojito|65"],
    "Smoothies": ["Banana & chocolate|70", "Banana|65", "Chocolate|65"],
    "Hot drinks": ["Hot choco|50", "Black coffee|50", "Tea & milk|50", "Ovaltine & milk|50", "Cappuccino|50", "Ginger tea & honey|50", "Lemongrass tea & honey|50"],
    "Bottles and cans": ["Can drinks|30", "Maltina|35", "Super Malt|50", "Vita Milk|40", "Fresh milk|60", "Extra juice|35", "Ceres juice|120", "Ginger beer|25", "Water, big|20", "Water, small|10"] } },
];

(() => {
  const $ = (id) => document.getElementById(id);
  const all = (q) => [...document.querySelectorAll(q)];

  const prices = (c) => Object.values(c.groups).flat().map((i) => Number(i.split("|")[1].replace(/[+,]/g, "")));
  const row = (item) => {
    const [name, price] = item.split("|");
    return `<li><span>${name}</span><b>Le ${price}</b></li>`;
  };

  // Draw the menu, the tabs and the buttons under the wheel
  $("list").innerHTML = MENU.map((c) => `
    <article class="cat" id="cat-${c.id}" data-name="${c.tab}" data-from="From Le ${Math.min(...prices(c))}">
      <h3>${c.tab}</h3>
      <div class="photos">${c.photos.map((p) => `<img src="images/dishes/${p}.jpg" alt="${c.tab}">`).join("")}</div>
      <div class="groups">${Object.entries(c.groups).map(([title, items]) => `
        <div class="group"><h4>${title}</h4><ul>${items.map(row).join("")}</ul></div>`).join("")}
      </div>
    </article>`).join("");
  $("tabs").innerHTML = MENU.map((c) => `<a href="#cat-${c.id}">${c.tab}</a>`).join("");
  $("chips").innerHTML = MENU.map((c) => `<a class="chip" href="#cat-${c.id}">${c.tab}</a>`).join("");

  // Wheel slices clockwise from the top, then the centre plate
  const WHEEL = ["fried-rice", "couscous", "special", "spaghetti", "attiekeh", "bites", "platters"];
  const HUB = 6;
  const disc = $("disc"), svg = $("slices"), hub = $("hub"), tabs = $("tabs"), search = $("search");
  let angle = 0, timer;

  const point = (deg, r) => {
    const a = (deg - 90) * Math.PI / 180;
    return `${r * Math.cos(a)} ${r * Math.sin(a)}`;
  };
  const slices = WHEEL.slice(0, HUB).map((_, i) => {
    const a = i * 60 - 30, b = i * 60 + 30;
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("class", "slice");
    path.setAttribute("d", `M${point(a, 38)} L${point(a, 100)} A100 100 0 0 1 ${point(b, 100)} L${point(b, 38)} A38 38 0 0 0 ${point(a, 38)}Z`);
    path.dataset.index = i;
    svg.appendChild(path);
    return path;
  });

  // Turn the wheel and show the name and starting price
  function select(id) {
    const i = WHEEL.indexOf(id);
    if (i > -1 && i < HUB) {
      angle += ((-i * 60 - angle) % 360 + 540) % 360 - 180;
      disc.style.rotate = `${angle}deg`;
    }
    slices.forEach((s, n) => s.classList.toggle("active", n === i));
    hub.classList.toggle("active", i === HUB);
    all("#chips .chip").forEach((c) => c.setAttribute("aria-current", c.hash === `#cat-${id}`));

    const cat = $(`cat-${id}`);
    $("pickName").textContent = cat.dataset.name;
    $("pickPrice").textContent = cat.dataset.from;
    $("pickLink").hash = `cat-${id}`;
    const pick = document.querySelector(".pick");
    pick.classList.remove("swap");
    void pick.offsetWidth;
    pick.classList.add("swap");
  }

  // Select, then travel to that category's options
  function open(id, wait) {
    clearTimeout(timer);
    search.value = "";
    filter();
    select(id);
    timer = setTimeout(() => $(`cat-${id}`).scrollIntoView({ behavior: "smooth" }), wait);
  }

  all("#chips .chip, #pickLink").forEach((link) => link.addEventListener("click", (e) => {
    e.preventDefault();
    open(link.hash.replace("#cat-", ""), link.id === "pickLink" ? 0 : 450);
  }));
  hub.addEventListener("click", () => open("platters", 350));

  // Tap a slice to open it, drag to spin
  let drag = null;
  const pointerAngle = (e) => {
    const box = $("wheel").getBoundingClientRect();
    return Math.atan2(e.clientY - (box.top + box.height / 2), e.clientX - (box.left + box.width / 2)) * 180 / Math.PI;
  };
  disc.addEventListener("pointerdown", (e) => {
    clearTimeout(timer);
    drag = { last: pointerAngle(e), x: e.clientX, y: e.clientY, far: 0, slice: e.target.dataset.index };
    disc.setPointerCapture(e.pointerId);
    disc.classList.add("dragging");
  });
  disc.addEventListener("pointermove", (e) => {
    if (!drag) return;
    const now = pointerAngle(e);
    angle += ((now - drag.last) % 360 + 540) % 360 - 180;
    drag.last = now;
    drag.far = Math.max(drag.far, Math.hypot(e.clientX - drag.x, e.clientY - drag.y));
    disc.style.rotate = `${angle}deg`;
  });
  function release(e) {
    if (!drag) return;
    disc.classList.remove("dragging");
    if (e.type === "pointerup" && drag.far < 10 && drag.slice !== undefined) open(WHEEL[drag.slice], 450);
    else select(WHEEL[((Math.round(-angle / 60) % 6) + 6) % 6]);
    drag = null;
  }
  disc.addEventListener("pointerup", release);
  disc.addEventListener("pointercancel", release);

  // Search: show items containing every word typed
  function filter() {
    const words = search.value.toLowerCase().split(/\s+/).filter(Boolean);
    let total = 0;
    all(".cat").forEach((cat) => {
      let inCat = 0;
      cat.querySelectorAll(".group").forEach((group) => {
        const heading = `${cat.dataset.name} ${group.querySelector("h4").textContent}`;
        let shown = 0;
        group.querySelectorAll("li").forEach((li) => {
          li.hidden = !words.every((w) => `${heading} ${li.textContent}`.toLowerCase().includes(w));
          if (!li.hidden) shown++;
        });
        group.hidden = !shown;
        inCat += shown;
      });
      cat.hidden = !inCat;
      tabs.querySelector(`[href="#${cat.id}"]`).hidden = !inCat;
      total += inCat;
    });
    $("none").hidden = total > 0;
  }
  search.addEventListener("input", filter);

  // Highlight the tab of the category on screen
  if ("IntersectionObserver" in window) {
    const watcher = new IntersectionObserver((entries) => {
      entries.filter((e) => e.isIntersecting).forEach((e) => {
        all("#tabs a").forEach((a) => a.classList.toggle("on", a.hash === `#${e.target.id}`));
        const on = tabs.querySelector(".on");
        tabs.scrollLeft = on.offsetLeft - tabs.clientWidth / 2 + on.clientWidth / 2;
      });
    }, { rootMargin: "-30% 0px -65% 0px" });
    all(".cat").forEach((c) => watcher.observe(c));
  }

  // Open or closed, Freetown time (same as UTC)
  function updateStatus() {
    const now = new Date();
    const opens = now.getUTCDay() === 0 ? 13 : 9;
    const isOpen = now.getUTCHours() >= opens;
    $("status").textContent = isOpen ? "Open now until 12 AM" : `Closed, opens ${opens === 13 ? "1 PM" : "9 AM"}`;
    $("status").classList.toggle("open", isOpen);
  }
  updateStatus();
  setInterval(updateStatus, 60000);
  select("fried-rice");
})();