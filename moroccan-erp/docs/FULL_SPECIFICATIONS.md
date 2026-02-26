# Moroccan ERP - Complete Module Specifications

## Complete Requirements Document
*Inspired by: Odoo, Sage, SAP, CIEL, Al Khabir, Integrale*

---

# TABLE OF CONTENTS

1. [Accounting (Comptabilité)](#1-accounting-comptabilité)
2. [Purchases (Achats)](#2-purchases-achats)
3. [Inventory (Stocks)](#3-inventory-stocks)
4. [Invoicing (Facturation)](#4-invoicing-facturation)
5. [Sales (Ventes)](#5-sales-ventes)
6. [HR & Payroll (RH & Paie)](#6-hr--payroll-rh--paie)
7. [Reports (Rapports)](#7-reports-rapports)
8. [Settings (Paramètres)](#8-settings-paramètres)

---

# 1. Accounting (Comptabilité)

## 1.1 Overview Page `/accounting`

### Dashboard Widgets
| Widget | Description |
|--------|-------------|
| Balance Mensuelle | Graph showing monthly debit/credit balance |
| Trésorerie | Current cash position |
| Échéances | Upcoming payments/receipts |
| Alertes | Missing entries, unbalanced journals |

### Quick Actions
- Nouvelle écriture
- Lettrage
- Rapprochement bancaire
- Clôture mensuelle

---

## 1.2 Chart of Accounts `/accounting/chart-of-accounts`

### Page: List View

**Filters:**
| Field | Type | Options |
|-------|------|---------|
| Class | Dropdown | 1-9 |
| Category | Dropdown | Capital, Immobilisations, Stocks, etc. |
| Actif | Toggle | Yes/No |
| Recherche | Text | Account number or name |

**Table Columns:**
| Column | Type | Description |
|--------|------|-------------|
| N° Compte | String(6) | e.g., 711100 |
| Libellé FR | String | French name |
| Libellé AR | String | Arabic name |
| Classe | Integer | 1-9 |
| Catégorie | String | Category name |
| Parent | String | Parent account |
| Solde Débit | Decimal | Debit balance |
| Solde Crédit | Decimal | Credit balance |
| Lettrable | Boolean | Can be reconciled |
| Actif | Boolean | Active status |

### Page: Detail/Edit `/accounting/chart-of-accounts/[id]`

**Form Fields:**
```
┌─────────────────────────────────────────────────────────┐
│ PLAN COMPTABLE - Modifier un compte                     │
├─────────────────────────────────────────────────────────┤
│                                                         │
│ N° Compte *          [______] (6 digits, unique)       │
│                                                         │
│ Classe *             [▼ Select 1-9]                     │
│                                                         │
│ Catégorie *          [▼ Based on class]                 │
│                                                         │
│ Libellé (FR) *       [________________________]         │
│                                                         │
│ Libellé (AR)         [________________________] RTL     │
│                                                         │
│ Compte Parent        [▼ Search accounts]                │
│                                                         │
│ ☐ Compte Lettrable  (Allow reconciliation)             │
│                                                         │
│ ☐ Autoriser les écritures (Allow journal entries)      │
│                                                         │
│ ☐ Compte Actif                                       │
│                                                         │
│                    [Annuler]  [Enregistrer]             │
└─────────────────────────────────────────────────────────┘
```

**CGNC Classes Reference:**
| Class | Name FR | Name AR | Description |
|-------|---------|---------|-------------|
| 1 | Capital | رأس المال | Comptes de capitaux |
| 2 | Immobilisations | التثبيتات | Actifs immobilisés |
| 3 | Stocks | المخزونات | Stocks et en-cours |
| 4 | Tiers | الأطراف | Clients, fournisseurs, État |
| 5 | Trésorerie | الخزينة | Comptes financiers |
| 6 | Charges | الأعباء | Charges d'exploitation |
| 7 | Produits | المنتجات | Produits d'exploitation |
| 8 | Résultats | النتائج | Comptes de résultats |
| 9 | Comptabilité analytique | المحاسبة التحليلية | Cost accounting |

---

## 1.3 Journals `/accounting/journals`

### Page: List View

**Table Columns:**
| Column | Type | Description |
|--------|------|-------------|
| Code | String(3) | ACH, VTE, TRE, OD, ANO |
| Libellé | String | Journal name |
| Type | Enum | purchase, sales, cash, bank, general, opening |
| Dernière pièce | Date | Last entry date |
| Nb écritures | Integer | Count of entries |
| Statut | Enum | Actif/Clôturé |

### Page: Journal Detail `/accounting/journals/[code]`

**Header Info:**
- Journal code and name
- Period selection
- Total debit/credit for period
| Balance status

**Actions:**
- Nouvelle écriture
- Importer écritures
- Exporter
- Clôturer période

---

## 1.4 Journal Entries `/accounting/entries`

### Page: List View

**Filters:**
| Field | Type | Description |
|-------|------|-------------|
| Période | Date range | From - To |
| Journal | Dropdown | ACH, VTE, TRE, OD |
| Statut | Dropdown | Brouillon, Validé, Lettré |
| Tiers | Search | Third party |
| Montant | Range | Min - Max |

**Table Columns:**
| Column | Type | Description |
|--------|------|-------------|
| N° Pièce | String | Entry number (auto-generated) |
| Date | Date | Entry date |
| Journal | String | Journal code |
| Réf | String | External reference |
| Libellé | String | Description |
| Débit | Decimal | Total debit |
| Crédit | Decimal | Total credit |
| Statut | Badge | Brouillon/Validé/Letré |
| Lettrage | String | Reconciliation code |
| Créé par | String | User name |
| Date création | DateTime | Timestamp |

### Page: New Entry `/accounting/entries/new`

**Form Fields:**
```
┌─────────────────────────────────────────────────────────────┐
│ NOUVELLE ÉCRITURE COMPTABLE                                  │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ Journal *          [▼ ACH - Achats         ]                │
│                                                             │
│ Date *             [📅 __/__/____]                          │
│                                                             │
│ Référence          [________________________]               │
│                                                             │
│ Libellé *          [________________________]               │
│                                                             │
│ Pièce jointe       [📎 Joindre fichier]                    │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│ LIGNES DE L'ÉCRITURE                                        │
│                                                             │
│ ┌─────────────────────────────────────────────────────────┐│
│ │ N° Compte │ Libellé      │ Tiers │ Débit    │ Crédit   ││
│ ├─────────────────────────────────────────────────────────┤│
│ │ [______]  │ ____________ │ [__]  │ [______] │ [______] ││
│ │ [______]  │ ____________ │ [__]  │ [______] │ [______] ││
│ │ [______]  │ ____________ │ [__]  │ [______] │ [______] ││
│ └─────────────────────────────────────────────────────────┘│
│                                                             │
│ [+ Ajouter une ligne]                                       │
│                                                             │
│ Total Débit:  10,000.00   Total Crédit:  10,000.00  ✓      │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│                    [Annuler]  [Brouillon]  [Valider]        │
└─────────────────────────────────────────────────────────────┘
```

**Validation Rules:**
- Total Debit must equal Total Credit
- Account must allow entries
- Date must be within open fiscal year
- Journal must be active

---

## 1.5 Third Parties `/accounting/third-parties`

### Page: List View

**Filters:**
| Field | Type | Options |
|-------|------|---------|
| Type | Dropdown | Client, Fournisseur, Salarié, État, Autre |
| Statut | Dropdown | Actif, Inactif |
| Solde | Dropdown | Tous, Non soldé, Soldé |
| Recherche | Text | Name, code, ICE |

**Table Columns:**
| Column | Type | Description |
|--------|------|-------------|
| Code | String | Unique identifier |
| Type | Badge | Client/Fournisseur/etc. |
| Nom | String | Name |
| ICE | String(15) | Identifiant Commun |
| Ville | String | City |
| Solde | Decimal | Current balance |
| Limite crédit | Decimal | Credit limit |
| Statut | Badge | Actif/Inactif |

### Page: New/Edit `/accounting/third-parties/new`

**Form Fields:**
```
┌─────────────────────────────────────────────────────────────┐
│ FICHE TIERS                                                  │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ INFORMATIONS GÉNÉRALES                                      │
│ ───────────────────────────────────────────────────────────│
│ Type *              [▼ Client]                              │
│ Code *              [________________] (auto or manual)     │
│ Nom *               [________________________________]      │
│ Nom AR              [________________________________] RTL  │
│ ICE                 [_______________] (15 chars)            │
│ RC                  [________________________________]      │
│ IF                  [________________________________]      │
│ Patente             [________________________________]      │
│ CNSS                [________________________________]      │
│ CIN                 [__________] (for individuals)          │
│                                                             │
│ CONTACT                                                     │
│ ───────────────────────────────────────────────────────────│
│ Adresse             [________________________________]      │
│ Ville               [________________________________]      │
│ Code Postal         [__________]                            │
│ Pays                [▼ Maroc]                               │
│ Téléphone           [________________]                      │
│ Email               [________________]                      │
│ Site Web            [________________]                      │
│ Contact             [________________________________]      │
│                                                             │
│ PARAMÈTRES COMPTABLES                                       │
│ ───────────────────────────────────────────────────────────│
│ Compte collectif    [▼ 4111 - Clients]                      │
│ Conditions paiement [▼ 30 jours]                            │
│ Limite crédit       [__________] MAD                        │
│ Régime TVA          [▼ Sur encaissement]                    │
│ ☐ Exonéré TVA                                             │
│ Taux remise         [____] %                                │
│                                                             │
│ BANQUE (pour virements)                                     │
│ ───────────────────────────────────────────────────────────│
│ Nom banque          [________________________________]      │
│ RIB                 [____________________]                  │
│ IBAN                [________________________________]      │
│                                                             │
│ NOTES                                                       │
│ ───────────────────────────────────────────────────────────│
│ [________________________________________________]          │
│ [________________________________________________]          │
│                                                             │
│ ☐ Tiers actif                                             │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│               [Annuler]  [Enregistrer]                      │
└─────────────────────────────────────────────────────────────┘
```

---

## 1.6 Bank Reconciliation `/accounting/reconciliation`

### Page: Bank Accounts List

**Table Columns:**
| Column | Type | Description |
|--------|------|-------------|
| Compte | String | Account number (5111) |
| Banque | String | Bank name |
| N° Compte | String | Account number |
| Solde comptable | Decimal | Accounting balance |
| Solde bancaire | Decimal | Bank statement balance |
| Écart | Decimal | Difference |
| Dernier rapprochement | Date | Last reconciliation |

### Page: Reconciliation Detail `/accounting/reconciliation/[accountId]`

**Layout:**
```
┌─────────────────────────────────────────────────────────────┐
│ RAPPROCHEMENT BANCAIRE - BMCE 01178000001234567890          │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ Période: [Janvier 2024 ▼]    Solde initial: 50,000.00 MAD │
│                                                             │
│ ┌─────────────────────────────────────────────────────────┐│
│ │ FICHIER BANCAIRE                                        ││
│ │ [Importer CSV/MT940]  [BMCE ▼]                          ││
│ │                                                         ││
│ │ Date      │ Libellé           │ Débit  │ Crédit │ Lettré││
│ │ 15/01/24  │ VIREMENT CLIENT   │        │15000.00│  ✓   ││
│ │ 16/01/24  │ CHEQUE 12345      │ 5000.00│        │  ✓   ││
│ │ 17/01/24  │ PRELEVEMENT EDF   │ 2500.00│        │  ○   ││
│ └─────────────────────────────────────────────────────────┘│
│                                                             │
│ ┌─────────────────────────────────────────────────────────┐│
│ │ ÉCRITURES COMPTABLES                                    ││
│ │                                                         ││
│ │ Date      │ Libellé           │ Débit  │ Crédit │ Lettré││
│ │ 15/01/24  │ VTE Virement XYZ  │        │15000.00│  ✓   ││
│ │ 16/01/24  │ TRE Chèque 12345  │ 5000.00│        │  ✓   ││
│ └─────────────────────────────────────────────────────────┘│
│                                                             │
│ Solde final comptable:  57,500.00 MAD                      │
│ Solde final bancaire:   57,500.00 MAD                      │
│ Écart:                  0.00 MAD                        ✓  │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│               [Annuler]  [Valider rapprochement]            │
└─────────────────────────────────────────────────────────────┘
```

**Supported Bank Formats:**
| Bank | Format | Fields Required |
|------|--------|-----------------|
| Attijariwafa Bank | CSV, MT940 | Date, Montant, Libellé |
| BMCE Bank | CSV, MT940 | Date, Montant, Référence |
| BMCI | CSV, MT940 | Date, Montant, Libellé |
| Banque Populaire | CSV | Date, Montant, Détail |
| CIH | CSV | Date, Montant, Libellé |
| CFG Bank | CSV | Date, Montant, Référence |

---

## 1.7 Fiscal Years `/accounting/fiscal-years`

### Page: List View

**Table Columns:**
| Column | Type | Description |
|--------|------|-------------|
| Exercice | String | Year name |
| Date début | Date | Start date |
| Date fin | Date | End date |
| Statut | Badge | Ouvert/Clôturé |
| Clôturé le | Date | Closing date |
| Clôturé par | String | User name |

### Page: Close Fiscal Year

**Modal:**
```
┌─────────────────────────────────────────────────────────────┐
│ CLÔTURE DE L'EXERCICE                                       │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ Exercice: 2023                                              │
│ Période: 01/01/2023 - 31/12/2023                           │
│                                                             │
│ Vérifications avant clôture:                               │
│ ☑ Toutes les écritures sont validées                       │
│ ☑ Balance est équilibrée                                   │
│ ☑ Aucune pièce en brouillon                                │
│ ☐ Rapprochements bancaires à jour                          │
│                                                             │
│ Opérations de clôture:                                     │
│ ☐ Générer écritures de résultat                            │
│ ☐ Reporter le résultat sur l'exercice N+1                  │
│                                                             │
│ Mot de passe requis: [________________]                     │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│               [Annuler]  [Clôturer l'exercice]              │
└─────────────────────────────────────────────────────────────┘
```

---

## 1.8 Accounting History `/accounting/history`

### Page: Audit Trail

**Filters:**
| Field | Type | Description |
|-------|------|-------------|
| Période | Date range | From - To |
| Utilisateur | Dropdown | User selection |
| Action | Dropdown | Création, Modification, Suppression |
| Table | Dropdown | journal_entries, chart_of_accounts, etc. |

**Table Columns:**
| Column | Type | Description |
|--------|------|-------------|
| Date/Heure | DateTime | Action timestamp |
| Utilisateur | String | User name |
| Action | Badge | Créé/Modifié/Supprimé |
| Table | String | Affected table |
| Enregistrement | String | Record ID/description |
| Ancienne valeur | String | Before (JSON) |
| Nouvelle valeur | String | After (JSON) |
| IP | String | IP address |

---

# 2. Purchases (Achats)

## 2.1 Overview Page `/purchases`

### Dashboard Stats
| Stat | Description |
|------|-------------|
| Commandes en cours | Purchase orders pending |
| Réceptions attendues | Expected deliveries |
| Factures à payer | Unpaid invoices |
| Dépenses du mois | Monthly expenses |

### Charts
- Achats par fournisseur
- Évolution mensuelle
- Répartition par catégorie

---

## 2.2 Price Requests `/purchases/requests`

### Page: List View

**Table Columns:**
| Column | Type | Description |
|--------|------|-------------|
| N° Demande | String | Request number |
| Date | Date | Request date |
| Demandeur | String | Requester name |
| Département | String | Department |
| Motif | String | Reason |
| Nb articles | Integer | Item count |
| Statut | Badge | En attente/Approuvé/Refusé/Commandé |

### Page: New Request `/purchases/requests/new`

**Form Fields:**
```
┌─────────────────────────────────────────────────────────────┐
│ DEMANDE DE PRIX                                              │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ INFORMATIONS                                                │
│ ───────────────────────────────────────────────────────────│
│ N° Demande         [DP-2024-0001] (auto)                    │
│ Date *             [📅 __/__/____]                          │
│ Demandeur *        [▼ Current user]                         │
│ Département *      [▼ Sélectionner]                         │
│ Motif *            [________________________________]      │
│ Date souhaitée     [📅 __/__/____]                          │
│                                                             │
│ ARTICLES DEMANDÉS                                          │
│ ───────────────────────────────────────────────────────────│
│ ┌─────────────────────────────────────────────────────────┐│
│ │ Produit │ Description │ Qté │ Unité │ Estimation       ││
│ ├─────────────────────────────────────────────────────────┤│
│ │ [▼]     │ ___________ │ [__]│ [▼]   │ [_______] MAD    ││
│ │ [▼]     │ ___________ │ [__]│ [▼]   │ [_______] MAD    ││
│ └─────────────────────────────────────────────────────────┘│
│                                                             │
│ [+ Ajouter une ligne]                                       │
│                                                             │
│ FOURNISSEURS SUGGÉRÉS                                       │
│ ───────────────────────────────────────────────────────────│
│ ☐ Fournisseur Alpha - Casablanca                           │
│ ☐ Fournisseur Beta - Rabat                                 │
│ ☐ Autre fournisseur: [▼ Rechercher]                        │
│                                                             │
│ COMMENTAIRES                                               │
│ ───────────────────────────────────────────────────────────│
│ [________________________________________________]          │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│               [Annuler]  [Soumettre]                        │
└─────────────────────────────────────────────────────────────┘
```

---

## 2.3 Purchase Orders `/purchases/orders`

### Page: List View

**Filters:**
| Field | Type | Options |
|-------|------|---------|
| Période | Date range | From - To |
| Fournisseur | Dropdown | All suppliers |
| Statut | Dropdown | Brouillon, Commandé, Partiel, Reçu, Annulé |
| Réception | Dropdown | En attente, Partiel, Complet |

**Table Columns:**
| Column | Type | Description |
|--------|------|-------------|
| N° BC | String | Order number |
| Date | Date | Order date |
| Fournisseur | String | Supplier name |
| Réf fournisseur | String | Supplier reference |
| Livraison prévue | Date | Expected delivery |
| Montant HT | Decimal | Amount excl. VAT |
| TVA | Decimal | VAT amount |
| Montant TTC | Decimal | Amount incl. VAT |
| Réceptionné | Decimal | Received amount |
| Statut | Badge | Order status |
| Statut réception | Badge | Reception status |

### Page: New Order `/purchases/orders/new`

**Form Fields:**
```
┌─────────────────────────────────────────────────────────────┐
│ BON DE COMMANDE FOURNISSEUR                                 │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ INFORMATIONS                                                │
│ ───────────────────────────────────────────────────────────│
│ N° BC *           [BCF-2024-0001] (auto)                    │
│ Date *            [📅 __/__/____]                           │
│ Fournisseur *     [▼ Rechercher fournisseur]                │
│                   ICE: _______________                      │
│                   RC: _______________                       │
│ Réf fournisseur   [________________________]                │
│ Demande d'achat   [▼ DP-2024-0001 - Optionnel]              │
│ Livraison prévue* [📅 __/__/____]                           │
│ Adresse livraison [▼ Entrepôt Casablanca]                   │
│ Conditions        [▼ 30 jours]                              │
│ Mode paiement     [▼ Virement]                              │
│                                                             │
│ LIGNES DE COMMANDE                                          │
│ ───────────────────────────────────────────────────────────│
│ ┌─────────────────────────────────────────────────────────┐│
│ │ Code │ Produit │ Qté │ Unité │ PU HT │ TVA │ Rem │ Total││
│ ├─────────────────────────────────────────────────────────┤│
│ │[▼]   │________│[___]│ [▼]  │[____]│[▼]%│[___]│[____]││
│ │[▼]   │________│[___]│ [▼]  │[____]│[▼]%│[___]│[____]││
│ └─────────────────────────────────────────────────────────┘│
│                                                             │
│ [+ Ajouter une ligne]                                       │
│                                                             │
│ TOTAUX                                                     │
│ ───────────────────────────────────────────────────────────│
│ Total HT:                              45,000.00 MAD       │
│ TVA (20%):                              9,000.00 MAD       │
│ Total TTC:                             54,000.00 MAD       │
│                                                             │
│ NOTES                                                      │
│ ───────────────────────────────────────────────────────────│
│ [________________________________________________]          │
│                                                             │
│ ☐ Commander maintenant (envoyer au fournisseur)           │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│      [Annuler]  [Enregistrer brouillon]  [Commander]        │
└─────────────────────────────────────────────────────────────┘
```

---

## 2.4 Reception Notes `/purchases/receipts`

### Page: List View

**Table Columns:**
| Column | Type | Description |
|--------|------|-------------|
| N° BR | String | Reception number |
| Date | Date | Reception date |
| BC Référence | String | Purchase order |
| Fournisseur | String | Supplier name |
| Entrepôt | String | Warehouse |
| Qté commandée | Decimal | Ordered qty |
| Qté reçue | Decimal | Received qty |
| Écart | Decimal | Difference |
| Statut | Badge | Partiel/Complet/Avec écart |

### Page: New Reception `/purchases/receipts/new`

**Form Fields:**
```
┌─────────────────────────────────────────────────────────────┐
│ BON DE RÉCEPTION                                            │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ INFORMATIONS                                                │
│ ───────────────────────────────────────────────────────────│
│ N° BR *           [BR-2024-0001] (auto)                     │
│ Date *            [📅 __/__/____]                           │
│ BC Référence *    [▼ BCF-2024-0001]                         │
│ Fournisseur       [Fournisseur Alpha] (from BC)             │
│ Entrepôt *        [▼ Casablanca]                            │
│ N° BL Fournisseur [________________________]                │
│                                                             │
│ ARTICLES À RÉCEPTIONNER                                     │
│ ───────────────────────────────────────────────────────────│
│ ┌─────────────────────────────────────────────────────────┐│
│ │ Produit │ Commandé │ Reçu │ Écart │ PU │ Contrôle Qualité│
│ ├─────────────────────────────────────────────────────────┤│
│ │ PRD-001 │    100   │[100]│   0   │450 │   ☑ Conforme    ││
│ │ PRD-002 │     50   │ [48]│  -2   │120 │   ☐ Non conforme││
│ └─────────────────────────────────────────────────────────┘│
│                                                             │
│ ⚠ Écarts détectés: 2 articles non conformes                 │
│                                                             │
│ GESTION DES ÉCARTS                                          │
│ ───────────────────────────────────────────────────────────│
│ ○ Accepter tout (créer un avoir fournisseur)               │
│ ○ Refuser les non conformes (retour)                       │
│ ○ Accepter avec réserves                                   │
│                                                             │
│ COMMENTAIRES                                               │
│ ───────────────────────────────────────────────────────────│
│ [________________________________________________]          │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│               [Annuler]  [Valider réception]                │
└─────────────────────────────────────────────────────────────┘
```

**Automation on Validation:**
1. Create stock movement (ENTRÉE)
2. Update product stock quantity
3. Update average cost (CMUP)
4. Link to purchase order

---

## 2.5 Supplier Invoices `/purchases/invoices`

### Page: List View

**Filters:**
| Field | Type | Options |
|-------|------|---------|
| Période | Date range | From - To |
| Fournisseur | Dropdown | All suppliers |
| Statut | Dropdown | Brouillon, En attente, Payée, Partielle |
| Échéance | Dropdown | En retard, Cette semaine, Ce mois |

**Table Columns:**
| Column | Type | Description |
|--------|------|-------------|
| N° Facture | String | Invoice number |
| N° Facture FRS | String | Supplier invoice number |
| Date | Date | Invoice date |
| Échéance | Date | Due date |
| Fournisseur | String | Supplier name |
| Montant TTC | Decimal | Total incl. VAT |
| Payé | Decimal | Paid amount |
| Reste | Decimal | Remaining |
| Statut | Badge | Payment status |
| Jours retard | Integer | Days overdue |

### Page: Match Invoice `/purchases/invoices/new`

**Three-Way Match:**
```
┌─────────────────────────────────────────────────────────────┐
│ FACTURE FOURNISSEUR - Rapprochement                         │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ INFORMATIONS FACTURE                                        │
│ ───────────────────────────────────────────────────────────│
│ Fournisseur *     [▼ Fournisseur Alpha]                     │
│ N° Facture FRS *  [________________________]                │
│ Date facture *    [📅 __/__/____]                           │
│ Date échéance *   [📅 __/__/____]                           │
│                                                             │
│ DOCUMENTS À RAPPROCHER                                      │
│ ───────────────────────────────────────────────────────────│
│                                                             │
│ BC Référence      [▼ BCF-2024-0001]  Montant: 54,000 MAD   │
│ BR Référence      [▼ BR-2024-0001]   Réceptionné: 53,280   │
│                                                             │
│ VÉRIFICATION AUTOMATIQUE                                    │
│ ───────────────────────────────────────────────────────────│
│ ☑ BC → BR : Écarts acceptés                               │
│ ☐ BR → Facture : Montants différents                       │
│                                                             │
│ LIGNES FACTURE                                              │
│ ───────────────────────────────────────────────────────────│
│ ┌─────────────────────────────────────────────────────────┐│
│ │ Produit │ Qté BC │ Qté BR │ Qté Fact │ PU │ Montant     ││
│ ├─────────────────────────────────────────────────────────┤│
│ │ PRD-001 │  100   │  100   │   100    │450 │ 45,000.00   ││
│ │ PRD-002 │   50   │   48   │    48    │120 │  5,760.00   ││
│ │ PRD-003 │    0   │   0    │    10    │ 25 │   250.00    ││
│ └─────────────────────────────────────────────────────────┘│
│                                                             │
│ ⚠ 1 article supplémentaire sur la facture                   │
│                                                             │
│ TOTAUX                                                     │
│ ───────────────────────────────────────────────────────────│
│ Montant BC:          54,000.00 MAD                         │
│ Montant BR:          53,280.00 MAD                         │
│ Montant Facture HT:  51,010.00 MAD                         │
│ TVA:                 10,202.00 MAD                         │
│ Montant Facture TTC: 61,212.00 MAD                        │
│                                                             │
│ Écart avec BC:       +7,212.00 MAD (+13.4%)                │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│               [Annuler]  [Valider]                          │
└─────────────────────────────────────────────────────────────┘
```

**Automation on Validation:**
1. Create journal entry in ACH journal
2. Record TVA deductible
3. Update supplier balance

---

# 3. Inventory (Stocks)

## 3.1 Overview Page `/inventory`

### Dashboard Stats
| Stat | Description |
|------|-------------|
| Valeur totale du stock | Total inventory value |
| Produits en stock | Products in stock |
| Alertes rupture | Stockout alerts |
| Mouvements du jour | Today's movements |

### Charts
- Stock par entrepôt
- Top produits mouvementés
- Évolution de la valeur

---

## 3.2 Products `/inventory/products`

### Page: List View

**Filters:**
| Field | Type | Options |
|-------|------|---------|
| Catégorie | Dropdown | All categories |
| Entrepôt | Dropdown | All warehouses |
| Stock | Dropdown | En stock, Rupture, Stock faible |
| Recherche | Text | SKU, name, barcode |

**Table Columns:**
| Column | Type | Description |
|--------|------|-------------|
| Image | Image | Product image |
| SKU | String | Product code |
| Code-barres | String | Barcode |
| Nom | String | Product name |
| Catégorie | String | Category |
| Unité | String | Unit |
| Stock total | Decimal | Total quantity |
| Stock dispo | Decimal | Available (total - reserved) |
| Stock min | Decimal | Minimum level |
| Prix achat | Decimal | Purchase price |
| Prix vente | Decimal | Sale price |
| TVA | Decimal | VAT rate |
| Statut | Badge | Actif/Rupture/Stock faible |

### Page: New Product `/inventory/products/new`

**Form Fields:**
```
┌─────────────────────────────────────────────────────────────┐
│ FICHE PRODUIT                                               │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ INFORMATIONS GÉNÉRALES                                      │
│ ───────────────────────────────────────────────────────────│
│ SKU *             [________________] (unique)                │
│ Code-barres       [________________]                        │
│ Nom *             [________________________________]        │
│ Nom AR            [________________________________] RTL    │
│ Description       [________________________________]        │
│ Catégorie *       [▼ Sélectionner]                          │
│ Marque            [________________]                        │
│                                                   [📁 Photo]│
│                                                             │
│ UNITÉ & CONDITIONNEMENT                                     │
│ ───────────────────────────────────────────────────────────│
│ Unité de vente *  [▼ PCS]                                   │
│ Poids unitaire    [________] kg                             │
│ Volume unitaire   [________] m³                             │
│ Colisage          [________] unités/colis                   │
│                                                             │
│ PRIX                                                        │
│ ───────────────────────────────────────────────────────────│
│ Prix d'achat HT   [____________] MAD                        │
│ Prix de vente HT* [____________] MAD                        │
│ Taux TVA *        [▼ 20%]                                   │
│ Marge             [____] % (calculé)                        │
│                                                             │
│ GESTION DU STOCK                                            │
│ ───────────────────────────────────────────────────────────│
│ ☐ Produit stockable                                       │
│ Stock minimum     [________] (alerte)                       │
│ Stock maximum     [________]                               │
│ Point de commande [________] (réapprovisionnement)         │
│ Méthode valuation [▼ CMUP]                                  │
│                                                             │
│ EMPLACEMENTS PAR DÉFAUT                                     │
│ ───────────────────────────────────────────────────────────│
│ Entrepôt          [▼ Casablanca]                            │
│ Zone              [▼ Zone A]                                │
│ Étagère           [________]                                │
│                                                             │
│ COMPTABILITÉ                                                │
│ ───────────────────────────────────────────────────────────│
│ Compte stock      [▼ 3111 - Marchandises]                   │
│ Compte vente      [▼ 7111 - Ventes de marchandises]         │
│ Compte achat      [▼ 6111 - Achats de marchandises]         │
│                                                             │
│ ☐ Produit actif                                           │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│               [Annuler]  [Enregistrer]                      │
└─────────────────────────────────────────────────────────────┘
```

---

## 3.3 Warehouses `/inventory/warehouses`

### Page: List View

**Table Columns:**
| Column | Type | Description |
|--------|------|-------------|
| Code | String | Warehouse code |
| Nom | String | Warehouse name |
| Succursale | String | Branch |
| Adresse | String | Address |
| Ville | String | City |
| Nb produits | Integer | Product count |
| Valeur stock | Decimal | Stock value |
| Capacité | Decimal | Capacity % |
| Statut | Badge | Actif/Inactif |

### Page: Warehouse Detail

**Dashboard:**
- Stock value
| Product count
| Last movement
| Capacity gauge

**Stock List by Warehouse**

---

## 3.4 Stock Movements `/inventory/movements`

### Page: List View

**Filters:**
| Field | Type | Options |
|-------|------|---------|
| Type | Dropdown | Entrée, Sortie, Transfert, Régularisation |
| Entrepôt | Dropdown | All warehouses |
| Période | Date range | From - To |
| Produit | Search | SKU or name |
| Référence | Text | Document reference |

**Table Columns:**
| Column | Type | Description |
|--------|------|-------------|
| N° Mouvement | String | Movement number |
| Date | DateTime | Movement date |
| Type | Badge | Entrée/Sortie/Transfert |
| Produit | String | Product SKU |
| Description | String | Product name |
| Entrepôt source | String | Source warehouse |
| Entrepôt dest. | String | Destination warehouse |
| Quantité | Decimal | Quantity (+/-) |
| PU | Decimal | Unit cost |
| Valeur | Decimal | Total value |
| Réf document | String | Source document |
| Motif | String | Reason |
| Utilisateur | String | Created by |

### Page: New Movement `/inventory/movements/new`

**Form Fields:**
```
┌─────────────────────────────────────────────────────────────┐
│ MOUVEMENT DE STOCK                                          │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ Type de mouvement * [▼ Entrée]                              │
│                                                             │
│ ┌─────────────────────────────────────────────────────────┐│
│ │ ENTRÉE                                                  ││
│ ├─────────────────────────────────────────────────────────┤│
│ │ Source *       [▼ Réception fournisseur]                ││
│ │                Options: Réception, Inventaire, Retour,  ││
│ │                        Transfert interne, Autre         ││
│ │                                                         ││
│ │ Document réf.  [________________________]               ││
│ │ Entrepôt *     [▼ Casablanca]                           ││
│ │ Emplacement    [▼ Zone A - Étagère 1]                   ││
│ └─────────────────────────────────────────────────────────┘│
│                                                             │
│ PRODUITS                                                   │
│ ───────────────────────────────────────────────────────────│
│ ┌─────────────────────────────────────────────────────────┐│
│ │ Produit │ Description │ Qté │ PU │ Valeur │ Motif       ││
│ ├─────────────────────────────────────────────────────────┤│
│ │ [▼]     │ ___________ │[__]│[___]│[______]│[_________] ││
│ └─────────────────────────────────────────────────────────┘│
│                                                             │
│ [+ Ajouter une ligne]                                       │
│                                                             │
│ COMMENTAIRE                                                │
│ ───────────────────────────────────────────────────────────│
│ [________________________________________________]          │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│               [Annuler]  [Valider le mouvement]             │
└─────────────────────────────────────────────────────────────┘
```

**Movement Types:**

| Type | French | Trigger | Stock Effect |
|------|--------|---------|--------------|
| IN | Entrée | Réception fournisseur, Retour client, Inventaire | + Quantity |
| OUT | Sortie | Livraison client, Perte, Inventaire | - Quantity |
| TRANSFER | Transfert | Internal transfer | Move between warehouses |
| ADJUSTMENT | Régularisation | Physical inventory | +/- Based on count |

---

## 3.5 Stock Status `/inventory/stock`

### Page: Stock by Product

**Table Columns:**
| Column | Type | Description |
|--------|------|-------------|
| SKU | String | Product code |
| Produit | String | Product name |
| Entrepôt | String | Warehouse |
| Emplacement | String | Location |
| Quantité | Decimal | Current quantity |
| Réservé | Decimal | Reserved quantity |
| Disponible | Decimal | Available quantity |
| CMUP | Decimal | Weighted avg cost |
| Valeur | Decimal | Stock value |
| Dernier mouvement | Date | Last movement |

### Page: Stock Alerts `/inventory/stock?alert=true`

**Shows products with:**
- Stock below minimum
| Stock at 0 (rupture)
| Reserved > available

---

## 3.6 Physical Inventory `/inventory/physical`

### Page: Inventory Sessions List

**Table Columns:**
| Column | Type | Description |
|--------|------|-------------|
| N° Inventaire | String | Inventory number |
| Date | Date | Inventory date |
| Entrepôt | String | Warehouse |
| Statut | Badge | En cours/Terminé/Validé |
| Écarts | Integer | Discrepancy count |
| Valeur écarts | Decimal | Discrepancy value |

### Page: New Physical Inventory

**Form Fields:**
```
┌─────────────────────────────────────────────────────────────┐
│ INVENTAIRE PHYSIQUE                                         │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ INFORMATIONS                                                │
│ ───────────────────────────────────────────────────────────│
│ N° Inventaire     [INV-2024-0001] (auto)                    │
│ Date *            [📅 __/__/____]                           │
│ Entrepôt *        [▼ Casablanca]                            │
│ Responsable       [▼ Admin]                                 │
│                                                             │
│ COMPTAGE                                                    │
│ ───────────────────────────────────────────────────────────│
│ Mode             [○ Complet  ○ Par catégorie  ○ Par zone]   │
│                                                             │
│ ┌─────────────────────────────────────────────────────────┐│
│ │ Produit │ Théorique │ Compté │ Écart │ PU │ Valeur écart│
│ ├─────────────────────────────────────────────────────────┤│
│ │ PRD-001 │    100    │ [___] │ [___] │450 │   [______]  ││
│ │ PRD-002 │     50    │ [___] │ [___] │120 │   [______]  ││
│ └─────────────────────────────────────────────────────────┘│
│                                                             │
│ [Importer depuis CSV]  [Imprimer feuille de comptage]       │
│                                                             │
│ TOTAL ÉCARTS:                                      0.00 MAD │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│               [Annuler]  [Terminer comptage]                │
└─────────────────────────────────────────────────────────────┘
```

**On Validation:**
1. Create adjustment stock movements
2. Update product quantities
3. Update stock values
4. Generate inventory report

---

## 3.7 Inventory History `/inventory/history`

Same structure as accounting audit trail, filtered for inventory tables.

---

# 4. Invoicing (Facturation)

## 4.1 Overview Page `/invoicing`

### Dashboard Stats
| Stat | Description |
|------|-------------|
| Factures du mois | Monthly invoices |
| Montant facturé | Invoiced amount |
| En attente | Pending payment |
| En retard | Overdue |

### Charts
- Encaissements mensuels
- Factures par statut
| Top clients

---

## 4.2 Invoices `/invoicing/invoices`

### Page: List View

**Filters:**
| Field | Type | Options |
|-------|------|---------|
| Période | Date range | From - To |
| Client | Dropdown | All customers |
| Statut | Dropdown | Brouillon, Envoyée, Payée, Partielle, Annulée |
| Échéance | Dropdown | En retard, 7 jours, 30 jours |

**Table Columns:**
| Column | Type | Description |
|--------|------|-------------|
| N° Facture | String | Invoice number |
| Date | Date | Invoice date |
| Client | String | Customer name |
| ICE Client | String(15) | Customer ICE |
| Échéance | Date | Due date |
| Montant HT | Decimal | Amount excl. VAT |
| TVA | Decimal | VAT amount |
| Montant TTC | Decimal | Amount incl. VAT |
| Payé | Decimal | Paid amount |
| Reste | Decimal | Remaining |
| Statut | Badge | Invoice status |
| QR Code | Icon | Electronic invoice |

### Page: New Invoice `/invoicing/invoices/new`

**Form Fields:**
```
┌─────────────────────────────────────────────────────────────┐
│ FACTURE CLIENT                                              │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ INFORMATIONS                                                │
│ ───────────────────────────────────────────────────────────│
│ N° Facture *      [FAC-2024-0001] (auto)                    │
│ Date *            [📅 __/__/____]                           │
│ Client *          [▼ Rechercher client]                     │
│                   ICE: _______________                      │
│                   RC: _______________                       │
│                   IF: _______________                       │
│ Réf client        [________________________]                │
│ BL Référence      [▼ BL-2024-0001 - Optionnel]              │
│ Mode paiement     [▼ Virement 30 jours]                     │
│ Date échéance     [📅 __/__/____] (auto from conditions)    │
│                                                             │
│ EN-TÊTE DOCUMENT (apparaît sur la facture)                 │
│ ───────────────────────────────────────────────────────────│
│ Notre réf:        [________________________]                │
│ Votre réf:        [________________________]                │
│ Objet:            [________________________]                │
│                                                             │
│ LIGNES FACTURE                                              │
│ ───────────────────────────────────────────────────────────│
│ ┌─────────────────────────────────────────────────────────┐│
│ │ Code │ Désignation │ Qté │ PU HT │ TVA │ Remise │ Total ││
│ ├─────────────────────────────────────────────────────────┤│
│ │[▼]   │____________│[___]│[_____]│[▼%]│[____] │[_____]││
│ │[▼]   │____________│[___]│[_____]│[▼%]│[____] │[_____]││
│ └─────────────────────────────────────────────────────────┘│
│                                                             │
│ [+ Ajouter ligne]  [+ Depuis BL]  [+ Depuis commande]       │
│                                                             │
│ TOTAUX                                                     │
│ ───────────────────────────────────────────────────────────│
│ Total HT:                              50,000.00 MAD       │
│ Remise globale:                        -2,500.00 MAD       │
│ Net HT:                                47,500.00 MAD       │
│ TVA (20%):                              9,500.00 MAD       │
│ ───────────────────────────────────────────────────────────│
│ Total TTC:                             57,000.00 MAD       │
│                                                             │
│ Accompte déjà versé:                        0.00 MAD       │
│ Reste à payer:                          57,000.00 MAD       │
│                                                             │
│ NOTES & CONDITIONS                                          │
│ ───────────────────────────────────────────────────────────│
│ Conditions:       [▼ 30 jours net]                          │
│ Notes:            [________________________________]        │
│                   [________________________________]        │
│                                                             │
│ Pied de page:     [________________________________]        │
│                   [________________________________]        │
│                                                             │
│ ☐ Envoyer par email après validation                      │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│  [Annuler]  [Brouillon]  [Valider & Envoyer]  [Valider]     │
└─────────────────────────────────────────────────────────────┘
```

### Page: Invoice Detail `/invoicing/invoices/[id]`

**Header:**
- Invoice info with QR code for electronic invoicing
- Customer details
- Amount summary
- Payment status

**Actions:**
- Envoyer par email
- Télécharger PDF
- Enregistrer paiement
- Créer avoir
- Annuler

**Invoice Preview (PDF format):**

```
┌─────────────────────────────────────────────────────────────┐
│                        FACTURE                               │
│                      FAC-2024-0001                          │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ [LOGO]            ENTREPRISE DEMO SARL                      │
│                    123 Avenue Mohammed V                    │
│                    Casablanca, Maroc                        │
│                    ICE: 001234567890123                     │
│                    RC: 12345 | IF: 12345678                │
│                    Patente: 12345678                        │
│                                                             │
│ ─────────────────────────────────────────────────────────── │
│                                                             │
│ FACTURÉ À:                      LIVRÉ À:                    │
│ Client XYZ SARL                 Entrepôt Casablanca         │
│ 456 Rue Hassan II               123 Avenue Mohammed V       │
│ Rabat, Maroc                    Casablanca                  │
│ ICE: 009876543210123                                        │
│ RC: 98765 | IF: 87654321                                    │
│                                                             │
│ ─────────────────────────────────────────────────────────── │
│                                                             │
│ Date: 18/02/2024               N° Facture: FAC-2024-0001   │
│ Échéance: 18/03/2024           Réf: CMD-2024-0456          │
│                                                             │
│ ─────────────────────────────────────────────────────────── │
│                                                             │
│ Code    │ Désignation       │ Qté │ PU HT │ TVA │ Total    │
│ ─────────────────────────────────────────────────────────── │
│ PRD-001 │ Produit Alpha     │ 10  │ 450.00│ 20% │ 4,500.00 │
│ PRD-002 │ Produit Beta      │  5  │ 120.00│ 20% │   600.00 │
│ PRD-003 │ Produit Gamma     │ 20  │  85.00│ 14% │ 1,700.00 │
│                                                             │
│ ─────────────────────────────────────────────────────────── │
│                                          Total HT: 6,800.00 │
│                                          TVA 20%: 1,120.00  │
│                                          TVA 14%:   238.00  │
│                                      ───────────────────── │
│                                          Total TTC: 8,158.00│
│                                                             │
│ ─────────────────────────────────────────────────────────── │
│                                                             │
│ Conditions: 30 jours net                                    │
│ RIB: 011 780 00001234567890 12                             │
│                                                             │
│ [QR CODE]                                                   │
│                                                             │
│ Merci pour votre confiance !                                │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## 4.3 Credit Notes `/invoicing/credit-notes`

### Page: New Credit Note

**Form similar to invoice with:**
- Référence facture originale
- Motif d'avoir
- Lignes à créditer (totale ou partielle)

---

## 4.4 Payments `/invoicing/payments`

### Page: List View

**Filters:**
| Field | Type | Options |
|-------|------|---------|
| Période | Date range | From - To |
| Client | Dropdown | All customers |
| Mode | Dropdown | Espèces, Chèque, Virement, LCN, Carte |
| Référence | Text | Payment reference |

**Table Columns:**
| Column | Type | Description |
|--------|------|-------------|
| N° Paiement | String | Payment number |
| Date | Date | Payment date |
| Client | String | Customer name |
| Factures | String | Linked invoices |
| Mode | Badge | Payment method |
| Référence | String | Check #, transfer ref |
| Montant | Decimal | Payment amount |
| Banque | String | Bank account |

### Page: New Payment `/invoicing/payments/new`

**Form Fields:**
```
┌─────────────────────────────────────────────────────────────┐
│ ENCAISSEMENT                                                │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ INFORMATIONS                                                │
│ ───────────────────────────────────────────────────────────│
│ N° Paiement *     [PAY-2024-0001] (auto)                    │
│ Date *            [📅 __/__/____]                           │
│ Client *          [▼ Rechercher client]                     │
│ Montant *         [____________] MAD                        │
│                                                             │
│ MODE DE PAIEMENT                                            │
│ ───────────────────────────────────────────────────────────│
│ ○ Espèces   ○ Chèque   ● Virement   ○ LCN   ○ Carte       │
│                                                             │
│ ┌─────────────────────────────────────────────────────────┐│
│ │ VIREMENT                                                ││
│ │ Banque *         [▼ BMCE - 01178000001234567890]        ││
│ │ Réf banque       [________________________]              ││
│ │ Date valeur      [📅 __/__/____]                         ││
│ └─────────────────────────────────────────────────────────┘│
│                                                             │
│ AFFECTATION AUX FACTURES                                    │
│ ───────────────────────────────────────────────────────────│
│ ┌─────────────────────────────────────────────────────────┐│
│ │ Facture │ Date │ Montant TTC │ Reste à payer │ Affecter ││
│ ├─────────────────────────────────────────────────────────┤│
│ │ FAC-001 │18/02 │  57,000.00  │   57,000.00   │[_______] ││
│ │ FAC-002 │20/02 │  23,500.00  │   23,500.00   │[_______] ││
│ └─────────────────────────────────────────────────────────┘│
│                                                             │
│ Total à affecter:          50,000.00 MAD                   │
│ Reste non affecté:          0.00 MAD                       │
│                                                             │
│ COMMENTAIRE                                                │
│ ───────────────────────────────────────────────────────────│
│ [________________________________________________]          │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│               [Annuler]  [Enregistrer]                      │
└─────────────────────────────────────────────────────────────┘
```

**Automation on Payment:**
1. Update invoice paid amounts
2. Update invoice status (partial/paid)
3. Create journal entry (TRE)
4. Update customer balance

---

## 4.5 Payment Terms Configuration

### Settings: Payment Terms

**Table:**
| Code | Name | Days | End of Month | Description |
|------|------|------|--------------|-------------|
| IMM | Comptant | 0 | No | Paiement immédiat |
| NET30 | 30 jours | 30 | No | 30 jours date facture |
| NET30FM | 30 jours fin de mois | 30 | Yes | 30 jours fin de mois |
| NET60 | 60 jours | 60 | No | 60 jours date facture |
| NET60FM | 60 jours fin de mois | 60 | Yes | 60 jours fin de mois |
| NET90 | 90 jours | 90 | No | 90 jours date facture |

---

## 4.6 Electronic Invoicing

### QR Code Generation

**Data embedded:**
```
{
  "ice": "001234567890123",
  "invoice_number": "FAC-2024-0001",
  "date": "2024-02-18",
  "amount_ht": "47500.00",
  "amount_ttc": "57000.00",
  "vat": "9500.00",
  "signature": "sha256_hash"
}
```

### SIMPL Integration

**Export formats:**
- XML (SIMPL format)
- JSON (API format)

---

# 5. Sales (Ventes)

## 5.1 Overview Page `/sales`

### Dashboard Stats
| Stat | Description |
|------|-------------|
| Ventes du mois | Monthly sales |
| Commandes en cours | Pending orders |
| Devis en attente | Pending quotes |
| Taux de conversion | Conversion rate |

---

## 5.2 Quotes (Devis) `/sales/quotations`

### Page: List View

**Filters:**
| Field | Type | Options |
|-------|------|---------|
| Période | Date range | From - To |
| Client | Dropdown | All customers |
| Statut | Dropdown | Brouillon, Envoyé, Accepté, Refusé, Expiré, Converti |

**Table Columns:**
| Column | Type | Description |
|--------|------|-------------|
| N° Devis | String | Quote number |
| Date | Date | Quote date |
| Validité | Date | Expiry date |
| Client | String | Customer name |
| Objet | String | Subject |
| Montant HT | Decimal | Amount excl. VAT |
| TVA | Decimal | VAT amount |
| Montant TTC | Decimal | Amount incl. VAT |
| Statut | Badge | Quote status |
| Jours restants | Integer | Days until expiry |

### Page: New Quote `/sales/quotations/new`

**Form similar to invoice with:**
- Date de validité
- Option de conversion en commande

---

## 5.3 Sales Orders `/sales/orders`

### Page: List View

**Filters:**
| Field | Type | Options |
|-------|------|---------|
| Période | Date range | From - To |
| Client | Dropdown | All customers |
| Statut | Dropdown | Brouillon, Confirmé, En préparation, Expédié, Livré, Annulé |

**Table Columns:**
| Column | Type | Description |
|--------|------|-------------|
| N° BC | String | Order number |
| Date | Date | Order date |
| Client | String | Customer name |
| Devis | String | Source quote |
| Livraison prévue | Date | Expected delivery |
| Montant TTC | Decimal | Total incl. VAT |
| Statut | Badge | Order status |
| BL | String | Delivery note |
| Facture | String | Invoice |

### Page: New Order `/sales/orders/new`

**Form similar to invoice with:**
- Devis source (optionnel)
- Date de livraison prévue
- Adresse de livraison (différente du client)
- Validation client (checkbox)
- Réservation du stock

---

## 5.4 Delivery Notes `/sales/deliveries`

### Page: List View

**Filters:**
| Field | Type | Options |
|-------|------|---------|
| Période | Date range | From - To |
| Client | Dropdown | All customers |
| Entrepôt | Dropdown | All warehouses |
| Statut | Dropdown | En attente, Livré, Partiel |

**Table Columns:**
| Column | Type | Description |
|--------|------|-------------|
| N° BL | String | Delivery number |
| Date | Date | Delivery date |
| Client | String | Customer name |
| BC Référence | String | Sales order |
| Entrepôt | String | Source warehouse |
| Articles | Integer | Item count |
| Qté totale | Decimal | Total quantity |
| Statut | Badge | Delivery status |
| Facturé | Boolean | Invoiced? |

### Page: New Delivery `/sales/deliveries/new`

**Form Fields:**
```
┌─────────────────────────────────────────────────────────────┐
│ BON DE LIVRAISON                                            │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ INFORMATIONS                                                │
│ ───────────────────────────────────────────────────────────│
│ N° BL *          [BL-2024-0001] (auto)                      │
│ Date *           [📅 __/__/____]                            │
│ BC Référence *   [▼ BC-2024-0045]                           │
│ Client           [Client XYZ SARL] (from BC)                │
│                                                             │
│ LIVRAISON                                                   │
│ ───────────────────────────────────────────────────────────│
│ Entrepôt *       [▼ Casablanca]                             │
│ Adresse livraison [Different from billing address checkbox]│
│ Nom destinataire [________________________________]         │
│ Adresse          [________________________________]         │
│ Ville            [________________]                         │
│ Téléphone        [________________]                         │
│                                                             │
│ ARTICLES À LIVRER                                          │
│ ───────────────────────────────────────────────────────────│
│ ┌─────────────────────────────────────────────────────────┐│
│ │ Produit │ Commandé │ Livré │ Reste │ Stock dispo │ Empl.││
│ ├─────────────────────────────────────────────────────────┤│
│ │ PRD-001 │    100   │[100] │   0   │    250      │A-01  ││
│ │ PRD-002 │     50   │ [50] │   0   │     80      │A-02  ││
│ └─────────────────────────────────────────────────────────┘│
│                                                             │
│ ☐ Livraison partielle (génère BL pour le reste)           │
│                                                             │
│ TRANSPORTEUR                                               │
│ ───────────────────────────────────────────────────────────│
│ Transporteur     [▼ Amana Express]                          │
│ N° suivi         [________________________]                 │
│                                                             │
│ SIGNATURE CLIENT                                           │
│ ───────────────────────────────────────────────────────────│
│ Nom réceptionnaire [________________________________]       │
│ CIN               [________________]                         │
│ Signature         [________________]                         │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│               [Annuler]  [Valider la livraison]             │
└─────────────────────────────────────────────────────────────┘
```

**Automation on Delivery:**
1. Create stock movement (SORTIE)
2. Decrease product stock
3. Reserve stock for this order
4. Update order status
5. Allow invoice creation

---

## 5.5 Sales Returns `/sales/returns`

### Page: New Return

**Form:**
- Select original delivery/invoice
- Products to return
- Reason for return
- Stock destination (back to inventory?)
- Credit note generation

---

## 5.6 Automation Workflow

### Document Chain

```
┌─────────┐     ┌─────────┐     ┌─────────┐     ┌─────────┐
│  DEVIS  │────▶│   BC    │────▶│   BL    │────▶│ FACTURE │
│ (Quote) │     │ (Order) │     │(Delivery)│    │(Invoice)│
└─────────┘     └─────────┘     └─────────┘     └─────────┘
                                                        │
                    ┌───────────────────────────────────┘
                    ▼
              ┌───────────┐
              │  ÉCRITURE │
              │ COMPTABLE │
              │  (VTE)    │
              └───────────┘
```

**Automatic Journal Entry on Invoice:**
```
Debit:  3421 - Clients                  57,000.00
Credit: 7111 - Ventes de marchandises   47,500.00
Credit: 4511 - TVA facturée              9,500.00
```

---

# 6. HR & Payroll (RH & Paie)

## 6.1 Overview Page `/hr`

### Dashboard Stats
| Stat | Description |
|------|-------------|
| Employés actifs | Active employees |
| En congé | On leave today |
| Masse salariale | Total payroll |
| Taux de présence | Attendance rate |

---

## 6.2 Employees `/hr/employees`

### Page: List View

**Filters:**
| Field | Type | Options |
|-------|------|---------|
| Département | Dropdown | All departments |
| Statut | Dropdown | Actif, En congé, Terminé |
| Recherche | Text | Name, CIN, CNSS |

**Table Columns:**
| Column | Type | Description |
|--------|------|-------------|
| Photo | Image | Employee photo |
| Matricule | String | Employee ID |
| Nom complet | String | Full name |
| CIN | String | National ID |
| Département | String | Department |
| Poste | String | Position |
| Date entrée | Date | Hire date |
| Salaire base | Decimal | Base salary |
| Statut | Badge | Active/On leave/Terminated |

### Page: New Employee `/hr/employees/new`

**Form Fields:**
```
┌─────────────────────────────────────────────────────────────┐
│ FICHE EMPLOYÉ                                               │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ INFORMATIONS PERSONNELLES                                   │
│ ───────────────────────────────────────────────────────────│
│ Matricule        [EMP-001] (auto)                           │
│ Nom *            [________________________]                 │
│ Prénom *         [________________________]                 │
│ Nom AR           [________________________] RTL             │
│ CIN *            [________________________]                 │
│ Date naissance * [📅 __/__/____]                           │
│ Lieu naissance   [________________________]                 │
│ Sexe *           [● Masculin  ○ Féminin]                    │
│ Photo            [📁 Télécharger]                           │
│                                                             │
│ SITUATION FAMILIALE                                         │
│ ───────────────────────────────────────────────────────────│
│ Situation *      [▼ Célibataire]                            │
│                  Options: Célibataire, Marié, Divorcé, Veuf│
│ Conjoint travaille [☐ Oui]                                  │
│ Enfants à charge [__] (max 6 pour IR)                       │
│                                                             │
│ COORDONNÉES                                                │
│ ───────────────────────────────────────────────────────────│
│ Adresse          [________________________________]         │
│ Ville            [________________________]                 │
│ Téléphone        [________________________]                 │
│ Email            [________________________]                 │
│                                                             │
│ INFORMATIONS PROFESSIONNELLES                               │
│ ───────────────────────────────────────────────────────────│
│ Département *    [▼ Comptabilité]                           │
│ Poste *          [________________________]                 │
│ Responsable      [▼ Sélectionner manager]                   │
│ Date embauche *  [📅 __/__/____]                           │
│ Type contrat *   [▼ CDI]                                    │
│                  Options: CDI, CDD, Intérim, Stage         │
│ Fin contrat      [📅 __/__/____] (CDD only)                 │
│ Période essai    [__] jours                                 │
│                                                             │
│ IDENTIFIANTS SOCIAUX                                        │
│ ───────────────────────────────────────────────────────────│
│ CNSS *           [________________] (9 chiffres)            │
│ AMO              [________________]                         │
│ CIMR             [________________] (retraite compl.)       │
│ Mutuelle         [________________]                         │
│                                                             │
│ RÉMUNÉRATION                                                │
│ ───────────────────────────────────────────────────────────│
│ Salaire de base* [____________] MAD/mois                    │
│ Taux horaire     [____________] MAD (calculé ou manuel)     │
│ Prime ancienneté [__________] % (auto based on years)       │
│ Prime transport  [____________] MAD                         │
│ Prime panier     [____________] MAD                         │
│ Autres primes    [____________] MAD                         │
│                                                             │
│ BANQUE (pour virement)                                      │
│ ───────────────────────────────────────────────────────────│
│ Banque           [▼ Attijariwafa Bank]                      │
│ RIB              [____________________]                     │
│ Titulaire        [________________________________]         │
│                                                             │
│ ☐ Employé actif                                           │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│               [Annuler]  [Enregistrer]                      │
└─────────────────────────────────────────────────────────────┘
```

---

## 6.3 Attendance `/hr/attendance`

### Page: Daily Attendance

**Table:**
| Column | Type | Description |
|--------|------|-------------|
| Employé | String | Employee name |
| Département | String | Department |
| Entrée | Time | Check-in |
| Sortie | Time | Check-out |
| Pause | Duration | Break time |
| Heures travaillées | Decimal | Worked hours |
| Heures suppl. | Decimal | Overtime |
| Statut | Badge | Présent/Absent/Retard |

### Features:
- Import from biometric device
- Manual entry
- Overtime calculation
- Late arrival tracking

---

## 6.4 Leave Management `/hr/leaves`

### Page: Leave Balance

**Table:**
| Column | Type | Description |
|--------|------|-------------|
| Employé | String | Employee name |
| Droit acquis | Decimal | Accrued leave |
| Pris | Decimal | Taken leave |
| Solde | Decimal | Balance |
| En attente | Decimal | Pending |

### Page: New Leave Request

**Form Fields:**
```
┌─────────────────────────────────────────────────────────────┐
│ DEMANDE DE CONGÉ                                            │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ Employé *        [▼ Admin - Comptabilité]                   │
│                                                             │
│ Type de congé *  [▼ Congé annuel]                           │
│                  Options: Congé annuel, Maladie, Maternité,│
│                          Mariage, Décès, Exceptionnel      │
│                                                             │
│ Date début *     [📅 __/__/____]  ○ Matin  ○ Après-midi    │
│ Date fin *       [📅 __/__/____]  ○ Matin  ○ Après-midi    │
│                                                             │
│ Nombre de jours: 2.5 (calculé)                             │
│ Solde actuel:    15.0 jours                                │
│                                                             │
│ Motif            [________________________________]         │
│                   [________________________________]         │
│                                                             │
│ Pièce jointe     [📁 Joindre] (arrêt maladie, etc.)        │
│                                                             │
│ APPROBATION                                                │
│ ───────────────────────────────────────────────────────────│
│ Manager          [▼ Responsable RH]                         │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│               [Annuler]  [Soumettre]                        │
└─────────────────────────────────────────────────────────────┘
```

---

## 6.5 Payroll `/hr/payroll`

### Page: Payroll Runs List

**Table:**
| Period | Status | Employees | Gross | Net | Total Cost | Actions |
|--------|--------|-----------|-------|-----|------------|---------|
| Février 2024 | Validé | 45 | 185,000 | 161,106 | 215,500 | View |
| Janvier 2024 | Payé | 45 | 180,000 | 157,200 | 210,000 | View |

### Page: Run Payroll `/hr/payroll/run`

**Form Fields:**
```
┌─────────────────────────────────────────────────────────────┐
│ LANCEMENT DE LA PAIE                                        │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ Période *        [▼ Février 2024]                           │
│ Date de paiement* [📅 28/02/2024]                           │
│                                                             │
│ EMPLOYÉS À INCLURE                                          │
│ ───────────────────────────────────────────────────────────│
│ ○ Tous les employés actifs                                 │
│ ○ Sélection manuelle                                       │
│                                                             │
│ AJUSTEMENTS GLOBAUX                                        │
│ ───────────────────────────────────────────────────────────│
│ Prime exceptionnelle globale  [____________] MAD           │
│ Retenue globale               [____________] MAD           │
│                                                             │
│ ┌─────────────────────────────────────────────────────────┐│
│ │ APERÇU                                                  ││
│ │                                                         ││
│ │ Salaires bruts:           185,000.00 MAD               ││
│ │ CNSS (salariés):           12,469.00 MAD               ││
│ │ AMO (salariés):              925.00 MAD               ││
│ │ IR retenu:                 10,500.00 MAD               ││
│ │ ─────────────────────────────────────────────          ││
│ │ Net à payer:              161,106.00 MAD               ││
│ │                                                         ││
│ │ Charges patronales:                                    ││
│ │ CNSS (patron):             28,463.00 MAD               ││
│ │ AMO (patron):               2,960.00 MAD               ││
│ │ ─────────────────────────────────────────────          ││
│ │ Coût total employeur:     216,423.00 MAD               ││
│ └─────────────────────────────────────────────────────────┘│
│                                                             │
├─────────────────────────────────────────────────────────────┤
│         [Annuler]  [Calculer]  [Valider la paie]            │
└─────────────────────────────────────────────────────────────┘
```

---

## 6.6 Payslips `/hr/payslips`

### Page: Employee Payslip

**Payslip Format (Bulletin de Paie):**
```
┌─────────────────────────────────────────────────────────────┐
│                    BULLETIN DE PAIE                         │
│                    Février 2024                             │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ ENTREPRISE DEMO SARL                                        │
│ 123 Avenue Mohammed V, Casablanca                           │
│ ICE: 001234567890123                                        │
│                                                             │
│ Employé: MOHAMMED Ahmed                                     │
│ Matricule: EMP-001                                          │
│ CIN: AB123456                                               │
│ CNSS: 123456789                                             │
│ Poste: Comptable                                            │
│ Département: Finance                                        │
│ Date d'embauche: 01/03/2020                                │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│ GAINS                           │ RETENUES                  │
│ ────────────────────────────────│────────────────────────── │
│ Salaire de base      8,000.00  │ CNSS          539.20      │
│ Prime ancienneté     400.00    │ AMO            40.00      │
│ Prime transport       200.00   │ IR            812.00      │
│ Heures suppl.           0.00   │ Avance          0.00      │
│ Prime panier            0.00   │ Autres          0.00      │
│ ────────────────────────────────────────────────────────── │
│ Total brut           8,600.00 │ Total retenues 1,391.20    │
│                                  │ ────────────────────────│
│                                  │ NET À PAYER  7,208.80    │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│ CHARGES PATRONALES                                          │
│ ─────────────────────────────────────────────────────────── │
│ CNSS patronale           1,322.68                          │
│ AMO patronale              137.60                          │
│ ─────────────────────────────────────────────────────────── │
│ Total charges patronales 1,460.28                          │
│ Coût total employeur    10,060.28                          │
│                                                             │
│ Mode paiement: Virement bancaire                            │
│ Banque: Attijariwafa - RIB: XXXX                            │
│                                                             │
│ Fait à Casablanca, le 28/02/2024                           │
│                                                             │
│ [Signature employeur]    [Signature employé]                │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## 6.7 Social Charges `/hr/social`

### Page: CNSS Declaration (État 9421)

**Form:**
- Period selection
- Employee list with contributions
- Total amounts
- Export to official format

### Page: AMO Declaration

---

# 7. Reports (Rapports)

## 7.1 Financial Statements

### Balance Sheet (Bilan)

**Structure:**
```
┌─────────────────────────────────────────────────────────────┐
│                        BILAN                                │
│                  Au 31/12/2024                             │
├─────────────────────────────────────────────────────────────┤
│ ACTIF                            │ PASSIF                  │
│ ─────────────────────────────────│─────────────────────────│
│ ACTIF IMMOBILISÉ                 │ FINANCEMENT PERMANENT   │
│ Immobilisations incorporelles    │ Capital social          │
│ Immobilisations corporelles      │ Réserves               │
│ Immobilisations financières      │ Report à nouveau        │
│ ──────────────────────────────── │ Résultat de l'exercice │
│ Total Actif Immobilisé           │ ───────────────────────│
│                                  │ Total Financement       │
│ ACTIF CIRCULANT                  │                         │
│ Stocks                           │ DETTES                  │
│ Créances                         │ Dettes de financement   │
│ Trésorerie                       │ Dettes circulantes      │
│ ──────────────────────────────── │ Trésorerie passive      │
│ Total Actif Circulant            │ ───────────────────────│
│                                  │ Total Dettes            │
│ ──────────────────────────────── │ ───────────────────────│
│ TOTAL ACTIF          5,000,000   │ TOTAL PASSIF  5,000,000 │
└─────────────────────────────────────────────────────────────┘
```

### Income Statement (CPC)

**Structure:**
```
┌─────────────────────────────────────────────────────────────┐
│          COMPTE DE PRODUITS ET CHARGES (CPC)                │
│                  Exercice 2024                              │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ I.   PRODUITS D'EXPLOITATION                               │
│      Ventes de marchandises                    5,000,000   │
│      Variation de stocks de marchandises         +150,000  │
│      Autres produits d'exploitation               50,000   │
│      ─────────────────────────────────────────────────────│
│      Total I. Produits d'exploitation          5,200,000   │
│                                                             │
│ II.  CHARGES D'EXPLOITATION                                │
│      Achats de marchandises                    2,500,000   │
│      Variation de stocks de marchandises          -80,000  │
│      Autres charges externes                      800,000  │
│      Impôts et taxes                              150,000  │
│      Charges de personnel                       1,200,000  │
│      Autres charges d'exploitation                100,000  │
│      Dotations aux amortissements                 300,000  │
│      ─────────────────────────────────────────────────────│
│      Total II. Charges d'exploitation          4,970,000   │
│                                                             │
│ III. RÉSULTAT D'EXPLOITATION (I - II)            230,000   │
│                                                             │
│ IV.  PRODUITS FINANCIERS                                    │
│      Intérêts et produits assimilés                20,000  │
│      ─────────────────────────────────────────────────────│
│      Total IV. Produits financiers                20,000   │
│                                                             │
│ V.   CHARGES FINANCIÈRES                                   │
│      Intérêts et charges assimilées                50,000  │
│      ─────────────────────────────────────────────────────│
│      Total V. Charges financières                 50,000   │
│                                                             │
│ VI.  RÉSULTAT FINANCIER (IV - V)                 -30,000   │
│                                                             │
│ VII. RÉSULTAT COURANT (III + VI)                 200,000   │
│                                                             │
│ VIII. PRODUITS NON COURANTS                                 │
│      Produits des cessions d'immobilisations       30,000  │
│      ─────────────────────────────────────────────────────│
│      Total VIII. Produits non courants             30,000  │
│                                                             │
│ IX.  CHARGES NON COURANTES                                 │
│      Valeurs nettes d'amort. des immob. cédées     25,000  │
│      ─────────────────────────────────────────────────────│
│      Total IX. Charges non courantes              25,000   │
│                                                             │
│ X.   RÉSULTAT NON COURANT (VIII - IX)             5,000    │
│                                                             │
│ XI.  RÉSULTAT NET DE L'EXERCICE (VII + X)        205,000   │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## 7.2 VAT Report

### Monthly VAT Declaration

**Table:**
| VAT Rate | Base HT | VAT Collected |
|----------|---------|---------------|
| 7% | 50,000 | 3,500 |
| 10% | 100,000 | 10,000 |
| 14% | 150,000 | 21,000 |
| 20% | 2,000,000 | 400,000 |
| **Total** | **2,300,000** | **434,500** |

| Category | Amount |
|----------|--------|
| TVA déductible sur biens | 250,000 |
| TVA déductible sur services | 100,000 |
| TVA déductible sur immobilisations | 50,000 |
| **Total déductible** | **400,000** |

| Result | Amount |
|--------|--------|
| TVA due | 34,500 |
| Crédit précédent | 0 |
| **Net à payer** | **34,500** |

---

## 7.3 Aged Receivables (Balance âgée clients)

**Table:**
| Client | Total | Current | 1-30 days | 31-60 days | 61-90 days | >90 days |
|--------|-------|---------|-----------|------------|------------|----------|
| Client A | 50,000 | 30,000 | 20,000 | 0 | 0 | 0 |
| Client B | 35,000 | 0 | 15,000 | 20,000 | 0 | 0 |
| Client C | 25,000 | 0 | 0 | 0 | 10,000 | 15,000 |
| **Total** | **110,000** | **30,000** | **35,000** | **20,000** | **10,000** | **15,000** |

---

## 7.4 Stock Valuation

**Table:**
| Product | Qty | CMUP | Value |
|---------|-----|------|-------|
| PRD-001 | 100 | 450.00 | 45,000.00 |
| PRD-002 | 50 | 120.00 | 6,000.00 |
| **Total** | | | **51,000.00** |

---

# 8. Settings (Paramètres)

## 8.1 Company Settings `/settings/company`

**Form Fields:**
```
┌─────────────────────────────────────────────────────────────┐
│ PARAMÈTRES DE L'ENTREPRISE                                  │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ INFORMATIONS LÉGALES                                        │
│ ───────────────────────────────────────────────────────────│
│ Raison sociale * [________________________________]         │
│ Nom commercial   [________________________________]         │
│ Forme juridique * [▼ SARL]                                  │
│ ICE *            [_______________] (15 chars)               │
│ RC *             [________________________________]         │
│ IF *             [________________________________]         │
│ Patente          [________________________________]         │
│ CNSS             [________________________________]         │
│ Capital social   [____________] MAD                         │
│ Date création    [📅 __/__/____]                           │
│                                                             │
│ ADRESSE                                                     │
│ ───────────────────────────────────────────────────────────│
│ Adresse *        [________________________________]         │
│ Ville *          [________________]                         │
│ Code postal *    [________]                                 │
│ Pays *           [▼ Maroc]                                  │
│ Téléphone *      [________________]                         │
│ Email *          [________________]                         │
│ Site Web         [________________]                         │
│                                                             │
│ LOGO                                                        │
│ ───────────────────────────────────────────────────────────│
│ [📁 Télécharger]  Logo actuel: company_logo.png            │
│ Dimensions recommandées: 200x80 pixels                      │
│                                                             │
│ PARAMÈTRES COMPTABLES                                       │
│ ───────────────────────────────────────────────────────────│
│ Devise *         [▼ MAD - Dirham marocain]                  │
│ Début exercice * [📅 01/01]                                 │
│ Méthode stock *  [▼ CMUP]                                   │
│ Régime TVA *     [▼ Sur encaissement]                       │
│                                                             │
│ PIED DE PAGE DOCUMENTS                                      │
│ ───────────────────────────────────────────────────────────│
│ [________________________________________________]          │
│ [________________________________________________]          │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│               [Annuler]  [Enregistrer]                      │
└─────────────────────────────────────────────────────────────┘
```

---

## 8.2 Users `/settings/users`

### Page: User List

**Table Columns:**
| Column | Type | Description |
|--------|------|-------------|
| Avatar | Image | User photo |
| Nom | String | Full name |
| Email | String | Email address |
| Rôle | Badge | Role name |
| Dernière connexion | DateTime | Last login |
| Statut | Badge | Actif/Inactif |

### Page: New User

**Form Fields:**
- Nom complet
- Email
- Rôle (Admin, Comptable, Commercial, RH, Magasinier)
- Permissions (détaillées)
- Mot de passe

---

## 8.3 Roles `/settings/roles`

### Predefined Roles

| Role | Description | Permissions |
|------|-------------|-------------|
| Admin | Full access | All modules |
| Comptable | Accounting | Accounting, Reports |
| Commercial | Sales | Sales, Invoicing, Stock |
| RH | Human Resources | HR, Payroll |
| Magasinier | Warehouse | Stock only |

### Page: Edit Role Permissions

**Permission Matrix:**
```
┌─────────────────────────────────────────────────────────────┐
│ PERMISSIONS - RÔLE COMMERCIAL                               │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ Module        │ Voir │ Créer │ Modifier │ Supprimer │ Export│
│ ───────────────────────────────────────────────────────────│
│ Comptabilité  │  ☐   │   ☐   │    ☐     │     ☐     │   ☐  │
│ Ventes        │  ☑   │   ☑   │    ☑     │     ☐     │   ☑  │
│ Achats        │  ☑   │   ☑   │    ☑     │     ☐     │   ☑  │
│ Stock         │  ☑   │   ☐   │    ☐     │     ☐     │   ☑  │
│ Facturation   │  ☑   │   ☑   │    ☑     │     ☐     │   ☑  │
│ RH            │  ☐   │   ☐   │    ☐     │     ☐     │   ☐  │
│ Rapports      │  ☑   │   ☐   │    ☐     │     ☐     │   ☑  │
│ Paramètres    │  ☐   │   ☐   │    ☐     │     ☐     │   ☐  │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│               [Annuler]  [Enregistrer]                      │
└─────────────────────────────────────────────────────────────┘
```

---

## 8.4 Numbering `/settings/numbering`

### Page: Document Sequences

**Table:**
| Document | Prefix | Current | Padding | Reset | Preview |
|----------|--------|---------|---------|-------|---------|
| Factures | FAC | 156 | 6 | Annuel | FAC-2024-000156 |
| Devis | DEV | 45 | 6 | Annuel | DEV-2024-000045 |
| BC Ventes | BC | 48 | 6 | Annuel | BC-2024-000048 |
| BL | BL | 52 | 6 | Annuel | BL-2024-000052 |
| BC Achats | BCF | 32 | 6 | Annuel | BCF-2024-000032 |
| BR | BR | 28 | 6 | Annuel | BR-2024-000028 |
| Écritures | EC | 892 | 8 | Annuel | EC-2024-00000892 |
| Paiements | PAY | 125 | 6 | Annuel | PAY-2024-000125 |

---

## 8.5 Integrations `/settings/integrations`

### SIMPL Integration
- API Key
- Test mode
- Connection status
- Last sync

### Bank Connections
- List of connected banks
- Import settings per bank

---

## 8.6 Module History `/settings/history`

### Audit Trail (Global)

**Filters:**
- Date range
- User
- Module
- Action type

**Table:**
| Date/Time | User | Action | Module | Record | Details |
|-----------|------|--------|--------|--------|---------|
| 18/02/2024 14:30 | Admin | Modifié | Facturation | FAC-2024-0156 | Prix unitaire: 450 → 475 |
| 18/02/2024 14:25 | Admin | Créé | Ventes | BC-2024-0048 | Nouvelle commande client |
| 18/02/2024 14:20 | Comptable | Validé | Comptabilité | EC-2024-0892 | Écriture validée |

---

# 9. Price List Structure

## Product Pricing

### Price List Configuration

| Field | Type | Description |
|-------|------|-------------|
| ID | UUID | Price list ID |
| Name | String | Price list name (e.g., "Tarif Public", "Tarif Grossiste") |
| Currency | String | MAD (default) |
| Type | Enum | Fixed, Percentage discount |
| Active | Boolean | Is active |

### Price List Items

| Field | Type | Description |
|-------|------|-------------|
| Price List | FK | Reference to price list |
| Product | FK | Reference to product |
| Price | Decimal | Custom price |
| Discount | Decimal | Discount percentage |

---

# 10. Automation Rules

## 10.1 Document Automation

### Sales Flow
```
1. Devis créé
   ↓
2. [AUTO] Email envoyé au client
   ↓
3. Devis accepté
   ↓
4. [AUTO] Commande créée, stock réservé
   ↓
5. Commande confirmée
   ↓
6. [AUTO] BL créé, stock sorti
   ↓
7. BL livré
   ↓
8. [AUTO] Facture créée, écriture comptable générée
   ↓
9. Facture envoyée
   ↓
10. Paiement reçu
   ↓
11. [AUTO] Écriture de trésorerie, facture marquée payée
```

### Purchase Flow
```
1. Demande de prix créée
   ↓
2. [AUTO] Notification aux acheteurs
   ↓
3. BC créé
   ↓
4. [AUTO] Email envoyé au fournisseur
   ↓
5. BR créé
   ↓
6. [AUTO] Stock entré, CMUP recalculé
   ↓
7. Facture fournisseur reçue
   ↓
8. [AUTO] 3-way match, écriture comptable générée
   ↓
9. Paiement effectué
   ↓
10. [AUTO] Écriture de trésorerie
```

---

*End of Specifications Document*
*Version 1.0 - February 2026*
