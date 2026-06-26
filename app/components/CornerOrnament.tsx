// Ornamen sudut untuk border frame undangan
export default function CornerOrnament() {
  return (
    <svg viewBox="0 0 28 28" xmlns="http://www.w3.org/2000/svg" fill="none">
      <path d="M2 2 L14 2" stroke="#C9A227" strokeWidth="1.5" />
      <path d="M2 2 L2 14" stroke="#C9A227" strokeWidth="1.5" />
      <path d="M2 2 L8 8" stroke="#C9A227" strokeWidth="0.8" strokeDasharray="1,2" />
      <circle cx="2" cy="2" r="2" fill="#C9A227" />
      <circle cx="14" cy="2" r="1" fill="rgba(201,162,39,0.5)" />
      <circle cx="2" cy="14" r="1" fill="rgba(201,162,39,0.5)" />
    </svg>
  );
}
