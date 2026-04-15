
function zad1() {
    let wynik = "";
    for (let i = 1; i <= 10; i++) wynik += i + " ";
    document.getElementById("out1").innerText = wynik;
}
function zad2() {
    let wynik = "";
    for (let i = 10; i >= 1; i--) wynik += i + " ";
    document.getElementById("out2").innerText = wynik;
}
function zad3() {
    let suma = 0;
    for (let i = 1; i <= 10; i++) suma += i;
    document.getElementById("out3").innerText = suma;
}
function zad4() {
    let wynik = "";
    for (let i = 2; i <= 20; i += 2) wynik += i + " ";
    document.getElementById("out4").innerText = wynik;
}
function zad5() {
    let x = Number(prompt("Ile miesięcy?"));
    let y = Number(prompt("Ile odkładasz miesięcznie?"));
    let suma = 0;
    for (let i = 0; i < x; i++) {
        suma = (suma + y) * 1.08;
    }
    document.getElementById("out5").innerText = suma.toFixed(2) + " zł";
}
function zad7() {
    let n = 100;
    let a1 = 5;
    let r = 10;
    let suma = (n / 2) * (2 * a1 + (n - 1) * r);
    document.getElementById("out7").innerText = suma;
}
function zad8() {
    let suma = 0;
    for (let i = 10; i > 0; i--) suma += i * i;
    document.getElementById("out8").innerText = suma;
}
function zad9() {
    let x = Number(prompt("Podaj podstawę (X):"));
    let y = Number(prompt("Podaj liczbę rzędów (Y):"));
    let z = Number(prompt("O ile krótszy rząd (Z):"));
    let suma = 0;
    for (let i = 0; i < y; i++) {
        let rzad = x - i * z;
        if (rzad > 0) suma += rzad;
    }
    document.getElementById("out9").innerText = suma;
}

function zad10() {
    let cegly = Number(prompt("Ilość cegieł:"));
    let waga = Number(prompt("Waga jednej cegły (kg):"));
    let wynik = cegly * waga;
    document.getElementById("out10").innerText = wynik + " kg";
}

function zad11() {
    let a = Number(prompt("Liczba 1:"));
    let b = Number(prompt("Liczba 2:"));
    let op = prompt("Operacja (+, -, *, /):");
    let wynik;
    if (op === "+") wynik = a + b;
    else if (op === "-") wynik = a - b;
    else if (op === "*") wynik = a * b;
    else if (op === "/") wynik = b !== 0 ? a / b : "Dzielenie przez 0!";
    else wynik = "Błędna operacja";
    document.getElementById("out11").innerText = wynik;
}

function zad12() {
    let n = Number(prompt("Ile elementów?"));
    let x = Number(prompt("Pierwszy element:"));
    let y = Number(prompt("Różnica:"));
    let wynik = "";
    for (let i = 0; i < n; i++) {
        wynik += (x + i * y) + " ";
    }
    document.getElementById("out12").innerText = wynik;
}

function zad13() {
    let suma = 1;
    while (suma !== 0) {
        let a = Number(prompt("Podaj pierwszą liczbę:"));
        let b = Number(prompt("Podaj drugą liczbę:"));
        suma = a + b;
        alert("Suma: " + suma);
    }
    document.getElementById("out13").innerText = "Zakończono (suma = 0)";
}
function zad14() {
    let n = Number(prompt("Podaj liczbę:"));
    let silnia = 1;
    for (let i = 1; i <= n; i++) silnia *= i;
    document.getElementById("out14").innerText = silnia;
}

function zad15() {
    let n = Number(prompt("Ile liczb?"));
    let start = Number(prompt("Pierwsza liczba:"));
    let wynik = start + " ";
    for (let i = 1; i < n; i++) {
        start = start * start;
        wynik += start + " ";
    }
   document.getElementById("out15").innerText = wynik;
}
function zad16() {
    let suma = 0;
    let wynik = "";

    for (let i = 0; i < 10; i++) {
        let los = Math.floor(Math.random() * 51) + 50;
        suma += los;
        wynik += los + " ";
    }

    let srednia = suma / 10;
    document.getElementById("out16").innerText =
        "Liczby: " + wynik + " | Suma: " + suma + " | Średnia: " + srednia;
}