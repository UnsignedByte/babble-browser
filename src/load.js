async function loadTemplate(url) {
  let tpl = document.createElement("template");
  tpl.innerHTML = await fetch(url).then(r => r.text())
  return tpl;
}

async function loadTable() {
  const {defs} = await fetch("./assets/definitions.json").then(r => r.json())
  const {units, defaults: default_units} = await fetch("./assets/units.json").then(r => r.json())
  const blacklist = await fetch("./assets/blacklist.txt")
    .then(r => r.text())
    .then(t => 
      t.split("\n")
        .map(e => e.trim().toLowerCase())
    )

  let table = new Table(defs, units, default_units, blacklist)

  const card = new DOMParser().parseFromString(await fetch("./fragments/card.html").then(r => r.text()), "text/html")


  return table
}
