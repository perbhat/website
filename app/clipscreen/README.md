# ClipScreen downloads

The download form appears when the deployment has the following settings.

- Download emails are recorded in `public.clipscreen_downloads` in the vedicstar Supabase project. The public API can insert an email and release version. Reading and managing the entries requires database access.
- Upload the notarized ZIP to a release in the private `perbhat/ClipScreen` repository. Use `gh api repos/perbhat/ClipScreen/releases/tags/v1.5 --jq '.assets[] | [.id, .name] | @tsv'` to find its numeric asset ID.
- The current ZIP's asset ID is set in `download-config.ts`. For later releases, update the default asset ID or override it with `CLIPSCREEN_RELEASE_ASSET_ID` in Vercel. Set `CLIPSCREEN_DOWNLOAD_TOKEN` as a server-only variable using a fine-grained GitHub token with **Contents: Read** for only the private ClipScreen repository. Set `CLIPSCREEN_RELEASE_VERSION` when releasing a version other than 1.5. Deploy after setting the variables.

The server checks the submitted email and records it before returning the ZIP. The visitor only receives the ZIP response, so the GitHub token and private asset URL remain on the server.


## Updates

Publish the private GitHub release before deploying. Copy the signed appcast.xml unchanged into public/clipscreen. Set the new asset ID, version and build in download-config.ts and keep any production overrides in sync. Append the digest printed by the release script to releaseDigests in app/api/clipscreen/update/ClipScreen.zip/route.ts. Preserve previous digests for users on older builds. Deploy these changes together.

The update path checks a shared per-release header. It does not require an email or record a new download. This deters casual direct downloads but is not user authentication. The GitHub token stays server-side. Sparkle verifies the feed and ZIP on the Mac.
