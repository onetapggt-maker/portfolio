// 1. Стандартные объекты
function showObjects() {
    var s = "JavaScript";
    var n = 12.345;
    var d = new Date();
    var result = "<h3>String</h3>";
    result += "length: " + s.length + "<br>";
    result += "toUpperCase: " + s.toUpperCase() + "<br>";
    result += "toLowerCase: " + s.toLowerCase() + "<br>";
    result += "charAt(0): " + s.charAt(0) + "<br>";
    result += "indexOf('Script'): " + s.indexOf("Script") + "<br>";
    result += "slice(0, 4): " + s.slice(0, 4) + "<br>";
    result += "replace('Java', 'Type'): " + s.replace("Java", "Type");

    result += "<h3>Number</h3>";
    result += "toFixed(2): " + n.toFixed(2) + "<br>";
    result += "toPrecision(4): " + n.toPrecision(4) + "<br>";
    result += "toString: " + n.toString() + "<br>";
    result += "isInteger(12): " + Number.isInteger(12) + "<br>";
    result += "isFinite(12): " + Number.isFinite(12) + "<br>";
    result += "parseFloat('12.5'): " + Number.parseFloat("12.5") + "<br>";
    result += "parseInt('12.5'): " + Number.parseInt("12.5");

    result += "<h3>Math</h3>";
    result += "PI: " + Math.PI + "<br>";
    result += "abs(-5): " + Math.abs(-5) + "<br>";
    result += "sqrt(25): " + Math.sqrt(25) + "<br>";
    result += "pow(2, 3): " + Math.pow(2, 3) + "<br>";
    result += "round(2.6): " + Math.round(2.6) + "<br>";
    result += "floor(2.6): " + Math.floor(2.6) + "<br>";
    result += "ceil(2.1): " + Math.ceil(2.1);

    result += "<h3>Date</h3>";
    result += "getFullYear: " + d.getFullYear() + "<br>";
    result += "getMonth: " + d.getMonth() + "<br>";
    result += "getDate: " + d.getDate() + "<br>";
    result += "getDay: " + d.getDay() + "<br>";
    result += "getHours: " + d.getHours() + "<br>";
    result += "getMinutes: " + d.getMinutes() + "<br>";
    result += "getSeconds: " + d.getSeconds();
    document.getElementById("objects").innerHTML = result;
}

// 2. Передача данных
function copyText() {
    document.getElementById("target").value = document.getElementById("source").value;
}

function calculate() {
    var x = document.getElementById("numberInput").value;
    if (x.trim() == "" || !isFinite(x)) {
        document.getElementById("numberResult").value = "ошибка ввода";
    } else {
        document.getElementById("numberResult").value = x * x;
    }
}

// 3. Массивы
var mas = ["Привет", 25, true, null];
for (var i = 0; i < mas.length; i++) {
    document.getElementById("arrayRow").insertCell().textContent = String(mas[i]);
}

var students = [];
function addStudent() {
    var name = document.getElementById("surname").value;
    var a = Number(document.getElementById("score1").value);
    var b = Number(document.getElementById("score2").value);
    var c = Number(document.getElementById("score3").value);
    students.push([name, a, b, c]);
    students.sort(function(x, y) {
        return x[0].localeCompare(y[0], "ru");
    });

    var table = document.getElementById("studentRows");
    table.innerHTML = "";
    var passed = 0;
    for (var i = 0; i < students.length; i++) {
        var s = students[i];
        var sum = s[1] + s[2] + s[3];
        var percent = sum / 30 * 100;
        var result = "не зачет";
        if (percent >= 60) {
            result = "зачет";
            passed++;
        }
        var row = table.insertRow();
        var values = [s[0], s[1], s[2], s[3], sum, percent.toFixed(1), result];
        for (var k = 0; k < values.length; k++) {
            row.insertCell().textContent = values[k];
        }
    }
    document.getElementById("total").textContent = students.length;
    document.getElementById("passed").textContent = passed;
    document.getElementById("studentForm").reset();
}

// 4. Фрейм
function toggleFrame() {
    var frame = document.getElementById("siteFrame");
    frame.hidden = !frame.hidden;
}
