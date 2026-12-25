import 'server-only';
import { headers } from 'next/headers';

/** '' on admin.<domain>, where addresses are clean; '/super-admin' everywhere else. */
export function adminBase(): string {
    return (headers().get('host') ?? '').startsWith('admin.') ? '' : '/super-admin';
}
