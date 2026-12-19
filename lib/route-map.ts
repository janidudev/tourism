type Coordinates = readonly [latitude: number, longitude: number];

const destinations: Record<string, Coordinates> = {
  Anuradhapura: [8.335, 80.411],
  Sigiriya: [7.957, 80.76],
  Minneriya: [8.023, 80.878],
  Polonnaruwa: [7.933, 81.0],
  Kandy: [7.296, 80.635],
  "Nuwara Eliya": [6.97, 80.783],
  Ella: [6.873, 81.046],
  Yala: [6.372, 81.518],
  Galle: [6.03417, 80.21639],
  Mirissa: [5.956, 80.46],
  Tangalle: [6.024, 80.794],
};

// Calibrated against the Natural Earth vertices in public/UI/sri-lanka-base-map.svg.
function project([latitude, longitude]: Coordinates) {
  return [
    (138.679051 * longitude - 11031.528582).toFixed(2),
    (1384.140566 - 140 * latitude).toFixed(2),
  ] as const;
}

// Intermediate towns sketch the overland corridor. These are illustrative,
// rather than turn-by-turn routes or a guarantee of a particular road or rail service.
const legs: Record<string, Coordinates[]> = {
  "Kandy|Nuwara Eliya": [
    [7.162, 80.571],
    [7.039, 80.572],
    [6.949, 80.789],
  ],
  "Nuwara Eliya|Ella": [
    [6.944, 80.804],
    [6.91, 80.97],
    [6.829, 80.998],
  ],
  "Ella|Galle": [
    [6.741, 81.104],
    [6.435, 80.828],
    [6.328, 80.851],
    [6.129, 80.617],
    [6.067, 80.498],
  ],
  "Galle|Mirissa": [
    [6.033, 80.263],
    [6.018, 80.337],
    [5.98, 80.437],
  ],
  "Mirissa|Tangalle": [
    [5.974, 80.466],
    [5.98, 80.5],
    [5.98, 80.546],
    [5.986, 80.655],
    [5.981, 80.725],
  ],
  "Galle|Tangalle": [
    [6.033, 80.263],
    [6.018, 80.337],
    [5.98, 80.437],
    [5.98, 80.5],
    [5.98, 80.546],
    [5.986, 80.655],
    [5.981, 80.725],
  ],
  "Sigiriya|Minneriya": [
    [7.995, 80.754],
    [8.037, 80.751],
    [8.035, 80.845],
  ],
  "Minneriya|Ella": [
    [7.907, 81.005],
    [7.777, 81.091],
    [7.331, 80.994],
    [6.993, 81.056],
  ],
  "Ella|Yala": [
    [6.741, 81.104],
    [6.468, 81.121],
    [6.281, 81.287],
    [6.27, 81.394],
  ],
  "Anuradhapura|Sigiriya": [
    [8.29, 80.488],
    [8.126, 80.699],
    [8.037, 80.751],
  ],
  "Sigiriya|Polonnaruwa": [
    [7.995, 80.754],
    [8.037, 80.751],
    [8.035, 80.845],
    [7.981, 80.957],
  ],
};

export function tourMap(stops: string[]) {
  const markers = stops.flatMap((name) => {
    const coordinates = destinations[name];
    return coordinates
      ? [{ name, coordinates, point: project(coordinates) }]
      : [];
  });
  const points = markers.flatMap(({ name, coordinates }, index) => {
    if (index === 0) return [project(coordinates)];
    const previous = markers[index - 1].name;
    const waypoints =
      legs[previous + "|" + name] ??
      [...(legs[name + "|" + previous] ?? [])].reverse();
    return [...waypoints.map(project), project(coordinates)];
  });
  return { markers, path: points.map((point) => point.join(",")).join(" ") };
}
