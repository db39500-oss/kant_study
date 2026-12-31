// DOM (Document Object Mode)
// HTML 파일을 웹 브라우저가 분석해서 트리구조로 판단하는 것

const title = document.querySelector("#title"); // id : #
const items = document.querySelectorAll(".item"); // class : .

console.log(title.textContent);
console.log(items.length);

items.forEach((ite) => console.log(ite.textContent));

title.textContent = "제목 변경";
items[0].classList.add("active");
items[1].classList.add("active");

console.log(items[1].classList.contains("active"));

const box = document.querySelector("#box");
// box.textContent = "<b>굵게</b>";
box.innerHTML = "<b><u>굵게</u></b>";

// DOM Element 추가
const menu = document.querySelector(".menu");
const li = document.createElement("li");
li.className = "item";
li.textContent = "블로그";
menu.append(li); // 맨 뒤에 추가
items[2].remove(); // 삭제

// <li class="item">블로그</li>
