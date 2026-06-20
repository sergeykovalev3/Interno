export type ArticleReplyFormField =
  | "name"
  | "email"
  | "website"
  | "phone"
  | "message";

export type ArticleReplyFormValues = Record<ArticleReplyFormField, string>;

export type ArticleReplyFormErrors = Partial<
  Record<ArticleReplyFormField, string>
>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const websitePattern =
  /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)*\/?$/i;
const phonePattern = /^[\d\s+()-]{6,}$/;

export function validateArticleReplyForm(
  values: ArticleReplyFormValues,
): ArticleReplyFormErrors {
  const errors: ArticleReplyFormErrors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const website = values.website.trim();
  const phone = values.phone.trim();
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

  if (website && !websitePattern.test(website)) {
    errors.website = "Please enter a valid website address";
  }

  if (phone && !phonePattern.test(phone)) {
    errors.phone = "Please enter a valid phone number";
  }

  if (!message) {
    errors.message = "Please enter your message";
  } else if (message.length < 10) {
    errors.message = "Message must be at least 10 characters";
  }

  return errors;
}

export function validateArticleReplyFormField(
  field: ArticleReplyFormField,
  values: ArticleReplyFormValues,
): string | undefined {
  return validateArticleReplyForm(values)[field];
}
