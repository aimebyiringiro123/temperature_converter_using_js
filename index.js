const textbox = document.getElementById("textbox");
const result = document.getElementById("result");
const fahrenheit = document.getElementById("fahrenheit");
const celsius = document.getElementById("celsius");

let temp;


function convert(){
    if(fahrenheit.checked){
        temp = Number(textbox.value);
        temp = temp * 9 / 5 + 32;
        result.textContent = temp.toFixed(2) + " °F";

    }

    else if(celsius.checked){
        temp = Number(textbox.value);
        temp = (temp - 32) * 5 / 9;
        result.textContent = temp.toFixed(2) + " °C";

    }

    else{
        result.textContent = "Please select a conversion type!";
    }

}