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
    const isFieldEmpty = values[field].trim() === "";

    setErrors((prev) => ({
      ...prev,
      [field]: isFieldEmpty ? messagesForRequired[field] : undefined,
    }));
  }

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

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
