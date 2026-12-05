# Noyal Nakarmi — Portfolio

Single-page portfolio built with React 19, TypeScript, Vite, Tailwind CSS 4 and **GSAP** (ScrollTrigger, ScrollToPlugin, SplitText via `@gsap/react`).

## Scripts
- `npm run dev` — local dev server
- `npm run build` — typecheck + production build
- `npm run deploy` — build and publish `dist` to GitHub Pages (`public/CNAME` is copied into the build)

## Content
All content lives in `src/data/` (`profile.ts`, `experience.ts`, `projects.ts`, `skills.ts`). Edit there; components don't hold copy.

## Animation structure
- `src/lib/gsap.ts` registers plugins once and exports shared media queries.
- `src/hooks/useReveals.ts` powers `data-split`, `data-reveal` and `data-line` scroll reveals.
- Every animation is created inside `useGSAP` / `gsap.matchMedia()`, so it is cleaned up automatically.
- With `prefers-reduced-motion: reduce`, nothing is hidden or animated and the preloader is skipped.

## Contact form (Firebase)
The form writes to Firestore through its REST API (no SDK bundled).

1. Create a Firebase project and a Firestore database.
2. Copy `.env.example` to `.env.local` and fill in `VITE_FIREBASE_PROJECT_ID` and `VITE_FIREBASE_API_KEY`.
3. Use rules that allow **create only**, with validation:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /messages/{id} {
      allow read, update, delete: if false;
      allow create: if request.resource.data.keys().hasOnly(['name','email','message','createdAt','source'])
        && request.resource.data.name is string && request.resource.data.name.size() <= 120
        && request.resource.data.email is string && request.resource.data.email.size() <= 160
        && request.resource.data.message is string && request.resource.data.message.size() <= 2000;
    }
  }
}
```
Restrict the API key to your domain in Google Cloud Console. Without env vars the form opens the visitor's mail app instead.
