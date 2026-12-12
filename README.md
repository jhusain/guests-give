# Guests Give

A static website concept for a proposed Madeira holiday rental network. The five-year history, fundraising figures, map pins, and contact address are illustrative. The campaign image and donate button open [SPAD’s donation page](https://spad.pt/doar/). The puppy is an illustrative, generated image.

## Preview and deployment

Open `index.html` or serve this directory as static files. GitHub Pages can publish from the root of `main`. The same files can be deployed to Cloudflare Pages without a build command.

The browser-side preview password is `madeira-preview`. This gate prevents casual viewing and the page asks crawlers to avoid indexing it. The source and assets remain publicly accessible. Use actual access control before putting any sensitive information on a deployment.

## Assets

- Madeira coastline adapted from [Natural Earth 1:10m land](https://www.naturalearthdata.com/downloads/10m-physical-vectors/10m-land/), public domain. The coastline is generalized and the pins are simulated, with no connection to real rental properties.
- DM Sans, Fraunces and Playfair Display are distributed under the SIL Open Font License. License texts are in `assets/`.

## Campaign progress

The progress display uses a fixed three-day mockup and example totals in `campaign.js`. Donations go directly to SPAD and do not automatically update these figures. For verified campaigns set `example` to false and enter confirmed euro totals. Set `endsAt` only for a confirmed deadline, using an ISO timestamp with the Madeira offset. The final week shows time remaining and the progress panel disappears at expiry. The general SPAD donation links remain available.
