const API_KEY = `567592bb83013c60bad70abf629456cd`;
let sbtn = document.querySelector("#sbtn");
let inp = document.querySelector("#inp");
let lbtn = document.querySelector("#lbtn");
let rst = document.querySelector("#output");
let loader = document.querySelector("#loader");


async function weather(inp, API_KEY) {
  loader.style.display = "block";
  rst.innerHTML = "";
  try {
    let res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${inp}&appid=${API_KEY}&units=metric`
    );
    let opt = await res.json();

    setTimeout(() => {
      if (opt.cod === "404" || opt.cod === 404) {
        rst.innerHTML = "<h3>City not found. Please try again.</h3>";
      } else {
        display(opt);
      }
      loader.style.display = "none";
    }, 2000);
  } catch (err) {
    setTimeout(() => {
      rst.innerHTML = "<p>Error fetching data.</p>";
      loader.style.display = "none";
    }, 2000);
  }
}

async function getloc(lati,longi, API_KEY) {
  loader.style.display = "block";
  rst.innerHTML = "";
  try {
    let res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lati}&lon=${longi}&appid=${API_KEY}&units=metric`
    );
    let opt = await res.json();

    setTimeout(() => {
      if (opt.cod === "404" || opt.cod === 404 || opt.cod === "400" || opt.cod === 400) {
        rst.innerHTML = "<h3>City not found. Please try again.</h3>";
      } else {
        display(opt);
      }
      loader.style.display = "none";
    }, 2000);
  } catch (err) {
    setTimeout(() => {
      rst.innerHTML = "<p>Error fetching data.</p>";
      loader.style.display = "none";
    }, 2000);
  }
}

function display(opt) {
  rst.innerHTML = `
        <div class="cname">
                <h2>${opt.name}</h2>
            </div>
            <div class="ctemp">
                <h2>${Math.floor(opt.main.temp)}°C</h2>
            </div>
            <div class="cinfo">
                <div class="cwind">
                    <h3>Wind</h3>
                    <p>${opt.wind.speed}KM/H</p>
                </div>
                <div class="cppt">
                    <h3>Pressure</h3>
                    <p>${opt.main.pressure}</p>
                </div>
                <div class="chmd">
                    <h3>Humidity</h3>
                    <p>${opt.main.humidity}%</p>
                </div>
            </div>
         </div>
    `;
}

sbtn.addEventListener("click", () => {
  weather(inp.value, API_KEY);
});

lbtn.addEventListener("click", () => {
    navigator.geolocation.getCurrentPosition((loc) => {
        let lati = loc.coords.latitude;
        let longi = loc.coords.longitude;

        getloc(lati,longi, API_KEY)
    })
})
