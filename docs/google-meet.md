# Google Meet in BO&CO

Send a Google Meet link in an agent’s main chat. You can send the link alone, put `/meet` before it, or write a short join request in Vietnamese, English or Polish. BO&CO joins as a guest in a private tab. Admit the guest if Meet asks you to. [Google can automatically refuse anonymous bots that ask to join](https://support.google.com/meet/answer/9302870?co=GENIE.Platform%3DDesktop&hl=en), before the host sees a request. If this happens, try Meeting access set to Open in Host controls. Google may still block an automated guest in an Open meeting. The agent uses its profile name and avatar; it does not use a physical camera or microphone.

Tell participants that BO&CO transcribes speech, reads Meet chat, and sends relevant meeting context to the agent’s model for replies and a private summary. If you select a cloud speech model, tell participants which provider receives the audio. See [Privacy](../PRIVACY.md#google-meet).

Say “BO&CO” or the agent’s name before a question, or start a Meet chat message with `@BO&CO` or `@` and the agent’s name. The agent replies in Meet chat. Open the transcript card to read lines, control the call, change the speech model or open its work thread. The work thread keeps requests, replies and generated files. Sending a message in that thread does not post it to Meet.

Use `/meet leave` or **Leave** to stop. **Reconnect** makes a new guest request. A closed work thread can be read without restoring it; sending a message restores the same thread. On a joined server, the host must advertise `agent-meet-v1`. Only the owner or an administrator can start a call. The desktop app, web client and mobile app show actions only when the host supports them.

The default speech model is local Parakeet on the host. The host user or an administrator can choose another model in Voice settings, or change the model during a call. Audio recorded before a change can still go to the previous provider. The model for Meet is separate from dictation.

For local verification, run `bun scripts/browser-call-e2e.ts` for the simulated call. For the renderer, start Storybook and run `bun scripts/meet-thread-e2e.ts --storybook=<url>`. Both write reports under `.boco-build/`. These tests do not prove that Google will admit the guest to a real meeting.
