# Gabo Services front end preview

The original flat repository is preserved file for file in `purge/`. The active static preview is extracted into the root landing page (`index.html`), account preview (`auth.html`), five dashboards under `dashboards/`, and their shared assets. `auth.html?mode=signup` opens the account creation tab. The account fields are sample, read only, and the dashboard navigation is a preview; this repository does not implement customer registration or authentication.

The Pages workflow validates local references and publishes the active tree while excluding `purge/`. Review the preview before connecting production identity or backend services.
