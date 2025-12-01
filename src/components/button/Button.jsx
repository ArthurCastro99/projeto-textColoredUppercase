export const ButtonAlertClick = ({ label }) => {
  const handleClick = () => {
    alert("A label deste botão é " + label);
  };

  return <button onClick={handleClick}>Clique aqui</button>;
};
