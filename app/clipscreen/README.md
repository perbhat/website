# ClipScreen downloads

The download form appears when the deployment has the following settings.

- Download emails are recorded in `public.clipscreen_downloads` in the vedicstar Supabase project. The public API can insert an email and release version. Reading and managing the entries requires database access.
- Upload the notarized ZIP to a release in the private `perbhat/ClipScreen` repository. Use `gh api repos/perbhat/ClipScreen/releases/tags/v1.4.1 --jq '.assets[] | [.id, .name] | @tsv'` to find its numeric asset ID.
- The current ZIP's asset ID is set in `download-config.ts`. For later releases, update the default asset ID or override it with `CLIPSCREEN_RELEASE_ASSET_ID` in Vercel. Set `CLIPSCREEN_DOWNLOAD_TOKEN` as a server-only variable using a fine-grained GitHub token with **Contents: Read** for only the private ClipScreen repository. Set `CLIPSCREEN_RELEASE_VERSION` when releasing a version other than 1.4.1. Deploy after setting the variables.

The server checks the submitted email and records it before returning the ZIP. The visitor only receives the ZIP response, so the GitHub token and private asset URL remain on the server.


## Feature updates

The optional signup form records explicit opt-ins in `public.clipscreen_update_signups` in vedicstar. The public API can insert an email but cannot list signups. When preparing an update, use distinct addresses from this table. The download form also subscribes people who leave the opt-out unchecked. A download record alone does not count as a subscription. The form collects signups and does not send email.
