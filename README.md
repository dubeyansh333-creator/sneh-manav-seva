# Sneh Manav Seva Charitable Trust — Website Live Karne Ke Steps

Ye website **Vercel** par free live hogi, link aisa milega: `snehmanavseva.vercel.app`
Database **Supabase** (free) mein rahega, taaki data har device par same dikhe.

---

## Step 1: Supabase account banao (database)

1. https://supabase.com kholo, **Start your project** par click karo, GitHub ya email se sign up karo.
2. **New project** banao. Name: `sneh-manav-seva`. Database password kuch bhi rakho aur note kar lo. Region: Mumbai (ap-south-1) choose karo.
3. Project banne mein 1–2 minute lagenge.
4. Left side mein **SQL Editor** kholo → **New query**.
5. Is folder ki file **`supabase-schema.sql`** kholo, uska poora text copy karke SQL Editor mein paste karo → **Run** dabao. "Success" aana chahiye.
6. Left side **Project Settings → API** kholo. Wahan se 2 cheezein copy karo:
   - **Project URL** (aisa dikhega: `https://xxxx.supabase.co`)
   - **service_role** key (secret wali key — kisi ko mat bhejna)

## Step 2: Vercel account banao (website live)

1. https://vercel.com kholo, **Sign Up** karo (GitHub se easy padega).
2. Dashboard mein **Add New → Project** dabao.

## Step 3: Code upload karo

**Sabse easy tareeka (GitHub se):**
1. https://github.com par free account banao, **New repository** banao, name: `sneh-manav-seva`.
2. Repository mein **uploading an existing file** par click karke is folder ki saari files upload karo (`index.html`, `api` folder, `package.json`, `vercel.json`, `supabase-schema.sql`, `README.md`).
3. Vercel mein **Add New → Project → Import** karke wohi repository choose karo.

**Bina GitHub ke:** computer par Vercel CLI se bhi hota hai, lekin phone se GitHub wala tareeka easy hai.

## Step 4: Environment Variables dalo (bahut zaroori)

Vercel project mein **Settings → Environment Variables** kholo aur ye 3 cheezein dalo:

| Name | Value |
|---|---|
| `SUPABASE_URL` | Step 1 wala Project URL |
| `SUPABASE_SERVICE_KEY` | Step 1 wali service_role key |
| `ADMIN_PASSWORD` | Apna Admin password jo tum rakhna chahte ho |

> Admin password code mein kahin nahi likha hai. Sirf yahi se set hota hai. Kisi ko mat batana.

## Step 5: Deploy karo

1. **Deploy** button dabao. 1 minute mein website live ho jayegi.
2. Vercel tumhe link dega, jaise `https://sneh-manav-seva.vercel.app`
3. Ye link puri duniya mein kahin bhi khulega. WhatsApp par sabko bhej sakte ho.
4. Agar env variables baad mein dale hain, toh **Deployments → ⋯ → Redeploy** karna, tabhi woh kaam karenge.

## Step 6: Admin Panel kholo

1. Apni website kholo → upar **Login** → **Login as Admin**.
2. Wahi password dalo jo Step 4 mein `ADMIN_PASSWORD` mein rakha tha.
3. Admin se sab manage hoga: Members, Notice, Photo/Video, Money/QR, Website Text, New Sections, Work Areas, Contact.
4. Client ko Admin Panel nahi dikhta. Client sirf website, Form aur Donate dekhega.

## Member Login (OTP)

- Member apna mobile number dal kar OTP mangega.
- OTP code Admin Panel ke **Dashboard → OTP Requests** mein dikhega.
- Wahan **WhatsApp OTP** ya **SMS OTP** button dabao, code taiyaar milega, bas Send dabana hai.
- SMS apne aap bhejne ke liye alag paid SMS service lagti hai, isliye abhi ye tareeka rakha hai.

## Donation

- Donate button seedha QR/UPI par jata hai. Koi form nahi, koi login nahi.
- QR photo aur UPI ID Admin Panel ke **Money / QR** hisse se dalo.

## Dhyaan do

- Agar Supabase env variables nahi dale, website demo mode mein chalegi aur data save nahi rahega. Isliye Step 1 aur Step 4 zaroor karo.
- Photo upload Admin se hota hai. Bahut badi photo mat dalna, website slow hogi.
- Video ke liye YouTube ka **embed** link dalo, jaise `https://www.youtube.com/embed/VIDEO_ID`.
- Google search mein aane mein kuch din lag sakte hain. Link sab jagah share karne se jaldi aayega.
