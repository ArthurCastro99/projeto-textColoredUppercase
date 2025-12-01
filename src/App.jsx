import { TextColoredUppercase } from "./components/textVariable/TextUppercaseColored.jsx";
import { ButtonAlertClick } from "./components/button/Button.jsx";

function TextVariable() {
  return (
    <>
      <div>
        <TextColoredUppercase
          text="Olá. Tudo bem?"
          color="#FF5733"
        ></TextColoredUppercase>
      </div>
      <div>
        <ButtonAlertClick label="Baixar CV"></ButtonAlertClick>
      </div>
    </>
  );
}

export default TextVariable;
