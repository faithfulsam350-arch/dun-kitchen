export const naira = (n: number) => '₦' + n.toLocaleString('en-NG')
export const clamp = (n: number, a = 0, b = 1) => Math.min(b, Math.max(a, n))
export const pad = (n: number) => (n < 10 ? '0' + n : '' + n)
