# Worldbrief

A world current-affairs site built with Astro. It deploys to GitHub Pages and you write in Pages CMS. Only people with write access to this repository can post.

## Go live (one time)

1. Push this folder to a GitHub repository, for example `worldbrief`.
2. In the repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. The workflow in `.github/workflows/deploy.yml` builds and publishes the site on every push, and again every day at 05:00 Pakistan time so stories you schedule for later go live on their day.
4. The site appears at `https://<your-username>.github.io/worldbrief/`.

## Write and edit stories

1. Go to **https://app.pagescms.org** and sign in with your GitHub account.
2. Open the `worldbrief` repository. You will see three sections: **Stories**, **Site pages** and **Site settings**.
3. Click **Stories → Add**, fill in the headline, standfirst, section and story text, add a photo if you have one, then save. The site rebuilds itself in about a minute.

Useful switches on each story:

- **Lead story on the front page**: the newest story with this switched on becomes the big lead.
- **Show in Most read**: adds the story to the Most read box (newest five are shown).
- **Draft**: hides the story until you switch it off.
- **Publish date in the future**: the story waits and appears on that day.

Nobody else can post. Pages CMS works only for GitHub accounts that have write access to the repository, and the site itself has no login page.

## Site settings (in Pages CMS → Site settings)

- **Byline name**: shown on every story. It is set to "Worldbrief Desk" for now.
- **Hidden sections**: any section listed here disappears from the menu, the front page and search until you remove it.
- **Google AdSense**: paste your publisher ID (`ca-pub-...`) and the slot IDs for the four ad places. Until you do, grey "Advertisement" boxes show where ads will go. Switch them off with **Show grey ad boxes**.
- **Newsletter**: paste your MailerLite form action URL (below).
- **Social links**: they appear in the footer once filled in.

## Newsletter with MailerLite

1. Create a free account at mailerlite.com and make an **Embedded form**.
2. In the form's HTML code, find the `action="https://assets.mailerlite.com/jsonp/.../subscribe"` address.
3. Paste that address into **Site settings → Newsletter → MailerLite form action URL**.

## Ads with Google AdSense

1. Connect your own domain first (next section). AdSense does not approve `github.io` addresses.
2. Apply at adsense.google.com. A site with about 25 to 30 solid original stories, plus the About, Contact and Privacy pages already included here, has the best chance.
3. After approval, put the publisher ID and ad unit slot IDs into Site settings. `ads.txt` is generated automatically from the publisher ID.
4. In AdSense, open **Privacy & messaging** and turn on the consent message for European and UK visitors. Google requires it, and no code change is needed.

## Connect your own domain

1. In your domain provider's DNS settings, add four `A` records for the root domain pointing to `185.199.108.153`, `185.199.109.153`, `185.199.110.153` and `185.199.111.153`, plus a `CNAME` record for `www` pointing to `<your-username>.github.io`.
2. In GitHub **Settings → Pages**, type the domain into **Custom domain**, save, and tick **Enforce HTTPS** once it is offered.
3. The workflow picks up the new address automatically on the next build. Nothing in the code needs to change.

## Run it on your computer

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # output in dist/
```

## Where things live

- `src/content/posts/`: stories, one Markdown file each
- `src/content/pages/`: About, Contact, Editorial policy, Privacy policy, Disclaimer
- `src/data/settings.json`: site settings
- `src/lib/categories.ts`: the eight sections and their descriptions
- `src/styles/global.css`: colours, fonts and spacing
- `public/uploads/`: photos uploaded through Pages CMS

## Moving off GitHub Pages later

GitHub's terms describe Pages as not intended for running a commercial business, so an ad-funded site there is a grey area. The build output is plain static files, so Cloudflare Pages (also free) can host it unchanged: connect the repository, set the build command to `npm run build` and the output folder to `dist`.
