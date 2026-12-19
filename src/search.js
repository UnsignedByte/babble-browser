const grid = document.querySelector("#search-results")

const LOAD_AMOUNT = 100

class SearchResults {
  constructor(table, card_template) {
    this.watch = document.querySelector("#scroll-watcher")
    this.query = document.querySelector("#search")
    this.query_results = document.querySelector("#search-results")
    this.table = table
    this.card_template = card_template

    this.observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) this.loadContents()
      },
      { rootMargin: "400px" }
    )

    this.observer.observe(this.watch)

    this.query_iter = this.table.search("")

    this.query.addEventListener("input", () => {
      this.query_results.innerHTML = ''
      this.query_iter = this.table.search(this.query.value)

      this.observer.unobserve(this.watch)
      this.observer.observe(this.watch)
    })
  }

  buildCard(unit) {
    let card = document.importNode(this.card_template.content, true).firstElementChild;

    let name = card.querySelector(".unit-name")
    name.innerText = unit.word.toUpperCase()
    name.classList.add(unit.kindClass())

    card.innerHTML += (
      "<pre>" + JSON.stringify(unit.unit, null, 2) + "<pre/>"
    )

    return card
  }

  loadContents() {
    for (let i = 0; i < LOAD_AMOUNT; i++) {
      const next = this.query_iter.next()

      if (next.done) return;
    
      this.query_results.appendChild(this.buildCard(next.value))
    }

    // Re-observe incase we need to immediately load more
    this.observer.unobserve(this.watch)
    this.observer.observe(this.watch)
  }
}

async function main() {

  const table = await loadTable();

  const card_template = await loadTemplate("./fragments/card.html")

  let searchRes = new SearchResults(table, card_template);
}

main()


