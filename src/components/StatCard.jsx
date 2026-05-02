export default function StatCard({ label, value, accent }) {
  return (
    <div style={{
      background: 'var(--paper)',
      border: '1px solid var(--light)',
      borderRadius: 10,
      padding: '20px 16px',
      display: 'flex', flexDirection: 'column',
      gap: 4, flex: 1,
    }}>
      <span style={{
        fontSize: 11, fontWeight: 700,
        letterSpacing: '0.07em', textTransform: 'uppercase',
        color: 'var(--stone)',
      }}>
        {label}
      </span>
      <span style={{
        fontSize: 32, fontWeight: 800,
        letterSpacing: '-0.03em', lineHeight: 1,
        color: accent || 'var(--ink)',
      }}>
        {value}
      </span>
    </div>
  )
}
