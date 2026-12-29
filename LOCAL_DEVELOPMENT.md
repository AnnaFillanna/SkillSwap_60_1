# Run SkillSwap locally

Use Node.js 20 or newer. From the repository directory:

```sh
npm ci
npm run dev
```

Open the **Local** URL printed by Vite, usually http://localhost:5173/. Keep this terminal running while you use the app. A GitHub repository does not start a localhost server by itself.

To use a fixed IPv4 address:

```sh
npm run dev -- --host 127.0.0.1 --port 5173 --strictPort
```

Then open http://127.0.0.1:5173/. If the port is occupied, choose another port and open that exact address. Browser data is separate for `localhost` and `127.0.0.1`.

## Demo account

- Email: `maria@example.com`
- Password: `maria2026`

You can also create a local account using the three-step registration form. Profiles, skills, favorites and exchange requests are stored in the browser. This is a frontend demonstration with public fixture credentials, not a production authentication service. Google and Apple sign-in are not connected.

The interface, calendar, validation messages and bundled demo content are in English. Existing user-entered content is preserved in its original language.

## Verify changes

```sh
npm run test
npm run lint
npm run build
```

`npm run build` generates `dist/`; it does not start a server. Use `npm run preview` to serve that production build and open the URL it prints.

Keep team changes on a separate branch and open a pull request into `develop` for review.
