# ──────────────────────────────────────────────────────────────
# n8n on Render — Dockerfile
# Pulls the official n8n image and configures it for Render's
# free tier, which expects services to listen on port 10000.
# ──────────────────────────────────────────────────────────────
FROM n8nio/n8n:latest

# Render routes external traffic to port 10000 by default.
# N8N_PORT tells n8n which port to bind to internally.
ENV N8N_PORT=10000

EXPOSE 10000

# Start n8n (the official image's ENTRYPOINT is already `tini --`,
# so CMD here supplies the arguments passed to that entrypoint).
CMD ["n8n", "start"]
