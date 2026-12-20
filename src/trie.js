class Trie {
  constructor() {
    this.children = new Array(26)

    this.data = undefined
  }

  static wordToPrefixSuffix(word) {
    console.assert(word.length >= 1, `Expected at least one char in word`)

    const a_code = "a".charCodeAt(0);
    const z_code = "z".charCodeAt(0);

    const pre_code = word.charCodeAt(0);
    const suffix = word.substring(1);

    console.assert(a_code <= pre_code && pre_code <= z_code, `Expected lowercase letter, got ${word.charAt(0)}`)

    return [pre_code - a_code, suffix]
  }

  getSubTrie(prefix) {
    if (prefix.length === 0) return this;

    const [idx, suffix] = Trie.wordToPrefixSuffix(prefix);

    if (this.children[idx] === undefined) return undefined;

    return this.children[idx].getSubTrie(suffix);
  }

  insert(word, data) {
    if (word.length === 0) {
      this.data = data;
      return;
    }

    const pre_chr = word.charAt(0)

    const [idx, suffix] = Trie.wordToPrefixSuffix(word)

    if (this.children[idx] === undefined) {
      this.children[idx] = new Trie()
    }

    this.children[idx].insert(suffix, data)
  }

  has(word) {
    return this.getSubTrie(word)?.data !== undefined
  }

  get(word) {
    return this.getSubTrie(word)?.data
  }

  // Enumerate all the words in a trie with an optional comparator function.
  // By default, words are returned in Inorder traversal (alphabetical)
  // cmp(a, b) should return true if two words should be swapped (b coming before a)
  * enumerate(cmp = (a, b) => false) {
    if (this.data !== undefined) yield this.data;

    let sub_tries = []

    for (const [i, sub_trie] of this.children.entries()) {
      if (sub_trie === undefined) continue;

      yield *sub_trie.enumerate()
    }
  }

  * search(prefix) {
    const res = this.getSubTrie(prefix);

    if (res === undefined) return;

    yield *res.enumerate()
  }
}
