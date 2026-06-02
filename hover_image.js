let elm = document.querySelectorAll(".elm");

elm.forEach(function (val) {
    let img = val.querySelector("img");

    val.addEventListener("mouseenter", function () {
        img.style.opacity = 1;
    });

    val.addEventListener("mouseleave", function () {
        img.style.opacity = 0;
    });

    val.addEventListener("mousemove", function (e) {
    img.style.left = e.offsetX + "px";
    img.style.top = e.offsetY + "px";
});
});

