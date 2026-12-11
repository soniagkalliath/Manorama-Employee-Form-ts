import type {
  FieldPath,
  FieldValues,
  RegisterOptions,
  UseFormRegister,
} from "react-hook-form";

interface FormInputProps<T extends FieldValues> {
  name: FieldPath<T>;
  label: string;
  register: UseFormRegister<T>;
  error?: string;
  type?: string;
  placeholder?: string;
  rules?: RegisterOptions<T, FieldPath<T>>;
}

function FormInput<T extends FieldValues>({
  name,
  label,
  register,
  error,
  type = "text",
  placeholder,
  rules,
}: FormInputProps<T>) {
  return (
    <div className="space-y-1">
      <label className="block text-sm font-medium text-gray-700">
        {label}
      </label>

      <input
        type={type}
        placeholder={placeholder}
        {...register(name, rules)}
        className={`w-full rounded-lg border px-3 py-2 outline-none transition
          focus:ring-2 focus:ring-blue-500
          ${error ? "border-red-500" : "border-gray-300"}`}
      />

      {error && (
        <p className="text-sm text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}

export default FormInput;