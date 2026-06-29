export function renderPageHeader({
  icon,

  title,

  subtitle = '',

  actions = '',
}) {
  return `

<div class="page-header">

    <div class="page-title">

        <div class="page-icon">

            ${icon}

        </div>

        <div>

            <h1>

                ${title}

            </h1>

            <p>

                ${subtitle}

            </p>

        </div>

    </div>

    <div class="page-actions">

        ${actions}

    </div>

</div>

`;
}
