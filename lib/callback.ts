/**
 * Builds the prefilled email and text message for the "Request a call back" form.
 * There is no backend: the visitor's own email or messaging app opens and they press send.
 */

export const CONTACT = {
  email: 'wardxxx@aol.com',
  /** Number as shown on the page, for display. */
  phoneDisplay: '07956 494 838',
  /** Number without spaces, for tel: and sms: links. */
  smsNumber: '07956494838',
} as const;

export type CallbackRequest = {
  name: string;
  phone: string;
  email?: string;
  packageName: string;
  packagePrice?: string;
  message: string;
};

const MAX_MESSAGE_LENGTH = 1000;

/** Collapses a single-line field: control characters and line breaks become spaces. */
function oneLine(value: string | undefined): string {
  // eslint-disable-next-line no-control-regex
  return (value ?? '').replace(/[\u0000-\u001f\u007f]+/g, ' ').replace(/ {2,}/g, ' ').trim();
}

function multiLine(value: string | undefined): string {
  return (value ?? '')
    .replace(/\r\n?/g, '\n')
    // eslint-disable-next-line no-control-regex
    .replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, '')
    .trim()
    .slice(0, MAX_MESSAGE_LENGTH)
    // The cut can leave half of a surrogate pair, which encodeURIComponent rejects.
    .replace(/[\ud800-\udbff]$/, '');
}

export function buildCallbackMessage(request: CallbackRequest): { subject: string; body: string } {
  const name = oneLine(request.name);
  const phone = oneLine(request.phone);
  const email = oneLine(request.email);
  const packageName = oneLine(request.packageName);
  const packagePrice = oneLine(request.packagePrice);
  const message = multiLine(request.message);

  const packageLine = packagePrice ? `${packageName} (${packagePrice})` : packageName;

  const lines = [
    'Hello, I would like a call back about a valet.',
    '',
    `Name: ${name}`,
    `Phone: ${phone}`,
    ...(email ? [`Email: ${email}`] : []),
    `Package: ${packageLine}`,
    '',
    'Vehicle and requirements:',
    message,
  ];

  return { subject: `Call back request: ${packageName}`, body: lines.join('\n') };
}

/** Percent-encodes with CRLF line breaks, as RFC 6068 asks for mailto bodies. */
function encodeMailto(text: string): string {
  return encodeURIComponent(text.replace(/\n/g, '\r\n'));
}

export function buildMailtoHref(request: CallbackRequest): string {
  const { subject, body } = buildCallbackMessage(request);
  return `mailto:${CONTACT.email}?subject=${encodeMailto(subject)}&body=${encodeMailto(body)}`;
}

/**
 * `sms:number?&body=` is the form that opens a prefilled message on both iOS and Android.
 * The text is shorter than the email: a text should be quick to read.
 */
export function buildSmsHref(request: CallbackRequest): string {
  const name = oneLine(request.name);
  const phone = oneLine(request.phone);
  const packageName = oneLine(request.packageName);
  const message = multiLine(request.message);

  const text = [
    `Hello, call back request for ${packageName}.`,
    `Name: ${name}`,
    `Phone: ${phone}`,
    message,
  ].join('\n');

  return `sms:${CONTACT.smsNumber}?&body=${encodeURIComponent(text)}`;
}
