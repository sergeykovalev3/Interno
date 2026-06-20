import { ContactFormClient } from "./ContactFormClient";

export function ContactForm() {
  return <ContactFormClient action={process.env.CONTACT_FORM_ACTION} />;
}
