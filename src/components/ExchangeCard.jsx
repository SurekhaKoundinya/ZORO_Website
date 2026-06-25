import { useState } from 'react'

const RATE = 83.4975 // 1 USD = 83.4975 INR

export default function ExchangeCard() {
  const [send, setSend] = useState(1000)
  const receive = (send * RATE).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

  return (
    <div className="exchange-card">
      <h3>Exchange Money</h3>

      <div className="field-label">You Send</div>
      <div className="money-input">
        <input
          type="number"
          value={send}
          onChange={(e) => setSend(Number(e.target.value) || 0)}
        />
        <div className="currency">
          <span className="flag">🇺🇸</span>
          <div>
            <div className="code">USD</div>
            <div className="name">US Dollar</div>
          </div>
          <span className="chev">▾</span>
        </div>
      </div>

      <div className="swap-row">
        <button className="swap-btn" aria-label="Swap currencies">⇅</button>
      </div>

      <div className="field-label">You Receive</div>
      <div className="money-input">
        <input type="text" value={receive} readOnly />
        <div className="currency">
          <span className="flag">🇮🇳</span>
          <div>
            <div className="code">INR</div>
            <div className="name">Indian Rupee</div>
          </div>
          <span className="chev">▾</span>
        </div>
      </div>

      <div className="rate-bar">
        <span>1 USD = {RATE} INR</span>
        <span className="rate-up">+0.35% ↑</span>
      </div>

      <button className="btn btn-primary btn-block">Exchange Now</button>

      <div className="card-badges">
        <div className="card-badge">
          <span className="ico">👥</span>
          <div><strong>Best Rates</strong><span>Guaranteed</span></div>
        </div>
        <div className="card-badge">
          <span className="ico">🛡️</span>
          <div><strong>Zero Hidden</strong><span>Charges</span></div>
        </div>
        <div className="card-badge">
          <span className="ico">✓</span>
          <div><strong>Secure</strong><span>Transactions</span></div>
        </div>
      </div>
    </div>
  )
}
