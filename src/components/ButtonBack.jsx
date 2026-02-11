import { useNavigate } from "react-router";
import Button from "./Button";

function ButtonBack({ children, className }) {
  const navigate = useNavigate();

  return (
    <button
      className={className}
      type="back"
      onClick={(e) => {
        e.preventDefault();
        navigate(-1);
      }}
    >
      {children}
    </button>
  );
}

export default ButtonBack;
