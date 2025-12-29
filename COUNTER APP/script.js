let dec = document.getElementById("decrement");
let inc = document.getElementById("increment");
let count = document.getElementById("counter-value");
dec.addEventListener("click", function() {
    let value = parseInt(count.innerText);
    value--;
    count.innerText = value;
}
);
inc.addEventListener("click", function() {
    let value = parseInt(count.innerText);
    value++;
    count.innerText = value;
}
);