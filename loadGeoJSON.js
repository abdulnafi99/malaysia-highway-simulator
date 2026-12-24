import * as THREE from "three";

// Load a locally prepared GeoJSON FeatureCollection (for example roads filtered from OSM).
// Coordinates are [longitude, latitude]. Convert to local meters around a chosen origin.
export async function loadRoadGeoJSON(url, scene, originLonLat, options = {}) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`GeoJSON load failed: ${response.status}`);
  const data = await response.json();
  const width = options.roadWidth ?? 7;
  const material = new THREE.MeshStandardMaterial({ color: 0x343b3c, roughness: 1 });
  const group = new THREE.Group();
  for (const feature of data.features ?? []) {
    const lines = feature.geometry?.type === "LineString" ? [feature.geometry.coordinates]
      : feature.geometry?.type === "MultiLineString" ? feature.geometry.coordinates : [];
    for (const line of lines) {
      const points = line.map(([lon, lat]) => projectLonLat(lon, lat, originLonLat));
      if (points.length < 2) continue;
      const curve = new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(p.x, 0, p.z)), false, "centripetal");
      const mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, Math.max(12, points.length * 3), width / 2, 6, false), material);
      group.add(mesh);
    }
  }
  scene.add(group);
  return group;
}
function projectLonLat(lon, lat, [originLon, originLat]) {
  const R = 6378137;
  const x = (lon - originLon) * Math.PI / 180 * R * Math.cos(originLat * Math.PI / 180);
  const z = -(lat - originLat) * Math.PI / 180 * R;
  return { x, z };
}