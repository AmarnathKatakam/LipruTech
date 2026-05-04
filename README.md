# LiPru Technologies

Frontend application for LiPru Technologies.

## Project Structure

- `src/` React frontend application
- `server/` Express contact form API with GoDaddy SMTP integration
- `public/` crawl and deployment assets such as `robots.txt`, `sitemap.xml`, `_headers`, and `_redirects`

## Local Development

1. Copy `.env.example` to `.env`
2. Configure the SMTP and site environment variables
3. Run the backend API:
   - `npm run server`
4. Run the frontend:
   - `npm run dev`

## Contact Form

- Frontend page: `src/pages/Contact.tsx`
- Backend API: `POST /api/contact`
- Health check: `GET /api/health`

## Notes

- Company details are centralized in `src/data/companyData.js`
- SEO defaults are managed in `src/seo/config.ts`
- Existing commented code and placeholder values are intentionally preserved for reference
