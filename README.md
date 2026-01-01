# Welcome to your Lovable project

## Project info

**URL**: https://lovable.dev/projects/REPLACE_WITH_PROJECT_ID

## How can I edit this code?

There are several ways of editing your application.

**Use Lovable**

Simply visit the [Lovable Project](https://lovable.dev/projects/REPLACE_WITH_PROJECT_ID) and start prompting.

Changes made via Lovable will be committed automatically to this repo.

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes. Pushed changes will also be reflected in Lovable.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

## Batch upload scripts

- **Files added:** `upload_batches.sh` (Bash) and `upload_batches.ps1` (PowerShell).
- **Purpose:** Add repository files in manageable commit batches and push to the `origin` remote.

Usage notes:

- If your repository already has a remote named `origin`, the scripts will use it. Otherwise set the remote URL or provide the `REPO_URL`/`-RepoUrl` parameter before running.
- For Bash (recommended in Git Bash or WSL):

```bash
# edit `upload_batches.sh` and set `REPO_URL` if you don't have an 'origin' remote
bash upload_batches.sh
```

- For PowerShell (Windows native):

```powershell
# provide RepoUrl if no origin exists
.\upload_batches.ps1 -RepoUrl "https://github.com/your-username/your-repo.git"
```

- Authentication: GitHub no longer accepts account passwords for HTTPS pushes. Use one of:
	- Configure the credential helper (`git config --global credential.helper manager-core`) and use a Personal Access Token (PAT) when prompted.
	- Use an HTTPS URL that embeds a PAT (not recommended for security): `https://<PAT>@github.com/username/repo.git`.
	- Use SSH and set your remote to `git@github.com:username/repo.git` after adding your SSH key to GitHub.

If you want me to set `REPO_URL` in the script to your repository URL and run the script here, tell me the repo URL (or confirm you want the script to use the existing `origin`).

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/REPLACE_WITH_PROJECT_ID) and click on Share -> Publish.

## Can I connect a custom domain to my Lovable project?

Yes, you can!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/features/custom-domain#custom-domain)
