import React from "react";

const variantStyles = {
  number: "btn-number",
  operator: "btn-operator",
  utility: "btn-utility",
  equals: "btn-equals",
};

function NumberButton(props) {
  const styleClass = variantStyles[props.variant] || variantStyles.number;

  return (
    <button
      className={styleClass}
      onClick={props.onClick}
      aria-label={props.value}
    >
      {props.value}
    </button>
  );
}

export default NumberButton;
