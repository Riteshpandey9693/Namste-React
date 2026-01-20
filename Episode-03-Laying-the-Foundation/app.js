import React from "react";
import ReactDOM from "react-dom/client";

/* React Element */
const title = <h1 className="head">Namaste React using JSX</h1>;

/* React Component */
const HeadingComponent = () => {
  return (
    <div id="container">
      {title}
      <h1 className="heading">
        Namaste React – Laying the Foundation
      </h1>
      <p>
        This component demonstrates JSX, React elements,
        and component composition.
      </p>
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<HeadingComponent />);
