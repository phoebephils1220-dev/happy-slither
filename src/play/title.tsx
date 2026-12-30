export function TitleArt() {
  const body = [[60, 190], [88, 200], [116, 196], [142, 184], [164, 166], [186, 150], [212, 144], [238, 150]];
  return <svg viewBox="0 0 320 260" role="img" aria-label="">
    <g fill="#1f4d2b" opacity=".35" transform="translate(6 8)">
      <path d="M20 250c10-60 40-90 90-110-30 30-50 70-50 110z" /><path d="M300 250c-10-70-50-100-110-110 40 30 60 70 60 110z" />
    </g>
    <path d="M20 250c10-60 40-90 90-110-30 30-50 70-50 110z" fill="#5fae4e" />
    <path d="M300 250c-10-70-50-100-110-110 40 30 60 70 60 110z" fill="#3f8f45" />
    <g transform="translate(5 7)" fill="#173d22" opacity=".4">{body.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="17" />)}</g>
    {body.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="17" fill={i % 2 ? "#2f7d3b" : "var(--signal)"} stroke="#173d22" strokeWidth="3" />)}
    <circle cx="262" cy="148" r="22" fill="var(--signal)" stroke="#173d22" strokeWidth="3" />
    <circle cx="268" cy="140" r="7" fill="#fff" /><circle cx="270" cy="140" r="3.5" fill="#173d22" />
    <path d="M284 152l14 2m-14-2l12 8" stroke="#e8433a" strokeWidth="3" strokeLinecap="round" />
    <g transform="translate(250 70)"><circle r="16" fill="#e8433a" stroke="#7a1a16" strokeWidth="3" /><path d="M0-16c4-10 14-12 20-10-4 6-12 10-20 10z" fill="#5fae4e" /><circle cx="-5" cy="-5" r="4" fill="#fff" opacity=".6" /></g>
    <g transform="translate(70 80) scale(.7)"><circle r="16" fill="#e8433a" stroke="#7a1a16" strokeWidth="3" /><path d="M0-16c4-10 14-12 20-10-4 6-12 10-20 10z" fill="#5fae4e" /></g>
  </svg>;
}
