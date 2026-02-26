-- Moroccan CGNC Chart of Accounts (Plan Comptable Marocain)
-- Classes 1-8 with main accounts

-- Function to insert account if company exists
CREATE OR REPLACE FUNCTION seed_cgnc_accounts(p_company_id UUID)
RETURNS void AS $$
BEGIN
  -- Classe 1: Comptes de Capital
  INSERT INTO chart_of_accounts (company_id, account_number, account_name, account_name_ar, class, category, allow_entry) VALUES
  -- 11. Capital
  (p_company_id, '1111', 'Capital social', 'رأس المال', 1, 'Capital', false),
  (p_company_id, '11116', 'Capital non appelé', 'رأس المال غير المطلوب', 1, 'Capital', false),
  (p_company_id, '11117', 'Capital appelé non versé', 'رأس المال المطلوب غير المدفوع', 1, 'Capital', false),
  (p_company_id, '1112', 'Primes d''émission, de fusion et d''apport', 'علاوات الإصدار والاندماج والمساهمات', 1, 'Capital', false),
  (p_company_id, '1113', 'Ecarts de réévaluation', 'فروق إعادة التقييم', 1, 'Capital', false),
  
  -- 11. Réserves
  (p_company_id, '1121', 'Réserve légale', 'الاحتياطي القانوني', 1, 'Réserves', false),
  (p_company_id, '1122', 'Réserve statutaire ou contractuelle', 'الاحتياطي النظامي أو التعاقدي', 1, 'Réserves', false),
  (p_company_id, '1123', 'Réserve réglementée', 'الاحتياطي المنظم', 1, 'Réserves', false),
  (p_company_id, '1124', 'Réserve facultative', 'الاحتياطي الاختياري', 1, 'Réserves', false),
  
  -- 11. Report à nouveau
  (p_company_id, '1131', 'Report à nouveau créditeur', 'الأرباح المرحلة', 1, 'Report', false),
  (p_company_id, '1132', 'Report à nouveau débiteur', 'الخسائر المرحلة', 1, 'Report', false),
  
  -- 11. Résultat de l'exercice
  (p_company_id, '1140', 'Résultat de l''exercice', 'نتيجة السنة المالية', 1, 'Résultat', false),
  
  -- 11. Subventions d'investissement
  (p_company_id, '1151', 'Subventions d''investissement reçues', 'إعانات الاستثمار المستلمة', 1, 'Subventions', false),
  (p_company_id, '1152', 'Subventions d''investissement inscrites au compte de résultat', 'إعانات الاستثمار المسجلة في حساب النتيجة', 1, 'Subventions', false),
  
  -- 12. Provisions pour risques et charges
  (p_company_id, '1211', 'Provisions pour litiges', 'مخصصات النزاعات', 1, 'Provisions', false),
  (p_company_id, '1212', 'Provisions pour garanties données aux clients', 'مخصصات الضمانات المقدمة للعملاء', 1, 'Provisions', false),
  (p_company_id, '1221', 'Provisions pour charges à répartir sur plusieurs exercices', 'مخصصات الأعباء المراد توزيعها على عدة سنوات', 1, 'Provisions', false),
  
  -- 13. Dettes financières
  (p_company_id, '1311', 'Emprunts obligataires', 'قروض السندات', 1, 'Dettes', false),
  (p_company_id, '1321', 'Emprunts auprès des établissements de crédit', 'قروض من المؤسسات الائتمانية', 1, 'Dettes', false),
  (p_company_id, '1331', 'Dépôts et cautionnements reçus', 'الودائع والضمانات المستلمة', 1, 'Dettes', false),
  (p_company_id, '1351', 'Avances conditionnées', 'السلف المشروطة', 1, 'Dettes', false),
  
  -- 14. Avances conditionnées d'exploitation
  (p_company_id, '1411', 'Avances reçues sur commandes en cours', 'السلف المستلمة على الطلبات الجارية', 1, 'Avances', false),
  
  -- 15. Provisions pour risques et charges durables
  (p_company_id, '1511', 'Provisions pour risques', 'مخصصات المخاطر', 1, 'Provisions', false),
  (p_company_id, '1512', 'Provisions pour charges', 'مخصصات الأعباء', 1, 'Provisions', false);

  -- Classe 2: Immobilisations
  INSERT INTO chart_of_accounts (company_id, account_number, account_name, account_name_ar, class, category, allow_entry) VALUES
  -- 21. Immobilisations incorporelles
  (p_company_id, '2111', 'Frais de constitution', 'مصاريف التأسيس', 2, 'Incorporelles', true),
  (p_company_id, '2112', 'Frais de recherche et de développement', 'مصاريف البحث والتطوير', 2, 'Incorporelles', true),
  (p_company_id, '2113', 'Concessions, brevets et droits similaires', 'امتيازات وبراءات اختراع وحقوق مماثلة', 2, 'Incorporelles', true),
  (p_company_id, '2121', 'Fonds commercial', 'الشهرة التجارية', 2, 'Incorporelles', true),
  
  -- 22. Terrains
  (p_company_id, '2211', 'Terrains de construction', 'أراضي البناء', 2, 'Terrains', true),
  (p_company_id, '2221', 'Terrains d''exploitation', 'أراضي الاستغلال', 2, 'Terrains', true),
  
  -- 23. Constructions
  (p_company_id, '2311', 'Bâtiments administratifs', 'المباني الإدارية', 2, 'Constructions', true),
  (p_company_id, '2312', 'Bâtiments industriels', 'المباني الصناعية', 2, 'Constructions', true),
  (p_company_id, '2313', 'Bâtiments commerciaux', 'المباني التجارية', 2, 'Constructions', true),
  (p_company_id, '2321', 'Constructions sur sol d''autrui', 'مباني على أرض الغير', 2, 'Constructions', true),
  
  -- 24. Matériel et outillage
  (p_company_id, '2411', 'Matériel de production', 'معدات الإنتاج', 2, 'Matériel', true),
  (p_company_id, '2412', 'Matériel de manutention', 'معدات المناولة', 2, 'Matériel', true),
  (p_company_id, '2413', 'Outillage', 'الأدوات', 2, 'Matériel', true),
  
  -- 25. Matériel de transport
  (p_company_id, '2511', 'Matériel de transport routier', 'معدات النقل البري', 2, 'Transport', true),
  (p_company_id, '2512', 'Matériel de transport ferroviaire', 'معدات النقل بالسكك الحديدية', 2, 'Transport', true),
  (p_company_id, '2513', 'Matériel de transport maritime', 'معدات النقل البحري', 2, 'Transport', true),
  
  -- 26. Mobilier, matériel de bureau et aménagements divers
  (p_company_id, '2611', 'Mobilier de bureau', 'أثاث المكتب', 2, 'Mobilier', true),
  (p_company_id, '2621', 'Matériel de bureau', 'معدات المكتب', 2, 'Mobilier', true),
  (p_company_id, '2631', 'Matériel informatique', 'معدات المعلوماتية', 2, 'Mobilier', true),
  (p_company_id, '2641', 'Agencements et aménagements', 'الترتيبات والتحسينات', 2, 'Mobilier', true),
  
  -- 28. Amortissements
  (p_company_id, '2811', 'Amortissements des frais de constitution', 'إهلاك مصاريف التأسيس', 2, 'Amortissements', true),
  (p_company_id, '2821', 'Amortissements des terrains de construction', 'إهلاك أراضي البناء', 2, 'Amortissements', true),
  (p_company_id, '2831', 'Amortissements des constructions', 'إهلاك المباني', 2, 'Amortissements', true),
  (p_company_id, '2841', 'Amortissements du matériel et outillage', 'إهلاك المعدات والأدوات', 2, 'Amortissements', true),
  (p_company_id, '2851', 'Amortissements du matériel de transport', 'إهلاك معدات النقل', 2, 'Amortissements', true),
  (p_company_id, '2861', 'Amortissements du mobilier, matériel de bureau', 'إهلاك الأثاث ومعدات المكتب', 2, 'Amortissements', true);

  -- Classe 3: Stocks
  INSERT INTO chart_of_accounts (company_id, account_number, account_name, account_name_ar, class, category, allow_entry) VALUES
  -- 31. Marchandises
  (p_company_id, '3111', 'Marchandises (groupe A)', 'البضائع (المجموعة أ)', 3, 'Marchandises', true),
  (p_company_id, '3112', 'Marchandises (groupe B)', 'البضائع (المجموعة ب)', 3, 'Marchandises', true),
  
  -- 32. Matières premières
  (p_company_id, '3211', 'Matières premières (groupe A)', 'المواد الأولية (المجموعة أ)', 3, 'Matières', true),
  (p_company_id, '3212', 'Matières premières (groupe B)', 'المواد الأولية (المجموعة ب)', 3, 'Matières', true),
  
  -- 33. Fournitures
  (p_company_id, '3311', 'Fournitures de consommation', 'لوازم الاستهلاك', 3, 'Fournitures', true),
  (p_company_id, '3321', 'Fournitures d''atelier', 'لوازم الورشة', 3, 'Fournitures', true),
  
  -- 34. Produits en cours
  (p_company_id, '3411', 'Produits en cours', 'منتجات قيد الإنجاز', 3, 'En cours', true),
  
  -- 35. Produits finis
  (p_company_id, '3511', 'Produits finis (groupe A)', 'المنتجات النهائية (المجموعة أ)', 3, 'Produits', true),
  (p_company_id, '3512', 'Produits finis (groupe B)', 'المنتجات النهائية (المجموعة ب)', 3, 'Produits', true),
  
  -- 39. Provisions pour dépréciation des stocks
  (p_company_id, '3911', 'Provisions pour dépréciation des marchandises', 'مخصصات هبوط البضائع', 3, 'Provisions', true),
  (p_company_id, '3921', 'Provisions pour dépréciation des matières premières', 'مخصصات هبوط المواد الأولية', 3, 'Provisions', true);

  -- Classe 4: Tiers
  INSERT INTO chart_of_accounts (company_id, account_number, account_name, account_name_ar, class, category, allow_entry) VALUES
  -- 41. Fournisseurs
  (p_company_id, '4111', 'Fournisseurs', 'الموردون', 4, 'Fournisseurs', true),
  (p_company_id, '4112', 'Fournisseurs - Effets à payer', 'الموردون - سندات الدفع', 4, 'Fournisseurs', true),
  (p_company_id, '4113', 'Fournisseurs, débiteur pour avances', 'الموردون المدينون بالسلف', 4, 'Fournisseurs', true),
  
  -- 42. Clients
  (p_company_id, '4211', 'Clients', 'العملاء', 4, 'Clients', true),
  (p_company_id, '4212', 'Clients - Effets à recevoir', 'العملاء - سندات القبض', 4, 'Clients', true),
  (p_company_id, '4213', 'Clients, créditeur pour avances', 'العملاء الدائنون بالسلف', 4, 'Clients', true),
  
  -- 43. Personnel
  (p_company_id, '4311', 'Personnel, rémunérations dues', 'المستخدمون - المستحقات', 4, 'Personnel', true),
  (p_company_id, '4321', 'Personnel, oppositions', 'المستخدمون - الحجوز', 4, 'Personnel', true),
  (p_company_id, '4331', 'Personnel, avances et acomptes', 'المستخدمون - السلف والدفعات', 4, 'Personnel', true),
  
  -- 44. Organismes sociaux
  (p_company_id, '4411', 'CNSS', 'الصندوق الوطني للضمان الاجتماعي', 4, 'Organismes sociaux', true),
  (p_company_id, '4421', 'CIMR', 'الصندوق المغربي للتقاعد', 4, 'Organismes sociaux', true),
  (p_company_id, '4431', 'Mutuelle', 'التعاضدية', 4, 'Organismes sociaux', true),
  
  -- 45. État et collectivités publiques
  (p_company_id, '4511', 'État, TVA facturée', 'الدولة - ض.ق.م المفروضة', 4, 'État', true),
  (p_company_id, '4512', 'État, TVA due', 'الدولة - ض.ق.م المستحقة', 4, 'État', true),
  (p_company_id, '4513', 'État, TVA récupérable', 'الدولة - ض.ق.م القابلة للاسترداد', 4, 'État', true),
  (p_company_id, '4551', 'État, impôt sur les résultats', 'الدولة - الضرائب على النتائج', 4, 'État', true),
  
  -- 46. Débiteurs et créditeurs divers
  (p_company_id, '4611', 'Débiteurs divers', 'مدينون متنوعون', 4, 'Divers', true),
  (p_company_id, '4621', 'Créditeurs divers', 'دائنون متنوعون', 4, 'Divers', true),
  
  -- 48. Comptes de régularisation
  (p_company_id, '4811', 'Charges à répartir sur plusieurs exercices', 'أعباء مراد توزيعها على عدة سنوات', 4, 'Régularisation', true),
  (p_company_id, '4818', 'Intérêts courus sur emprunts', 'الفوائد المستحقة على القروض', 4, 'Régularisation', true),
  (p_company_id, '4821', 'Produits constatés d''avance', 'منتجات مسجلة مسبقاً', 4, 'Régularisation', true);

  -- Classe 5: Trésorerie
  INSERT INTO chart_of_accounts (company_id, account_number, account_name, account_name_ar, class, category, allow_entry) VALUES
  -- 51. Banques
  (p_company_id, '5111', 'Banques, débit', 'البنوك - المدين', 5, 'Banques', true),
  (p_company_id, '5112', 'Banques, crédit', 'البنوك - الدائن', 5, 'Banques', true),
  (p_company_id, '5113', 'Banques, virements internes', 'البنوك - التحويلات الداخلية', 5, 'Banques', true),
  
  -- 53. Caisses
  (p_company_id, '5311', 'Caisse', 'الصندوق', 5, 'Caisses', true),
  (p_company_id, '5312', 'Caisse, règlements divers', 'الصندوق - المدفوعات المتنوعة', 5, 'Caisses', true),
  
  -- 54. Régies d'avance et accréditifs
  (p_company_id, '5411', 'Régies d''avance', 'السلف المستديمة', 5, 'Régies', true),
  
  -- 55. Virements internes
  (p_company_id, '5511', 'Virements de fonds', 'تحويلات الأموال', 5, 'Virements', true),
  
  -- 58. Régularisation de trésorerie
  (p_company_id, '5811', 'Virements en cours', 'تحويلات جارية', 5, 'Régularisation', true);

  -- Classe 6: Charges
  INSERT INTO chart_of_accounts (company_id, account_number, account_name, account_name_ar, class, category, allow_entry) VALUES
  -- 61. Achats consommés
  (p_company_id, '6111', 'Achats de marchandises', 'مشتريات البضائع', 6, 'Achats', true),
  (p_company_id, '6112', 'Achats de matières premières', 'مشتريات المواد الأولية', 6, 'Achats', true),
  (p_company_id, '6114', 'Achats de fournitures de consommation', 'مشتريات لوازم الاستهلاك', 6, 'Achats', true),
  (p_company_id, '6121', 'Achats de travaux, études et prestations de services', 'مشتريات الأعمال والدراسات والخدمات', 6, 'Achats', true),
  (p_company_id, '6122', 'Achats de location et charges locatives', 'مشتريات الإيجار والأعباء الإيجارية', 6, 'Achats', true),
  
  -- 61. TVA récupérable
  (p_company_id, '6131', 'TVA récupérable sur immobilisations', 'ض.ق.م قابلة للاسترداد على التثبيتات', 6, 'TVA', true),
  (p_company_id, '6132', 'TVA récupérable sur charges', 'ض.ق.م قابلة للاسترداد على الأعباء', 6, 'TVA', true),
  
  -- 61. Réductions sur achats
  (p_company_id, '6141', 'Rabais, remises et ristournes obtenus sur achats', 'الخصومات والمبالغ المسترد على المشتريات', 6, 'Réductions', true),
  
  -- 62. Charges de personnel
  (p_company_id, '6211', 'Rémunérations du personnel', 'أجور المستخدمين', 6, 'Personnel', true),
  (p_company_id, '6212', 'Congés payés', 'العطل المدفوعة', 6, 'Personnel', true),
  (p_company_id, '6213', 'Primes et gratifications', 'المنح والمكافآت', 6, 'Personnel', true),
  (p_company_id, '6214', 'Indemnités et avantages divers', 'التعويضات والمزايا المتنوعة', 6, 'Personnel', true),
  
  -- 63. Charges sociales
  (p_company_id, '6311', 'Charges sociales sur rémunérations du personnel', 'الأعباء الاجتماعية على أجور المستخدمين', 6, 'Charges sociales', true),
  (p_company_id, '6312', 'Prestations familiales', 'المنح العائلية', 6, 'Charges sociales', true),
  
  -- 64. Impôts et taxes
  (p_company_id, '6411', 'Impôts et taxes directs', 'الضرائب والرسوم المباشرة', 6, 'Impôts', true),
  (p_company_id, '6412', 'Impôts et taxes indirects', 'الضرائب والرسوم غير المباشرة', 6, 'Impôts', true),
  (p_company_id, '6413', 'Droits d''enregistrement et de timbre', 'رسوم التسجيل والطابع', 6, 'Impôts', true),
  
  -- 65. Autres charges d'exploitation
  (p_company_id, '6511', 'Redevances de crédit-bail', 'إيجارات التأجير التمويلي', 6, 'Exploitation', true),
  (p_company_id, '6512', 'Redevances de concessions', 'إيجارات الامتيازات', 6, 'Exploitation', true),
  (p_company_id, '6513', 'Pertes sur créances irrécouvrables', 'خسائر الديون غير القابلة للتحصيل', 6, 'Exploitation', true),
  
  -- 66. Charges financières
  (p_company_id, '6611', 'Intérêts des emprunts et dettes', 'فوائد القروض والديون', 6, 'Financières', true),
  (p_company_id, '6612', 'Intérêts des dettes rattachées à des participations', 'فوائد الديون المرتبطة بمشاركات', 6, 'Financières', true),
  (p_company_id, '6613', 'Escomptes accordés', 'الخصومات الممنوحة', 6, 'Financières', true),
  
  -- 67. Charges non courantes
  (p_company_id, '6711', 'Valeurs nettes d''amortissement des immobilisations cédées', 'القيم الصافية للإهلاك للتثبيتات المتخلى عنها', 6, 'Non courantes', true),
  (p_company_id, '6721', 'Pertes sur opérations faites en commun', 'خسائر العمليات المشتركة', 6, 'Non courantes', true),
  
  -- 68. Dotations aux amortissements
  (p_company_id, '6811', 'Dotations aux amortissements des immobilisations en non-valeurs', 'مخصصات إهلاك التثبيتات غير ذات القيمة', 6, 'Amortissements', true),
  (p_company_id, '6812', 'Dotations aux amortissements des immobilisations incorporelles', 'مخصصات إهلاك التثبيتات غير المادية', 6, 'Amortissements', true),
  (p_company_id, '6813', 'Dotations aux amortissements des immobilisations corporelles', 'مخصصات إهلاك التثبيتات المادية', 6, 'Amortissements', true),
  
  -- 69. Dotations aux provisions
  (p_company_id, '6911', 'Dotations aux provisions pour dépréciation de l''actif immobilisé', 'مخصصات هبوط أصول التثبيتات', 6, 'Provisions', true),
  (p_company_id, '6912', 'Dotations aux provisions pour dépréciation de l''actif circulant', 'مخصصات هبوط الأصول المتداولة', 6, 'Provisions', true);

  -- Classe 7: Produits
  INSERT INTO chart_of_accounts (company_id, account_number, account_name, account_name_ar, class, category, allow_entry) VALUES
  -- 71. Ventes de marchandises
  (p_company_id, '7111', 'Ventes de marchandises au Maroc', 'مبيعات البضائع في المغرب', 7, 'Ventes', true),
  (p_company_id, '7112', 'Ventes de marchandises à l''étranger', 'مبيعات البضائع في الخارج', 7, 'Ventes', true),
  
  -- 72. Ventes de biens et services produits
  (p_company_id, '7211', 'Ventes de produits finis au Maroc', 'مبيعات المنتجات النهائية في المغرب', 7, 'Ventes', true),
  (p_company_id, '7212', 'Ventes de produits finis à l''étranger', 'مبيعات المنتجات النهائية في الخارج', 7, 'Ventes', true),
  (p_company_id, '7221', 'Ventes de services au Maroc', 'مبيعات الخدمات في المغرب', 7, 'Ventes', true),
  (p_company_id, '7222', 'Ventes de services à l''étranger', 'مبيعات الخدمات في الخارج', 7, 'Ventes', true),
  
  -- 73. Variation des stocks
  (p_company_id, '7311', 'Variation des stocks de marchandises', 'تغير مخزون البضائع', 7, 'Stocks', true),
  (p_company_id, '7321', 'Variation des stocks de matières premières', 'تغير مخزون المواد الأولية', 7, 'Stocks', true),
  (p_company_id, '7331', 'Variation des stocks de produits', 'تغير مخزون المنتجات', 7, 'Stocks', true),
  
  -- 74. Produits accessoires
  (p_company_id, '7411', 'Produits accessoires de vente courante', 'منتجات ثانوية للبيع الجاري', 7, 'Accessoires', true),
  (p_company_id, '7421', 'Produits des activités annexes', 'منتجات الأنشطة الملحقة', 7, 'Accessoires', true),
  
  -- 75. TVA facturée
  (p_company_id, '7511', 'TVA facturée', 'ض.ق.م المفروضة', 7, 'TVA', true),
  
  -- 76. Produits financiers
  (p_company_id, '7611', 'Intérêts de prêts', 'فوائد القروض', 7, 'Financiers', true),
  (p_company_id, '7612', 'Intérêts de dépôts', 'فوائد الودائع', 7, 'Financiers', true),
  (p_company_id, '7613', 'Escomptes obtenus', 'الخصومات المستلمة', 7, 'Financiers', true),
  
  -- 77. Produits non courants
  (p_company_id, '7711', 'Produits des cessions d''immobilisations', 'منتجات التنازل عن التثبيتات', 7, 'Non courants', true),
  (p_company_id, '7721', 'Produits des opérations faites en commun', 'منتجات العمليات المشتركة', 7, 'Non courants', true),
  
  -- 78. Reprises d'amortissements et provisions
  (p_company_id, '7811', 'Reprises d''amortissements', 'استرجاع مخصصات الإهلاك', 7, 'Reprises', true),
  (p_company_id, '7812', 'Reprises de provisions', 'استرجاع المخصصات', 7, 'Reprises', true);

  -- Classe 8: Résultats
  INSERT INTO chart_of_accounts (company_id, account_number, account_name, account_name_ar, class, category, allow_entry) VALUES
  -- 81. Résultat d'exploitation
  (p_company_id, '8111', 'Résultat d''exploitation', 'نتيجة الاستغلال', 8, 'Exploitation', false),
  
  -- 83. Résultat financier
  (p_company_id, '8311', 'Résultat financier', 'النتيجة المالية', 8, 'Financier', false),
  
  -- 84. Résultat courant
  (p_company_id, '8411', 'Résultat courant', 'النتيجة الجارية', 8, 'Courant', false),
  
  -- 86. Résultat non courant
  (p_company_id, '8611', 'Résultat non courant', 'النتيجة غير الجارية', 8, 'Non courant', false),
  
  -- 88. Résultat net de l'exercice
  (p_company_id, '8811', 'Résultat net de l''exercice', 'النتيجة الصافية للسنة المالية', 8, 'Net', false);

END;
$$ LANGUAGE plpgsql;
