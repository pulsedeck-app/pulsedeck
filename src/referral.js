const STORAGE_KEY = 'pulsedeck_referral'

function isValidReferral(value) {
  return (
    typeof value === 'string' &&
    /^[A-Za-z0-9_-]{1,128}$/.test(value)
  )
}

function captureReferral() {
  if (typeof window === 'undefined') return

  try {
    const params = new URLSearchParams(window.location.search)
    const referral = params.get('ref')

    if (isValidReferral(referral)) {
      window.localStorage.setItem(STORAGE_KEY, referral)
    }
  } catch {
    // Ignore URL or localStorage errors.
  }
}

captureReferral()

export function getSavedReferral() {
  if (typeof window === 'undefined') return null

  try {
    const referral = window.localStorage.getItem(STORAGE_KEY)
    return isValidReferral(referral) ? referral : null
  } catch {
    return null
  }
}

export function clearSavedReferral() {
  if (typeof window === 'undefined') return

  try {
    window.localStorage.removeItem(STORAGE_KEY)
  } catch {
    // Ignore localStorage errors.
  }
}
