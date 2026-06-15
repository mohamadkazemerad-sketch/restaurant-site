let cart = [];
let total = 0;

function add(name, price){

    cart.push({name, price});
    total += price;

    render();
}

function render(){

    document.getElementById("total").innerText = total;

    document.getElementById("items").innerHTML =
        cart.map(i => "• " + i.name + " - $" + i.price).join("<br>");
}

function send(){

    let name = document.getElementById("name").value;
    let phone = document.getElementById("phone").value;

    if(!name || !phone){
        alert("اطلاعات کامل نیست");
        return;
    }

    let message =
`🍔 سفارش جدید:
نام: ${name}
شماره: ${phone}
غذاها:
${cart.map(i=>i.name).join(", ")}
جمع کل: $${total}`;

    let url = "https://t.me/USERNAME?text=" + encodeURIComponent(message);

    window.open(url, "_blank");
}