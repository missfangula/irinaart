This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Contact form & newsletter emails

To have **Contact** and **Newsletter** submissions sent to **irina.m.papuc@gmail.com** (or any email):

1. Go to [Formspree](https://formspree.io) and create a free account.
2. Create **two forms**:
   - **Contact** – used for the Contact page (name, email, message). In Formspree, set the notification email to your address.
   - **Newsletter** – used for the Newsletter page (email only). Set the same notification email so you get an email each time someone subscribes.
3. For each form, copy its **form ID** from the form URL: `https://formspree.io/f/XXXXX` → the ID is `XXXXX`.
4. In the project root, copy `.env.example` to `.env.local` and set:
   - `NEXT_PUBLIC_FORMSPREE_CONTACT_ID` = Contact form ID  
   - `NEXT_PUBLIC_FORMSPREE_NEWSLETTER_ID` = Newsletter form ID  
5. Restart the dev server (`npm run dev`). Submissions will be sent to Formspree, and Formspree will email you at the address you configured for each form.

On deploy (e.g. Vercel), add the same two variables in the project’s Environment Variables so the live site also delivers submissions.

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
