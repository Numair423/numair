function showFact() {
    document.getElementById("fact").textContent =
        "# DA GOAT";
}
function backgroundColor(){ 
    document.body.style.backgroundColor = "purple";
}

function sayhello() {
    let name = document.getElementById("username").value;
    alert("# i have farms")         
}
function change_background() {
    document.body.style.backgroundImage = "url('https://media.tenor.com/sWsqhP50KdQAAAAC/rgb-rainbow.gif')";
}

count = 0

function counter() {
    count = count + 1
    document.getElementById("cookie").textContent =
        count;
}