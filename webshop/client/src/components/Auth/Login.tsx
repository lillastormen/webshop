import { useState, type SubmitEvent } from "react";

export type LoginData = {
  email: string;
  password: string;
};

type LoginField = keyof LoginData;

type FieldErrors = Partial<Record<LoginField, string>>;

const messagesForRequired: Record<LoginField, string> = {
  email: "Email is required",
  password: "Password is required",
};

function getFieldError(field: LoginField, value: string): string | undefined {
  return value.trim() === "" ? messagesForRequired[field] : undefined;
}

type LoginFormProps = {
  onSubmit?: (data: LoginData) => void;
};

type FormFieldProps = {
  field: LoginField;
  label: string;
  type: string;
  value: string;
  error?: string;
  onChange: (field: LoginField, value: string) => void;
  onBlur: (field: LoginField) => void;
};

function FormField({
  field,
  label,
  type,
  value,
  error,
  onChange,
  onBlur,
}: FormFieldProps) {
  return (
    <div>
      <label>
        {label}
        <input
          type={type}
          data-cy={`login-${field}`}
          value={value}
          onChange={(e) => onChange(field, e.target.value)}
          onBlur={() => onBlur(field)}
        ></input>
      </label>

      {error && <p data-cy={`login-${field}-error`}>{error}</p>}
    </div>
  );
}

export function LoginForm({ onSubmit }: LoginFormProps) {
  const [values, setValues] = useState<LoginData>({ email: "", password: "" });
  const [errors, setErrors] = useState<FieldErrors>({});

  function handleChange(field: LoginField, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }));
  }

  function handleBlur(field: LoginField) {
    setErrors((prev) => ({
      ...prev,
      [field]: getFieldError(field, values[field]),
    }));
  }

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    const newFieldErrors: FieldErrors = {};

    (Object.keys(values) as LoginField[]).forEach((field) => {
      newFieldErrors[field] = getFieldError(field, values[field]);
    });

    setErrors(newFieldErrors);

    const fieldHasErrors = Object.values(newFieldErrors).some(Boolean);

    if (fieldHasErrors) return;

    onSubmit?.(values);
  }

  return (
    <form onSubmit={handleSubmit}>
      <FormField
        field="email"
        label="Email:"
        type="email"
        value={values.email}
        error={errors.email}
        onChange={handleChange}
        onBlur={handleBlur}
      ></FormField>

      <FormField
        field="password"
        label="Password:"
        type="password"
        value={values.password}
        error={errors.password}
        onChange={handleChange}
        onBlur={handleBlur}
      ></FormField>

      <button type="submit" data-cy="login-submit">
        Log in
      </button>
    </form>
  );
}
