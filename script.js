var input1 = document.getElementById("input1");
var input2 = document.getElementById("input2");
var input3 = document.getElementById("input3");
var tableBody = document.getElementById("tableBody");
var a = 5;
function AddPerstonToTable() {
  tableBody.innerHTML += `<tr>
                <td>${input.value}</td>
                <td>${i.value}</td>
                <td>${inp.value}</td>
                <td>${inpu.value}</td>
                <td>${input1.value}</td>
            </tr>`;
  input1.value = "";
  input2.value = "";
  input3.value = "";
}
function ClearTable() {
  tableBody.innerHTML = "";
}
function SortByName() {
  document.getElementById("sorting").innerHTML = "";
}
function SortByAge() {
  document.getElementById("sorting1").innerHTML = "";
}

function SortByLastName() {
  document.getElementById("sorting2").innerHTML = "";
}

function SortByBalance() {
  document.getElementById("sorting3").innerHTML = "";
}

function SortByNomer() {
  document.getElementById("sorting4").innerHTML = "";
}

var PersonNames = ["Ozodbek, Isoq, Sarvar"];
var person2 = PersonNames;
person2[2] = "Binyamin";
console.log(PersonNames);
console.log(person2);
