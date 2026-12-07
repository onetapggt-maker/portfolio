// Стандартные объекты
let str = "JavaScript";
let num = 12.345;
let date = new Date();
let examples = [
    ["String", [
        ["length", str.length], ["toUpperCase()", str.toUpperCase()],
        ["toLowerCase()", str.toLowerCase()], ["charAt(0)", str.charAt(0)],
        ["indexOf('Script')", str.indexOf("Script")], ["slice(0, 4)", str.slice(0, 4)],
        ["replace('Java', 'Type')", str.replace("Java", "Type")]
    ]],
    ["Number", [
        ["toFixed(2)", num.toFixed(2)], ["toPrecision(4)", num.toPrecision(4)],
        ["toString()", num.toString()], ["Number.isInteger(12)", Number.isInteger(12)],
        ["Number.isFinite(12)", Number.isFinite(12)], ["Number.parseFloat('12.5')", Number.parseFloat("12.5")],
        ["Number.parseInt('12.5')", Number.parseInt("12.5")]
    ]],
    ["Math", [
        ["PI", Math.PI], ["abs(-5)", Math.abs(-5)], ["sqrt(25)", Math.sqrt(25)],
        ["pow(2, 3)", Math.pow(2, 3)], ["round(2.6)", Math.round(2.6)],
        ["floor(2.6)", Math.floor(2.6)], ["ceil(2.1)", Math.ceil(2.1)]
    ]],
    ["Date", [
        ["getFullYear()", date.getFullYear()], ["getMonth()", date.getMonth()],
        ["getDate()", date.getDate()], ["getDay()", date.getDay()],
        ["getHours()", date.getHours()], ["getMinutes()", date.getMinutes()],
        ["getSeconds()", date.getSeconds()]
    ]]
];
for (let group of examples) {
    let h = document.createElement("h3");
    h.textContent = group[0];
    document.getElementById("objects").appendChild(h);
    for (let example of group[1]) {
        let p = document.createElement("p");
        p.textContent = example[0] + " = " + example[1];
        document.getElementById("objects").appendChild(p);
    }
}

function copyText() {
    document.getElementById("target").value = document.getElementById("source").value;
}

function calculate() {
    let value = document.getElementById("numberInput").value;
    let n = Number(value);
    document.getElementById("numberResult").value =
        value.trim() === "" || !Number.isFinite(n) ? "ошибка ввода" : n * n;
}

// Массив разных типов
let array = ["Строка", 25, true, null, 3.14];
for (let item of array) {
    let cell = document.getElementById("arrayRow").insertCell();
    cell.textContent = String(item);
}

let students = [];
function addStudent() {
    let surname = document.getElementById("surname").value.trim();
    if (!surname) return;
    let a = Number(document.getElementById("score1").value);
    let b = Number(document.getElementById("score2").value);
    let c = Number(document.getElementById("score3").value);
    let sum = a + b + c;
    let percent = sum / 30 * 100;
    students.push({surname, a, b, c, sum, percent});
    students.sort((x, y) => x.surname.localeCompare(y.surname, "ru"));
    let table = document.getElementById("studentRows");
    table.textContent = "";
    let passed = 0;
    for (let student of students) {
        let result = student.percent >= 60 ? "зачет" : "не зачет";
        if (student.percent >= 60) passed++;
        let row = table.insertRow();
        for (let value of [student.surname, student.a, student.b, student.c, student.sum, student.percent.toFixed(1), result]) {
            row.insertCell().textContent = value;
        }
    }
    document.getElementById("total").textContent = students.length;
    document.getElementById("passed").textContent = passed;
    document.getElementById("studentForm").reset();
}

function toggleFrame() {
    let frame = document.getElementById("siteFrame");
    frame.hidden = !frame.hidden;
}
