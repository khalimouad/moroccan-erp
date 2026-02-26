// Moroccan VAT (TVA) Configuration
// Taxe sur la Valeur Ajoutée

export const VAT_RATES = {
  STANDARD: 20,      // Taux normal
  REDUCED_1: 14,     // Taux réduit 1 (hôtels, restaurants)
  REDUCED_2: 10,     // Taux réduit 2 (alimentation, eau)
  SUPER_REDUCED: 7,  // Taux super réduit (produits de base)
  EXEMPT: 0,         // Exonéré
} as const

export type VatRate = typeof VAT_RATES[keyof typeof VAT_RATES]

// VAT Regimes
export type VatRegime = 'encaissement' | 'debit'

// Products/Services VAT categories
export const VAT_CATEGORIES = {
  // 20% - Standard rate
  STANDARD: {
    rate: 20,
    description: 'Taux normal',
    examples: [
      'Produits manufacturés',
      'Services professionnels',
      'Équipements',
      'Vêtements',
      'Meubles',
    ],
  },
  
  // 14% - Reduced rate
  REDUCED_14: {
    rate: 14,
    description: 'Taux réduit',
    examples: [
      'Hôtellerie',
      'Restauration',
      'Services bancaires',
      'Transport de personnes',
    ],
  },
  
  // 10% - Reduced rate
  REDUCED_10: {
    rate: 10,
    description: 'Taux réduit',
    examples: [
      'Produits alimentaires',
      'Eau',
      'Électricité (usage domestique)',
      'Livres et publications',
    ],
  },
  
  // 7% - Super reduced
  SUPER_REDUCED: {
    rate: 7,
    description: 'Taux super réduit',
    examples: [
      'Produits de première nécessité',
      'Médicaments',
      'Sucre',
      'Huile',
    ],
  },
  
  // Exempt
  EXEMPT: {
    rate: 0,
    description: 'Exonéré',
    examples: [
      'Exportations',
      'Services médicaux',
      'Enseignement',
      'Associations à but non lucratif',
    ],
  },
} as const

// Calculate VAT amount
export function calculateVat(
  amountExcludingVat: number,
  vatRate: VatRate = VAT_RATES.STANDARD
): number {
  return (amountExcludingVat * vatRate) / 100
}

// Calculate amount including VAT
export function calculateAmountIncludingVat(
  amountExcludingVat: number,
  vatRate: VatRate = VAT_RATES.STANDARD
): number {
  return amountExcludingVat * (1 + vatRate / 100)
}

// Extract VAT from amount including VAT
export function extractVatFromInclusive(
  amountIncludingVat: number,
  vatRate: VatRate = VAT_RATES.STANDARD
): number {
  return (amountIncludingVat * vatRate) / (100 + vatRate)
}

// Calculate amount excluding VAT from amount including VAT
export function extractAmountExcludingVat(
  amountIncludingVat: number,
  vatRate: VatRate = VAT_RATES.STANDARD
): number {
  return (amountIncludingVat * 100) / (100 + vatRate)
}

// VAT Declaration periods
export type DeclarationPeriod = 'monthly' | 'quarterly'

// VAT Declaration structure
export interface VatDeclaration {
  period: string
  year: number
  month?: number
  quarter?: number
  
  // VAT Collected (TVA Facturée)
  vatCollected: {
    rate7: number
    rate10: number
    rate14: number
    rate20: number
    total: number
  }
  
  // VAT Deductible (TVA Récupérable)
  vatDeductible: {
    onGoods: number      // Sur biens
    onServices: number   // Sur services
    onAssets: number     // Sur immobilisations
    total: number
  }
  
  // Results
  vatDue: number         // TVA due (collected - deductible)
  vatCredit: number      // Crédit de TVA (if deductible > collected)
  previousCredit: number // Crédit reporté du mois précédent
  
  // Payment
  amountToPay: number
}

// Calculate VAT declaration
export function calculateVatDeclaration(
  collected: { rate7: number; rate10: number; rate14: number; rate20: number },
  deductible: { onGoods: number; onServices: number; onAssets: number },
  previousCredit: number = 0
): VatDeclaration {
  const vatCollectedTotal = collected.rate7 + collected.rate10 + collected.rate14 + collected.rate20
  const vatDeductibleTotal = deductible.onGoods + deductible.onServices + deductible.onAssets
  
  const difference = vatCollectedTotal - vatDeductibleTotal
  
  let vatDue = 0
  let vatCredit = 0
  let amountToPay = 0
  
  if (difference > 0) {
    vatDue = difference
    // Apply previous credit
    if (previousCredit >= vatDue) {
      vatCredit = previousCredit - vatDue
      amountToPay = 0
    } else {
      amountToPay = vatDue - previousCredit
      vatCredit = 0
    }
  } else {
    vatCredit = Math.abs(difference) + previousCredit
  }
  
  return {
    period: '',
    year: new Date().getFullYear(),
    vatCollected: {
      ...collected,
      total: vatCollectedTotal,
    },
    vatDeductible: {
      ...deductible,
      total: vatDeductibleTotal,
    },
    vatDue,
    vatCredit,
    previousCredit,
    amountToPay,
  }
}

// VAT reporting intervals (deadlines)
export const VAT_DEADLINES = {
  // Monthly declaration: by the 20th of the following month
  MONTHLY: {
    day: 20,
    description: 'Avant le 20 du mois suivant',
  },
  // Quarterly declaration: by the 20th of the month following the quarter
  QUARTERLY: {
    months: [1, 4, 7, 10], // January, April, July, October
    day: 20,
    description: 'Avant le 20 du mois suivant le trimestre',
  },
} as const

// Is a company eligible for quarterly declarations?
// Companies with turnover < 1,000,000 MAD/year can declare quarterly
export function isEligibleForQuarterlyVat(annualTurnover: number): boolean {
  return annualTurnover < 1_000_000
}
