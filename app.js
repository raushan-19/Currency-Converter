const { createElement } = require("react");

const BASE_URL =  "https://api.freecurrencyapi.com/v1/latest?apikey=fca_live_8TVsa2GYj1MfhjNwM1GDkr9uU6aXUKlHj2Jyrl0V";

const dropdowns = document.querySelectorAll(".dropdown select");

for(let select of dropdowns){
    for(let currCode in countryList){
        let newOption = createElement("option");
        newOption.innerText = currCode;
        newOption.value = currCode;
        if (select.name === "from" && currCode === "USD"){
            newOption.selected = "selected";
        } else if (select.name === "to" && currCode === "INR"){
            newOption.selected = "selected";
        }
        select.append(newOption);
    }
}

const updateFlag = () => {
    
}