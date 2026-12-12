/**
 * Mavly does not currently ship a dedicated in-app support route or a verified
 * support email address. Use a configured destination when one is provided;
 * otherwise fall back to the existing public founder contact channel linked in
 * the site footer rather than inventing an email address.
 */
const CONFIGURED_SUPPORT_URL = (
  import.meta.env.VITE_SUPPORT_URL as string | undefined
)?.trim();

const EXISTING_CONTACT_CHANNEL = 'https://www.linkedin.com/in/founderofmavly/';

export const supportDestinationUrl =
  CONFIGURED_SUPPORT_URL || EXISTING_CONTACT_CHANNEL;

export const supportDestinationIsExternal = /^https?:\/\//i.test(
  supportDestinationUrl
);
