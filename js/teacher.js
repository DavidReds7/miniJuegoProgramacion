(function () {
  "use strict";

  var bank = window.QUESTION_BANK || [];
  var container = document.getElementById("teacher-content");
  if (!container) return;

  container.innerHTML = "";
  bank.forEach(function (q, i) {
    var div = document.createElement("div");
    div.className = "teacher-item";
    var tag = document.createElement("span");
    tag.className = "tag";
    tag.textContent = q.topic.toUpperCase();
    var strong = document.createElement("strong");
    strong.textContent = i + 1 + ". ";
    var spanQ = document.createElement("span");
    spanQ.textContent = q.question;
    div.appendChild(tag);
    div.appendChild(strong);
    div.appendChild(spanQ);
    var ans = document.createElement("div");
    ans.className = "teacher-answer";
    ans.textContent =
      "Correcta: " +
      String.fromCharCode(65 + q.correctIndex) +
      ") " +
      q.options[q.correctIndex];
    div.appendChild(ans);
    container.appendChild(div);
  });
})();
