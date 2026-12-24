import { forwardRef } from "react";

/** Labelled input with an error message. Extra props go to the <input>. */
const FormField = forwardRef(function FormField(
  { label, error, icon: Icon, id, className = "", ...props },
  ref
) {
  const fieldId = id || props.name;
  return (
    <div className={`space-y-1 ${className}`}>
      <label htmlFor={fieldId} className="text-sm font-medium text-gray-700 dark:text-gray-300">
        {label}
      </label>
      <div className="relative">
        {Icon && (
          <Icon className="absolute left-3 top-1/2 -translate-y-1/2 text-lg text-gray-400" aria-hidden="true" />
        )}
        <input
          ref={ref}
          id={fieldId}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${fieldId}-error` : undefined}
          className={`auth-input ${Icon ? "pl-10" : ""}`}
          {...props}
        />
      </div>
      {error && (
        <p id={`${fieldId}-error`} className="auth-error">
          {error.message}
        </p>
      )}
    </div>
  );
});

export default FormField;
