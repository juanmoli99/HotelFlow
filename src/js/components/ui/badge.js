export function renderBadge(status) {
  const badges = {
    Disponible: {
      text: 'Disponible',
      class: 'badge-success',
    },

    Ocupada: {
      text: 'Ocupada',
      class: 'badge-danger',
    },

    Limpieza: {
      text: 'Limpieza',
      class: 'badge-warning',
    },

    Mantenimiento: {
      text: 'Mantenimiento',
      class: 'badge-dark',
    },

    Confirmada: {
      text: 'Confirmada',
      class: 'badge-success',
    },

    Completada: {
      text: 'Completada',
      class: 'badge-primary',
    },

    Cancelada: {
      text: 'Cancelada',
      class: 'badge-danger',
    },
  };

  const badge = badges[status] || {
    text: status,
    class: 'badge-secondary',
  };

  return `
<span class="badge ${badge.class}">
${badge.text}
</span>
`;
}
