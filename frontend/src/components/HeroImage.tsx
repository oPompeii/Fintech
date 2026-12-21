import photo from '../assets/hero-mini-fintech.jpg';
import './HeroImage.css';

// Coordinates measured on the 612x343 version of the photo
const TOUCH = [245, 113] as const;
const NODES = [
  [265, 120],
  [304, 76],
  [358, 91],
  [367, 148],
  [405, 128],
  [389, 208],
  [414, 219],
  [453, 217],
  [291, 182],
  [243, 184],
  [227, 234],
  [183, 204],
  [99, 183],
  [101, 115],
] as const;

type Point = readonly [number, number];

const hexagon = ([x, y]: Point, r = 19) =>
  [
    [1, 0],
    [0.5, 0.87],
    [-0.5, 0.87],
    [-1, 0],
    [-0.5, -0.87],
    [0.5, -0.87],
  ]
    .map(([dx, dy]) => `${x + dx * r},${y + dy * r}`)
    .join(' ');

const route = ([x, y]: Point) => {
  const [tx, ty] = TOUCH;
  const middle = (tx + x) / 2;
  return `M${tx} ${ty} L${middle} ${ty} L${middle} ${y} L${x} ${y}`;
};

export default function HeroImage() {
  return (
    <svg
      className="hero-image"
      viewBox="0 0 612 343"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Mãos usando um celular, cercadas por ícones de finanças"
    >
      <image href={photo} width="612" height="343" preserveAspectRatio="xMidYMid slice" />
      <g aria-hidden="true">
        {NODES.slice(1).map((node, i) => (
          <g key={node.join()}>
            <path className="hero-trail" d={route(node)} />
            <path
              className="hero-pulse"
              d={route(node)}
              pathLength={100}
              style={{ animationDelay: `${i * 0.27}s` }}
            />
          </g>
        ))}
        {NODES.map((node, i) => (
          <polygon
            key={node.join()}
            className="hero-node"
            points={hexagon(node)}
            style={{ animationDelay: `${i * 0.3}s` }}
          />
        ))}
        {[0, 1, 2].map((i) => (
          <circle
            key={i}
            className="hero-ring"
            cx={TOUCH[0]}
            cy={TOUCH[1]}
            r="10"
            style={{ animationDelay: `${i * 0.8}s` }}
          />
        ))}
        <circle cx={TOUCH[0]} cy={TOUCH[1]} r="4" fill="#F5E4C4" />
      </g>
    </svg>
  );
}
