"use client";

import {
  type FocusEvent,
  type FormEvent,
  type ReactNode,
  useEffect,
  useState,
} from "react";

import { ButtonBlack } from "@/components/ButtonBlack/ButtonBlack";
import { siteCopy } from "@/config/copy";
import {
  type ContactFormErrors,
  type ContactFormField,
  type ContactFormValues,
  validateContactForm,
  validateContactFormField,
} from "@/utils/validateContactForm";

import styles from "./ContactForm.module.scss";

const initialValues: ContactFormValues = {
  name: "",
  email: "",
  message: "",
};

const allFieldsTouched: Record<ContactFormField, boolean> = {
  name: true,
  email: true,
  message: true,
};

const errorTransitionMs = 250;

type ContactFormClientProps = {
  action?: string;
};

type FieldGroupProps = {
  id: ContactFormField;
  label: string;
  error?: string;
  showError: boolean;
  children: ReactNode;
};

function FieldGroup({ id, label, error, showError, children }: FieldGroupProps) {
  const errorId = `${id}-error`;
  const hasError = showError && Boolean(error);
  const [message, setMessage] = useState("");
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (hasError && error) {
      setMessage(error);
      const frame = requestAnimationFrame(() => setIsVisible(true));
      return () => cancelAnimationFrame(frame);
    }

    setIsVisible(false);
  }, [hasError, error]);

  useEffect(() => {
    if (isVisible || !message) {
      return;
    }

    const timer = window.setTimeout(() => setMessage(""), errorTransitionMs);
    return () => window.clearTimeout(timer);
  }, [isVisible, message]);

  return (
    <div className={styles.fieldGroup}>
      <label
        htmlFor={id}
        className={[styles.field, hasError ? styles.fieldInvalid : ""]
          .filter(Boolean)
          .join(" ")}
      >
        <span className={styles.srOnly}>{label}</span>
        {children}
      </label>
      <p
        id={errorId}
        className={[styles.error, isVisible ? styles.errorVisible : ""]
          .filter(Boolean)
          .join(" ")}
        role="alert"
        aria-live="polite"
        aria-hidden={!isVisible}
      >
        {message}
      </p>
    </div>
  );
}

export function ContactFormClient({ action }: ContactFormClientProps) {
  const [values, setValues] = useState<ContactFormValues>(initialValues);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [touched, setTouched] = useState<Partial<Record<ContactFormField, boolean>>>(
    {},
  );
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const updateValue = (field: ContactFormField, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));

    setErrors((current) => {
      if (!current[field]) {
        return current;
      }

      const next = { ...current };
      delete next[field];
      return next;
    });
  };

  const handleBlur =
    (field: ContactFormField) =>
    (event: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const value = event.currentTarget.value;

      setTouched((current) => ({ ...current, [field]: true }));

      const fieldError = validateContactFormField(field, {
        ...values,
        [field]: value,
      });

      setErrors((current) => {
        const next = { ...current };

        if (fieldError) {
          next[field] = fieldError;
        } else {
          delete next[field];
        }

        return next;
      });
    };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors = validateContactForm(values);

    setSubmitAttempted(true);
    setTouched(allFieldsTouched);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);

    try {
      if (action && action !== "#") {
        const body = new FormData();
        body.append("name", values.name.trim());
        body.append("email", values.email.trim());
        body.append("message", values.message.trim());

        const response = await fetch(action, {
          method: "POST",
          body,
        });

        if (!response.ok) {
          throw new Error("Submit failed");
        }
      }

      setIsSubmitted(true);
    } catch {
      setErrors({
        message: "Something went wrong. Please try again later.",
      });
      setTouched({ message: true });
    } finally {
      setIsSubmitting(false);
    }
  };

  const shouldShowError = (field: ContactFormField): boolean =>
    Boolean((submitAttempted || touched[field]) && errors[field]);

  return (
    <section id="contact" className={styles.section}>
      <div className="container">
        <div className={styles.wrapper}>
          <h2 className={styles.title}>
            Creative project? Let&apos;s have
            <br />
            a productive talk.
          </h2>
          {isSubmitted ? (
            <div className={styles.success} role="status">
              <p className={styles.successTitle}>Thank you for your message!</p>
              <p className={styles.successText}>
                We&apos;ve received your request and will get back to you soon.
              </p>
            </div>
          ) : (
            <form
              className={styles.form}
              action={action ?? "#"}
              method="POST"
              noValidate
              onSubmit={handleSubmit}
            >
              <div className={styles.formBody}>
                <div className={styles.fieldsRow}>
                  <FieldGroup
                    id="name"
                    label="Name"
                    error={errors.name}
                    showError={shouldShowError("name")}
                  >
                    <input
                      id="name"
                      type="text"
                      name="name"
                      value={values.name}
                      autoComplete="name"
                      placeholder="Name"
                      className={styles.input}
                      aria-invalid={shouldShowError("name")}
                      aria-describedby={
                        shouldShowError("name") ? "name-error" : undefined
                      }
                      onChange={(event) => updateValue("name", event.target.value)}
                      onBlur={handleBlur("name")}
                    />
                  </FieldGroup>
                  <FieldGroup
                    id="email"
                    label="Email"
                    error={errors.email}
                    showError={shouldShowError("email")}
                  >
                    <input
                      id="email"
                      type="email"
                      name="email"
                      value={values.email}
                      autoComplete="email"
                      placeholder="Email"
                      className={styles.input}
                      aria-invalid={shouldShowError("email")}
                      aria-describedby={
                        shouldShowError("email") ? "email-error" : undefined
                      }
                      onChange={(event) => updateValue("email", event.target.value)}
                      onBlur={handleBlur("email")}
                    />
                  </FieldGroup>
                </div>
                <FieldGroup
                  id="message"
                  label="Message"
                  error={errors.message}
                  showError={shouldShowError("message")}
                >
                  <textarea
                    id="message"
                    name="message"
                    value={values.message}
                    placeholder={siteCopy.forms.messagePlaceholder}
                    className={styles.textarea}
                    aria-invalid={shouldShowError("message")}
                    aria-describedby={
                      shouldShowError("message") ? "message-error" : undefined
                    }
                    onChange={(event) => updateValue("message", event.target.value)}
                    onBlur={handleBlur("message")}
                  />
                </FieldGroup>
              </div>
              <ButtonBlack
                type="submit"
                className={styles.submit}
                disabled={isSubmitting}
              >
                {isSubmitting ? "Sending..." : "Send Now"}
              </ButtonBlack>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
