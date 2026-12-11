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
