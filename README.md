# Mountain Miles Holiday

Website for Mountain Miles Holiday, a travel agency and taxi service in Dehradun.
Built with Next.js (App Router) and Tailwind CSS.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
```

## Edit content

- `src/lib/site.ts` – phone, email, address, site URL
- `src/lib/data.ts` – tour packages, destinations, fleet, services, FAQs
- `public/images/` – photos (replace the files, keep the names)

## Deploy on Hostinger (Business / Cloud – Node.js Web App)

1. Push this project to a GitHub repository.
2. In hPanel open **Websites → Add Website → Node.js Apps** and import the repository.
3. Use these settings:

   | Setting          | Value           |
   | ---------------- | --------------- |
   | Framework        | Next.js         |
   | Node.js version  | 20 or newer     |
   | Install command  | `npm install`   |
   | Build command    | `npm run build` |
   | Start command    | `npm start`     |
   | Output directory | `.next`         |

4. Connect the domain `mountainmilesholiday.com` and enable SSL.

No environment variables are required. `npm start` listens on the `PORT`
that the host provides. Every push to the deployed branch can redeploy the site.

After the domain is live, submit `https://mountainmilesholiday.com/sitemap.xml`
in Google Search Console.
