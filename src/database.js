
const matches = [];

export function saveMatches(newMatches) {
  for (const match of newMatches) {
    const index = matches.findIndex(
      (item) => item.id === match.id
    );

    if (index === -1) {
      matches.push(match);
    } else {
      matches[index] = match;
    }
  }

  return matches.length;
}

export function getMatches() {
  return matches;
}

export function clearMatches() {
  matches.length = 0;
}
