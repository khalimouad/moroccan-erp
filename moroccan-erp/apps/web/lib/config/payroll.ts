// Moroccan Payroll Calculation Functions
// Calcul de la Paie Marocaine

// ============================================
// IR (Impôt sur le Revenu) - Income Tax
// ============================================

// IR Tax Brackets (2024/2025 Finance Law)
// Tranches barème IR
const IR_BRACKETS = [
  { min: 0, max: 3000, rate: 0, deduction: 0 },
  { min: 3000, max: 5000, rate: 10, deduction: 300 },
  { min: 5000, max: 10000, rate: 20, deduction: 800 },
  { min: 10000, max: 15000, rate: 30, deduction: 1800 },
  { min: 15000, max: 20000, rate: 34, deduction: 2400 },
  { min: 20000, max: Infinity, rate: 38, deduction: 3200 },
] as const

// Calculate IR (Impôt sur le Revenu)
export function calculateIR(taxableIncome: number): number {
  const bracket = IR_BRACKETS.find(b => taxableIncome > b.min && taxableIncome <= b.max)
  if (!bracket) {
    // Use highest bracket for income > 20000
    const highest = IR_BRACKETS[IR_BRACKETS.length - 1]
    return (taxableIncome * highest.rate) / 100 - highest.deduction
  }
  return (taxableIncome * bracket.rate) / 100 - bracket.deduction
}

// Calculate IR with family deductions
export function calculateIRWithDeductions(
  taxableIncome: number,
  familySituation: {
    spouseWorking: boolean      // Conjoint travaillant
    dependentChildren: number    // Enfants à charge (max 6)
  }
): number {
  let baseIR = calculateIR(taxableIncome)
  
  // Family deduction for spouse working
  if (familySituation.spouseWorking) {
    baseIR -= 200 // 200 MAD deduction
  }
  
  // Child deduction (30 MAD per child, max 6)
  const childDeduction = Math.min(familySituation.dependentChildren, 6) * 30
  baseIR -= childDeduction
  
  // IR cannot be negative
  return Math.max(0, baseIR)
}

// Professional expenses deduction (20% of gross, max 30,000 MAD/year = 2,500 MAD/month)
export function calculateProfessionalExpensesDeduction(grossSalary: number): number {
  const annualDeduction = (grossSalary * 12 * 20) / 100
  const maxAnnualDeduction = 30000
  const actualAnnualDeduction = Math.min(annualDeduction, maxAnnualDeduction)
  return actualAnnualDeduction / 12 // Monthly deduction
}

// ============================================
// CNSS (Caisse Nationale de Sécurité Sociale)
// ============================================

const CNSS_RATES = {
  // Plafonnée (capped at 6,000 MAD)
  PLAFONNEE: {
    employer: 6.40,
    employee: 4.48,
    ceiling: 6000,
  },
  // Non-plafonnée (no ceiling)
  NON_PLAFONNEE: {
    employer: 8.98,
    employee: 2.26,
  },
} as const

// Calculate CNSS contributions
export function calculateCNSS(grossSalary: number): {
  employer: number
  employee: number
  total: number
  breakdown: {
    plafonnee: { base: number; employer: number; employee: number }
    nonPlafonnee: { base: number; employer: number; employee: number }
  }
} {
  // Plafonnée (capped portion)
  const plafonneeBase = Math.min(grossSalary, CNSS_RATES.PLAFONNEE.ceiling)
  const plafonneeEmployer = (plafonneeBase * CNSS_RATES.PLAFONNEE.employer) / 100
  const plafonneeEmployee = (plafonneeBase * CNSS_RATES.PLAFONNEE.employee) / 100
  
  // Non-plafonnée (full salary)
  const nonPlafonneeBase = grossSalary
  const nonPlafonneeEmployer = (nonPlafonneeBase * CNSS_RATES.NON_PLAFONNEE.employer) / 100
  const nonPlafonneeEmployee = (nonPlafonneeBase * CNSS_RATES.NON_PLAFONNEE.employee) / 100
  
  const employerTotal = plafonneeEmployer + nonPlafonneeEmployer
  const employeeTotal = plafonneeEmployee + nonPlafonneeEmployee
  
  return {
    employer: Math.round(employerTotal * 100) / 100,
    employee: Math.round(employeeTotal * 100) / 100,
    total: Math.round((employerTotal + employeeTotal) * 100) / 100,
    breakdown: {
      plafonnee: {
        base: plafonneeBase,
        employer: Math.round(plafonneeEmployer * 100) / 100,
        employee: Math.round(plafonneeEmployee * 100) / 100,
      },
      nonPlafonnee: {
        base: nonPlafonneeBase,
        employer: Math.round(nonPlafonneeEmployer * 100) / 100,
        employee: Math.round(nonPlafonneeEmployee * 100) / 100,
      },
    },
  }
}

// ============================================
// AMO (Assurance Maladie Obligatoire)
// ============================================

const AMO_RATES = {
  employer: 1.60,
  employee: 0.50,
} as const

// Calculate AMO contributions
export function calculateAMO(grossSalary: number): {
  employer: number
  employee: number
  total: number
} {
  const employer = (grossSalary * AMO_RATES.employer) / 100
  const employee = (grossSalary * AMO_RATES.employee) / 100
  
  return {
    employer: Math.round(employer * 100) / 100,
    employee: Math.round(employee * 100) / 100,
    total: Math.round((employer + employee) * 100) / 100,
  }
}

// ============================================
// Seniority Bonus (Prime d'Ancienneté)
// ============================================

const SENIORITY_BONUS_RATES = [
  { minYears: 2, maxYears: 5, rate: 5 },
  { minYears: 5, maxYears: 12, rate: 10 },
  { minYears: 12, maxYears: 20, rate: 15 },
  { minYears: 20, maxYears: 25, rate: 20 },
  { minYears: 25, maxYears: Infinity, rate: 25 },
] as const

// Calculate seniority bonus
export function calculateSeniorityBonus(
  baseSalary: number,
  yearsOfService: number
): number {
  if (yearsOfService < 2) return 0
  
  const bracket = SENIORITY_BONUS_RATES.find(
    b => yearsOfService >= b.minYears && yearsOfService < b.maxYears
  )
  if (!bracket) {
    // Use highest bracket
    const highest = SENIORITY_BONUS_RATES[SENIORITY_BONUS_RATES.length - 1]
    return (baseSalary * highest.rate) / 100
  }
  
  return (baseSalary * bracket.rate) / 100
}

// ============================================
// Full Payroll Calculation
// ============================================

export interface PayrollInput {
  employee: {
    baseSalary: number
    hourlyRate?: number
    hireDate: Date
    familySituation: {
      spouseWorking: boolean
      dependentChildren: number
    }
  }
  period: {
    month: number
    year: number
  }
  additional: {
    overtimeHours?: number
    overtimeRate?: number  // Default 1.25x or 1.50x depending on hours
    bonuses?: number
    commissions?: number
    advanceDeduction?: number
    otherDeductions?: number
  }
}

export interface PayrollResult {
  // Earnings
  earnings: {
    baseSalary: number
    overtime: number
    seniorityBonus: number
    bonuses: number
    commissions: number
    grossTotal: number
  }
  
  // Social contributions (employee)
  socialContributions: {
    cnss: number
    amo: number
    cimr?: number    // Pension fund (optional)
    mutuelle?: number // Health insurance (optional)
    total: number
  }
  
  // Tax
  tax: {
    professionalExpensesDeduction: number
    taxableIncome: number
    ir: number
  }
  
  // Other deductions
  otherDeductions: {
    advance: number
    other: number
    total: number
  }
  
  // Results
  totalDeductions: number
  netSalary: number
  
  // Employer costs
  employerCosts: {
    cnss: number
    amo: number
    cimr?: number
    mutuelle?: number
    total: number
  }
  
  // Total cost to employer
  totalCostToEmployer: number
}

// Calculate full payroll
export function calculatePayroll(input: PayrollInput): PayrollResult {
  const { employee, period, additional } = input
  
  // Calculate years of service
  const now = new Date(period.year, period.month - 1)
  const yearsOfService = 
    (now.getTime() - employee.hireDate.getTime()) / (1000 * 60 * 60 * 24 * 365.25)
  
  // Calculate earnings
  const baseSalary = employee.baseSalary
  const overtime = (additional.overtimeHours || 0) * (additional.overtimeRate || (employee.hourlyRate || baseSalary / 191) * 1.25)
  const seniorityBonus = calculateSeniorityBonus(baseSalary, yearsOfService)
  const bonuses = additional.bonuses || 0
  const commissions = additional.commissions || 0
  const grossTotal = baseSalary + overtime + seniorityBonus + bonuses + commissions
  
  // Calculate social contributions (employee)
  const cnssResult = calculateCNSS(grossTotal)
  const cnss = cnssResult.employee
  const amo = calculateAMO(grossTotal).employee
  const cimr = 0 // Would be calculated based on company policy
  const mutuelle = 0 // Would be calculated based on company policy
  const socialTotal = cnss + amo + cimr + mutuelle
  
  // Calculate IR
  const professionalExpensesDeduction = calculateProfessionalExpensesDeduction(grossTotal)
  const taxableIncome = grossTotal - socialTotal - professionalExpensesDeduction
  const ir = calculateIRWithDeductions(taxableIncome, employee.familySituation)
  
  // Other deductions
  const advanceDeduction = additional.advanceDeduction || 0
  const otherDeductions = additional.otherDeductions || 0
  const otherTotal = advanceDeduction + otherDeductions
  
  // Total deductions
  const totalDeductions = socialTotal + ir + otherTotal
  
  // Net salary
  const netSalary = grossTotal - totalDeductions
  
  // Employer costs
  const employerCnss = cnssResult.employer
  const employerAmo = calculateAMO(grossTotal).employer
  const employerTotal = employerCnss + employerAmo
  
  // Total cost to employer
  const totalCostToEmployer = grossTotal + employerTotal
  
  return {
    earnings: {
      baseSalary,
      overtime,
      seniorityBonus,
      bonuses,
      commissions,
      grossTotal,
    },
    socialContributions: {
      cnss,
      amo,
      cimr: cimr || undefined,
      mutuelle: mutuelle || undefined,
      total: socialTotal,
    },
    tax: {
      professionalExpensesDeduction,
      taxableIncome,
      ir,
    },
    otherDeductions: {
      advance: advanceDeduction,
      other: otherDeductions,
      total: otherTotal,
    },
    totalDeductions,
    netSalary,
    employerCosts: {
      cnss: employerCnss,
      amo: employerAmo,
      total: employerTotal,
    },
    totalCostToEmployer,
  }
}

// ============================================
// Leave (Congés) Calculation
// ============================================

// Standard leave: 1.5 days per month
export const LEAVE_ACCRUAL_RATE = 1.5 // days per month

// Calculate leave balance
export function calculateLeaveBalance(
  hireDate: Date,
  daysTaken: number,
  currentDate: Date = new Date()
): {
  accrued: number
  taken: number
  balance: number
} {
  const monthsWorked = 
    (currentDate.getFullYear() - hireDate.getFullYear()) * 12 +
    (currentDate.getMonth() - hireDate.getMonth())
  
  const accrued = monthsWorked * LEAVE_ACCRUAL_RATE
  const balance = accrued - daysTaken
  
  return {
    accrued: Math.round(accrued * 10) / 10,
    taken: daysTaken,
    balance: Math.round(balance * 10) / 10,
  }
}

// ============================================
// CNSS Declaration (État 9421)
// ============================================

export interface CnssDeclaration9421 {
  period: { month: number; year: number }
  employees: Array<{
    name: string
    cin: string
    cnssNumber: string
    daysWorked: number
    grossSalary: number
    cnssEmployee: number
    cnssEmployer: number
    amoEmployee: number
    amoEmployer: number
  }>
  totals: {
    totalGross: number
    totalCnssEmployee: number
    totalCnssEmployer: number
    totalAmoEmployee: number
    totalAmoEmployer: number
    totalToPay: number
  }
}

// Format currency for display
export function formatMAD(amount: number): string {
  return new Intl.NumberFormat('fr-MA', {
    style: 'currency',
    currency: 'MAD',
    minimumFractionDigits: 2,
  }).format(amount)
}
