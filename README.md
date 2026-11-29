# Explore Karnataka

A premium, responsive tourism discovery website built using HTML, CSS and vanilla JavaScript. Developed as **CodeNova Cloud Computing Internship – Project 1**.

## Live Website

**Azure URL:** https://ambitious-desert-0d3709a00.4.azurestaticapps.net

**GitHub Repository:** https://github.com/anand-045/explore-karnataka

## Features

- Responsive, editorial-style tourism website.
- 16 destination cards featuring Karnataka's heritage, culture and natural attractions.
- Search functionality and category filters.
- Destination detail dialogs with additional information.
- Google Maps search links for destinations (no Google Maps API key required).
- Karnataka district map displayed beside the homepage hero section.
- Mobile-friendly layout.
- No backend or database required.

## Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Website structure |
| CSS3 | Styling and responsive design |
| JavaScript | Search, filters and interactive features |
| Git | Version control |
| GitHub | Source-code hosting |
| Azure Static Web Apps | Cloud hosting |
| GitHub Actions | Automated CI/CD deployment |
| HTTPS | Secure website access |

## Run Locally

1. Clone the repository:

   ```bash
   git clone https://github.com/anand-045/explore-karnataka.git
   ```

2. Navigate into the project folder:

   ```bash
   cd explore-karnataka
   ```

3. Open the folder in Visual Studio Code.

4. Open `index.html` using the Live Server extension, or open it directly in a web browser.

## Project Structure

```text
Explore-Karnataka/
├── index.html
├── style.css
├── script.js
├── README.md
├── .github/
│   └── workflows/
│       └── azure-static-web-apps-*.yml
└── images/
    └── karnataka-district-map.png
```

## Azure Static Web Apps Deployment

The website is hosted using Microsoft Azure Static Web Apps on the Free plan.

### 1. Create an Azure Static Web App

1. Sign in to the [Azure Portal](https://portal.azure.com/).
2. Search for **Static Web Apps**.
3. Select **Create**.
4. Choose the Azure subscription.
5. Select or create a resource group.
6. Enter the application name: `explore-karnataka`.
7. Select the Free hosting plan.
8. Choose a deployment region.
9. Under Deployment details, select GitHub as the source.
10. Authorize GitHub and select:
    - Organization: `anand-045`
    - Repository: `explore-karnataka`
    - Branch: `main`

### 2. Configure the Build Details

Because this project uses plain HTML, CSS and JavaScript, it does not require a framework build process.

Configure the deployment settings as follows:

| Setting | Value |
|---|---|
| Build Preset | Custom |
| App Location | `/` |
| API Location | Leave blank |
| Output Location | Leave blank |

No separate API or backend is required.

### 3. Configure GitHub Actions

1. Complete the Azure Static Web App creation process.
2. Azure connects the selected GitHub repository and creates a GitHub Actions workflow.
3. The workflow file is stored inside:

   `.github/workflows/`

4. The workflow uses the Azure Static Web Apps deployment action to upload the website.
5. Configure the deployment token securely through GitHub repository secrets.

The workflow uses the secret reference:

```yaml
azure_static_web_apps_api_token: ${{ secrets.AZURE_STATIC_WEB_APPS_API_TOKEN }}
```

**Security note:** The actual Azure deployment token must never be committed to the repository or included in this README.

### 4. Deploy the Website

Make changes to the website files and push them to the `main` branch.

```bash
git add .
git commit -m "Update Explore Karnataka website"
git push origin main
```

After the push:

1. Open the GitHub repository.
2. Navigate to the Actions tab.
3. Select the Azure Static Web Apps CI/CD workflow.
4. Monitor the Build and Deploy Job.
5. Confirm that the workflow finishes with a green check mark.

GitHub Actions automatically triggers the deployment when changes are pushed to the configured branch.

### 5. Verify the Deployment

Open the deployed website:

https://ambitious-desert-0d3709a00.4.azurestaticapps.net

Verify the following:

- Homepage loads successfully.
- Destination images and descriptions appear correctly.
- Search and category filters work.
- Destination detail dialogs open correctly.
- Google Maps links work.
- Website layout adapts to mobile devices.
- Website is accessible over HTTPS.

## DNS and Hosting Configuration

### 1. Azure Hosting

Azure Static Web Apps hosts the website files and makes them accessible through an Azure-provided domain.

The default domain assigned to this project is:

`ambitious-desert-0d3709a00.4.azurestaticapps.net`

The application is hosted by Azure, so a separate web server or manually configured virtual machine is not required.

### 2. DNS Configuration

DNS stands for Domain Name System.

It translates human-readable domain names into the network addresses used to reach online services.

For this project, Azure provides the default `azurestaticapps.net` domain.

No manual DNS record configuration was required to use this default Azure domain.

### 3. Custom Domain Configuration (Optional)

A custom domain, such as `www.example.com`, can be connected to an Azure Static Web App.

General configuration procedure:

1. Open the Static Web App in Azure Portal.
2. Navigate to **Custom domains**.
3. Select **Add**.
4. Enter the domain name.
5. Follow Azure's domain ownership verification instructions.
6. Add the exact DNS records provided by Azure at the domain registrar.
7. Wait for DNS propagation and domain validation.
8. Complete the domain configuration in Azure.

The required DNS record type and values depend on the domain and configuration. Use the values displayed by Azure rather than assuming a fixed record.

A custom domain was not configured for this project; the Azure-provided domain is used.

### 4. HTTPS and SSL/TLS

HTTPS protects communication between the visitor's browser and the hosted website.

Azure Static Web Apps provides managed TLS certificates for its default domain and supports managed certificates for eligible custom domains.

The live website is accessed using HTTPS:

`https://ambitious-desert-0d3709a00.4.azurestaticapps.net`

No manually installed SSL certificate was required for the default Azure domain.

## CI/CD Workflow

CI/CD stands for Continuous Integration and Continuous Deployment.

The project uses GitHub Actions to automate deployment.

Deployment process:

1. Developer modifies HTML, CSS or JavaScript files.
2. Changes are committed and pushed to GitHub.
3. GitHub Actions detects the push to the `main` branch.
4. The Azure Static Web Apps deployment workflow starts.
5. Website files are uploaded to Azure.
6. A successful workflow confirms that deployment has completed.

This reduces the need for manual file uploads whenever website changes are made.

## Security Considerations

- Azure deployment tokens are stored as GitHub Actions secrets.
- Credentials and access tokens are not included in source code.
- The project does not require API keys or backend credentials.
- Only the public website URL is shared with visitors.
- HTTPS is used for secure website access.

## Map Source and Accuracy Note

The district map image was supplied by the project owner and is displayed as a reference image in the homepage hero.

Its district names and boundaries may reflect an older administrative map; it should not be treated as a current official district-boundary dataset.

The supplied Pinterest image URL returned HTTP 403 when checked, so the provided image is included locally in the project.

## Image Notes

Destination photographs currently use remote Unsplash image URLs as visual placeholders. Replace them with images you have permission to publish and include credits where required.

## Project Outcome

Successfully developed and deployed a responsive tourism discovery website using HTML, CSS and JavaScript.

The project demonstrates cloud hosting with Azure Static Web Apps, source-code management with GitHub, automated CI/CD using GitHub Actions, and secure HTTPS access.

**Project:** CodeNova Cloud Computing Internship – Project 1  
**Application:** Explore Karnataka  
**Hosting Platform:** Microsoft Azure Static Web Apps