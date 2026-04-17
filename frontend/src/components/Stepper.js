import "./Stepper.css";

const steps = ["Placed", "Packed", "Shipped", "Delivered"];

export default function Stepper({ currentStatus }) {
  const currentIndex = steps.indexOf(currentStatus);

  return (
    <div className="stepper">
      {steps.map((step, index) => (
        <div key={index} className="step">
          <div
            className={`circle ${
              index <= currentIndex ? "active" : ""
            }`}
          >
            {index + 1}
          </div>
          <p className={index <= currentIndex ? "active-text" : ""}>
            {step}
          </p>
        </div>
      ))}
    </div>
  );
}