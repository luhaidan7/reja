//const { default: axios } = require("axios");
//const { response } = require("../../../app");

//const { default: axios } = require("axios");


console.log("FrontEnd js ishga tushdi");
function itemTemplate(item) {
    return `<li class="list-group-item list-group-item-info d-flex align-items-center justify-content-between">
          <h1 class="item-text h3 m-0">${item.new_reja} </h1>
          <div>
            <button data-id="${item._id }" class="edit-me btn btn-secondary btn-sm mr-1">
              Ozgartirish
            </button>
            <button data-id="${item._id}" class="delete-me btn btn-danger btn-sm">
              Ochirish
            </button>
          </div>
        </li>`;
};

let createField = document.getElementById("create-field");

document.getElementById("create-form").addEventListener("submit", function (e) {
    e.preventDefault();

    axios
    //.post("./create-item", {reja: new_reja})
    .post("/create-item", { item: createField.value })
    .then((response) => {
        document.getElementById("item-list")
        .insertAdjacentHTML("beforeend", itemTemplate(response.data));
        createField.value ="";
        createField.focus();
    })
        .catch((err) => {
            console.log("Iltimos qaytadan harakat qiling!");
        });
});


document.addEventListener("click", function (e) {
  // DELETE
  if (e.target.classList.contains("delete-me")) {
    if (confirm("Aniq ochirmoqchimisiz?")) {
      axios
        .post("/delete-item", { id: e.target.getAttribute("data-id") })
        .then(() => {
          e.target.parentElement.parentElement.remove();
        })
        .catch(() => console.log("Iltimos qaytadan harakat qiling!"));
    }
  }

  // EDIT
  if (e.target.classList.contains("edit-me")) {
    const li = e.target.parentElement.parentElement;
    const textEl = li.querySelector(".item-text");

    let userInput = prompt("O'zgartirish kiriting", textEl.innerHTML.trim());
    if (userInput) {
      axios
        .post("/edit-item", {
          id: e.target.getAttribute("data-id"),
          new_input: userInput,
        })
        .then((response) => {
          textEl.innerHTML = userInput;
          e.target.parentElement.parentElement.querySelector(
            ".item-text"
          ). innerHTML = userInput;
        })
        .catch((err) => console.log("Iltimos qaytadan harakat qiling!"));
    }
  }
}); 


document.getElementById("clean-all").addEventListener("click", function() {
  axios.post("/delete-all", {delete_all: true}).then(response => {
    alert(response.data.state);
    document.location.reload();
  });
});
