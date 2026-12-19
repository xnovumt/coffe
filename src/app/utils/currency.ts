const copFormatter = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0
});

/**
 * Formats a numeric or numeric-string value as Colombian Pesos (e.g. "$12.000").
 */
export function formatCOP(value: number | string): string {
  const num = typeof value === 'number' ? value : Number.parseFloat(value);
  if (!Number.isFinite(num)) return '$0';
  return copFormatter.format(Math.round(num)).replace(/\s+/g, '');
}
