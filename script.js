const addBtn = document.querySelector(".addBtn");
const sBlock = document.querySelector(".s-block");
const type = document.querySelector(".type");
const typesImg = document.querySelector(".typesImg");
const name = document.querySelector(".name");
const number = document.querySelector(".number");
const date = document.querySelector(".date");
const cvv = document.querySelector(".cvv");
const dateRes = document.querySelector(".dateRes");
const create = document.querySelector(".create");
const cards = document.querySelector(".cards");

addBtn.addEventListener("click", () => {
  if (sBlock.style.display === "none") {
    sBlock.style.display = "block";
    addBtn.innerHTML = "<span>-</span> Minus New";
  } else {
    sBlock.style.display = "none";
    addBtn.innerHTML = "<span>+</span> Add New";
  }
});

let isVisa = true;

type.addEventListener("click", () => {
  if (isVisa) {
    typesImg.src = "./images/Logo.svg";
    typesImg.style.width = "60px";
  } else {
    typesImg.src = "./images/logo.visa.png";
    typesImg.style.width = "80px";
  }
  isVisa = !isVisa;
});

number.addEventListener("input", (e) => {
  let inpValue = e.target.value;
  let filtered = inpValue.split("").filter((el) => "0123456789".includes(el));

  filtered.length > 4 && filtered.splice(4, 0, " - ");
  filtered.length > 9 && filtered.splice(9, 0, " - ");
  filtered.length > 14 && filtered.splice(14, 0, " - ");

  number.value = filtered.join("").slice(0, 25);
});

date.addEventListener("input", (e) => {
  let inpValue = e.target.value;
  let dash = inpValue.indexOf("-");

  let year = inpValue.slice(0, dash);
  let month = inpValue.slice(dash + 1);

  dateRes.value = month + " / " + year.slice(2);
});

dateRes.addEventListener("input", (e) => {
  let filtered = clear(e.target.value);
  filtered.length > 2 && filtered.splice(2, 0, " / ");
  dateRes.value = filtered.join("").slice(0, 7);
});

cvv.addEventListener("input", (e) => {
  let filtered = clear(e.target.value).join("");
  cvv.value = filtered.slice(0, 3);
});

function clear(value) {
  return value.split("").filter((el) => "0123456789".includes(el));
}

create.addEventListener("click", addNewCard);

function addNewCard() {
  let card = {
    name: name.value.toUpperCase(),
    number: number.value,
    date: dateRes.value,
    cvv: cvv.value,
    type: isVisa ? "visa" : "Elcard",
  };

  let data = JSON.parse(localStorage.getItem("card")) || [];

  if (!card.name || !card.number || !card.date || !card.cvv) {
    return alert("Заполните все поля");
  }

  if (data.some((el) => el.number === card.number && el.cvv === card.cvv)) {
    return alert("Такая карта уже существует!!!");
  }

  data.push(card);
  localStorage.setItem("card", JSON.stringify(data));

  getItems();
}

function getItems() {
  cards.innerHTML = "";
  const data = JSON.parse(localStorage.getItem("card") || []);

  data.forEach((el) => {
    const card = document.createElement("div");
    const image = document.createElement("img");
    const numbers = document.createElement("h2");
    const block = document.createElement("div");
    const nameBlock = document.createElement("div");
    const namePlace = document.createElement("div");
    const name = document.createElement("h5");
    const dateBlock = document.createElement("div");
    const date_name = document.createElement("div");
    const datePlace = document.createElement("div");
    const date = document.createElement("h5");

    card.classList.add("card");
    block.classList.add("block");
    nameBlock.classList.add("nameBlock");
    date_name.classList.add("date_name");
    namePlace.classList.add("namePlace");
    dateBlock.classList.add("dateBlock");
    datePlace.classList.add("datePlace");

    card.style.backgroundImage =
      el.type === "visa"
        ? "url(./images/back.card2.jpg)"
        : "url(./images/back.card1.jpg)";

    image.src =
      el.type === "visa" ? "./images/Vector.svg" : "./images/Logo.svg";

    numbers.textContent = el.number;
    name.innerHTML = `NAME<br>${el.name}`;
    date.innerHTML = `Valid Till<br>${el.date}`;

    namePlace.append(name);
    nameBlock.append(namePlace);

    datePlace.append(date);
    dateBlock.append(datePlace);

    date_name.append(nameBlock);
    date_name.append(dateBlock);

    block.append(image);
    block.append(numbers);
    block.append(date_name);

    card.append(block);

    cards.append(card);
  });
}

getItems();
