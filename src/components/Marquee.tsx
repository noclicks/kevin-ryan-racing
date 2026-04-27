'use client';

const items = [
  'Glass Slippers — Breeders\' Cup Turf Sprint',
  'The Grey Gatsby — Prix du Jockey Club',
  'Hello Youmzain — Diamond Jubilee Stakes',
  'Emaraaty Ana — Sprint Cup',
  '1,900+ Winners',
  'Hambleton Lodge, North Yorkshire',
  'Est. 1998',
  'Group 1 Excellence',
];

export default function Marquee() {
  // Double the items for seamless loop
  const doubled = [...items, ...items];

  return (
    <div className="marquee">
      <div className="marquee__inner">
        {doubled.map((item, i) => (
          <div key={i} className="marquee__item">
            <span className="marquee__dot" />
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}
