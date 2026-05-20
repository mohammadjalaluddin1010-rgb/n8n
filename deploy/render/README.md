# 🚀 Deploy n8n to Render (Free Tier) with Supabase PostgreSQL

A self-contained Docker deployment package for running [n8n](https://n8n.io) on [Render's free tier](https://render.com/pricing), backed by a free [Supabase](https://supabase.com) PostgreSQL database for persistent workflow storage.

---

## 📁 Repository Structure

```
deploy/render/
├── Dockerfile        # Pulls official n8n image, sets port 10000
├── render.yaml       # Render Blueprint (Infrastructure as Code)
├── .env.example      # Variable reference template
└── README.md         # This guide
```

---

## ✅ Prerequisites

| Requirement | Notes |
|---|---|
| [Supabase account](https://supabase.com) | Free tier is sufficient |
| [Render account](https://render.com) | Free tier is sufficient |
| [GitHub account](https://github.com) | Required for Render's Blueprint deployment |
| `openssl` (optional) | For generating the encryption key locally |

---

## Step 1 — Grab Your Supabase Credentials

1. Log in to [supabase.com](https://supabase.com) and open your project (create one if needed — choose the **free** plan).
2. In the left sidebar, go to **Project Settings → Database**.
3. Scroll down to the **Connection pooling** section and select **Transaction mode**.
4. Note the following values — you'll paste them into Render shortly:

| Render Variable | Where to Find It |
|---|---|
| `DB_POSTGRESDB_HOST` | **Host** field under Connection pooling |
| `DB_POSTGRESDB_USER` | **User** field (format: `postgres.<project-ref>`) |
| `DB_POSTGRESDB_PASSWORD` | The password you set when creating the project |

> [!TIP]
> The **Port** (`6543`) and **Database name** (`postgres`) are already hardcoded in `render.yaml` — you don't need to set those manually.

---

## Step 2 — Generate an Encryption Key

n8n uses `N8N_ENCRYPTION_KEY` to encrypt all stored credentials. Generate a secure random value:

```bash
# On macOS / Linux / Git Bash (Windows):
openssl rand -hex 32
```

Copy the output. **Store it somewhere safe** — if this value is lost or changed after first run, all saved credentials in n8n will be invalidated.

---

## Step 3 — Push to GitHub

Render Blueprints require a GitHub repository. You have two options:

### Option A — Push only this folder as a standalone repo *(recommended)*

```bash
# From inside the deploy/render/ directory:
git init
git add .
git commit -m "feat: initial n8n Render deployment"
gh repo create n8n-render-deploy --public --source=. --push
```

### Option B — Use the full monorepo + set Root Directory in Render

Push your full repo to GitHub as normal, then in Render's service settings set:

```
Root Directory: deploy/render
```

Render will treat that subdirectory as the project root when building.

---

## Step 4 — Deploy via Render Blueprints

1. Log in to [render.com](https://render.com) and click **New → Blueprint**.
2. Connect your GitHub account and select the repository from Step 3.
3. Render will detect `render.yaml` automatically and display a preview of the service.
4. For each variable marked `sync: false`, Render will show an input field:

| Variable | What to Paste |
|---|---|
| `DB_POSTGRESDB_HOST` | Supabase pooler host (from Step 1) |
| `DB_POSTGRESDB_USER` | Supabase pooler user (from Step 1) |
| `DB_POSTGRESDB_PASSWORD` | Supabase DB password (from Step 1) |
| `N8N_ENCRYPTION_KEY` | The hex string from Step 2 |
| `WEBHOOK_URL` | Leave **blank for now** — fill in after Step 5 |

5. Click **Apply** to start the deployment. The first build takes ~2–3 minutes.

---

## Step 5 — Set the Webhook URL

Once the deployment is live, Render assigns your service a public URL.

1. In the Render dashboard, open the `n8n-automation-server` service.
2. Copy the **URL** shown at the top (e.g. `https://n8n-automation-server.onrender.com`).
3. Go to **Environment → `WEBHOOK_URL`** and paste the URL.
4. Click **Save Changes** — Render will automatically redeploy with the new value.

---

## Step 6 — Verify the Deployment

Open your Render service URL in a browser. You should see the n8n login/setup screen.

> [!NOTE]
> On Render's **free tier**, your service will spin down after ~15 minutes of inactivity. The first request after a spin-down may take 30–60 seconds to respond — this is expected behavior.

---

## 🔐 Security Notes

- **Never commit** `.env` or any file containing real secrets to Git. The `.env.example` file in this repo is safe to commit — it contains no real values.
- **Rotate** `N8N_ENCRYPTION_KEY` only if you are starting fresh. Changing it mid-use will lock you out of saved credentials.
- Consider upgrading Render to a paid plan (or using [UptimeRobot](https://uptimerobot.com) with a free ping) to prevent the free-tier spin-down on production workflows.

---

## 🗺️ Environment Variable Reference

See [`.env.example`](.env.example) for the full annotated list of all variables used in this deployment.

| Variable | Hardcoded | Description |
|---|---|---|
| `DB_TYPE` | `postgresdb` | n8n database driver |
| `DB_POSTGRESDB_PORT` | `6543` | Supabase Transaction Mode pooler port |
| `DB_POSTGRESDB_DATABASE` | `postgres` | Supabase default database |
| `N8N_PORT` | `10000` | Internal port (matches Render's expected port) |
| `DB_POSTGRESDB_HOST` | *(you provide)* | Supabase pooler hostname |
| `DB_POSTGRESDB_USER` | *(you provide)* | Supabase pooler username |
| `DB_POSTGRESDB_PASSWORD` | *(you provide)* | Supabase DB password |
| `N8N_ENCRYPTION_KEY` | *(you provide)* | Secret key for encrypting n8n credentials |
| `WEBHOOK_URL` | *(you provide)* | Public URL of your Render service |
