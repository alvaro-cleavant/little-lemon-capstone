// Course-provided mock API, adapted to ES module exports.
// Source: https://raw.githubusercontent.com/courseraap/capstone/main/api.js
function seededRandom(seed) {
  const m = 2 ** 35 - 31;
  const a = 185852;
  let s = seed % m;
  return function () {
    s = (s * a) % m;
    return s / m;
  };
}

export function fetchAPI(date) {
  const result = [];
  const random = seededRandom(date.getDate());
  for (let hour = 17; hour <= 23; hour++) {
    if (random() < 0.5) result.push(hour + ":00");
    if (random() < 0.5) result.push(hour + ":30");
  }
  return result;
}

// The exercise API does not actually store reservations or contact a server.
export function submitAPI(formData) {
  return true;
}
