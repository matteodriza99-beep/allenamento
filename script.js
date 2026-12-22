const oggi = new Date().toDateString();
for (const box of document.querySelectorAll("input")) {
  box.checked = localStorage.getItem(box.id) === oggi;
  box.onchange = () => localStorage.setItem(box.id, box.checked ? oggi : "");
}
