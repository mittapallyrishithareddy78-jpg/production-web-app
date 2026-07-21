export async function loadPageTemplate(pageName) {
  const response = await fetch(`${window.location.origin}/pages/${pageName}.html`);
  if (!response.ok) {
    throw new Error(`Unable to load ${pageName}.html`);
  }
  return response.text();
}
