import type { Product } from '@/data/products';

export function BeamSelectors({ product, selection, onChange }: { product: Product; selection: string; onChange: (value: string) => void }) {
  const options = (product.variants ?? []).flatMap(v => {
    const match = v.label.match(/^(\d+)\s*[x×]\s*(\d+)\s*[x×]\s*(\d+(?:\.\d+)?)\s*m?\s+Pine Laminated Beam/i);
    return match ? [{ label: v.label, size: match[1] + ' × ' + match[2], length: Number(match[3]) }] : [];
  });
  const current = options.find(v => v.label === selection) ?? options[0];
  if (!current) return null;
  const sizes = [...new Set(options.map(v => v.size))].sort((a,b) => Number(a.split(' ')[0])-Number(b.split(' ')[0]) || Number(a.split(' ')[2])-Number(b.split(' ')[2]));
  const lengths = options.filter(v => v.size === current.size).sort((a,b) => a.length-b.length);
  return <div className="grid grid-cols-2 gap-3 mb-6">
    <label className="block text-xs uppercase">Beam dimensions (mm)
      <select className="input-lux text-ink bg-white mt-2 w-full" value={current.size} onChange={e => {
        const choices = options.filter(v => v.size === e.target.value).sort((a,b) => a.length-b.length);
        const next = choices.find(v => v.length === current.length) ?? choices[0];
        if (next) onChange(next.label);
      }}>{sizes.map(size => <option key={size} value={size}>{size}</option>)}</select>
    </label>
    <label className="block text-xs uppercase">Length (m)
      <select className="input-lux text-ink bg-white mt-2 w-full" value={current.label} onChange={e => onChange(e.target.value)}>
        {lengths.map(v => <option key={v.label} value={v.label}>{v.length} m</option>)}
      </select>
    </label>
  </div>;
}
