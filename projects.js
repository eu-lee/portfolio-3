const article = document.querySelector("article");

async function loadProject() {
  const name = location.hash.slice(1);

  if (!/^[a-z0-9_-]+$/i.test(name || "")) {
    article.textContent = "Project not found.";
    return;
  }

  const response = await fetch(`./projects/${name}.md`);
  
  if (!response.ok) {
    article.textContent = "Project not found.";
    return;
  }

  marked.use(markedKatex({ throwOnError: false }));
  article.innerHTML = marked.parse(await response.text());
  window.hljs?.highlightAll();
  const title = article.querySelector("h1");
  if (title){
    document.title = `${title.textContent} | Eugene Lee`;
  } 
}

loadProject().catch(error => {
  article.textContent = "Couldn't load this project.";
  console.error(error);
});

window.addEventListener("hashchange", () => location.reload());
