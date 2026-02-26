import { Card } from '@/components/dashboard'
import { Search, Plus, ChevronRight, Filter } from 'lucide-react'
import Link from 'next/link'

// Sample chart of accounts data
const accounts = [
  { number: '111100', name: 'Capital social', nameAr: 'رأس المال', class: 1, balance: 500000 },
  { number: '111600', name: 'Réserve légale', nameAr: 'الاحتياطي القانوني', class: 1, balance: 50000 },
  { number: '112000', name: 'Réserve statutaire', nameAr: 'الاحتياطي النظامي', class: 1, balance: 75000 },
  { number: '118100', name: 'Résultat de l\'exercice', nameAr: 'نتيجة السنة المالية', class: 1, balance: 125000 },
  { number: '211100', name: 'Terrains', nameAr: 'الأراضي', class: 2, balance: 850000 },
  { number: '213100', name: 'Constructions', nameAr: 'المباني', class: 2, balance: 1200000 },
  { number: '311100', name: 'Stocks de marchandises', nameAr: 'مخزون البضائع', class: 3, balance: 245000 },
  { number: '342110', name: 'Clients - Ventes au Maroc', nameAr: 'العملاء - المبيعات في المغرب', class: 4, balance: 180000 },
  { number: '514100', name: 'Banques', nameAr: 'البنوك', class: 5, balance: 320000 },
  { number: '611100', name: 'Achats de marchandises', nameAr: 'مشتريات البضائع', class: 6, balance: 450000 },
  { number: '711100', name: 'Ventes de marchandises', nameAr: 'مبيعات البضائع', class: 7, balance: 890000 },
]

const classColors: Record<number, string> = {
  1: 'bg-purple-100 text-purple-700 border-purple-300',
  2: 'bg-blue-100 text-blue-700 border-blue-300',
  3: 'bg-green-100 text-green-700 border-green-300',
  4: 'bg-yellow-100 text-yellow-700 border-yellow-300',
  5: 'bg-cyan-100 text-cyan-700 border-cyan-300',
  6: 'bg-red-100 text-red-700 border-red-300',
  7: 'bg-emerald-100 text-emerald-700 border-emerald-300',
  8: 'bg-orange-100 text-orange-700 border-orange-300',
  9: 'bg-gray-100 text-gray-700 border-gray-300',
}

export default function ChartOfAccountsPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
            <Link href="/accounting" className="hover:text-gray-700">Comptabilité</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900">Plan comptable</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Plan comptable (CGNC)</h1>
          <p className="text-gray-600 mt-1">Plan comptable conforme aux normes marocaines</p>
        </div>
        <Link
          href="/accounting/chart-of-accounts/new"
          className="inline-flex items-center gap-2 bg-accounting-DEFAULT text-white px-4 py-2 rounded-lg font-medium hover:bg-accounting-dark transition-colors"
        >
          <Plus className="w-4 h-4" />
          Nouveau compte
        </Link>
      </div>

      {/* Filters */}
      <Card className="!p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher par numéro ou nom..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accounting-DEFAULT focus:border-accounting-DEFAULT"
            />
          </div>
          <div className="flex gap-2">
            <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accounting-DEFAULT">
              <option value="">Toutes les classes</option>
              <option value="1">Classe 1 - Capital</option>
              <option value="2">Classe 2 - Immobilisations</option>
              <option value="3">Classe 3 - Stocks</option>
              <option value="4">Classe 4 - Tiers</option>
              <option value="5">Classe 5 - Trésorerie</option>
              <option value="6">Classe 6 - Charges</option>
              <option value="7">Classe 7 - Produits</option>
              <option value="8">Classe 8 - Résultats</option>
              <option value="9">Classe 9 - Analytique</option>
            </select>
            <button className="inline-flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              <Filter className="w-4 h-4" />
              Filtres
            </button>
          </div>
        </div>
      </Card>

      {/* Accounts Table */}
      <Card className="!p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  N° Compte
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Libellé
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Libellé (AR)
                </th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Classe
                </th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Solde
                </th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 bg-white">
              {accounts.map((account) => (
                <tr key={account.number} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="font-mono font-medium text-gray-900">{account.number}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-900">{account.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-500 text-right" dir="rtl">
                    {account.nameAr}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center">
                    <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold border ${classColors[account.class]}`}>
                      {account.class}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right font-medium">
                    {account.balance.toLocaleString('fr-MA')} MAD
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center">
                    <Link
                      href={`/accounting/chart-of-accounts/${account.number}`}
                      className="text-accounting-DEFAULT hover:text-accounting-dark font-medium text-sm"
                    >
                      Détails
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-gray-200">
          <p className="text-sm text-gray-500">Affichage de 1 à 11 sur 89 comptes</p>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm text-gray-600 hover:bg-gray-50 disabled:opacity-50" disabled>
              Précédent
            </button>
            <button className="px-3 py-1.5 bg-accounting-DEFAULT text-white rounded-lg text-sm">
              1
            </button>
            <button className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm text-gray-600 hover:bg-gray-50">
              2
            </button>
            <button className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm text-gray-600 hover:bg-gray-50">
              3
            </button>
            <button className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm text-gray-600 hover:bg-gray-50">
              Suivant
            </button>
          </div>
        </div>
      </Card>
    </div>
  )
}
