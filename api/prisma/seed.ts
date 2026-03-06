import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // ─── Super Admin ───────────────────────────────────────────────────
  const passwordHash = await bcrypt.hash('NaturaVelo2024!', 10);
  await prisma.user.upsert({
    where: { email: 'admin@naturavelo.fr' },
    update: {},
    create: {
      email: 'admin@naturavelo.fr',
      passwordHash,
      firstName: 'Admin',
      lastName: 'NaturaVélo',
      role: 'superadmin',
      isActive: true,
    },
  });
  console.log('✅ Super admin created');

  // ─── Marques ───────────────────────────────────────────────────────
  const brandData = [
    { name: 'Moustache', isFrench: true, sortOrder: 1 },
    { name: 'O2Feel', isFrench: true, sortOrder: 2 },
    { name: 'Voltaire', isFrench: true, sortOrder: 3 },
    { name: 'Gitane', isFrench: true, sortOrder: 4 },
    { name: 'Kalkhoff', isFrench: false, sortOrder: 5 },
    { name: 'Peugeot', isFrench: true, sortOrder: 6 },
    { name: 'Angell', isFrench: true, sortOrder: 7 },
    { name: 'Cowboy', isFrench: false, sortOrder: 8 },
  ];

  const brands: Record<string, string> = {};
  for (const b of brandData) {
    const brand = await prisma.bikeBrand.upsert({
      where: { name: b.name },
      update: {},
      create: b,
    });
    brands[b.name] = brand.id;
  }
  console.log('✅ Brands created');

  // ─── Catégories ────────────────────────────────────────────────────
  const categoryData = [
    { name: 'Urbain', slug: 'urbain', icon: 'bike', sortOrder: 1 },
    { name: 'VTC', slug: 'vtc', icon: 'bicycle', sortOrder: 2 },
    { name: 'Cargo', slug: 'cargo', icon: 'package', sortOrder: 3 },
    { name: 'Pliant', slug: 'pliant', icon: 'minimize', sortOrder: 4 },
    { name: 'VTT Électrique', slug: 'vtt', icon: 'mountain', sortOrder: 5 },
    { name: 'Speed Bike', slug: 'speed-bike', icon: 'zap', sortOrder: 6 },
  ];

  const categories: Record<string, string> = {};
  for (const c of categoryData) {
    const cat = await prisma.bikeCategory.upsert({
      where: { slug: c.slug },
      update: {},
      create: c,
    });
    categories[c.slug] = cat.id;
  }
  console.log('✅ Categories created');

  // ─── Vélos ─────────────────────────────────────────────────────────
  const bikesData = [
    {
      name: 'Moustache Samedi 28.1',
      slug: 'moustache-samedi-28-1',
      brandId: brands['Moustache'],
      categoryId: categories['urbain'],
      priceTTC: 2999,
      shortDescription: 'Le vélo urbain parfait pour la ville',
      motorBrand: 'Bosch',
      motorPower: 250,
      batteryCapacity: 500,
      range: 80,
      weight: 22.5,
      isFeatured: true,
      isNew: false,
    },
    {
      name: 'O2Feel iSwan Urban Boost',
      slug: 'o2feel-iswan-urban-boost',
      brandId: brands['O2Feel'],
      categoryId: categories['urbain'],
      priceTTC: 3490,
      shortDescription: 'Confort et performance au quotidien',
      motorBrand: 'Shimano',
      motorPower: 250,
      batteryCapacity: 418,
      range: 90,
      weight: 21.0,
      isFeatured: true,
      isNew: true,
    },
    {
      name: 'Gitane e-Organ Urban',
      slug: 'gitane-e-organ-urban',
      brandId: brands['Gitane'],
      categoryId: categories['vtc'],
      priceTTC: 2799,
      shortDescription: 'VTC électrique polyvalent',
      motorBrand: 'Bafang',
      motorPower: 250,
      batteryCapacity: 468,
      range: 100,
      weight: 23.0,
      isFeatured: false,
      isNew: false,
    },
    {
      name: 'Kalkhoff Endeavour 5.B',
      slug: 'kalkhoff-endeavour-5b',
      brandId: brands['Kalkhoff'],
      categoryId: categories['vtc'],
      priceTTC: 3999,
      shortDescription: 'Excellence allemande pour les trajets quotidiens',
      motorBrand: 'Bosch',
      motorPower: 250,
      batteryCapacity: 625,
      range: 120,
      weight: 24.5,
      isFeatured: true,
      isNew: false,
    },
    {
      name: 'Angell Bike S',
      slug: 'angell-bike-s',
      brandId: brands['Angell'],
      categoryId: categories['urbain'],
      priceTTC: 2990,
      shortDescription: 'Le vélo connecté made in France',
      motorBrand: 'Angell',
      motorPower: 250,
      batteryCapacity: 324,
      range: 70,
      weight: 16.5,
      isFeatured: true,
      isNew: true,
    },
    {
      name: 'Moustache Samedi 27 Cargo',
      slug: 'moustache-samedi-27-cargo',
      brandId: brands['Moustache'],
      categoryId: categories['cargo'],
      priceTTC: 5999,
      shortDescription: 'Le cargo électrique pour toute la famille',
      motorBrand: 'Bosch',
      motorPower: 250,
      batteryCapacity: 625,
      range: 80,
      weight: 38.0,
      isFeatured: false,
      isNew: false,
    },
    {
      name: 'O2Feel iVog Origin 3.1',
      slug: 'o2feel-ivog-origin-3-1',
      brandId: brands['O2Feel'],
      categoryId: categories['pliant'],
      priceTTC: 2290,
      shortDescription: 'Compact et léger pour les citadins',
      motorBrand: 'Shimano',
      motorPower: 250,
      batteryCapacity: 252,
      range: 60,
      weight: 18.5,
      isFeatured: false,
      isNew: true,
    },
    {
      name: 'Peugeot eT01 D8C',
      slug: 'peugeot-et01-d8c',
      brandId: brands['Peugeot'],
      categoryId: categories['vtc'],
      priceTTC: 3290,
      shortDescription: 'Le savoir-faire Peugeot en électrique',
      motorBrand: 'Bosch',
      motorPower: 250,
      batteryCapacity: 400,
      range: 90,
      weight: 22.0,
      isFeatured: false,
      isNew: false,
    },
  ];

  for (const bike of bikesData) {
    await prisma.bike.upsert({
      where: { slug: bike.slug },
      update: {},
      create: bike,
    });
  }
  console.log('✅ Bikes created');

  // ─── Services ──────────────────────────────────────────────────────
  const servicesData = [
    {
      name: 'Livraison',
      slug: 'livraison',
      description: 'Livraison à domicile ou en point relais',
      priceTTC: 120,
      icon: 'truck',
      sortOrder: 1,
    },
    {
      name: 'Révisions annuelles',
      slug: 'revisions-annuelles',
      description: 'Entretien complet 1x/an pendant la durée du contrat',
      priceTTC: 200,
      icon: 'wrench',
      sortOrder: 2,
    },
    {
      name: 'Casque',
      slug: 'casque',
      description: 'Casque homologué de qualité',
      priceTTC: 80,
      icon: 'shield',
      sortOrder: 3,
    },
    {
      name: 'Antivol',
      slug: 'antivol',
      description: 'Antivol de haute sécurité certifié SRA',
      priceTTC: 70,
      icon: 'lock',
      sortOrder: 4,
    },
  ];

  const services: Record<string, string> = {};
  for (const s of servicesData) {
    const service = await prisma.serviceOption.upsert({
      where: { slug: s.slug },
      update: {},
      create: s,
    });
    services[s.slug] = service.id;
  }
  console.log('✅ Services created');

  // ─── Client NaturaVélo (défaut) ────────────────────────────────────
  const naturavelo = await prisma.client.upsert({
    where: { slug: 'naturavelo' },
    update: {},
    create: {
      name: 'NaturaVélo',
      slug: 'naturavelo',
      isDefault: true,
      primaryColor: '#2563EB',
      secondaryColor: '#10B981',
      accentColor: '#F59E0B',
      headerTitle: 'Calculateur de Leasing Vélo Électrique',
      headerSubtitle: 'Estimez le coût réel pour votre entreprise',
      showPoweredBy: false,
    },
  });

  await prisma.calculatorConfig.upsert({
    where: { clientId: naturavelo.id },
    update: {},
    create: { clientId: naturavelo.id },
  });

  // Assign all bikes and services to NaturaVélo
  const allBikes = await prisma.bike.findMany();
  for (const bike of allBikes) {
    await prisma.clientBike.upsert({
      where: { clientId_bikeId: { clientId: naturavelo.id, bikeId: bike.id } },
      update: {},
      create: { clientId: naturavelo.id, bikeId: bike.id },
    });
  }

  for (const slug of Object.keys(services)) {
    await prisma.clientService.upsert({
      where: { clientId_serviceId: { clientId: naturavelo.id, serviceId: services[slug] } },
      update: {},
      create: {
        clientId: naturavelo.id,
        serviceId: services[slug],
        isEnabled: true,
        isPreSelected: slug === 'livraison',
      },
    });
  }

  const naturaveloAdvantages = [
    { title: 'Catalogue de vélos Français', description: 'Sélection premium de marques françaises', icon: 'bike', sortOrder: 1 },
    { title: 'Outil inclusif de fidélisation', description: 'Renforcez l\'engagement de vos collaborateurs', icon: 'heart', sortOrder: 2 },
    { title: 'Amélioration de votre empreinte carbone', description: 'Réduisez l\'impact environnemental de votre entreprise', icon: 'leaf', sortOrder: 3 },
    { title: 'Réduction des arrêts maladie', description: 'La mobilité douce améliore la santé de vos équipes', icon: 'activity', sortOrder: 4 },
  ];

  for (const adv of naturaveloAdvantages) {
    const existing = await prisma.clientAdvantage.findFirst({
      where: { clientId: naturavelo.id, title: adv.title },
    });
    if (!existing) {
      await prisma.clientAdvantage.create({ data: { clientId: naturavelo.id, ...adv } });
    }
  }

  console.log('✅ NaturaVélo client created');

  // ─── Client SNCF ───────────────────────────────────────────────────
  const sncf = await prisma.client.upsert({
    where: { slug: 'sncf' },
    update: {},
    create: {
      name: 'SNCF',
      slug: 'sncf',
      primaryColor: '#0C1E8A',
      secondaryColor: '#E2001A',
      accentColor: '#F59E0B',
      backgroundColor: '#F8F9FA',
      headerTitle: 'Votre Vélo Électrique en Leasing',
      headerSubtitle: 'Le programme mobilité durable de la SNCF',
      contactEmail: 'mobilite@sncf.fr',
      allowedDomains: ['intranet.sncf.fr', 'sncf.fr'],
    },
  });

  await prisma.calculatorConfig.upsert({
    where: { clientId: sncf.id },
    update: {},
    create: {
      clientId: sncf.id,
      leaseDurationMonths: 36,
      defaultEmployerContribution: 50,
      maxEmployerContribution: 150,
    },
  });

  for (const bike of allBikes) {
    await prisma.clientBike.upsert({
      where: { clientId_bikeId: { clientId: sncf.id, bikeId: bike.id } },
      update: {},
      create: { clientId: sncf.id, bikeId: bike.id },
    });
  }

  for (const slug of Object.keys(services)) {
    await prisma.clientService.upsert({
      where: { clientId_serviceId: { clientId: sncf.id, serviceId: services[slug] } },
      update: {},
      create: {
        clientId: sncf.id,
        serviceId: services[slug],
        isEnabled: true,
        isPreSelected: false,
      },
    });
  }

  const sncfAdvantages = [
    { title: 'Avantage salarié SNCF', description: 'Profitez des conditions préférentielles négociées', icon: 'star', sortOrder: 1 },
    { title: 'Mobilité durable', description: 'S\'inscrit dans la politique RSE de la SNCF', icon: 'leaf', sortOrder: 2 },
    { title: 'Flexibilité', description: 'Optez pour la durée qui vous convient', icon: 'clock', sortOrder: 3 },
    { title: 'Service complet', description: 'Assistance, entretien et assurance inclus', icon: 'shield', sortOrder: 4 },
  ];

  for (const adv of sncfAdvantages) {
    const existing = await prisma.clientAdvantage.findFirst({
      where: { clientId: sncf.id, title: adv.title },
    });
    if (!existing) {
      await prisma.clientAdvantage.create({ data: { clientId: sncf.id, ...adv } });
    }
  }

  console.log('✅ SNCF client created');

  // ─── Client La Poste ───────────────────────────────────────────────
  const laPoste = await prisma.client.upsert({
    where: { slug: 'la-poste' },
    update: {},
    create: {
      name: 'La Poste',
      slug: 'la-poste',
      primaryColor: '#FFD900',
      secondaryColor: '#003DA5',
      accentColor: '#E30613',
      backgroundColor: '#FFFFFF',
      headerTitle: 'Leasing Vélo Électrique La Poste',
      headerSubtitle: 'Votre avantage mobilité en tant que postier',
      contactEmail: 'rh@laposte.fr',
      allowedDomains: ['intranet.laposte.fr', 'laposte.fr'],
    },
  });

  await prisma.calculatorConfig.upsert({
    where: { clientId: laPoste.id },
    update: {},
    create: {
      clientId: laPoste.id,
      leaseDurationMonths: 36,
      defaultEmployerContribution: 35,
      maxEmployerContribution: 100,
    },
  });

  for (const bike of allBikes) {
    await prisma.clientBike.upsert({
      where: { clientId_bikeId: { clientId: laPoste.id, bikeId: bike.id } },
      update: {},
      create: { clientId: laPoste.id, bikeId: bike.id },
    });
  }

  for (const slug of Object.keys(services)) {
    await prisma.clientService.upsert({
      where: { clientId_serviceId: { clientId: laPoste.id, serviceId: services[slug] } },
      update: {},
      create: {
        clientId: laPoste.id,
        serviceId: services[slug],
        isEnabled: true,
        isPreSelected: false,
      },
    });
  }

  const laPosteAdvantages = [
    { title: 'Avantage La Poste Group', description: 'Un programme dédié aux postiers', icon: 'mail', sortOrder: 1 },
    { title: 'Engagement vert', description: 'Contribuez à la neutralité carbone de La Poste', icon: 'leaf', sortOrder: 2 },
    { title: 'Simple et rapide', description: 'Simulation en quelques clics', icon: 'zap', sortOrder: 3 },
    { title: 'Accompagnement RH', description: 'Votre service RH vous accompagne', icon: 'users', sortOrder: 4 },
  ];

  for (const adv of laPosteAdvantages) {
    const existing = await prisma.clientAdvantage.findFirst({
      where: { clientId: laPoste.id, title: adv.title },
    });
    if (!existing) {
      await prisma.clientAdvantage.create({ data: { clientId: laPoste.id, ...adv } });
    }
  }

  console.log('✅ La Poste client created');
  console.log('🎉 Seeding completed!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
