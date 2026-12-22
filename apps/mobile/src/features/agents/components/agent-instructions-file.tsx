import { INPUT_LIMITS } from "@openbot/contracts/input-limits";
import { type AgentInstructionsFile, hasFriendlyChatStyle, setFriendlyChatStyle } from "@openbot/contracts/ipc";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Typography } from "heroui-native";
import { useRef, useState } from "react";
import { useUniwind } from "uniwind";
import { InstructionsLimit, instructionsTooLong } from "@/features/agents/components/instructions-limit";
import { useQueryScope } from "@/features/auth/context/mobile-session-context";
import { SettingsRow, SettingsSection } from "@/features/settings/components/settings-content";
import { type MobileAgent, useMobileWorkspaceActions } from "@/features/workspace/context/mobile-workspace-context";
import { queryKeys } from "@/features/workspace/model/query-keys";
import { AppSwitch } from "@/shared/components/app-switch";
import { SaveError } from "@/shared/components/save-error";
import { SheetFormField } from "@/shared/components/sheet-form-field";
import { SheetSaveAction } from "@/shared/components/sheet-save-action";
import { LoadFailedView } from "@/shared/components/states/state-views";
import { SwitchHost } from "@/shared/components/switch-host";
import { haptics } from "@/shared/lib/haptics";
import { useNativeLabelFont } from "@/shared/lib/native-label-font";
import { useText } from "@/shared/lib/text";
import { useDiscardGuard } from "@/shared/lib/use-discard-guard";
import { FileText } from "@/shared/ui/icons";

const LIMIT = INPUT_LIMITS.agentInstructionsFile;

export function AgentInstructionsFileEditor({ agent, available }: { agent: MobileAgent; available: boolean }) {
  const { t, errorMessage } = useText();
  const { theme } = useUniwind();
  const nativeLabelFont = useNativeLabelFont();
  const workspace = useMobileWorkspaceActions();
  const queryScope = useQueryScope();
  const queryClient = useQueryClient();
  const queryKey = queryKeys.agentRecord(queryScope, agent.serverId, agent.id, "instructions");
  const file = useQuery({
    queryKey,
    queryFn: () => workspace.loadAgentInstructions(agent.id, agent.serverId),
    enabled: available,
    retry: false,
    staleTime: 0,
  });
  const [edited, setEdited] = useState<string | undefined>();
  const [base, setBase] = useState<string | undefined>();
  const [saving, setSaving] = useState(false);
  const [failure, setFailure] = useState<{ message: string; cause?: unknown } | null>(null);
  const pending = useRef(false);
  const savedText = file.data?.text ?? "";
  const text = edited ?? savedText;
  const dirty = edited !== undefined && edited !== (base ?? savedText);
  const tooLong = instructionsTooLong(text, LIMIT);

  useDiscardGuard(dirty || saving, { busy: () => pending.current });

  async function saved(next: AgentInstructionsFile): Promise<void> {
    await queryClient.cancelQueries({ queryKey, exact: true });
    queryClient.setQueryData<AgentInstructionsFile>(queryKey, next);
    setEdited(undefined);
    setBase(undefined);
    void haptics.notification("success");
  }

  async function save(): Promise<void> {
    if (!file.data || !dirty || tooLong || pending.current) return;
    pending.current = true;
    setSaving(true);
    setFailure(null);
    const expected = base ?? file.data.text;
    try {
      const next = await workspace.saveAgentInstructions({ agentId: agent.id, text, expected }, agent.serverId);
      await saved(next);
    } catch (cause) {
      const latest = await workspace.loadAgentInstructions(agent.id, agent.serverId).catch(() => null);
      if (latest?.text === text) {
        await saved(latest);
        return;
      }
      void haptics.notification("error");
      const current = latest?.text ?? null;
      if (current !== null && current !== expected) {
        setBase(current);
        setFailure({ message: t("mobile.agent.instructionsFile.changed") });
      } else setFailure({ message: errorMessage(cause, t("mobile.agent.instructionsFile.saveFailed")), cause });
    } finally {
      pending.current = false;
      setSaving(false);
    }
  }

  if (file.isError && !file.data)
    return (
      <LoadFailedView
        icon={FileText}
        title={t("mobile.agent.instructionsFile.readFailed")}
        error={file.error}
        retrying={file.isFetching}
        onRetry={() => void file.refetch()}
      />
    );
  if (!file.data)
    return available ? <Typography.Paragraph>{t("mobile.agent.instructionsFile.loading")}</Typography.Paragraph> : null;
  return (
    <>
      <SettingsSection>
        <SettingsRow
          supportingText={t("mobile.agent.instructionsFile.friendlyChatDescription")}
          trailing={
            <SwitchHost matchContents colorScheme={theme === "dark" ? "dark" : "light"}>
              <AppSwitch
                label={t("mobile.agent.instructionsFile.friendlyChat")}
                value={hasFriendlyChatStyle(text)}
                disabled={!available || saving}
                modifiers={nativeLabelFont}
                onValueChange={(enabled) => {
                  if (base === undefined) setBase(savedText);
                  setEdited(setFriendlyChatStyle(text, enabled));
                  setFailure(null);
                }}
              />
            </SwitchHost>
          }
        >
          <Typography.Paragraph>{t("mobile.agent.instructionsFile.friendlyChat")}</Typography.Paragraph>
        </SettingsRow>
      </SettingsSection>
      <SheetFormField
        label={file.data.fileName}
        appearance="soft"
        placeholder={t("mobile.agent.instructionsFile.placeholder")}
        multiline
        tall
        autoCapitalize="sentences"
        value={setFriendlyChatStyle(text, false)}
        editable={available && !saving}
        onChangeText={(value) => {
          if (base === undefined) setBase(savedText);
          setEdited(setFriendlyChatStyle(value, hasFriendlyChatStyle(text)));
          setFailure(null);
        }}
      />
      <InstructionsLimit text={text} limit={LIMIT} />
      <Typography.Paragraph type="body-xs" className="px-1 text-text-secondary">
        {t("mobile.agent.instructionsFile.footer")}
      </Typography.Paragraph>
      <SaveError error={failure?.message ?? null} cause={failure?.cause} />
      <SheetSaveAction dirty={dirty} canSave={available && !tooLong} pending={saving} onSave={() => void save()} />
    </>
  );
}
