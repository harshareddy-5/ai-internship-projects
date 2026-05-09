const map = L.map('map').setView([20,0],2);

L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{
  attribution:'© OpenStreetMap'
}).addTo(map);

fetch('https://restcountries.com/v3.1/all')
.then(res=>res.json())
.then(data=>{

  data.forEach(country=>{

    if(country.latlng){

      L.marker(country.latlng)
      .addTo(map)
      .bindPopup(`
        <h3>${country.name.common}</h3>
        Population: ${country.population}
      `);

    }

  });

});