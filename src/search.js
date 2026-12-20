const grid = document.querySelector("#search-results")

const LOAD_AMOUNT = 100

class SearchResults {
  constructor(table, card_template) {
    this.watch = document.querySelector("#scroll-watcher")
    this.query = document.querySelector("#search")
    this.query_results = document.querySelector("#search-results")
    this.table = table
    this.card_template = card_template
    this.show_hidden = document.getElementById("show-hidden")

    this.observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) this.loadContents()
      },
      { rootMargin: "400px" }
    )

    this.query.addEventListener("input", () => this.updateQuery())
    this.show_hidden.addEventListener("mouseup", () => this.updateQuery())

    this.updateQuery();
  }

  updateQuery() {
    console.log("query update")
    this.query_iter = this.table
      .search(this.query.value)
      .filter(unit => 
        this.show_hidden.classList.contains("pressed") ? true : (unit.allowed && unit.word.length >= 3)
      )

    this.query_results.replaceChildren(this.buildBatch(LOAD_AMOUNT))

    this.reobserve()
  }

  reobserve() {
    this.observer.unobserve(this.watch)
    this.observer.observe(this.watch)
  }

  buildCard(unit) {
    let card = document.importNode(this.card_template.content, true).firstElementChild;

    let name = card.querySelector(".title .name")
    name.innerText = unit.word.toUpperCase()
    name.classList.add(unit.kindClass())

    let pills = card.querySelector(".title .pills")
    pills.insertAdjacentHTML("beforeend", `<div>${unit.kindClass()}</div>`)

    if (!unit.allowed) {
      pills.insertAdjacentHTML("beforeend", `<div>blacklisted</div>`)
      name.classList.add("strikeout")
    }

    if (unit.word.length < 3) {
      pills.insertAdjacentHTML("beforeend", `<div>too short</div>`)
      name.classList.add("strikeout")
    }

    card.querySelector(".points .scrabble").innerText += unit.scrabble
    card.querySelector(".points .budget").innerText += unit.budget

    let stats = card.querySelector(".stats")
    for (const [stat, value] of unit.stats) {
      stats.insertAdjacentHTML(
        "beforeend", `<div>${snakeToCaps(stat)}: ${value}</div>`
      )
    }

    for (const [stat, value] of unit.add_mod) {
      stats.insertAdjacentHTML(
        "beforeend", `<div>${snakeToCaps(stat)}: +${value}</div>`
      )
    }

    for (const [stat, value] of unit.mult_mod) {
      stats.insertAdjacentHTML(
        "beforeend", `<div>${snakeToCaps(stat)}: x${value}</div>`
      )
    }

    return card
  }

  buildBatch(count) {
    const batch = document.createDocumentFragment();

    for (let i = 0; i < count; i++) {
      const next = this.query_iter.next()

      if (next.done) return batch;

      batch.appendChild(this.buildCard(next.value))
    }

    return batch
  }

  loadContents() {
    this.query_results.appendChild(this.buildBatch(LOAD_AMOUNT))

    // Re-observe incase we need to immediately load more
    this.reobserve()
  }
}

async function main() {

  const table = await loadTable();

  const card_template = await loadTemplate("./fragments/card.html")

  document.querySelectorAll('.button-toggle').forEach(
    b => b.addEventListener('mouseup', (e) => {
      console.log("toggle")
      return e.target.closest('button').classList.toggle('pressed')
    }
  ))

  let searchRes = new SearchResults(table, card_template);
}

main()


