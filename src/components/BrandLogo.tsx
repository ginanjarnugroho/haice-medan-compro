export default function BrandLogo({ size = 34 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect width="40" height="40" rx="11" fill="#1D1A1C" />
      <rect x="1" y="1" width="38" height="38" rx="10" stroke="#F7D9C6" strokeOpacity="0.22" />
      {/* Warm rising sun over Lake Toba horizon */}
      <circle cx="20" cy="13.5" r="3.2" fill="#F39419" />
      {/* Stylized H + Scenic Winding Road */}
      <path
        d="M11.5 11.5V28.5M28.5 11.5V28.5M11.5 21.5C14.8 19.2 17.4 18.8 20 20.5C22.6 22.2 25.2 21.8 28.5 19.5"
        stroke="#FFFCF9"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Cozy warm horizon underline */}
      <path
        d="M14.5 27.5C17.5 25.7 22.5 25.7 25.5 27.5"
        stroke="#F39419"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </svg>
  );
}
