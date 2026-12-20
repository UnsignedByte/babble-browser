const STATS = [
  // Common stats
  "range",
  "health",
  // Tower only stats
  "damage",
  "armor",
  "attackInterval",
  // Harvester only stats
  "harvestAmount",
  "harvestInterval",
  "harvestTypes",
  "harvestRange",
  "harvestResources",
]

// Custom mapping functions between stats and actual useful values
function mapStat(stat, value) {
  const overrides = {
    "attackInterval": v => ["attack_speed", 1 + 1 / v],
    "toughness": v => ["health", v], // Game uses toughness for health modifier
  }

  if (stat in overrides) {
    return overrides[stat](value)
  }

  return [camelToSnake(stat), value]
}

class Unit {
  constructor(unit, definition) {
    this.word = unit.word
    this.kind = unit.kind
    this.budget = unit.budget
    this.scrabble = unit.scrabble

    this.stats = new Map()

    for (const stat of STATS) {
      if (stat in unit) {
        this.stats.set(...mapStat(stat, unit[stat]))
      }
    }

    if ("specials" in unit) {
      for (const {name, value} of unit.specials) {
        this.stats.set(name, value)
      }
    }

    this.add_mod = new Map()
    this.mult_mod = new Map()
    if ("deltas" in unit) {
      for (let {stat, op, value} of unit.deltas) {
        [stat, value] = mapStat(stat, value)

        switch (op) {
          case "grant":
          case "add":
            this.add_mod.set(stat, this.add_mod.getOrInsert(stat, 0) + value)
            break;
          case "mult":
            this.mult_mod.set(stat, this.mult_mod.getOrInsert(stat, 1) * value)
            break;
          default:
            console.error(`Unknown modifier op ${op}`)
        }
      }
    }

    // Merges unit and definition
    this.definition = undefined
    this.part_of_speech = undefined

    if (definition !== undefined) {
      this.definition = definition.d
      this.part_of_speech = definition.p
      console.assert(definition.w === this.word)
    }

    this.allowed = true
  }

  kindClass() {
    return this.kind.toLowerCase().replaceAll("_", "-")
  }
}

class Table {
  constructor(defs, units, default_units, blacklist) {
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

    for (const word of blacklist) {
      if (this.unit_map.has(word)) {
        this.unit_map.get(word).allowed = false
      }
    }
    
  }

  * search(prefix) {
    for (const word of this.trie.search(prefix)) {
      yield this.unit_map.get(word)
    }
  }
}
