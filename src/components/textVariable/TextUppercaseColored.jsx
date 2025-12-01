export const TextColoredUppercase = ({ text, color }) => {
  const uppercaseText = text.toUpperCase();
  return <p style={{ color: color }}>{uppercaseText}</p>;
};
