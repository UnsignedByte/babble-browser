function snakeToCamel(s) {
  return s.replace(/_([a-z])/g, (_, c) => c.toUpperCase())
}

function camelToSnake(s) {
  return s.replace(/[A-Z]/, c => `_${c.toLowerCase()}`)
}

function snakeToCaps(s) {
  return s.toUpperCase().replaceAll("_", " ")
}

// Source - https://stackoverflow.com/a/61261248
// Posted by Shlang
// Retrieved 2026-12-20, License - CC BY-SA 4.0

function peekable(iterator) {
  let state = iterator.next();

  const _i = (function* (initial) {
    while (!state.done) {
      const current = state.value;
      state = iterator.next();
      const arg = yield current;
    }
    return state.value;
  })()

  _i.peek = () => state;
  return _i;
}
