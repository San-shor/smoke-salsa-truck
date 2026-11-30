'use client'

import { useEffect, useState } from 'react'
import type { Stop } from '@/lib/content'

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

export default function Week({ stops }: { stops: Stop[] }) {
  // the visitor's own weekday (set after load so server and browser match)
  const [today, setToday] = useState('')
  useEffect(() => setToday(DAYS[new Date().getDay()]), [])

  return (
    <div className="week">
      {stops.map((s) => (
        <div key={s._id} className={'day' + (s.day === today ? ' is-today' : '') + (s.off ? ' off' : '')}>
          <div className="day-name">
            {s.day.slice(0, 3)}
            {s.day === today ? <em>TODAY</em> : null}
          </div>
          {s.off ? (
            <div className="day-place">Day off</div>
          ) : (
            <>
              <div className="day-place">{s.place}</div>
              {s.address ? <div className="day-addr">{s.address}</div> : null}
              {s.hours ? <div className="day-hours">{s.hours}</div> : null}
            </>
          )}
        </div>
      ))}
    </div>
  )
}
