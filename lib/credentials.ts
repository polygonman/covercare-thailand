/**
 * Licence details shown on the site so visitors can check them with the
 * Office of Insurance Commission (OIC). Leave a value empty to hide it.
 */
export const credentials = {
  /** Life insurance agent licence number issued by the OIC. */
  lifeAgentLicence: "",
  /** Investment consultant (IC) licence number, if shown. */
  icLicence: "",
  /** MDRT membership year(s), e.g. "2025, 2026". */
  mdrt: "",
}

/** One short line for footers and badges, e.g. "OIC licence no. 123 · MDRT 2026". */
export function credentialLine(): string {
  const parts: string[] = []
  if (credentials.lifeAgentLicence) parts.push(`OIC life agent licence no. ${credentials.lifeAgentLicence}`)
  if (credentials.icLicence) parts.push(`IC licence no. ${credentials.icLicence}`)
  if (credentials.mdrt) parts.push(`MDRT member ${credentials.mdrt}`)
  return parts.join(" · ")
}
