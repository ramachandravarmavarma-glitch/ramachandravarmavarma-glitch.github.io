import { useState } from 'react';

/**
 * Interactive inventory deduction & revenue ledger preview for RCV ERP.
 */
export function RCVERPDemo() {
  const [items, setItems] = useState([
    { sku: 'ERP-01', name: 'USB-C Hub', stock: 8, price: 1200 },
    { sku: 'ERP-02', name: 'Mechanical Keys', stock: 4, price: 3200 },
    { sku: 'ERP-03', name: 'Laptop Stand', stock: 12, price: 950 },
  ]);
  const [revenue, setRevenue] = useState(14400);

  const sellOne = (sku) => {
    setItems((prev) =>
      prev.map((it) => {
        if (it.sku !== sku || it.stock <= 0) return it;
        setRevenue((r) => r + it.price);
        return { ...it, stock: it.stock - 1 };
      })
    );
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between rounded-xl border border-emerald-400/35 bg-surface px-4 py-2.5 text-xs">
        <span className="font-mono text-subtle">Cumulative Demo Sales</span>
        <strong className="font-display text-lg text-emerald-400">₹{revenue.toLocaleString('en-IN')}</strong>
      </div>

      <div className="space-y-2">
        {items.map((it) => (
          <div key={it.sku} className="flex items-center justify-between gap-2 rounded-xl border border-line bg-surface-elevated p-3 text-xs">
            <div>
              <p className="font-bold text-ink">{it.name} <span className="font-mono text-[10px] text-subtle">({it.sku})</span></p>
              <p className="font-mono text-[10.5px] text-muted">
                Stock: <strong className={it.stock <= 3 ? 'text-amber-400' : 'text-emerald-300'}>{it.stock}</strong>
                {it.stock <= 3 ? ' · LOW STOCK' : ''} · ₹{it.price}
              </p>
            </div>
            <button
              type="button"
              disabled={it.stock === 0}
              onClick={() => sellOne(it.sku)}
              className="btn-primary rounded-lg px-3 py-1.5 text-[11px] font-semibold disabled:opacity-40"
            >
              Sell 1
            </button>
          </div>
        ))}
      </div>
      <p className="font-mono text-[10.5px] text-subtle">
        Mirrors RCV ERP sales → inventory deduction &amp; low-stock alerts (Flask + SQLAlchemy repo).
      </p>
    </div>
  );
}
