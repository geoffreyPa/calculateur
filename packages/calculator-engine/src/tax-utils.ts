export function ttcToHt(priceTTC: number, tvaRate: number): number {
  return priceTTC / (1 + tvaRate / 100);
}

export function htToTtc(priceHT: number, tvaRate: number): number {
  return priceHT * (1 + tvaRate / 100);
}

export function roundCurrency(amount: number): number {
  return Math.round(amount * 100) / 100;
}

export function formatCurrency(amount: number, locale = 'fr-FR', currency = 'EUR'): string {
  return new Intl.NumberFormat(locale, { style: 'currency', currency }).format(amount);
}
