# Remove the “Powered by Netlify” badge

The “Powered by Netlify” pill shown in the screenshot is not part of the React source. Netlify can inject it at the platform level.

In the Netlify project:

1. Open **Project configuration**.
2. Open **General**.
3. Find **Powered by Netlify badge**.
4. Turn the badge **Off**.
5. Save.

Do not add a fake CSS overlay or JavaScript element to hide it; disabling the platform badge is the persistent method and survives future deployments.
