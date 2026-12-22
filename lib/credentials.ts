/**
 * Licence details shown on the site so visitors can check them with the
 * Office of Insurance Commission (OIC). Leave a value empty to hide it.
 */
export const credentials = {
  /** Life insurance agent licence number issued by the OIC. */
  lifeAgentLicence: "6701061078",
  /** Investment consultant (IC) licence number, if shown. */
  icLicence: "134943",
  /** MDRT member ID. */
  mdrt: "10381423",
}

/** One short line for footers and badges, e.g. "OIC licence no. 123 · MDRT member no. 456". */
export function credentialLine(): string {
  const parts: string[] = []
  if (credentials.lifeAgentLicence) parts.push(`OIC life agent licence no. ${credentials.lifeAgentLicence}`)
  if (credentials.icLicence) parts.push(`IC licence no. ${credentials.icLicence}`)
  if (credentials.mdrt) parts.push(`MDRT member no. ${credentials.mdrt}`)
  return parts.join(" · ")
}
