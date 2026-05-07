function wybierz(obraz) {
    document.getElementById("duzy").src = obraz;
}

function oblicz() {
    let a = document.getElementById("a").value;
    let b = document.getElementById("b").value;
    let obraz = document.getElementById("duzy").src;
    let wynik = document.getElementById("wynik");

    if (obraz.includes("2d.bmp")) {
        wynik.innerHTML = "Pole prostokąta: " + (a * b);
    } else {
        wynik.innerHTML = "Pole trójkąta: " + (0.5 * a * b);
    }
}