const EMAIL_RE = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/;

export const isEmail = (value) => EMAIL_RE.test(value.trim());

// Returns { field: 'errRequired' | 'errEmail' }, empty when the form is valid.
export function validateContact(values) {
  const errors = {};
  for (const field of ['name', 'email', 'subject', 'message']) {
    if (!values[field].trim()) errors[field] = 'errRequired';
  }
  if (!errors.email && !isEmail(values.email)) errors.email = 'errEmail';
  return errors;
}
