import { Check } from "../atoms/StudioIcons";

export default function StepIndicator({ steps, currentStep, onStepClick }) {
  return (
    <nav className="brief-progress" aria-label="Langkah formulir">
      <div className="brief-progress-title">
        <span>Progres formulir</span>
        <span>Langkah {currentStep} dari {steps.length}</span>
      </div>
      <div className="brief-meter" aria-hidden="true">
        {steps.map(([label], index) => <span key={label} className={index < currentStep ? "filled" : ""}/>)}
      </div>
      <ol>
        {steps.map(([label], index) => (
          <li key={label}>
            <button type="button" disabled={index+1 >= currentStep}
              onClick={() => onStepClick(index+1)}
              aria-current={index+1 === currentStep ? "step" : undefined}>
              <span>{index+1 < currentStep ? <Check size={16}/> : index+1}</span>
              {label}
            </button>
          </li>
        ))}
      </ol>
      {currentStep > 1 && (
        <select value={currentStep} aria-label="Kembali ke langkah sebelumnya" onChange={event => onStepClick(Number(event.target.value))}>
          {steps.slice(0,currentStep).map(([label],i) => <option key={label} value={i+1}>{i+1}. {label}</option>)}
        </select>
      )}
    </nav>
  );
}
