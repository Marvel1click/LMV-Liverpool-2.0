import { describe, expect, it } from 'vitest';
import { buildCallbackMessage, buildMailtoHref, buildSmsHref, CONTACT } from './callback';

const base = {
  name: 'Jane Smith',
  phone: '07700 900123',
  email: 'jane@example.com',
  packageName: 'Full Valet',
  packagePrice: 'From £60',
  message: 'Black Audi A3, parked on the drive.\nPrefer Saturday.',
};

describe('buildCallbackMessage', () => {
  it('includes every field the visitor gave', () => {
    const { subject, body } = buildCallbackMessage(base);
    expect(subject).toBe('Call back request: Full Valet');
    expect(body).toContain('Name: Jane Smith');
    expect(body).toContain('Phone: 07700 900123');
    expect(body).toContain('Email: jane@example.com');
    expect(body).toContain('Package: Full Valet (From £60)');
    expect(body).toContain('Black Audi A3, parked on the drive.\nPrefer Saturday.');
  });

  it('leaves out the email line when none is given', () => {
    const { body } = buildCallbackMessage({ ...base, email: '  ' });
    expect(body).not.toContain('Email:');
  });

  it('trims fields and normalises Windows line breaks', () => {
    const { body } = buildCallbackMessage({ ...base, name: '  Jane  ', message: 'a\r\nb\rc' });
    expect(body).toContain('Name: Jane\n');
    expect(body).toContain('a\nb\nc');
  });

  it('strips control characters from single-line fields so they cannot add headers', () => {
    const { body, subject } = buildCallbackMessage({ ...base, name: 'Jane\r\nBcc: x@y.z', packageName: 'Full\nValet' });
    expect(body).toContain('Name: Jane Bcc: x@y.z');
    expect(subject).toBe('Call back request: Full Valet');
  });
});

describe('buildMailtoHref', () => {
  it('addresses the business email on the page', () => {
    expect(buildMailtoHref(base).startsWith(`mailto:${CONTACT.email}?subject=`)).toBe(true);
  });

  it('encodes ampersands, plus signs and non-ASCII characters', () => {
    const href = buildMailtoHref({ ...base, message: 'Tom & Jerry +1 café £5 Zoë' });
    expect(href).toContain('Tom%20%26%20Jerry%20%2B1%20caf%C3%A9%20%C2%A35%20Zo%C3%AB');
    // The only raw ampersand is the separator between subject and body.
    expect(href.match(/&/g)).toHaveLength(1);
    expect(href.slice(href.indexOf('&body=') + 6)).not.toMatch(/[&+ ]/);
  });

  it('uses CRLF line breaks as RFC 6068 asks', () => {
    const href = buildMailtoHref({ ...base, message: 'one\ntwo' });
    expect(href).toContain('one%0D%0Atwo');
    expect(href).not.toMatch(/[^D]%0A/);
  });
});

describe('the length cap', () => {
  it('does not cut an emoji in half, which would make encoding throw', () => {
    const request = { ...base, message: `${'a'.repeat(999)}\u{1F697}` };
    expect(() => buildMailtoHref(request)).not.toThrow();
    expect(() => buildSmsHref(request)).not.toThrow();
  });
});

describe('buildSmsHref', () => {
  it('targets the mobile number with a body that works on iOS and Android', () => {
    const href = buildSmsHref(base);
    expect(href.startsWith(`sms:${CONTACT.smsNumber}?&body=`)).toBe(true);
  });

  it('encodes ampersands, plus signs, line breaks and non-ASCII characters', () => {
    const href = buildSmsHref({ ...base, message: 'A & B +1\nZoë £5' });
    const body = href.split('&body=')[1];
    expect(body).toContain('A%20%26%20B%20%2B1%0AZo%C3%AB%20%C2%A35');
    expect(body).not.toMatch(/[&+ ]/);
  });

  it('keeps the text short enough to read: no email address line', () => {
    const body = decodeURIComponent(buildSmsHref(base).split('&body=')[1]);
    expect(body).toContain('Jane Smith');
    expect(body).toContain('07700 900123');
    expect(body).toContain('Full Valet');
  });
});
