class Trie {
  constructor() {
    this.children = new Array(26)

    this.is_word = false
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


  insertWord(word) {
    if (word.length === 0) {
      this.is_word = true;
      return;
    }

    const pre_chr = word.charAt(0)

    const [idx, suffix] = Trie.wordToPrefixSuffix(word)

    if (this.children[idx] === undefined) {
      this.children[idx] = new Trie()
    }

    this.children[idx].insertWord(suffix)
  }

  getWord(word) {
    if (word.length === 0) return this;

    const [idx, suffix] = Trie.wordToPrefixSuffix(word);

    if (this.children[idx] === undefined) return undefined;

    return this.children[idx].getWord(suffix);
  }

  * enumerate() {
    if (this.is_word) yield "";

    for (const [i, sub_trie] of this.children.entries()) {
      if (sub_trie === undefined) continue;

      const chr = String.fromCharCode(i + "a".charCodeAt(0))
      for (const word of sub_trie.enumerate()) {
        yield chr + word;
      }
    }
  }

  * search(prefix) {
    const res = this.getWord(prefix);

    if (res === undefined) return;

    for (const suffix of res.enumerate()) {
      yield prefix + suffix;
    }
  }
}
