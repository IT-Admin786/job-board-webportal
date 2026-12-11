export const NAME_REGEX = /^[a-zA-Z\u00C0-\u024F\s'-]*$/;

export const MOBILE_REGEX = /^([0-9]{10})?$/;

export const HTTPS_REGEX = /^https?:\/\//i;

export const LINKEDIN_URL_REGEX =
  /^https?:\/\/([a-z0-9-]+\.)*linkedin\.com(\/|$)/i;

export const UPPERCASE_REGEX = /[A-Z]/;

export const DIGIT_REGEX = /\d/;

export const SPECIAL_CHARACTER_REGEX = /[^A-Za-z0-9]/;

export const NUMERIC_REGEX = /^\d+$/;

/** Iframe embeds allowed in blog content: YouTube and Vimeo players only. */
export const TRUSTED_EMBED_URL_REGEX =
  /^https:\/\/(www\.)?(youtube\.com|youtube-nocookie\.com)\/embed\/|^https:\/\/player\.vimeo\.com\/video\//;
export const DIGITS_ONLY_REGEX = /^\d+$/;

export const NON_PAY_AMOUNT_CHARS_REGEX = /[^\d.]/g;

/** The protocol and "www." of a URL, dropped to show a shorter link. */
export const URL_PROTOCOL_AND_WWW_REGEX = /^https?:\/\/(www\.)?/i;

/** The US "+1" in front of a 10-digit number. */
export const US_COUNTRY_CODE_REGEX = /^\+1(?=\d{10}$)/;
