fetch("https://jsonplaceholder.typicode.com/todos")
  .then((response) => response.json())
  .then((data) => UpdateUI(data.slice(0, 50)))
  .catch((err) => console.log(err));

let toodusEl = document.querySelector(".toodus");
let tooduEL = document.querySelector(".learn.btn");

function UpdateUI(arr) {
  arr.forEach((item) => {
    toodusEl.innerHTML += `
         <div class="toodu">
          <div class="logo">
            <h1 class="frist-later">${item.title.charAt(0).toUpperCase()}</h1>
          </div>
          <ul>
            <li>
              <p class="id">id: 1</p>
              <p class="name">name</p>
            </li>
          </ul>
         
            <button onClick='gouserDetails(${item.id})' class="learn-btn">learn more</button>
      
        </div>
    `;
  });
}

window.gouserDetails = function (id) {
  console.log(window.location.href);
  window.location.href = `http://127.0.0.1:5500/info.html?id=${id}`;
};
