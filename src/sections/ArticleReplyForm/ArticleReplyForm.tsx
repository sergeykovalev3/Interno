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
  type ArticleReplyFormErrors,
  type ArticleReplyFormField,
  type ArticleReplyFormValues,
  validateArticleReplyForm,
  validateArticleReplyFormField,
} from "@/utils/validateArticleReplyForm";

import styles from "./ArticleReplyForm.module.scss";

const initialValues: ArticleReplyFormValues = {
  name: "",
  email: "",
  website: "",
  phone: "",
  message: "",
};

const allFieldsTouched: Record<ArticleReplyFormField, boolean> = {
  name: true,
  email: true,
  website: true,
  phone: true,
  message: true,
};

const errorTransitionMs = 250;

type FieldGroupProps = {
  id: ArticleReplyFormField;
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

export function ArticleReplyForm() {
  const [values, setValues] = useState<ArticleReplyFormValues>(initialValues);
  const [errors, setErrors] = useState<ArticleReplyFormErrors>({});
  const [touched, setTouched] = useState<
    Partial<Record<ArticleReplyFormField, boolean>>
  >({});
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [saveInfo, setSaveInfo] = useState(false);

  const updateValue = (field: ArticleReplyFormField, value: string) => {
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
    (field: ArticleReplyFormField) =>
    (event: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const value = event.currentTarget.value;

      setTouched((current) => ({ ...current, [field]: true }));

      const fieldError = validateArticleReplyFormField(field, {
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

    const nextErrors = validateArticleReplyForm(values);

    setSubmitAttempted(true);
    setTouched(allFieldsTouched);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);

    try {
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

  const shouldShowError = (field: ArticleReplyFormField): boolean =>
    Boolean((submitAttempted || touched[field]) && errors[field]);

  return (
    <section
      className={[
        styles.section,
        isSubmitted ? styles.sectionSuccess : "",
      ]
        .filter(Boolean)
        .join(" ")}
      aria-labelledby={isSubmitted ? undefined : "article-reply-title"}
    >
      {isSubmitted ? (
        <div className={styles.success} role="status">
          <p className={styles.successTitle}>Thank you for your message!</p>
          <p className={styles.successText}>
            We&apos;ve received your comment and will get back to you soon.
          </p>
        </div>
      ) : (
        <>
          <h2 id="article-reply-title" className={styles.title}>
            Leave a Reply
          </h2>
          <form className={styles.form} noValidate onSubmit={handleSubmit}>
          <div className={styles.formBody}>
            <div className={styles.grid}>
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
              <FieldGroup
                id="website"
                label="Website"
                error={errors.website}
                showError={shouldShowError("website")}
              >
                <input
                  id="website"
                  type="url"
                  name="website"
                  value={values.website}
                  autoComplete="url"
                  placeholder="Website"
                  className={styles.input}
                  aria-invalid={shouldShowError("website")}
                  aria-describedby={
                    shouldShowError("website") ? "website-error" : undefined
                  }
                  onChange={(event) =>
                    updateValue("website", event.target.value)
                  }
                  onBlur={handleBlur("website")}
                />
              </FieldGroup>
              <FieldGroup
                id="phone"
                label="Phone"
                error={errors.phone}
                showError={shouldShowError("phone")}
              >
                <input
                  id="phone"
                  type="tel"
                  name="phone"
                  value={values.phone}
                  autoComplete="tel"
                  placeholder="Phone"
                  className={styles.input}
                  aria-invalid={shouldShowError("phone")}
                  aria-describedby={
                    shouldShowError("phone") ? "phone-error" : undefined
                  }
                  onChange={(event) => updateValue("phone", event.target.value)}
                  onBlur={handleBlur("phone")}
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
                rows={5}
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
          <label className={styles.checkboxField}>
            <input
              type="checkbox"
              name="saveInfo"
              checked={saveInfo}
              onChange={(event) => setSaveInfo(event.target.checked)}
              className={styles.checkbox}
            />
            <span className={styles.checkboxText}>
              Save my name, email, and website in this browser for the next time
              I comment.
            </span>
          </label>
          <ButtonBlack
            type="submit"
            className={styles.submit}
            disabled={isSubmitting}
          >
            {isSubmitting ? "Sending..." : "Send Now"}
          </ButtonBlack>
        </form>
        </>
      )}
    </section>
  );
}
