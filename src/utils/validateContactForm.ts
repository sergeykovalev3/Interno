export type ContactFormField = "name" | "email" | "message";

export type ContactFormValues = Record<ContactFormField, string>;

export type ContactFormErrors = Partial<Record<ContactFormField, string>>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();

  if (!name) {
    errors.name = "Please enter your name";
  } else if (name.length < 2) {
    errors.name = "Name must be at least 2 characters";
  }

  if (!email) {
    errors.email = "Please enter your email";
  } else if (!emailPattern.test(email)) {
    errors.email = "Please enter a valid email address";
  }

  if (!message) {
    errors.message = "Please enter your message";
  } else if (message.length < 10) {
    errors.message = "Message must be at least 10 characters";
  }

  return errors;
}

export function validateContactFormField(
  field: ContactFormField,
  values: ContactFormValues,
): string | undefined {
  return validateContactForm(values)[field];
}
