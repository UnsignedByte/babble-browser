function snakeToCamel(s) {
  return s.replace(/_([a-z])/g, (_, c) => c.toUpperCase())
}

function camelToSnake(s) {
  return s.replace(/[A-Z]/, c => `_${c.toLowerCase()}`)
}

function snakeToCaps(s) {
  return s.toUpperCase().replaceAll("_", " ")
}
