import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildGoogleMapsDirectionsUrl,
  buildInquiryWhatsAppMessage,
  buildTelUrl,
  buildWhatsAppUrl,
  filterProjects,
  isValidPhoneNumber,
  validateInquiry,
} from './inquiry';
import { PROJECTS } from '../data/business';

test('phone validation accepts valid Indian and 10-13 digit formats', () => {
  assert.equal(isValidPhoneNumber('9876543210'), true);
  assert.equal(isValidPhoneNumber('+91 89304 54484'), true);
  assert.equal(isValidPhoneNumber('+9108930454484'), true);
  assert.equal(isValidPhoneNumber('089304-54484'), true);
  assert.equal(isValidPhoneNumber('12345'), false);
  assert.equal(isValidPhoneNumber(''), false);
  assert.equal(isValidPhoneNumber('123456789012345'), false);
});

test('validateInquiry catches missing name, invalid phone, and very short details', () => {
  const emptyErrors = validateInquiry({
    name: '',
    phone: '',
    service: 'Building Construction',
    details: '',
  });
  assert.ok(emptyErrors.name);
  assert.ok(emptyErrors.phone);
  assert.equal(emptyErrors.details, undefined);

  const shortDetailsErrors = validateInquiry({
    name: 'A',
    phone: '999',
    service: 'Basement Waterproofing',
    details: 'hi',
  });
  assert.ok(shortDetailsErrors.name);
  assert.ok(shortDetailsErrors.phone);
  assert.ok(shortDetailsErrors.details);

  const validErrors = validateInquiry({
    name: 'Suresh Verma',
    phone: '+91 98765 43210',
    service: 'Bathroom Remodelling',
    details: 'Need full renovation for two bathrooms in Laheriasarai.',
  });
  assert.deepEqual(validErrors, {});
});

test('URL builders produce valid tel, WhatsApp, and Google Maps links', () => {
  assert.equal(buildTelUrl('+918930454484'), 'tel:+918930454484');

  const waUrl = buildWhatsAppUrl('Hello SD Construction');
  assert.match(waUrl, /^https:\/\/wa\.me\/918930454484\?text=/);
  assert.ok(waUrl.includes('Hello%20SD%20Construction'));

  const inquiryMsg = buildInquiryWhatsAppMessage({
    name: 'Ramesh',
    phone: '9876543210',
    service: 'Basement Waterproofing',
    details: 'Basement seepage near stairs',
  });
  assert.ok(inquiryMsg.includes('Name: Ramesh'));
  assert.ok(inquiryMsg.includes('Service: Basement Waterproofing'));
  assert.ok(inquiryMsg.includes('Project Details: Basement seepage near stairs'));

  const mapsUrl = buildGoogleMapsDirectionsUrl('Hajma Chowk, Darbhanga');
  assert.ok(mapsUrl.startsWith('https://www.google.com/maps/search/?api=1&query='));
  assert.ok(mapsUrl.includes('Hajma%20Chowk'));
});

test('filterProjects accurately narrows project categories', () => {
  assert.equal(filterProjects(PROJECTS, 'All').length, 4);
  assert.equal(filterProjects(PROJECTS, 'Completed').length, 1);
  assert.equal(filterProjects(PROJECTS, 'Ongoing').length, 1);
  assert.equal(filterProjects(PROJECTS, 'Waterproofing & Remodel').length, 2);
});
