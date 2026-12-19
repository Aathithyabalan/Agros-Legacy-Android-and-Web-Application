export const STATES = ['Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal', 'Andaman and Nicobar Islands', 'Chandigarh', 'Dadra and Nagar Haveli and Daman and Diu', 'Delhi', 'Jammu and Kashmir', 'Ladakh', 'Lakshadweep', 'Puducherry'];

export const FIELDS = {
  name: { label: 'Your name', autoComplete: 'name' },
  mobile: { label: 'WhatsApp number', type: 'tel', autoComplete: 'tel-national', inputMode: 'numeric' },
  email: { label: 'Email', type: 'email', autoComplete: 'email' },
  password: { label: 'Make a password', type: 'password', autoComplete: 'new-password' },
  secret: { label: 'Password', type: 'password', autoComplete: 'current-password' },
  code: { label: '6 digit code', autoComplete: 'one-time-code', inputMode: 'numeric', cells: 6 },
  address: { label: 'Address', autoComplete: 'street-address' },
  state: { label: 'State' },
  district: { label: 'District', autoComplete: 'address-level2' },
  pincode: { label: 'PIN code', autoComplete: 'postal-code', inputMode: 'numeric', maxLength: 6 },
};

// The ways to log in. "first" is asked for before a code is sent, to the place named in "to".
export const WAYS = {
  password: { tab: 'Password', first: ['email', 'secret'], send: 'Log in' },
  whatsapp: { tab: 'WhatsApp', first: ['mobile'], to: 'mobile', send: 'Send code on WhatsApp' },
  otp: { tab: 'Email code', first: ['email'], to: 'email', send: 'Send code to email' },
};

// Sign up, one step at a time
export const STEPS = [
  { title: 'About you', fields: ['name', 'mobile', 'email', 'password'], button: 'Send code on WhatsApp' },
  { title: 'Confirm WhatsApp', fields: ['code'], button: 'Confirm number', to: 'mobile' },
  { title: 'Confirm email', fields: ['code'], button: 'Confirm email', to: 'email' },
  { title: 'Where you live', fields: ['address', 'state', 'district', 'pincode'], button: 'Finish sign up' },
];
