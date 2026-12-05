
let cpu = document.getElementById("cpu");
let gpu = document.getElementById("gpu");
let ram = document.getElementById("ram");
let disk = document.getElementById("disk");

let button = document.getElementById("calculate");
let total = document.getElementById("total");

button.addEventListener("click", function() {

    let price = Number(cpu.value) + Number(gpu.value) +
                Number(ram.value) + Number(disk.value);

    total.textContent = price + " €";

});
