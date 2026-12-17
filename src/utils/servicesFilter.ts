import type { ClinicService, ServiceCategory } from '../data/clinicData';

export function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export function filterServices(
  services: ClinicService[],
  category: ServiceCategory,
  searchQuery: string
): ClinicService[] {
  const normalizedQuery = normalizeText(searchQuery);

  return services.filter((service) => {
    const matchesCategory = category === 'Todos' || service.category === category;
    if (!matchesCategory) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const haystack = normalizeText(
      `${service.title} ${service.category} ${service.summary} ${service.details} ${service.keywords.join(' ')}`
    );

    return normalizedQuery
      .split(/\s+/)
      .every((token) => haystack.includes(token));
  });
}
