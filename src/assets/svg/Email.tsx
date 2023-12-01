interface EmailProps {
  color?: string;
}

const Email: React.FC<EmailProps> = ({ color }) => {
  const defaultColor = color || "#000000"; // Negro por defecto si no se proporciona color

  return (
    <svg
      width="30px"
      height="30px"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M4 7.00005L10.2 11.65C11.2667 12.45 12.7333 12.45 13.8 11.65L20 7"
        stroke={defaultColor}
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <rect
        x="3"
        y="5"
        width="18"
        height="14"
        rx="2"
        stroke={defaultColor}
        stroke-width="2"
        stroke-linecap="round"
      />
    </svg>
  );
};

export default Email;
