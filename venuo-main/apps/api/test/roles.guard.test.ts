import { ForbiddenException, UnauthorizedException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { describe, expect, it } from 'vitest';
import { RolesGuard } from '../src/common/guards/roles.guard';

function makeContext(user?: { id: string; role: string }) {
  return {
    getHandler: () => ({}),
    getClass: () => ({}),
    switchToHttp: () => ({
      getRequest: () => ({ user }),
    }),
  } as never;
}

describe('RolesGuard (Server-side RBAC)', () => {
  it('rejects unauthenticated requests with 401 Unauthorized', () => {
    const reflector = {
      getAllAndOverride: () => ['ADMIN_SUPER'],
    } as unknown as Reflector;
    const guard = new RolesGuard(reflector);

    expect(() => guard.canActivate(makeContext(undefined))).toThrow(UnauthorizedException);
  });

  it('rejects CUSTOMER on ORGANIZER/ADMIN endpoints with 403 Forbidden', () => {
    const reflector = {
      getAllAndOverride: () => ['ORGANIZER_OWNER', 'ADMIN_SUPER'],
    } as unknown as Reflector;
    const guard = new RolesGuard(reflector);

    expect(() => guard.canActivate(makeContext({ id: 'u1', role: 'CUSTOMER' }))).toThrow(
      ForbiddenException,
    );
  });

  it('allows matching role', () => {
    const reflector = {
      getAllAndOverride: () => ['ORGANIZER_OWNER'],
    } as unknown as Reflector;
    const guard = new RolesGuard(reflector);

    expect(guard.canActivate(makeContext({ id: 'u1', role: 'ORGANIZER_OWNER' }))).toBe(true);
  });
});
