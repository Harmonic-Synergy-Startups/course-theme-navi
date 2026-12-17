// プロンプトのコピーと、AIを開くボタン（ページ内の <textarea id="prompt"> の中身を使う）
(function () {
  function toast(msg) {
    var t = document.getElementById("toast");
    if (!t) return;
    t.textContent = msg; t.classList.add("show");
    clearTimeout(toast._t); toast._t = setTimeout(function () { t.classList.remove("show"); }, 2600);
  }
  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.top = "-1000px";
    document.body.appendChild(ta); ta.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }
  function copyPrompt(okMsg) {
    var el = document.getElementById("prompt");
    if (!el) return;
    var text = el.value;
    var done = function () { toast(okMsg || "コピーしました。AIのチャット欄に貼り付けてください"); };
    var fail = function () {
      if (fallbackCopy(text)) { done(); return; }
      var d = el.closest("details"); if (d) d.open = true;
      el.focus(); el.select();
      toast("自動でコピーできませんでした。下の欄を全部選んでコピーしてください");
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done, fail);
    } else { fail(); }
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-copy]");
    if (b) { e.preventDefault(); copyPrompt(); return; }
    var a = e.target.closest("[data-copy-open]");
    if (a) { copyPrompt("コピーしました。開いたAIのチャット欄に貼り付けて、送信してください"); } // リンクはそのまま新しいタブで開く
  });
})();
