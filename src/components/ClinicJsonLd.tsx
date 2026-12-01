import {
  BRANCHES,
  CLINIC_DESCRIPTION,
  CLINIC_NAME,
  DOCTOR,
  SITE_URL,
  SOCIAL_LINKS,
} from '@/lib/constants';

export default function ClinicJsonLd() {
  const physicianSchema = {
    '@context': 'https://schema.org',
    '@type': 'Physician',
    name: DOCTOR.name,
    description: DOCTOR.bio,
    medicalSpecialty: 'Ayurveda',
    url: `${SITE_URL}/about`,
    worksFor: BRANCHES.map((branch) => ({
      '@type': 'MedicalBusiness',
      name: `${CLINIC_NAME} - ${branch.name}`,
      description: CLINIC_DESCRIPTION,
      url: `${SITE_URL}/branches`,
      telephone: `+91-${branch.phone}`,
      address: {
        '@type': 'PostalAddress',
        streetAddress: branch.address,
        addressLocality: 'Nashik',
        addressRegion: 'MH',
        addressCountry: 'IN',
      },
      // TODO: Add openingHours once branch open days are confirmed
      sameAs: SOCIAL_LINKS.map((s) => s.url),
    })),
  };

  const branchesSchema = BRANCHES.map((branch) => ({
    '@context': 'https://schema.org',
    '@type': 'MedicalBusiness',
    name: `${CLINIC_NAME} (${branch.shortName})`,
    description: CLINIC_DESCRIPTION,
    url: SITE_URL,
    telephone: `+91-${branch.phone}`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: branch.address,
      addressLocality: 'Nashik',
      addressRegion: 'MH',
      addressCountry: 'IN',
    },
    // TODO: Add openingHoursSpecification once branch open days are confirmed
    medicalSpecialty: 'Ayurvedic Medicine & Panchakarma',
    sameAs: SOCIAL_LINKS.map((s) => s.url),
  }));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(physicianSchema) }}
      />
      {branchesSchema.map((schema, idx) => (
        <script
          key={BRANCHES[idx].id}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  );
}
