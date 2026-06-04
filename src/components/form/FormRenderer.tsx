import React, { useState, useEffect, useMemo } from 'react';
import { useForm, RegisterOptions } from 'react-hook-form';
import { useAppStore } from '../../store/appStore';
import { FormComponentConfig, FormField } from '../../types/schema';
import { Button } from '../common/Button';
import { Input } from '../common/Input';
import { Card } from '../common/Card';
import { Modal } from '../common/Modal';
import { Check, Clipboard } from 'lucide-react';

interface FormRendererProps {
  config: FormComponentConfig;
}

export const FormRenderer: React.FC<FormRendererProps> = React.memo(({ config }) => {
  // Add defensive fallback to avoid crash if props is missing
  const { title = 'Form', description, submitText = 'Submit', fields = [] } = config.props || {};

  const submitFormStore = useAppStore((state) => state.submitForm);
  const [successData, setSuccessData] = useState<Record<string, any> | null>(null);
  const [copied, setCopied] = useState(false);

  // Initialize react-hook-form with default values memoized to prevent re-creation
  const initialDefaultValues = useMemo(() => {
    const defaults: Record<string, any> = {};
    fields.forEach((field) => {
      if (field.defaultValue !== undefined) {
        defaults[field.name] = field.defaultValue;
      } else {
        // Safe default fallbacks to avoid uncontrolled component state warnings in react
        defaults[field.name] = field.type === 'checkbox' ? false : '';
      }
    });
    return defaults;
  }, [fields]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: initialDefaultValues,
  });

  // Keep form state in sync with JSON updates (fixes UX stale state issue)
  const fieldsSerialized = JSON.stringify(fields);
  useEffect(() => {
    const updatedDefaults: Record<string, any> = {};
    fields.forEach((field) => {
      if (field.defaultValue !== undefined) {
        updatedDefaults[field.name] = field.defaultValue;
      } else {
        updatedDefaults[field.name] = field.type === 'checkbox' ? false : '';
      }
    });
    reset(updatedDefaults);
  }, [fieldsSerialized, reset, fields]);

  // Handle successful form submission
  const onSubmit = (data: Record<string, any>) => {
    // Save to global Zustand store log submissions
    submitFormStore(config.id, data);

    // Display local success Modal
    setSuccessData(data);
  };

  const handleCopyPayload = () => {
    if (!successData) return;
    navigator.clipboard.writeText(JSON.stringify(successData, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full">
      <Card title={title} description={description}>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {fields.map((field: FormField) => {
            const fieldId = `${config.id}_field_${field.name}`;
            const errorId = `${fieldId}_error`;

            // Build dynamic validation options matching JSON Schema
            const validationOptions: RegisterOptions = {};
            if (field.validation) {
              const {
                required,
                requiredMessage,
                minLength,
                maxLength,
                min,
                max,
                pattern,
                patternMessage,
              } = field.validation;

              if (required) {
                validationOptions.required = requiredMessage || `${field.label} is required`;
              }
              if (minLength) {
                validationOptions.minLength = {
                  value: minLength,
                  message: `Must be at least ${minLength} characters`,
                };
              }
              if (maxLength) {
                validationOptions.maxLength = {
                  value: maxLength,
                  message: `Cannot exceed ${maxLength} characters`,
                };
              }
              if (field.type === 'number') {
                if (min !== undefined) {
                  validationOptions.min = {
                    value: min,
                    message: `Minimum value is ${min}`,
                  };
                }
                if (max !== undefined) {
                  validationOptions.max = {
                    value: max,
                    message: `Maximum value is ${max}`,
                  };
                }
              }
              if (pattern) {
                validationOptions.pattern = {
                  value: new RegExp(pattern),
                  message: patternMessage || 'Invalid pattern format',
                };
              }
            }

            const errorMsg = errors[field.name]?.message as string | undefined;

            // Render different input elements based on field type

            // 1. Textarea Element
            if (field.type === 'textarea') {
              return (
                <div key={field.name} className="flex flex-col space-y-1.5 w-full">
                  <label
                    htmlFor={fieldId}
                    className="text-xs font-semibold text-slate-700 dark:text-slate-350 select-none tracking-wide"
                  >
                    {field.label}
                  </label>
                  <textarea
                    id={fieldId}
                    placeholder={field.placeholder}
                    rows={4}
                    aria-invalid={!!errorMsg}
                    aria-describedby={errorMsg ? errorId : undefined}
                    className={`w-full rounded-lg border px-3 py-2 text-sm bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 focus-visible:ring-2 focus-visible:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed ${
                      errorMsg
                        ? 'border-red-500 focus:ring-red-500 focus:border-red-500'
                        : 'border-slate-300 dark:border-slate-750 hover:border-slate-400 dark:hover:border-slate-655'
                    }`}
                    {...register(field.name, validationOptions)}
                  />
                  {errorMsg && (
                    <span
                      id={errorId}
                      role="alert"
                      className="text-xs text-red-505 font-medium tracking-wide animate-fade-in"
                    >
                      {errorMsg}
                    </span>
                  )}
                </div>
              );
            }

            // 2. Select Drop-down Element
            if (field.type === 'select') {
              return (
                <div key={field.name} className="flex flex-col space-y-1.5 w-full">
                  <label
                    htmlFor={fieldId}
                    className="text-xs font-semibold text-slate-700 dark:text-slate-350 select-none tracking-wide"
                  >
                    {field.label}
                  </label>
                  <div className="relative">
                    <select
                      id={fieldId}
                      aria-invalid={!!errorMsg}
                      aria-describedby={errorMsg ? errorId : undefined}
                      className={`w-full rounded-lg border px-3 py-2 text-sm bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 focus-visible:ring-2 focus-visible:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed appearance-none ${
                        errorMsg
                          ? 'border-red-500 focus:ring-red-500 focus:border-red-500'
                          : 'border-slate-300 dark:border-slate-750 hover:border-slate-400 dark:hover:border-slate-655'
                      }`}
                      {...register(field.name, validationOptions)}
                    >
                      {field.placeholder && <option value="">{field.placeholder}</option>}
                      {field.options?.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                    {/* Select Arrow Indicator */}
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-slate-500 dark:text-slate-450">
                      <svg
                        className="fill-current h-4 w-4"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                      </svg>
                    </div>
                  </div>
                  {errorMsg && (
                    <span
                      id={errorId}
                      role="alert"
                      className="text-xs text-red-505 font-medium tracking-wide animate-fade-in"
                    >
                      {errorMsg}
                    </span>
                  )}
                </div>
              );
            }

            // 3. Checkbox Single/Boolean Field
            if (field.type === 'checkbox') {
              return (
                <div key={field.name} className="flex items-start gap-2.5 py-1 select-none">
                  <input
                    id={fieldId}
                    type="checkbox"
                    aria-invalid={!!errorMsg}
                    aria-describedby={errorMsg ? errorId : undefined}
                    className="h-4 w-4 rounded border-slate-300 dark:border-slate-705 text-indigo-650 focus:ring-indigo-500 dark:bg-slate-900 mt-0.5 focus-visible:ring-2 focus-visible:ring-indigo-500 focus:outline-none"
                    {...register(field.name, validationOptions)}
                  />
                  <div className="flex flex-col">
                    <label
                      htmlFor={fieldId}
                      className="text-sm font-medium text-slate-700 dark:text-slate-350 cursor-pointer"
                    >
                      {field.label}
                    </label>
                    {errorMsg && (
                      <span
                        id={errorId}
                        role="alert"
                        className="text-xs text-red-500 font-medium tracking-wide"
                      >
                        {errorMsg}
                      </span>
                    )}
                  </div>
                </div>
              );
            }

            // 4. Radio Group Selection (WCAG compliance with fieldset/legend)
            if (field.type === 'radio') {
              return (
                <fieldset key={field.name} className="flex flex-col space-y-1.5 w-full">
                  <legend className="text-xs font-semibold text-slate-700 dark:text-slate-350 select-none tracking-wide">
                    {field.label}
                  </legend>
                  <div className="flex flex-col sm:flex-row gap-4 py-1">
                    {field.options?.map((opt, oIdx) => {
                      const radioId = `${fieldId}_opt_${oIdx}`;
                      return (
                        <label
                          key={opt.value}
                          htmlFor={radioId}
                          className="flex items-center gap-2 cursor-pointer select-none text-sm text-slate-650 dark:text-slate-300"
                        >
                          <input
                            id={radioId}
                            type="radio"
                            value={opt.value}
                            aria-invalid={!!errorMsg}
                            aria-describedby={errorMsg ? errorId : undefined}
                            className="h-4 w-4 border-slate-300 dark:border-slate-705 text-indigo-600 focus:ring-indigo-500 dark:bg-slate-900 focus-visible:ring-2 focus-visible:ring-indigo-500 focus:outline-none"
                            {...register(field.name, validationOptions)}
                          />
                          <span>{opt.label}</span>
                        </label>
                      );
                    })}
                  </div>
                  {errorMsg && (
                    <span
                      id={errorId}
                      role="alert"
                      className="text-xs text-red-500 font-medium tracking-wide"
                    >
                      {errorMsg}
                    </span>
                  )}
                </fieldset>
              );
            }

            // 5. Default Fallback textual types: text, email, password, number, date
            const htmlType =
              field.type === 'number' ? 'number' : field.type === 'date' ? 'date' : field.type;

            return (
              <Input
                key={field.name}
                id={fieldId}
                label={field.label}
                type={htmlType}
                placeholder={field.placeholder}
                error={errorMsg}
                {...register(field.name, {
                  ...validationOptions,
                  valueAsNumber: field.type === 'number' ? true : undefined,
                } as any)}
              />
            );
          })}

          <div className="pt-2 flex gap-3">
            <Button
              type="submit"
              isLoading={isSubmitting}
              variant="primary"
              className="w-full sm:w-auto focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
              {submitText}
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={() => reset()}
              className="w-full sm:w-auto focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
              Reset Form
            </Button>
          </div>
        </form>
      </Card>

      {/* Form Submission Success Modal */}
      <Modal
        isOpen={successData !== null}
        onClose={() => setSuccessData(null)}
        title="Form Submitted Successfully"
        size="md"
      >
        <div className="space-y-4">
          <p className="text-sm text-slate-650 dark:text-slate-400">
            Your form inputs have successfully passed validation rules and have been committed to
            the logs store.
          </p>

          <div className="relative rounded-xl overflow-hidden bg-slate-950 p-4 font-mono text-xs text-emerald-400 border border-slate-800">
            <button
              onClick={handleCopyPayload}
              className="absolute top-3 right-3 p-1 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-200 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
              title="Copy JSON Payload"
            >
              {copied ? (
                <Check className="h-4 w-4 text-emerald-400" />
              ) : (
                <Clipboard className="h-4 w-4" />
              )}
            </button>
            <pre className="overflow-x-auto whitespace-pre-wrap max-h-60">
              {JSON.stringify(successData, null, 2)}
            </pre>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Button variant="primary" onClick={() => setSuccessData(null)}>
              Done
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
});

FormRenderer.displayName = 'FormRenderer';
