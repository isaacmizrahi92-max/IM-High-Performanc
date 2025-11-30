# IM High-Performance Coaching — Netlify Deployment

Files included:
- index.html
- netlify.toml
- netlify/functions/contact.js
- (place your logo as `logo.png` in repo root)

What I set up:
- Static single-file site (index.html) with accessible markup, Open Graph meta, and a contact form.
- Contact form posts to a Netlify Function (`/.netlify/functions/contact`) that sends email via SendGrid.
- Simple honeypot spam protection included (no visible captcha).

Required Netlify environment variables
- SENDGRID_API_KEY = (your SendGrid API key)
- TO_EMAIL = your@email.com
- FROM_EMAIL = (optional) verified sender email (if omitted TO_EMAIL is used)

Deployment (quick)
1. Create a GitHub repository and push these files to the repo root.
   - Example: git init, git add ., git commit -m "Initial site", git remote add origin <URL>, git push -u origin main
2. Go to https://app.netlify.com/sites and click "Add new site" → "Import from Git" → connect GitHub and pick your repo.
3. Netlify will deploy automatically (no build command needed).
4. In your Netlify Site settings → Build & deploy → Environment, add the three environment variables listed above.
5. After deployment, test the contact form on your site. Check Netlify function logs if issues:
   - Site dashboard → Functions → Logs (or use netlify CLI `netlify functions:invoke` for local testing).

If you prefer not to use SendGrid
- I can switch the function to Mailgun or Postmark or provide a Netlify Forms + Zapier/Formspree approach (no API key required). Tell me which.

Want me to push to a GitHub repo for you?
- If you want I can push these files to a new repository/branch for you. Provide the repo owner/name (e.g., `isaacmizrahi92-max/im-coaching`) and confirm you want me to push to a new branch called `site/deploy`. I will not overwrite existing branches without explicit confirmation.

Next recommendations (optional)
- Add a custom domain in Netlify and enable HTTPS (Netlify provides free SSL).
- Verify FROM_EMAIL in SendGrid (prevents deliverability issues).
- Add analytics (Plausible or GA) and privacy policy if needed.
- If you expect a lot of submissions, consider adding reCAPTCHA or rate-limiting.

If you'd like me to proceed and push these files to GitHub for you, give me the repo owner/name and confirm the branch name (I suggest `site/deploy`). Otherwise, say "Deploy instructions only" and I'll stop here.