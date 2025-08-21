let scrollRevealOption = {
    distance: "15px",
    duration: 400,
};
ScrollReveal().reveal(".conta", {
    ...scrollRevealOption,
    origin: "top",
});
ScrollReveal().reveal(".conta", {
     ...scrollRevealOption,
     delay: 400,
});
let countryName = document.querySelector(".countryName");
let btn = document.querySelector(".btn");
let resultBox = document.querySelector(".resultBox");
let populationValue = document.querySelector(".populationValue");
let res = document.querySelector(".res");
btn.addEventListener("click",()=>{
let input = countryName.value;
let url = 'https://api.api-ninjas.com/v1/population?country=' + input;
if(input === ""){
res.innerHTML = `Enter Country Name`;
setTimeout(() => {
res.innerHTML = ""
}, 1000);
}else{
    resultBox.classList.remove("hidden");
    fetch(url,{
    headers: {
    'X-Api-Key': 'FxIIfne1F11VDaFrvODTcg==t7fkU4TSrkUw5VVA'
    }
    })
    .then(response => response.json())
    .then(data => {
populationValue.innerHTML = data.historical_population[0].population;
    });
}
});

// let nameOf = 'bangladesh'
// let url = 'https://api.api-ninjas.com/v1/population?country=' + nameOf;
// fetch(url,{
//     headers: {
//     'X-Api-Key': 'FxIIfne1F11VDaFrvODTcg==t7fkU4TSrkUw5VVA'
//     }
//     })
// .then(response => response.json())
// .then(data => {
// console.log(data);
// console.log(data.historical_population[0].population);
// });