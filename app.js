const apiKey = ""
const baseUrl = "https://api.weatherapi.com/v1"

//fetch('https://api.weatherapi.com/v1/current.json?key=c1ccaf4e2d504208a9951600262111&q=Kandy')
 //   .then(res => res.json())
//  .then(data => {
 //       console.log(data);


//         document.getElementById('weatherContainer').innerHTML = 
 //        `
   //     <div>
    //         <h1>${data.current.condition.text}</h1>
     //        <img src="${data.current.condition.icon}" >
      //       <h1>${data.current.temp_c}°C</h1>
       //      <h1>${data.location.name}</h1>
       //  </div>
     //   `
   // });



    function btnSearchWeatherOnAction(){
     let cityName = document.getElementById("txtCityName").value
     console.log(cityName);
     

    fetch(`${baseUrl}/current.json?key=${apiKey}&q=${cityName}`)
    .then(res => res.json())
    .then(data => {
        console.log(data);


        document.getElementById('weatherContainer').innerHTML = 
        `
        <div>
            <h1>${data.current.condition.text}</h1>
            <img src="${data.current.condition.icon}" >
            <h1>${data.current.temp_c}°C</h1>
            <h1>${data.location.name}</h1>
        </div>
        `
    });
    }



        