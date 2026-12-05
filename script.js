const cfg = window.portfolio;
const g = document.querySelector("#gallery");
const d = document.querySelector("#player");
const m = document.querySelector("#media");

const css = document.createElement("style");
css.textContent = `
#gallery {
  display: grid;
  grid-template-columns: repeat(3,minmax(0,1fr));
  gap: 20px;
}
#gallery article { min-width: 0; }
.preview {
  position: relative;
  aspect-ratio: 9/16;
  overflow: hidden;
  border: 1px solid #a855f7;
  border-radius: 14px;
  box-shadow: 0 0 18px #a855f733;
}
.preview iframe {
  width: 100%;
  height: 100%;
  border: 0;
  pointer-events: none;
}
.preview button {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  background: transparent;
  border: 0;
  cursor: pointer;
}
#media iframe {
  width: min(420px,80vw,42vh);
  aspect-ratio: 9/16;
  height: auto;
  border: 0;
}
@media(max-width:700px) {
  #gallery {
    grid-template-columns: repeat(2,minmax(0,1fr));
  }
}
`;
document.head.append(css);

function player(p, preview) {
  const v = document.createElement("iframe");
  v.src = "https://www.youtube.com/embed/" + p.id
    + "?autoplay=1&playsinline=1&rel=0"
    + "&mute=" + (preview ? 1 : 0)
    + "&controls=" + (preview ? 0 : 1)
    + "&loop=1&playlist=" + p.id;
  v.allow = "autoplay; encrypted-media; fullscreen; picture-in-picture";
  v.allowFullscreen = true;
  v.title = p.title;
  return v;
}

function render() {
  g.replaceChildren();
  document.querySelector("#empty").hidden = true;
  for (const p of cfg.projects) {
    const card = document.createElement("article");
    const box = document.createElement("div");
    box.className = "preview";
    box.append(player(p, true));

    const button = document.createElement("button");
    button.setAttribute("aria-label", "Expand " + p.title);
    button.onclick = () => {
      g.querySelectorAll("iframe").forEach(v => v.remove());
      m.replaceChildren(player(p, false));
      d.showModal();
    };
    box.append(button);

    const title = document.createElement("h3");
    title.textContent = p.title;

    const link = document.createElement("a");
    link.href = "https://youtube.com/shorts/" + p.id;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "Watch on YouTube";

    card.append(box, title, link);
    g.append(card);
  }
}

document.querySelector("#close").onclick = () => d.close();
d.addEventListener("close", () => {
  m.replaceChildren();
  render();
});

render();
