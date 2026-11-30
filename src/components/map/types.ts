export interface MapPoint {
  slug: string;
  name: string;
  type: string;
  typeLabel: string;
  statusLabel: string;
  href: string;
  coords: [number, number];
  approx: boolean;
}
