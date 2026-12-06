# Rohan Shah: portfolio

A one-page portfolio site with the five required sections: a hero image with my name, my field of study, my
hobbies and interests, a portfolio with links to my six projects, and a contact form. A fixed navigation bar
moves between them.

Built from the [Pitt Fuego single-page navigation template](https://github.com/Pitt-Fuego/single-page-navigation)
on [Bootstrap 5.3](https://getbootstrap.com/). It's plain HTML, CSS, and JavaScript, so GitHub Pages hosts it as-is.

## Publish on GitHub Pages

1. Sign in at [github.com](https://github.com) and click **New repository**. Name it `portfolio` (or
   `<your-username>.github.io` for the shortest address). Make it **Public**.
2. On the new repository page, click **uploading an existing file**.
3. Drag in **everything inside this folder**: `index.html`, `README.md`, and the `assets` folder. Don't drag the
   folder itself.
4. Click **Commit changes**.
5. Go to **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, branch **main**,
   folder **/ (root)**, then **Save**.
6. Wait 1 to 3 minutes and refresh. GitHub shows the address, which looks like
   `https://<your-username>.github.io/portfolio/`.

## Turn on the contact form

GitHub Pages can't run server code, so the form sends messages through [FormSubmit](https://formsubmit.co), a free
service that needs no account.

1. In `index.html`, put your email in `data-email=""` on the `<form id="contactForm">` tag.
2. Publish the site and send yourself a test message from the live page.
3. FormSubmit emails you a one-time **activation link**. Click it, and every message after that lands in your inbox.

Until an email is set, the form tells visitors it isn't connected yet instead of pretending to send.

## Before submitting

- Set the proposal, usability report, and slides to **Anyone with the link can view** in Google, or visitors
  will hit a "request access" page.
- Give the oral presentation a real title and summary (search `EDIT-PRESENTATION` in `index.html`).

## Files

```
index.html                              the whole page
assets/css/style.css                    colors, type, and layout
assets/js/main.js                       mobile menu and contact form
assets/fonts/                           Archivo and Source Serif 4 (SIL Open Font License)
assets/img/cathedral-of-learning.jpg    hero photo
assets/img/favicon.svg                  browser tab icon
assets/docs/                            safety document and infographic PDFs
assets/vendor/bootstrap/                Bootstrap 5.3.9 CSS and JS (MIT)
```
