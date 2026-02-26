import { Card } from '@/components/dashboard'
import { Plus, ChevronRight, BarChart2, PieChart, TrendingUp, FileText, Download, Clock } from 'lucide-react'
import Link from 'next/link'

const reportTemplates = [
  {
    id: 'RPT-001',
    name: 'Performance commerciale par client',
    description: 'Analyse du chiffre d affaires, nombre de commandes et marge par client sur une periode donnee',
    category: 'Ventes',
    icon: 'trending',
    lastRun: '20/02/2025',
    color: 'bg-sales-light text-sales-DEFAULT',
  },
  {
    id: 'RPT-002',
    name: 'Analyse des achats fournisseurs',
    description: 'Synthese des achats par fournisseur avec comparaison des prix et delais de livraison',
    category: 'Achats',
    icon: 'bar',
    lastRun: '18/02/2025',
    color: 'bg-purchases-light text-purchases-DEFAULT',
  },
  {
    id: 'RPT-003',
    name: 'Stock valorise par categorie',
    description: 'Valeur du stock actuel par categorie de produit avec alertes de rupture',
    category: 'Stock',
    icon: 'pie',
    lastRun: '15/02/2025',
    color: 'bg-inventory-light text-inventory-DEFAULT',
  },
  {
    id: 'RPT-004',
    name: 'Tableau de bord DRH mensuel',
    description: 'Synthese RH mensuelle - effectifs, absences, masse salariale, heures supplementaires',
    category: 'RH',
    icon: 'file',
    lastRun: '01/02/2025',
    color: 'bg-hr-light text-hr-DEFAULT',
  },
  {
    id: 'RPT-005',
    name: 'Situation financiere clients',
    description: 'Encours clients, factures impayees, delais de paiement moyens et retards',
    category: 'Facturation',
    icon: 'trending',
    lastRun: '22/02/2025',
    color: 'bg-primary-50 text-primary-600',
  },
  {
    id: 'RPT-006',
    name: 'Rapprochement bancaire',
    description: 'Comparaison des ecritures comptables avec les releves bancaires par compte',
    category: 'Comptabilite',
    icon: 'bar',
    lastRun: '10/02/2025',
    color: 'bg-accounting-light text-accounting-DEFAULT',
  },
]

function ReportIcon({ type }: { type: string }) {
  if (type === 'trending') return <TrendingUp className="w-6 h-6" />
  if (type === 'pie') return <PieChart className="w-6 h-6" />
  if (type === 'file') return <FileText className="w-6 h-6" />
  return <BarChart2 className="w-6 h-6" />
}

export default function CustomReportsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
            <Link href="/reports" className="hover:text-gray-700">Rapports</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900">Rapports personnalises</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Rapports personnalises</h1>
          <p className="text-gray-600 mt-1">Creez et gerez vos rapports sur mesure</p>
        </div>
        <Link
          href="/reports/custom/new"
          className="inline-flex items-center gap-2 bg-reports-DEFAULT text-white px-4 py-2 rounded-lg font-medium hover:bg-reports-dark transition-colors"
        >
          <Plus className="w-4 h-4" />
          Creer un rapport
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-reports-light rounded-xl">
            <BarChart2 className="w-6 h-6 text-reports-DEFAULT" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Rapports crees</p>
            <p className="text-2xl font-bold text-gray-900">6</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-green-50 rounded-xl">
            <Clock className="w-6 h-6 text-green-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Executions ce mois</p>
            <p className="text-2xl font-bold text-gray-900">24</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-blue-50 rounded-xl">
            <Download className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Rapports exportes</p>
            <p className="text-2xl font-bold text-gray-900">18</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-purple-50 rounded-xl">
            <FileText className="w-6 h-6 text-purple-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Planifies</p>
            <p className="text-2xl font-bold text-gray-900">3</p>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {reportTemplates.map((rpt) => (
          <Card key={rpt.id} className="hover:shadow-md transition-shadow">
            <div className="flex items-start gap-4">
              <div className={`p-3 rounded-xl ${rpt.color}`}>
                <ReportIcon type={rpt.icon} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-semibold text-gray-900 leading-snug">{rpt.name}</h3>
                  <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full whitespace-nowrap">
                    {rpt.category}
                  </span>
                </div>
                <p className="text-sm text-gray-500 mt-1 leading-relaxed">{rpt.description}</p>
                <div className="flex items-center justify-between mt-4">
                  <span className="text-xs text-gray-400">Dernier: {rpt.lastRun}</span>
                  <div className="flex gap-2">
                    <button className="inline-flex items-center gap-1 text-sm text-reports-DEFAULT hover:underline font-medium">
                      <BarChart2 className="w-3 h-3" />
                      Executer
                    </button>
                    <button className="inline-flex items-center gap-1 text-sm text-gray-500 hover:underline">
                      <Download className="w-3 h-3" />
                      Export
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
