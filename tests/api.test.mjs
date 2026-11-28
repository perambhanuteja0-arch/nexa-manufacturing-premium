import test from 'node:test';
import assert from 'node:assert/strict';
import { handleRegistration } from '../api/register-handler.mjs';

const validRequest = {
  name: 'Alex Rao',
  email: 'alex@example.com',
  organization: '',
  focusArea: 'production-planning',
  consent: true,
};

test('valid request receives success acknowledgement', () => {
  assert.equal(handleRegistration(validRequest).status, 200);
  assert.equal(handleRegistration(validRequest).body.success, true);
});
test('reject invalid email', () => assert.equal(handleRegistration({ ...validRequest, email: 'invalid' }).status, 422));
test('reject missing consent', () => assert.equal(handleRegistration({ ...validRequest, consent: false }).status, 422));
test('reject unknown focus area', () => assert.equal(handleRegistration({ ...validRequest, focusArea: 'other' }).status, 422));
test('reject too-short name', () => assert.equal(handleRegistration({ ...validRequest, name: 'A' }).status, 422));
test('reject overlong organization', () => assert.equal(handleRegistration({ ...validRequest, organization: 'x'.repeat(121) }).status, 422));
