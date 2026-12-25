(function () {
  function activate(btn) {
    var wrap = btn.closest(".yt-facade");
    if (!wrap) return;
    var id = wrap.getAttribute("data-video-id");
    if (!id) return;
    var label = btn.getAttribute("aria-label") || "";
    var title = label.replace(/^Play video:\s*/, "") || "YouTube video";
    var iframe = document.createElement("iframe");
    iframe.src = "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1";
    iframe.title = title;
    iframe.setAttribute(
      "allow",
      "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
    );
    iframe.setAttribute("allowfullscreen", "");
    iframe.style.cssText =
      "position:absolute;top:0;left:0;width:100%;height:100%;border:0;";
    wrap.replaceChildren(iframe);
  }

  document.addEventListener("click", function (event) {
    var btn = event.target.closest(".yt-facade-btn");
    if (btn) activate(btn);
  });
})();
