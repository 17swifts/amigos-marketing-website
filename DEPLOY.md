# Deploying to amigoseducation.nl

The site is built as plain HTML/CSS files plus one PHP file for the contact
form. You upload them to the existing DirectAdmin hosting and you're done — no
Node.js needs to run on the server.

## TL;DR

```bash
npm run build
```

Then upload **everything inside the `dist/` folder** to `public_html/` on the
server.

## One-time setup

1. Make sure you can log in to DirectAdmin:
  - URL: [http://amigoseducation.nl:2222/](http://amigoseducation.nl:2222/)
  - Username: `amigosed`
  - Password: (in your password manager)
2. Inside DirectAdmin, find your **FTP credentials**: open
  *Account Manager → FTP Management*. Note the host, username, and password —
   you'll use those in step 2 of "Recommended deployment" below.

## Build the site

From the project folder on your laptop:

```bash
npm install        # only the first time
npm run build
```

This produces a `dist/` folder containing the entire site:

```
dist/
├── 404.html
├── _astro/
├── contact/index.html
├── contact.php
├── favicon.svg
├── gallery/index.html
├── images/
├── index.html
├── .htaccess
└── robots.txt
```

> Tip: if you don't see the `.htaccess` file in your file browser, enable
> "show hidden files" — it starts with a dot.

## Deployment

### Option A — Browser (DirectAdmin File Manager)

Best for small text changes.

1. Log into DirectAdmin.
2. Open **File Manager → `public_html`**.
3. The first time only: select all existing files in `public_html` and delete
  them (back them up first if there's anything you want to keep).
4. Click **Upload** and drag everything *from inside* your local `dist/`
  folder into the upload area. Don't drag the `dist` folder itself — drag the
   files *inside* it.
5. Wait for the upload to finish. Visit [https://amigoseducation.nl](https://amigoseducation.nl) to
  verify.

### Option B — FTP client (recommended for repeat deploys)

Faster and easier to repeat. Use any FTP client — [FileZilla](https://filezilla-project.org/)
is free and works on Mac/Windows.

1. Open your FTP client and connect:
  - Host: `amigoseducation.nl`
  - Username / password: from DirectAdmin's *FTP Management* page
  - Protocol: FTP (or FTPS if available — DirectAdmin usually supports it)
2. On the server side, navigate into `public_html/`.
3. On the local side, navigate into the `dist/` folder.
4. Select **everything** inside `dist/`, drag onto `public_html/` and choose
  *overwrite* when prompted.
5. Visit [https://amigoseducation.nl](https://amigoseducation.nl) to verify.

### Option C — Command-line (advanced)

If you have the `lftp` tool installed (`brew install lftp` on Mac), you can
run a one-shot mirror:

```bash
lftp -e "
  mirror -R --delete --verbose --exclude-glob .DS_Store dist/ public_html/;
  bye
" -u 'amigosed,Sbs)~7*7?r7A*8%1' ftp://amigoseducation.nl
```

This mirrors `dist/` → `public_html/`, deleting any old files that no longer
exist in the build.

## Verifying the contact form

After your first deploy:

1. Visit [https://amigoseducation.nl/contact/](https://amigoseducation.nl/contact/).
2. Fill out the form with a real email address you control.
3. Submit. You should be redirected to `/contact/?sent=1` and see the
  green "Thank you!" banner.
4. Check the inbox at `amigos@timetohelp.nl` for the message.

If the message doesn't arrive within a couple of minutes:

- Check the spam folder.
- In DirectAdmin, open *Email Manager* and confirm `amigos@timetohelp.nl`
exists and forwards correctly. (If it's a forward, the host needs to be
able to send out as `no-reply@amigoseducation.nl`.)
- Edit `server/contact.php` and change `$TO_EMAIL` to a personal address as a
test. Re-build and re-upload.

If `mail()` is unreliable on your host, the next step is to install
[PHPMailer](https://github.com/PHPMailer/PHPMailer) and switch the script to
SMTP using the `amigos@timetohelp.nl` mailbox credentials. Ping the developer
when you reach this point — it's a 5-minute change.

## Updating content later

The most common change is editing some text. The flow is:

1. Open `src/content/site.ts` and edit the text in quotes.
2. Run `npm run build`.
3. Re-upload the `dist/` folder using one of the options above. Most clients
  will only re-upload the files that actually changed.

That's it. No restarts, no database migrations, nothing else to worry about.