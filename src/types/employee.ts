export interface EmployeeFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  age: number;
  department: string;
  gender: string;
  skills: {
    skill: string;
  }[];
  address: {
    street: string;
    city: string;
    state: string;
    pincode: string;
  };
}

export interface Employee extends EmployeeFormData {
  id: number;
}