# How to put the website online

You do not need to know programming. Do the steps in this order. The first time takes about 30 minutes.

The website and the app go online together. The website is on your address, for example `https://dailyreasoning.app/`, and the app opens at `https://dailyreasoning.app/app/`.

## Step 1. Fill in your settings

Open the file `website/src/site-config.mjs` with Notepad. There are three values at the top. Change only the text between the quotes.

| Setting | What to write | When |
| --- | --- | --- |
| `siteUrl` | The address you bought, such as `https://dailyreasoning.app`. No slash at the end. | Before the first upload |
| `supportEmail` | Your help email, such as `'help@your-address.com'` | When you have one. While it is empty, the contact page says that the address opens at launch. |
| `playLive` | `true` | Only on the day the app can be downloaded from Google Play |

`dailyreasoning.app` is only an example that is written in the file now. Nobody has checked that it is free or that it is yours. If you buy another name, change `siteUrl`.

## Step 2. Make the folder to upload

1. Open the `website` folder in File Explorer.
2. Click the address bar at the top, type `cmd` and press Enter. A black window opens.
3. Type `npm run pack` and press Enter. Wait for the line that starts with `Packed`.
4. Type `npm run check -- --public` and press Enter. It must end with `PASS`. If it does not, stop here and give the list it shows to the person who helps you.

You now have a new folder: `website/public`. This is the only folder that goes online.

## Step 3. Upload it

Choose one of the two. Both have a free plan.

### Choice A: Cloudflare Pages

1. Open https://dash.cloudflare.com and sign up with your email.
2. In the menu on the left, click **Workers & Pages**. Then click **Create**.
3. Choose **Pages**, and then **Upload assets** (it may also say "Drag and drop your files").
4. Write a project name, such as `dailyreasoning`. Click **Create project**.
5. Drag the `public` folder into the box. Wait until all files are uploaded.
6. Click **Deploy site**. You get an address that ends in `.pages.dev`. Open it and look at the site.

### Choice B: Netlify

1. Open https://app.netlify.com and sign up with your email.
2. Open https://app.netlify.com/drop
3. Drag the `public` folder into the circle. Wait for the upload.
4. You get an address that ends in `.netlify.app`. Open it and look at the site.

The names of the buttons can change a little. Look for the words "upload" or "drag and drop".

## Step 4. Connect your own address

Buy the address first, from any company that sells domain names.

**Cloudflare:** open your project, click **Custom domains**, then **Set up a custom domain**. Type your address and follow the steps.

**Netlify:** open your site, click **Domain management**, then **Add a domain**. Type your address and follow the steps.

They show you one or two lines called DNS records. Copy them to the page of the company where you bought the address. It can take a few hours until the address works. The lock sign (https) comes by itself.

## Step 5. Look at it on your phone

- Open the home page and answer the question.
- Tap **Open the app**. The app must start.
- Turn on flight mode and open the app again. It must still start.
- Send the address to yourself on WhatsApp. A picture with the name of the app must appear.

## Step 6. Tell Google about the site

1. Open https://search.google.com/search-console and sign in.
2. Add your address and follow the steps to show that it is yours.
3. Click **Sitemaps**, type `sitemap.xml` and click **Submit**.

Google needs days or weeks to show new pages. Nobody can promise a place in the results.

## On the day the app is on Google Play

1. In `website/src/site-config.mjs`, change `playLive: false` to `playLive: true`.
2. Write your help email in `supportEmail`, if it is still empty.
3. Do Step 2 and Step 3 again. On Cloudflare, open the project and click **Create deployment**. On Netlify, open **Deploys** and drag the folder there.

All main buttons then go to the Google Play page, and a second button still opens the app in the browser.

## When you change something later

| You changed | Do this |
| --- | --- |
| A text on the website, or a new post | Step 2 and Step 3 |
| The app itself | Step 2 and Step 3, because the app is inside the `public` folder too |
| How the app looks | First `npm run shots` and `npm run og` (new pictures), then Step 2 and Step 3 |
| When Pro or an Exam Pack goes on sale | First correct the post `website/src/posts/dailyreasoning-free-vs-exam-pack-worth-it.mjs`. It says that nothing costs money in this release. |

## To see the site on this computer

In the black window type `npm start`, and open http://127.0.0.1:4174 in Chrome. Press Ctrl and C in the black window to stop it.
