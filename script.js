function setTitle(newTitle) {
  const title = document.getElementById('page-title');
  title.textContent = newTitle || '';
}


function setDescription(newDescription) {
  const description = document.getElementById('page-description');
  description.textContent = newDescription || '';
}


function setBackgroundColor(color) {
  document.body.style.backgroundColor = color || '';
}


function setFontColor(color) {
  document.body.style.color = color || '';
}


function setTheme(themeName) {
  const body = document.body;
  body.classList.remove('light', 'dark');
  if (themeName) {
    body.classList.add(themeName);
  }
}
