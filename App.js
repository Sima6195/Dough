

//Classes
class Dough {
  // Private properties
  #hydration;
  #gluten = 10;
  #temp = 24;

  constructor(name, hydration, flour) {
    this.name = name;
    this.hydration = hydration; // use setter
    this.flour = flour;
  }

  // Encapsulation for hydration
  get hydration() {
    return this.#hydration;
  }

  set hydration(value) {
    if (value < 50 || value > 90) {
      throw new Error("Hydration must be between 50% and 90%");
    }
    this.#hydration = value; // moved this line outside of throw
  }

  // Gluten: read-only
  get gluten() {
    return this.#gluten;
  }

  // Abstraction methods
  knead(minutes) {
    this.#gluten += minutes * 0.5;
    return `${this.name} kneaded for ${minutes} min. Gluten: ${this.#gluten.toFixed(1)}`;
  }

  rest(hours) {
    this.#temp -= hours * 0.5;
    return `${this.name} rested for ${hours} hrs. Temp: ${this.#temp}℃`;
  }

  stretch() {
    return `${this.name} stretched - elasticity improved`;
  }

  bake() {
    return `🥖 ${this.name} baked with ${this.flour} flour`;
  }
}

//Inheritance: PizzaDough, and also added missing Sourdough class
// PizzaDough class
class PizzaDough extends Dough {
  stretch() {
    return super.stretch() + " Perfect for thin crust! 🍕";
  }

  bake() {
    return `🍕 ${this.name}: Thin-crust pizza ready`;
  }
}

// Adding a simple Sourdough class for completeness
class Sourdough extends Dough {
  bake() {
    return `🥖 ${this.name}: Rustic sourdough baked`;
  }
}

//DOM and Logic Fixes
// DOM Elements
const nameInput = document.querySelector("#DoughName");
const flourSelect = document.querySelector("#flourType");
const hydrationInput = document.querySelector("#Hydration");
const typeSelect = document.querySelector("#DoughType");
const createBtn = document.querySelector("#createBtn");
const doughContainer = document.querySelector("#doughContainer");
const bakeAllBtn = document.querySelector("#bakeAllBtn");
const logDiv = document.querySelector("#log");

// Data
const doughs = [];

// Event Listeners
createBtn.addEventListener("click", () => {
try {
  const name = nameInput.value || "Unnamed Dough";
  const hydration = Number(hydrationInput.value);
  const flour = flourSelect.value;

  let newDough;
  const type = typeSelect.value;

  if (type === "SourDough") {
    newDough = new Sourdough(name, hydration, flour);
  } else if (type === "PizzaDough") {
    newDough = new PizzaDough(name, hydration, flour);
  } else {
    newDough = new Dough(name, hydration, flour);
  }

  doughs.push(newDough);
  renderDoughList();
} catch (err) {
  alert(err.message);
}
});

// Polymorphism demo
bakeAllBtn.addEventListener("click", () => {
logDiv.innerHTML = "";
doughs.forEach(d => log(d.bake()));
});

//Helper Functions
function renderDoughList() {
  doughContainer.innerHTML = "";

  doughs.forEach((d, index) => {
    const li = document.createElement("li");
    li.textContent = `${d.name} (${d.flour}, ${d.hydration}% hydration) `;

    const kneadBtn = document.createElement("button");
    kneadBtn.textContent = "Knead";
    kneadBtn.addEventListener("click", () => log(d.knead(5)));

    const restBtn = document.createElement("button");
    restBtn.textContent = "Rest";
    restBtn.addEventListener("click", () => log(d.rest(2)));

    const stretchBtn = document.createElement("button");
    stretchBtn.textContent = "Stretch";
    stretchBtn.addEventListener("click", () => log(d.stretch()));

    const bakeBtn = document.createElement("button");
    bakeBtn.textContent = "Bake";
    bakeBtn.addEventListener("click", () => log(d.bake()));

    li.append(kneadBtn, restBtn, stretchBtn, bakeBtn);
    doughContainer.appendChild(li);
  });
}

function log(message) {
  const p = document.createElement("p");
  p.textContent = message;
  logDiv.appendChild(p);
}  
