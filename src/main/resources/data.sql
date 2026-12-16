-- =========================
-- Test Customers
-- =========================

INSERT IGNORE INTO kunde (navn, email, telefon_nr)
VALUES
    ('Anders Jensen', 'anders.jensen@example.dk', '20123456'),
    ('Maria Nielsen', 'maria.nielsen@example.dk', '22334455'),
    ('Thomas Andersen', 'thomas.andersen@example.dk', '30304040'),
    ('Camilla Hansen', 'camilla.hansen@example.dk', '40405050'),
    ('Sofie Larsen', 'sofie.larsen@example.dk', '51525354'),
    ('Mikkel Sørensen', 'mikkel.sorensen@example.dk', '61626364'),
    ('Louise Petersen', 'louise.petersen@example.dk', '71727374'),
    ('Emil Christensen', 'emil.christensen@example.dk', '81828384'),
    ('Frederik Madsen', 'frederik.madsen@example.dk', '91929394'),
    ('Julie Thomsen', 'julie.thomsen@example.dk', '30313233'),
    ('Nikolaj Olsen', 'nikolaj.olsen@example.dk', '40414243'),
    ('Emma Frederiksen', 'emma.frederiksen@example.dk', '50515253');


-- =========================
-- Test Bookings
-- =========================

INSERT IGNORE INTO booking (
    kunde_id,
    dato_start,
    dato_slut,
    status,
    anledning,
    antal_gaester,
    kunde_besked,
    antal_vaerelser,
    aftalt_pris,
    created_at,
    updated_at
)
VALUES

-- Booking 1: Wedding
(
    1,
    '2027-06-12',
    '2027-06-13',
    'AFVENTER_DEPOSITUM',
    'BRYLLUP',
    65,
    'Vi planlægger et bryllup og vil gerne høre om mulighederne for overnatning.',
    15,
    45000,
    NOW(),
    NOW()
),

-- Booking 2: Company party
(
    2,
    '2027-05-21',
    '2027-05-21',
    'DIALOG',
    'FIRMAFEST',
    30,
    'Vi ønsker at afholde en firmafest og vil gerne høre nærmere om mulighederne.',
    NULL,
    NULL,
    NOW(),
    NOW()
),

-- Booking 4: Birthday
(
    3,
    '2027-09-11',
    '2027-09-11',
    'ULAEST',
    'FØDSELSDAG',
    20,
    'Vi ønsker at fejre en rund fødselsdag med familie og venner.',
    NULL,
    NULL,
    NOW(),
    NOW()
),

-- Booking 5: Family party
(
    4,
    '2027-10-02',
    '2027-10-03',
    'DEPOSITUM_MODTAGET',
    'FAMILIEFEST',
    35,
    'Vi vil gerne afholde en familiefest med mulighed for overnatning.',
    6,
    20000,
    NOW(),
    NOW()
),
(
    5,
    '2026-12-04',
    '2026-12-05',
    'AFVENTER_DEPOSITUM',
    'FIRMAFEST',
    45,
    'Vi ønsker en firmafest med overnatning.',
    12,
    28000,
    NOW(),
    NOW()
),

-- Booking 7: Birthday, overlaps booking 6
(
    6,
    '2026-12-05',
    '2026-12-05',
    'ULAEST',
    'FØDSELSDAG',
    25,
    'Vi vil gerne fejre en fødselsdag.',
    NULL,
    NULL,
    NOW(),
    NOW()
),

-- Booking 8: Wedding
(
    7,
    '2026-12-11',
    '2026-12-13',
    'DEPOSITUM_MODTAGET',
    'BRYLLUP',
    80,
    'Bryllup med gæster fra hele landet.',
    20,
    55000,
    NOW(),
    NOW()
),

-- Booking 9: Family party, overlaps booking 8
(
    8,
    '2026-12-12',
    '2026-12-12',
    'DIALOG',
    'FAMILIEFEST',
    30,
    'Vi undersøger mulighederne for en familiefest.',
    NULL,
    NULL,
    NOW(),
    NOW()
),

-- Booking 10: Conference
(
    9,
    '2026-12-17',
    '2026-12-18',
    'AFVENTER_DEPOSITUM',
    'KONFERENCE',
    55,
    'Vi ønsker lokaler til en mindre konference.',
    18,
    32000,
    NOW(),
    NOW()
),

-- Booking 11: Christmas family party, overlaps booking 10
(
    10,
    '2026-12-18',
    '2026-12-19',
    'DEPOSITUM_MODTAGET',
    'FAMILIEFEST',
    40,
    'Julearrangement for familien.',
    10,
    22000,
    NOW(),
    NOW()
),

-- Booking 12: Polterabend
(
    11,
    '2026-12-19',
    '2026-12-19',
    'ULAEST',
    'POLTERABEND',
    18,
    'Vi vil gerne høre om mulighederne for en polterabend.',
    NULL,
    NULL,
    NOW(),
    NOW()
),

-- Booking 13: Christmas wedding
(
    12,
    '2026-12-27',
    '2026-12-28',
    'DIALOG',
    'BRYLLUP',
    60,
    'Vi planlægger et vinterbryllup.',
    14,
    NULL,
    NOW(),
    NOW()
),

-- January 2027

-- Booking 14: New Year company party
(
    5,
    '2027-01-08',
    '2027-01-09',
    'DEPOSITUM_MODTAGET',
    'FIRMAFEST',
    50,
    'Nytårsarrangement for virksomheden.',
    15,
    35000,
    NOW(),
    NOW()
),

-- Booking 15: Birthday, overlaps booking 14
(
    6,
    '2027-01-09',
    '2027-01-09',
    'AFVENTER_DEPOSITUM',
    'FØDSELSDAG',
    35,
    'Vi ønsker at fejre en 50 års fødselsdag.',
    NULL,
    NULL,
    NOW(),
    NOW()
),

-- Booking 16: Conference, overlaps booking 14 and 15
(
    7,
    '2027-01-09',
    '2027-01-11',
    'DIALOG',
    'KONFERENCE',
    70,
    'Vi ønsker at afholde en konference over flere dage.',
    22,
    42000,
    NOW(),
    NOW()
),

-- Booking 17: Confirmation
(
    8,
    '2027-01-15',
    '2027-01-16',
    'ULAEST',
    'KONFIRMATION',
    45,
    'Vi vil gerne holde konfirmation med overnatning.',
    8,
    NULL,
    NOW(),
    NOW()
),

-- Booking 18: Family party, overlaps booking 17
(
    9,
    '2027-01-16',
    '2027-01-17',
    'DEPOSITUM_MODTAGET',
    'FAMILIEFEST',
    55,
    'Familiefest med gæster og overnatning.',
    16,
    30000,
    NOW(),
    NOW()
),

-- Booking 19: Birthday
(
    10,
    '2027-01-22',
    '2027-01-22',
    'AFVENTER_DEPOSITUM',
    'FØDSELSDAG',
    20,
    'Vi ønsker at fejre en fødselsdag.',
    NULL,
    NULL,
    NOW(),
    NOW()
),

-- Booking 20: Wedding, overlaps booking 19
(
    11,
    '2027-01-22',
    '2027-01-24',
    'DEPOSITUM_MODTAGET',
    'BRYLLUP',
    75,
    'Vinterbryllup med overnatning.',
    20,
    48000,
    NOW(),
    NOW()
),

-- Booking 21: Company party
(
    12,
    '2027-01-29',
    '2027-01-30',
    'DIALOG',
    'FIRMAFEST',
    40,
    'Vi ønsker at høre om mulighederne for en firmafest.',
    NULL,
    NULL,
    NOW(),
    NOW()
);