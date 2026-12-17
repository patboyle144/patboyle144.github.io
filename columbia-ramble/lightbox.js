(function () {
  var links = Array.prototype.slice.call(document.querySelectorAll("a.lb"));
  if (!links.length) return;
  var box, img, cap, idx = 0;
  function show(i) {
    idx = (i + links.length) % links.length;
    img.src = links[idx].href;
    cap.textContent = links[idx].dataset.caption || "";
  }
  function close() { box.remove(); box = null; document.removeEventListener("keydown", onKey); }
  function onKey(e) {
    if (e.key === "Escape") close();
    else if (e.key === "ArrowRight") show(idx + 1);
    else if (e.key === "ArrowLeft") show(idx - 1);
  }
  function open(i) {
    box = document.createElement("div");
    box.className = "lightbox";
    box.innerHTML = '<button class="close" aria-label="Close">×</button><button class="prev" aria-label="Previous">‹</button><img alt=""><p></p><button class="next" aria-label="Next">›</button>';
    img = box.querySelector("img");
    cap = box.querySelector("p");
    box.querySelector(".close").onclick = close;
    box.querySelector(".prev").onclick = function (e) { e.stopPropagation(); show(idx - 1); };
    box.querySelector(".next").onclick = function (e) { e.stopPropagation(); show(idx + 1); };
    box.onclick = function (e) { if (e.target === box) close(); };
    document.body.appendChild(box);
    document.addEventListener("keydown", onKey);
    show(i);
  }
  links.forEach(function (a, i) {
    a.addEventListener("click", function (e) { e.preventDefault(); open(i); });
  });
})();
