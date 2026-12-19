import test from 'node:test';
import assert from 'node:assert/strict';
import { errorsOf } from '../src/utils/authForm.js';

test('filled sign up steps have nothing to report', () => {
  const values = { name: 'Meena', mobile: '98765 43210', email: 'meena@example.com', password: 'paddy-field', code: '123456', state: 'Tamil Nadu' };
  assert.deepEqual(errorsOf(values, Object.keys(values)), {});
});

test('each empty or wrong field is named', () => {
  const names = ['name', 'mobile', 'email', 'code', 'state'];
  assert.deepEqual(Object.keys(errorsOf({ mobile: '12345', email: 'meena@', code: '12' }, names)), names);
});
