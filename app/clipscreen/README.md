# ClipScreen downloads

The download form appears when the deployment has the following settings.

- Apply [the migration](../../supabase/migrations/20261217000000_clipscreen_downloads.sql) to the Supabase project configured by the site's existing `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`. The RPC records each normalized address once. The table does not grant public reads.
- Upload the notarized ZIP to a release in the private `perbhat/ClipScreen` repository. Use `gh api repos/perbhat/ClipScreen/releases/tags/v1.4 --jq '.assets[] | [.id, .name] | @tsv'` to find its numeric asset ID.
- Set `CLIPSCREEN_RELEASE_ASSET_ID` to the ZIP's asset ID in Vercel. Set `CLIPSCREEN_DOWNLOAD_TOKEN` as a server-only variable using a fine-grained GitHub token with **Contents: Read** for only the private ClipScreen repository. Deploy after setting both variables.

The server checks the submitted email and records it before returning the ZIP. The visitor only receives the ZIP response, so the GitHub token and private asset URL remain on the server.
