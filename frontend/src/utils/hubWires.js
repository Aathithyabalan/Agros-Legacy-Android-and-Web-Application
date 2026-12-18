// The lines from the picture to the cards of "Complete preparation" (PreparationSection.jsx), worked out from where the
// boxes are. Boxes are { l, t, r, b }; each wire is an SVG path and the point where it ends.

export function hubWires(photo, cards) {
  if (!cards.length) return [];
  const centre = (photo.l + photo.r) / 2;

  // Cards left and right of the photo: a curve from the photo's side to each card's inner edge
  if (cards.some((c) => c.t < photo.b - 10 && c.b > photo.t + 10)) {
    return cards.map((c) => {
      const y = (c.t + c.b) / 2;
      const left = c.r <= photo.l;
      const x0 = left ? photo.l : photo.r;
      const x1 = left ? c.r : c.l;
      const y0 = Math.min(Math.max(y, photo.t + 48), photo.b - 48);
      const k = (x1 - x0) / 2;
      return { d: `M${x0} ${y0}C${x0 + k} ${y0} ${x1 - k} ${y} ${x1} ${y}`, x: x1, y };
    });
  }

  // Photo on top: one trunk runs down, between the two columns or along the left, with a branch to each card
  const lefts = [...new Set(cards.map((c) => c.l))].sort((a, b) => a - b);
  const trunk = lefts.length > 1
    ? (Math.max(...cards.filter((c) => c.l === lefts[0]).map((c) => c.r)) + lefts[1]) / 2
    : lefts[0] - 22;
  return cards.map((c) => {
    const y = c.t + 46;
    const right = c.l > trunk;
    const x1 = right ? c.l : c.r;
    const s = right ? 1 : -1;
    const y0 = photo.b;
    const ym = photo.b + 30;
    return { d: `M${centre} ${y0}C${centre} ${ym} ${trunk} ${y0} ${trunk} ${ym}L${trunk} ${y - 14}Q${trunk} ${y} ${trunk + 14 * s} ${y}L${x1} ${y}`, x: x1, y };
  });
}
