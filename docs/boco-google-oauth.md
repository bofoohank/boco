# BO&CO Google Workspace OAuth

BO&CO uses one Google Desktop OAuth client for its Drive, Docs, Sheets and Slides MCP connections. Each connection asks the user to choose a Google account and grant access to that service. BO&CO sends the authorization code and refresh requests directly to Google. The user's tokens stay in the encrypted local MCP sign-in store.

BO&CO follows OpenBot 0.94.0 on disconnect: it removes the MCP connection and tokens, but keeps chat replies and traces that may contain Google data. The [Workspace AI Tools Addendum](https://workspace.google.com/terms/ai-tools/) requires that data to be removed after disconnection. The developer chose the OpenBot behavior for this integration. This behavior must not be described as compliant with that requirement.

## Create the client

1. Create a Google Cloud project owned by BO&CO. Use Google's [multi-user Google Workspace MCP setup](https://developers.google.com/workspace/guides/configure-mcp-servers) for an app that other people will use. Personal mode is limited to one Google account.
2. Enable the Drive, Docs, Sheets and Slides MCP services and their matching Google Workspace APIs in that project.
3. In Google Auth Platform, set the app name to BO&CO, configure Branding, Audience and Data Access, and add the scopes listed for these four services in the Google guide. Add the test Google accounts under Audience while the app is in testing.
4. In Clients, create a **Desktop app** OAuth client named BO&CO Desktop. Select **Use this client for an AI-powered agent**. Save its Client ID and Client Secret outside the repository.
5. Set `BOCO_GOOGLE_CLIENT_ID` and `BOCO_GOOGLE_CLIENT_SECRET` in the environment before `bun run dev` or the BO&CO desktop build. Electron Vite embeds both values in the main process bundle. Do not commit them or print them in build logs. A Desktop OAuth client is public and its packaged secret cannot be kept confidential; the authorization flow uses PKCE.
6. Test sign-in and token refresh with a test account before public release. The current Drive connection requests `drive.readonly`, a restricted scope. [Google requires verification](https://support.google.com/cloud/answer/13463073) for public apps that request sensitive or restricted scopes.

## Public launch

1. Resolve the disconnect behavior described above before asking Google to verify the app. Publishing the OAuth consent screen does not show that Google has verified the app or that its data handling meets Google's terms.
2. Publish a BO&CO homepage and privacy policy on a domain owned by BO&CO. Describe the Google data that the app accesses, stores, shares and deletes. Link the privacy policy from the homepage and the OAuth consent screen. Verify the domain in Google Search Console with an owner or editor of the Cloud project. [Google's identity requirements](https://support.google.com/cloud/answer/13464321) describe these steps.
3. In Google Auth Platform > Audience, publish the app to Production. Prepare the OAuth verification submission with the requested scopes, a reason for each scope and a demo video of sign-in and use. Google may require a security assessment for restricted scopes. [Google's submission guide](https://support.google.com/cloud/answer/13461325) lists the review steps.
4. Wait for Google's approval of the requested configuration before describing the Google integration as verified. Test sign-in, token refresh and disconnect with the approved client in the release build.

The four Google apps stay hidden in the local Marketplace when the build has no valid BO&CO client ID and secret. Restart `bun run dev` after setting the environment values; its build-time configuration does not change in an already running process.

If a user saved a personal Google sign-in app for one of these MCP connections, that saved app continues to take priority. Remove that sign-in app in the MCP server settings to use BO&CO's client. Removing it also ends that connection's existing sign-in.
