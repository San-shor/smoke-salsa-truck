'use client'

import { useState } from 'react'
import type { MenuItem } from '@/lib/content'

export default function Menu({ items }: { items: MenuItem[] }) {
  const cats = ['All', ...Array.from(new Set(items.map((i) => i.category)))]
  const [tab, setTab] = useState('All')
  const shown = tab === 'All' ? items : items.filter((i) => i.category === tab)

  return (
    <>
      <div className="menu-head">
        <h2>The menu</h2>
        <div className="tabs">
          {cats.map((c) => (
            <button key={c} className={'tab' + (tab === c ? ' on' : '')} onClick={() => setTab(c)}>
              {c}
            </button>
          ))}
        </div>
      </div>
      <div className="grid">
        {shown.map((m) => (
          <article key={m._id} className={'card' + (m.available ? '' : ' out')}>
            <div className="ph">
              <img src={m.image} alt={m.name} />
              {!m.available ? <div className="sold">SOLD OUT</div> : null}
            </div>
            <div className="card-body">
              <div className="card-top">
                <h3>{m.name}</h3>
                <div className="price">${m.price.toFixed(2)}</div>
              </div>
              {m.description ? <p>{m.description}</p> : null}
              {m.spicy > 0 ? <div className="spicy" title={`Spicy level ${m.spicy}`}>{'🌶️'.repeat(m.spicy)}</div> : null}
            </div>
          </article>
        ))}
      </div>
    </>
  )
}
