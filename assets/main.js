(() => {
  const clockEl = document.getElementById("clock");
  if (clockEl) {
    const tick = () => {
      const now = new Date();
      clockEl.textContent = [now.getHours(), now.getMinutes(), now.getSeconds()]
        .map((value) => String(value).padStart(2, "0"))
        .join(":");
    };
    tick();
    window.setInterval(tick, 1000);
  }

  const ask = document.getElementById("ask");
  if (!ask) return;

  const question = document.getElementById("question");
  const choices = document.getElementById("choices");
  const reply = document.getElementById("reply");
  const response = document.getElementById("response");
  const answers = {
    alone: "好。那它只会叫你的名字。",
    "not-alone": "那就别出声。你旁边那位，未必也想让你看到这里。",
  };
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  choices.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-answer]");
    if (!button) return;
    const text = answers[button.dataset.answer];
    if (!text) return;

    question.hidden = true;
    choices.hidden = true;
    reply.hidden = false;
    response.textContent = "";

    if (reduce) {
      response.textContent = text;
      reply.classList.add("in");
      return;
    }

    response.classList.add("typing");
    let index = 0;
    const step = () => {
      response.textContent = text.slice(0, ++index);
      if (index < text.length) {
        window.setTimeout(step, 52);
      } else {
        response.classList.remove("typing");
        reply.classList.add("in");
      }
    };
    window.setTimeout(step, 280);
  });

  console.log("%c站点 07", "color:#b23a2e;font-weight:600;letter-spacing:.18em");
  console.log("有些字没有宽度。零宽空格=0，零宽非连接符=1，每八位一组（UTF-8）。");
})();
