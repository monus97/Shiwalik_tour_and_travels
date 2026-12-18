# Mountain Miles Holiday

Website for Mountain Miles Holiday, a travel agency and taxi service in Dehradun.
Built with Next.js (App Router) and Tailwind CSS.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
```

## Styles

Tailwind source is `src/styles/tailwind.css`. It is compiled into
`src/app/globals.css`, which is committed on purpose: the hosting server may not
be able to run the Tailwind compiler, and then the committed file is used.
`npm run dev` keeps it updated automatically. Do not edit `globals.css` by hand,
and commit it together with your other changes.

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

The build uses webpack (`next build --webpack`) because Hostinger's servers
cannot load the native Turbopack compiler.

No environment variables are required. `npm start` listens on the `PORT`
that the host provides. Every push to the deployed branch can redeploy the site.

After the domain is live, submit `https://mountainmilesholiday.com/sitemap.xml`
in Google Search Console.
