import type {
  FieldErrors,
  UseFormRegister,
} from "react-hook-form";

import type { EmployeeFormData } from "../types/employee";
import FormInput from "./FormInput";

interface AddressSectionProps {
  register: UseFormRegister<EmployeeFormData>;
  errors: FieldErrors<EmployeeFormData>;
}

function AddressSection({
  register,
  errors,
}: AddressSectionProps) {
  return (
    <div className="rounded-xl border border-gray-200 p-5 space-y-4">
      <h3 className="text-lg font-semibold text-gray-800">
        Address Details
      </h3>

      <FormInput<EmployeeFormData>
        name="address.street"
        label="Street"
        placeholder="Enter street"
        register={register}
        error={errors.address?.street?.message}
        rules={{
          required: "Street is required",
        }}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormInput<EmployeeFormData>
          name="address.city"
          label="City"
          placeholder="Enter city"
          register={register}
          error={errors.address?.city?.message}
          rules={{
            required: "City is required",
          }}
        />

        <FormInput<EmployeeFormData>
          name="address.state"
          label="State"
          placeholder="Enter state"
          register={register}
          error={errors.address?.state?.message}
          rules={{
            required: "State is required",
          }}
        />
      </div>

      <FormInput<EmployeeFormData>
        name="address.pincode"
        label="Pincode"
        placeholder="Enter 6 digit pincode"
        register={register}
        error={errors.address?.pincode?.message}
        rules={{
          required: "Pincode is required",
          pattern: {
            value: /^\d{6}$/,
            message: "Enter valid 6 digit pincode",
          },
        }}
      />
    </div>
  );
}

export default AddressSection;