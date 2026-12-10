import type { ApiErrorPayload } from '@/types/api';

export type ApiErrorKind =
  | 'VALIDATION'
  | 'UNAUTHORIZED'
  | 'FORBIDDEN'
  | 'NOT_FOUND'
  | 'CONFLICT'
  | 'RATE_LIMITED'
  | 'SERVER'
  | 'NETWORK';

export class VenuoApiError extends Error {
  readonly kind: ApiErrorKind;
  readonly status?: number;
  readonly code?: string;
  readonly fieldErrors?: Record<string, string[]>;

  constructor(options: {
    kind: ApiErrorKind;
    message: string;
    status?: number;
    code?: string;
    fieldErrors?: Record<string, string[]>;
  }) {
    super(options.message);
    this.name = 'VenuoApiError';
    this.kind = options.kind;
    this.status = options.status;
    this.code = options.code;
    this.fieldErrors = options.fieldErrors;
  }

  /**
   * Maps error kind to an i18n key under the `errors` namespace.
   */
  get i18nKey(): string {
    switch (this.kind) {
      case 'NETWORK':
        return 'errors.network';
      case 'RATE_LIMITED':
        return 'errors.rateLimited';
      case 'UNAUTHORIZED':
        return 'errors.unauthorized';
      case 'FORBIDDEN':
        return 'errors.forbidden';
      case 'NOT_FOUND':
        return 'errors.notFound';
      case 'CONFLICT':
        return 'errors.conflict';
      default:
        return 'errors.server';
    }
  }
}

export function mapHttpStatusToErrorKind(status: number): ApiErrorKind {
  if (status === 400 || status === 422) return 'VALIDATION';
  if (status === 401) return 'UNAUTHORIZED';
  if (status === 403) return 'FORBIDDEN';
  if (status === 404) return 'NOT_FOUND';
  if (status === 409) return 'CONFLICT';
  if (status === 429) return 'RATE_LIMITED';
  return 'SERVER';
}

export function buildApiErrorFromResponse(status: number, payload?: Partial<ApiErrorPayload>): VenuoApiError {
  const kind = mapHttpStatusToErrorKind(status);
  return new VenuoApiError({
    kind,
    status,
    code: payload?.code,
    message: payload?.message ?? `Request failed with status ${status}`,
    fieldErrors: payload?.fieldErrors,
  });
}
