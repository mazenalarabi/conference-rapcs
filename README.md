RAPCS - Final frontend package
- Theme inspired by conference poster (dark + teal + gold)
- Default event date env: VITE_CONF_DATE=2025-11-20T08:00:00Z
- To use Formspree fallback, set VITE_API_BASE empty and replace 'your-form-id' in RegistrationForm.jsx with your Formspree id.

Deploy to Vercel:
1. Create account at vercel.com (use your email).
2. New Project -> Import (select repo or upload files).
3. Set env vars: VITE_CONF_DATE, VITE_CONF_NAME, VITE_DEFAULT_LANG, VITE_API_BASE.
4. Deploy.

Admin quick login: use header 'Admin Login' button and enter 'admin:pharma2025' (for testing). In production replace with secure auth.
