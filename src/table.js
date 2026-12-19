class Unit {
  constructor(unit, definition) {
    this.word = unit.word
    this.unit = unit

    // Merges unit and definition
    this.definition = undefined
    this.part_of_speech = undefined

    if (definition !== undefined) {
      this.definition = definition.d
      this.part_of_speech = definition.p
      console.assert(definition.w === this.word)
    }
  }

  kindClass() {
    return this.unit.kind.toLowerCase().replaceAll("_", "-")
  }

  
}

class Table {
  constructor(defs, units, default_units) {
    this.default_units = {}
    for (let default_unit of default_units) {
      console.assert(!(default_unit.kind in this.default_units))
      this.default_units[default_unit.kind] = new Unit(default_unit, undefined)
    }

    let def_map = new Map()
    for (let def of defs) {
      console.assert(!def_map.has(def.w), `${def.w} already in map under ${def_map.get(def.w)}`)
      def_map.set(def.w, def)
    }

    this.unit_map = new Map()

    this.trie = new Trie()

    for (let unit of units) {
      console.assert(!this.unit_map.has(unit.word), `${unit.word} already in map under ${this.unit_map.get(unit.word)}`)
      this.unit_map.set(
        unit.word, 
        new Unit(unit, def_map.get(unit.word))
      )

      this.trie.insertWord(unit.word)
    }

    
  }

  * search(prefix) {
    for (const word of this.trie.search(prefix)) {
      yield this.unit_map.get(word)
    }
  }
}
