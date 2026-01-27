function parseLinks(content) {
  const regex = /\[\[([^\]]+)\]\]/g;
  const matches = [...content.matchAll(regex)];
  return matches.map(m => m[1].trim());
}

module.exports = { parseLinks };

