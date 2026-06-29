export function renderStatCard({
  icon,
  title,
  value,
  color = 'var(--primary)',
}) {
  return `

<div class="stat-card">

    <div
    class="stat-icon"
    style="background:${color}15;color:${color};">

        ${icon}

    </div>

    <div class="stat-content">

        <span>

            ${title}

        </span>

        <strong>

            ${value}

        </strong>

    </div>

</div>

`;
}
