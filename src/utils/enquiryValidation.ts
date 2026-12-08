export interface EnquiryFormValues {
  name: string;
  email: string;
  phone: string;
  projectType: string;
  budget: string;
  areaSqFt: string;
  message: string;
}

export type EnquiryFieldErrors = Partial<Record<keyof EnquiryFormValues, string>>;

export interface EnquiryValidationResult {
  isValid: boolean;
  errors: EnquiryFieldErrors;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateEnquiryForm(values: EnquiryFormValues): EnquiryValidationResult {
  const errors: EnquiryFieldErrors = {};

  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your full name.';
  }

  if (!values.email.trim() || !EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please provide a valid email address.';
  }

  const digits = values.phone.replace(/[^\d]/g, '');
  if (values.phone.trim() && digits.length < 7) {
    errors.phone = 'Please enter a valid telephone number or leave blank.';
  }

  if (!values.projectType.trim()) {
    errors.projectType = 'Select a commission type.';
  }

  if (!values.budget.trim()) {
    errors.budget = 'Select an estimated investment range.';
  }

  if (values.areaSqFt.trim()) {
    const num = Number(values.areaSqFt);
    if (Number.isNaN(num) || num <= 0 || num > 250000) {
      errors.areaSqFt = 'Enter an approximate area in square feet (e.g. 2400).';
    }
  }

  if (!values.message.trim() || values.message.trim().length < 15) {
    errors.message = 'Share a brief note about your space and timeline (at least 15 characters).';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
