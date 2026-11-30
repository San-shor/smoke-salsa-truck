'use client'

import { useEffect, useState } from 'react'
import type { Settings, Stop } from '@/lib/content'

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const STATUS = {
  open: { label: 'Open now', cls: 'open' },
  soon: { label: 'Opening soon', cls: 'soon' },
  soldout: { label: 'Sold out for today', cls: 'soldout' },
  closed: { label: 'Closed today', cls: 'closed' },
}

// local YYYY-MM-DD and weekday of the visitor
function nowLocal() {
  const d = new Date()
  const ymd = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
  return { ymd, day: DAYS[d.getDay()] }
}

export default function Today({ s, stops, serverDay, serverYmd }: { s: Settings; stops: Stop[]; serverDay: string; serverYmd: string }) {
  const [now, setNow] = useState({ ymd: serverYmd, day: serverDay })
  useEffect(() => setNow(nowLocal()), [])

  const stop = stops.find((x) => x.day === now.day)
  const changed = !!s.changeDate && s.changeDate === now.ymd && !!s.changePlace
  const place = changed ? s.changePlace : stop?.place
  const address = changed ? s.changeAddress : stop?.address
  const hours = changed ? s.changeHours : stop?.hours
  const dayOff = !changed && (!stop || stop.off)
  const st = dayOff ? STATUS.closed : STATUS[s.status] ?? STATUS.open
  const maps = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(address || place || '')

  return (
    <div className="today">
      <div className="today-top">
        <span className="today-label">WHERE ARE WE TODAY?</span>
        <span className={'pill ' + st.cls}>
          <i />
          {st.label}
        </span>
      </div>
      {dayOff || s.status === 'closed' ? (
        <>
          <div className="place">Day off</div>
          <div className="addr">The truck is resting today. Check the weekly spots below for tomorrow.</div>
        </>
      ) : (
        <>
          {changed ? <div className="changed">⚠️ Different spot today</div> : null}
          <div className="place">📍 {place}</div>
          {address ? <div className="addr">{address}</div> : null}
          {hours ? <div className="hours">🕒 {hours}</div> : null}
          {s.todayNote ? <div className="note">{s.todayNote}</div> : null}
          {s.special ? (
            <div className="special">
              <small>TODAY&apos;S SPECIAL</small>
              {s.special}
            </div>
          ) : null}
          <div className="today-btns">
            <a className="btn red" href={maps} target="_blank" rel="noreferrer">Get directions</a>
            <a className="btn line" href="#menu">See the menu</a>
          </div>
        </>
      )}
    </div>
  )
}
