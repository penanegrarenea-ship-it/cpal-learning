/* 点选后立刻标对错。正确按钮带 data-ok="1"。 */
(function () {
  document.querySelectorAll(".quiz").forEach(function (quiz) {
    var fb = quiz.querySelector(".fb");
    quiz.querySelectorAll("button").forEach(function (button) {
      button.addEventListener("click", function () {
        quiz.querySelectorAll("button").forEach(function (other) {
          other.classList.remove("right", "wrong");
        });
        if (button.getAttribute("data-ok") === "1") {
          button.classList.add("right");
          if (fb) fb.textContent = quiz.getAttribute("data-ok") || "对。";
        } else {
          button.classList.add("wrong");
          if (fb) fb.textContent = quiz.getAttribute("data-bad") || "不对。再看课文里的依据。";
        }
      });
    });
  });
})();
