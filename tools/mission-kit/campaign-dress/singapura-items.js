/* Singapura (shared by Melaka m1 and Treasurer's Gate), planned in quarters (Iylia, 2026-12-04).
   [kind, tx, ty, frame, 'x'] = placed exactly. Written for the 96x72 city; scaled for other sizes. */
[
  // the market square (2026-12-06): a row of stalls along the back, a row facing them by the street, a well in the middle
  ["stall", 57.5, 11.9, 0, "x"], ["stall", 60.5, 11.9, 1, "x"], ["stall", 63.5, 11.9, 0, "x"], ["stall", 66.5, 11.9, 1, "x"],
  ["stall", 57.5, 14.6, 1, "x"], ["stall", 60.5, 14.6, 0, "x"], ["stall", 66.5, 14.6, 1, "x"],
  ["well", 63.5, 13.5, 0, "x"],
  ["spice", 59, 13.2, 0, "x"], ["jars", 67.6, 13.2, 0, "x"], ["crates", 61.9, 13.2, 0, "x"], ["cart", 65.4, 13.3, 0, "x"],
  // goods on the quay by the port
  ["crates", 64.6, 20.7, 0, "x"], ["jars", 65.3, 21.6, 0, "x"], ["crates", 63.7, 21.6, 0, "x"],
  // the soldiers' yard by the barracks
  ["arrows", 44.7, 27.3, 0, "x"], ["drum", 40.4, 27.3, 0, "x"],
  // two timber jetties out from the west quay, with sampans tied alongside
  ["jetty", 66, 23.4, 3, "x"], ["jetty", 66, 28.4, 4, "x"],
  ["sampan", 67.6, 24.9, 0, "x"], ["sampan", 69.2, 29.9, 1, "x"], ["sampan", 70.4, 22.6, 0, "x"]
].map(i => W === 96 ? i : [i[0], i[1] * W / 96, i[2] * H / 72].concat(i.slice(3)))
