INSERT INTO booking (anledning, dato_start, dato_slut, status, antal_gaester, kunde_besked, antal_vaerelser, aftalt_pris, created_at, updated_at)
VALUES
    ('KONFIRMATION','2027-05-15', '2027-05-16', 'ULAEST', 40, 'Vi ønsker at afholde en konfirmation med middag og overnatning.', 8, NULL, NOW(), NOW()),

    ('FØDSELSDAG','2027-06-20', '2027-06-20', 'DIALOG', 25, 'Vi ønsker at høre om mulighederne for at afholde en fødselsdag.', NULL, NULL, NOW(), NOW()),

    ('BRYLLUP','2027-07-10', '2027-07-12', 'AFVENTER_DEPOSITUM', 60, 'Vi planlægger et bryllup og vil gerne høre om mulighederne for overnatning.', 15, 45000, NOW(), NOW()),

    ('FIRMAFEST','2027-08-05', '2027-08-05', 'AFVIST', 15, 'Vi vil gerne afholde et mindre firmaarrangement.', NULL, NULL, NOW(), NOW()),

    ('FAMILIEFEST','2027-09-18', '2027-09-19', 'DEPOSITUM_MODTAGET', 35, 'Vi ønsker at afholde en familiefest med mulighed for overnatning.', 6, 28000, NOW(), NOW());