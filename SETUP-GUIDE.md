# Gallery & Admin Setup Guide

After this one-time setup, you can log in at `yoursite.com/admin.html` from any phone or computer, upload or delete photos and videos, and every visitor sees the changes immediately. No code edits and no re-uploading the site each time.

**How it works:** the portfolio stays a normal static website. Your photos and videos are stored in a free [Supabase](https://supabase.com) project, which also handles your admin login. The database rules make sure visitors can only *view* the gallery and only *your* account can upload, edit or delete.

---

## Step 1. Create the Supabase project (5 min)

1. Go to **supabase.com** and sign up (it is free).
2. Click **New project**. Give it a name (e.g. `portfolio`), set a database password (save it somewhere safe), and pick the region closest to Ghana (a Europe region such as London or Frankfurt is usually best).
3. Wait about a minute while the project is created.

## Step 2. Create the gallery storage and rules (2 min)

1. Open `supabase-setup.sql` from this folder in any text editor.
2. Find the line marked `<<< YOUR ADMIN EMAIL >>>` and change `cephasatiley@gmail.com` to **the email you will log in with**. Only that account will be allowed to upload, edit or delete.
3. In Supabase, open **SQL Editor → New query**, paste the whole file, and click **Run**. You should see "Success".

## Step 3. Create your admin login (2 min)

1. In Supabase go to **Authentication → Users → Add user → Create new user**.
2. Enter your admin email (the same one as in Step 2) and a **strong password**. Tick **Auto Confirm User**, then create it.
3. Go to **Authentication → Sign In / Providers** and turn **OFF** "Allow new users to sign up", so nobody else can create an account.

## Step 4. Connect the website (2 min)

1. In Supabase open **Project Settings → API** (or **API Keys**).
2. Copy the **Project URL** and the **anon public** key (newer projects call it the **publishable** key).
3. Open `js/config.js` and paste them in:

```js
SUPABASE_URL: "https://abcdxyz.supabase.co",
SUPABASE_ANON_KEY: "eyJ...your anon / publishable key...",
```

These two values are safe to be public. **Never** paste the `service_role` or `secret` key anywhere in this folder.

## Step 5. Put the site online

Upload the **whole folder** (not only `index.html`) to a static host. The easiest options are all free:

- **Netlify:** drag the folder onto **app.netlify.com/drop**.
- **Vercel** or **GitHub Pages** also work.

Then open `https://your-site/admin.html`, log in, and upload your first photo.

## Step 6. Make "Forgot password" work (1 min)

In Supabase go to **Authentication → URL Configuration**. Set **Site URL** to your live website address, and add `https://your-site/admin.html` under **Redirect URLs**. Without this, reset-password emails will not bring you back to the admin page.

---

## Two ways to add gallery items

1. **Admin page (recommended):** upload, rename and delete live, with no redeploy. Needs Steps 1 to 6.
2. **Built-in items:** files listed in `js/gallery-static.js` (stored in `assets/gallery/`) ship with the website and show for everyone without any database. Your first Networking photo and two videos are already set up this way. These can only be changed by editing the folder and re-uploading the site, not from the admin page.

## Using the admin page

| I want to... | Do this |
|---|---|
| Add photos or videos | Pick a category, click **Choose files** (or drag and drop). They go live immediately. |
| Rename an item | Edit the title on its card and press Enter. |
| Move it to another category | Change the dropdown on its card. |
| Delete an item | Click **Delete** on its card and confirm. It is removed from the live site and from storage. |
| Change my password | **Change password** at the top. |

## Limits and tips

- **Video format:** use **MP4 (H.264)**. iPhone `.MOV` files and `.mkv` files may not play in every browser. Export or convert to MP4 first.
- **File size:** Supabase's free plan allows up to **50 MB per file**, about **1 GB** total storage and limited monthly bandwidth (check supabase.com/pricing for current numbers). Photos are shrunk automatically before upload to save space. For long videos, compress them first (e.g. with HandBrake).
- **HEIC photos:** save as JPG or PNG first. Most phones do this automatically when picking from the gallery.
- **Free projects can pause** after a period of inactivity (about a week). If the gallery ever fails to load, open your Supabase dashboard and click **Restore project**. Any visit to the site or admin login counts as activity.
- **Backup:** keep your original photos and videos on your own device or drive too.
- **Old uploads:** anything uploaded in the earlier version lived only in that one browser. It cannot be moved automatically, so upload those files again through the admin page.

## Troubleshooting

| Message | Fix |
|---|---|
| Admin page says "Almost there" | `js/config.js` still has the placeholder values (Step 4). Until it is filled in, the gallery shows only the built-in items. |
| "Wrong email or password" | Check the user you created in Step 3. |
| "Not allowed: this account is not the admin email" | The email in `supabase-setup.sql` (Step 2) must match the one you log in with. Fix it and run the SQL again. |
| Upload says larger than 50 MB | Compress or trim the video. |
| Admin page says the login library could not load | Check your internet connection and reload. |
