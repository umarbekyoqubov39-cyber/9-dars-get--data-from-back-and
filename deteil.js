let id = window.location.href.split("=").at(-1);
let deteilEl = document.querySelector(".gigant-toodus");
console.log(id);

fetch(`https://jsonplaceholder.typicode.com/todos/${id}`)
  .then((response) => response.json())
  .then((data) => deteilUi(data))
  .catch((err) => console.log(err));

function deteilUi(obj) {
  deteilEl.innerHTML += `
      <div class="g-toodu">
        <div class="logo">
          <h1 class="frist-later">${obj.title.charAt(0).toUpperCase()}</h1>
        </div>
        <div class="information">
          <p>userID:${obj.userId}</p>
          <p>ID:${obj.id}</p>
          <p>title:${obj.title}</p>
          <p>completed:${obj.completed}</p>
        </div>
        <a href="./index.html"><button class="learn-btn2">Home</button></a>
      </div>
    `;
}
