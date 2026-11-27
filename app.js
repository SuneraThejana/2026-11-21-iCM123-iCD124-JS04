fetch('https://api.weatherapi.com/v1/current.json?key=c1ccaf4e2d504208a9951600262111&q=Panadura')
    .then(res => res.json())
    .then(data => {
        console.log(data);
    });