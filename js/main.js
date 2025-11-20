const body = document.querySelector("body");
// const modal = document.querySelector("#modal");
const moon = document.querySelector(".moon");
// const exit = document.querySelector(".exit");
const cards = document.querySelector(".cards");
const select = document.querySelector("select");
const input = document.querySelector("input");
const loading = document.querySelector(".loader");

const apiLink = [
  "https://restcountries.com/v3.1/all?fields=name,capital,flags,region,subregion,population,currencies,translation,currency",
];

// exit.addEventListener("click", () => {
//   modal.classList.remove("active");
// });

moon.addEventListener("click", () => {
  body.classList.toggle("active");

  if (body.classList.contains("active")) {
    localStorage.setItem("darkMode", "enabled");
  } else {
    localStorage.setItem("darkMode", "disabled");
  }
});

window.addEventListener("DOMContentLoaded", () => {
  const savedMode = localStorage.getItem("darkMode");
  if (savedMode === "enabled") {
    body.classList.add("active");
  }
});

let allData = [];

const getData = async (link) => {
  loading.classList.add("active");

  const req = await fetch(link);

  const data = await req.json();
  writeData(data);
  allData = data;
  loading.classList.remove("active");

};

getData(apiLink);

const writeData = (info) => {
  cards.innerHTML = "";
  info.forEach((item) => {
    cards.innerHTML += ` <div class="card">
    
              <img src="${item?.flags?.svg}" alt="" />
              <div class="row">
                <h3>${item.name.common}</h3>
                <h5>Population: ${item.population}</h5>
                <h5>Region: ${item.region}</h5>
                <h5>Capital: ${item.capital}</h5>
              </div>
            </div>`;
  });
};

select.addEventListener("change", (e) => {
  if (e.target.value == "all") {
    writeData(allData);
  } else {
    const filterData = allData.filter((item) => {
      return (
        item?.region.toLowerCase().trim(" ", "") ==
        e.target.value.toLowerCase().trim(" ", "")
      );
    });
    writeData(filterData);
  }
});

input.addEventListener("input", () => {
  const filterData = allData?.filter((item) => {
    return item.name.common
      .toLocaleLowerCase()
      .replaceAll(" ", "")
      .includes(input.value.toLocaleLowerCase().replaceAll(" ", ""));
  });
  writeData(filterData);
});
