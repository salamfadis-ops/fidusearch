const dateFormatter = new Intl.DateTimeFormat("fr-CH", {
  day: "2-digit",
  month: "short",
  year: "numeric",
});

export function formatCrmDate(value: string) {
  return dateFormatter.format(new Date(value));
}

export function getLeadInitials(firstName: string, lastName: string) {
  return `${firstName.charAt(0)}${lastName.charAt(0)}`.toLocaleUpperCase("fr-CH");
}
