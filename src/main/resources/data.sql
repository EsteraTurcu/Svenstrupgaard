-- =========================
-- Test Customers
-- =========================

INSERT INTO kunde (navn, email, telefon_nr)
VALUES
    ('Anders Jensen', 'anders.jensen@example.dk', '20123456'),
    ('Maria Nielsen', 'maria.nielsen@example.dk', '22334455'),
    ('Thomas Andersen', 'thomas.andersen@example.dk', '30304040'),
    ('Camilla Hansen', 'camilla.hansen@example.dk', '40405050');


-- =========================
-- Test Bookings
-- =========================

INSERT INTO booking (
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
);