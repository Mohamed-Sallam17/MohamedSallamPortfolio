import { cups } from "@/lib/theme";
/** An invented cup shop, drawn in code so it stays sharp. Same markup for every stage. */
const Cup = ({ a, b }: { a: string; b: string }) => (
  <svg className="cup" viewBox="0 0 100 92" aria-hidden="true">
    <ellipse cx="50" cy="85" rx="33" ry="6" fill="#17130a" opacity=".16" />
    <path d="M10 12C12 48 26 76 36 82Q50 87 64 82C74 76 88 48 90 12Z" style={{ fill: a }} />
    <path d="M13.5 34C16 46 20 56 25 64Q50 73 75 64C80 56 84 46 86.500 34Q50 45 13.500 34Z" style={{ fill: b }} />
    <path d="M19 47l8 11 8-8 8 11 7-9 7 9 8-11 8 8 8-11" fill="none" style={{ stroke: a }} strokeWidth="3" strokeLinejoin="round" />
    <path d="M66 82C75 76 88 48 90 12L78 14C77 48 68 72 60 83Z" fill="#17130a" opacity=".12" />
    <ellipse cx="50" cy="12" rx="40" ry="9" style={{ fill: a }} /><ellipse cx="50" cy="12.500" rx="34" ry="6.500" fill="#5b2c12" />
  </svg>
);
const items = cups.items;

export default function MockStore({ stage }: { stage: "wire" | "ui" | "live" }) {
  return (
    <div className={`mock ${stage}`}>
      <div className="m-nav"><b>Brand</b><span>Cups</span><span>Sets</span><span>Story</span><i>{stage === "live" ? "1" : "0"}</i></div>
      <div className="m-hero">
        <div><strong>Coffee tastes better in a good cup</strong><p>Handmade in small batches.</p><em>Shop cups</em>
          {stage === "ui" && <><div className="m-select"><s /><s /><s /><s /></div><div className="m-cmt">Make the button bigger?</div></>}</div>
        <Cup a={cups.a} b={cups.b} />
      </div>
      <div className="m-grid">
        {items.map(([n, price, a, b], i) => (
          <div key={n} style={{ "--tone": a } as React.CSSProperties}><div className="m-pic"><Cup a="#fff" b={b} /></div><b>{n}</b><span>{price}</span><em>Add to cart</em>
            {stage === "live" && i === 0 && <svg className="m-cursor" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 2l15 11-7 1 4 7-3 1.500-4-7-5 5z" fill="#17130a" stroke="#fff" strokeWidth="1.500" /></svg>}</div>
        ))}
      </div>
      <div className="m-foot"><span>Free delivery over $40</span><span>Easy returns</span></div>
      {stage === "ui" && <div className="m-swatch"><i /><i /><i /><i /></div>}
      {stage === "live" && <div className="m-toast">{items[0][0]} added to your cart</div>}
    </div>
  );
}
