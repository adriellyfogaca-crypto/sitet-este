let button = document.getElementById('no');
let height = window.innerHeight - 50;
let width = window.innerWidth - 50;

button.addEventListener('mouseover, function () {
    button.style.position = 'absolut';
    button.style,top = Math.random() * height + "px";
    button.style.left = Math.rondom() * width +"px";
})