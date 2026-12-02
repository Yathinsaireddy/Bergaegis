export type EarlyAccessRole =
  | 'Engineering'
  | 'Security'
  | 'Leadership'
  | 'Operations';

export interface EarlyAccessSubmission {
  email: string;
  role: EarlyAccessRole;
  submittedAt: string;
}

export interface EarlyAccessResult {
  accepted: boolean;
  message: string;
  submission: EarlyAccessSubmission;
}

const DEFAULT_API_ENDPOINT = '/api/early-access';
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateEarlyAccessEmail(email: string): string | null {
  const trimmed = email.trim();
  if (!trimmed) {
    return 'Please enter your work email address.';
  }
  if (!EMAIL_PATTERN.test(trimmed)) {
    return 'Please enter a valid email address (for example, name@company.com).';
  }
  return null;
}

/**
 * Submits early-access requests directly to the Vercel serverless endpoint
 * (/api/early-access), which dispatches email via server-side environment
 * variables without exposing recipient credentials in client code.
 */
export async function submitEarlyAccessRequest(
  email: string,
  role: EarlyAccessRole
): Promise<EarlyAccessResult> {
  const trimmedEmail = email.trim();
  const endpoint =
    import.meta.env.VITE_EARLY_ACCESS_ENDPOINT?.trim() || DEFAULT_API_ENDPOINT;

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      email: trimmedEmail,
      role,
    }),
  });

  const contentType = response.headers.get('content-type') || '';
  let payload: {
    accepted?: boolean;
    message?: string;
    error?: string;
    submittedAt?: string;
  } | null = null;

  if (contentType.includes('application/json')) {
    try {
      payload = await response.json();
    } catch {
      payload = null;
    }
  }

  if (!response.ok) {
    if (response.status === 404 && endpoint === DEFAULT_API_ENDPOINT) {
      throw new Error(
        'The /api/early-access endpoint is active once deployed on Vercel (or when running locally with "vercel dev").'
      );
    }

    throw new Error(
      payload?.error ||
        `Unable to deliver request right now (HTTP ${response.status}).`
    );
  }

  return {
    accepted: true,
    message:
      payload?.message ||
      'Your early-access request has been delivered directly to our team.',
    submission: {
      email: trimmedEmail,
      role,
      submittedAt: payload?.submittedAt || new Date().toISOString(),
    },
  };
}
