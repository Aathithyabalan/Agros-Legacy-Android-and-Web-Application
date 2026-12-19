// What the log in and sign up forms accept. Every check returns the words to show under the field, or '' when it is right.
export const CHECKS = {
  name: (v) => (v.trim().length >= 2 ? '' : 'Enter your name.'),
  mobile: (v) => (/^[6-9]\d{9}$/.test(v.replace(/\s/g, '')) ? '' : 'Enter a 10 digit mobile number.'),
  email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'Enter an email address like name@example.com.'),
  password: (v) => (v.length >= 8 ? '' : 'Use 8 characters or more.'),
  secret: (v) => (v ? '' : 'Enter your password.'),
  code: (v) => (/^\d{6}$/.test(v) ? '' : 'Enter the 6 digit code.'),
  address: (v) => (v.trim().length >= 5 ? '' : 'Enter your house, street and town.'),
  state: (v) => (v ? '' : 'Choose your state.'),
  district: (v) => (v.trim().length >= 2 ? '' : 'Enter your district.'),
  pincode: (v) => (/^[1-9]\d{5}$/.test(v) ? '' : 'Enter a 6 digit PIN code.'),
};

export const errorsOf = (values, names) => Object.fromEntries(names.map((n) => [n, CHECKS[n](values[n] ?? '')]).filter(([, text]) => text));
