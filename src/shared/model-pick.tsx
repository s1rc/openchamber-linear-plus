// The model for one Start plan or Start build, beside its other options. It starts on whatever Settings gives
// this folder (its own, else every folder's), and a pick applies to this start only. Choose in OpenChamber opens
// the host's live model picker, which lists models a provider added after OpenCode's local catalogue was cached.
import type { GuestModelRef } from '@openchamber/sdk';
import { toast } from '@openchamber-ext/shared-ui';
import { useState } from 'preact/hooks';
import { useQuery } from './cache.ts';
import { fetchChoices } from './choices.ts';
import { currentEffortLabel, currentModelLabel, DEFAULT_ID, effortOptions, type Choice } from './choices-rules.ts';
import { host, useReady } from './host.ts';
import { Button, Select } from './kit.tsx';

const modelRefOf = (id: string | undefined): GuestModelRef | undefined => {
  const value = id?.trim();
  if (!value) return undefined;
  const slash = value.indexOf('/');
  if (slash <= 0 || slash === value.length - 1) return undefined;
  return { providerID: value.slice(0, slash), modelID: value.slice(slash + 1) };
};

const modelIdOf = (ref: GuestModelRef): string => `${ref.providerID}/${ref.modelID}`;

/** The label of a model the list knows, or its id when it is newer than the list. */
export const modelChoiceLabel = (models: readonly Choice[], id: string): string => models.find((m) => m.id === id)?.label ?? id;

/** Opens OpenChamber's own model picker, which lists the models the host currently knows. Nothing on older hosts. */
export const PickModelButton = ({ value, onPick, disabled, label = 'Choose in OpenChamber' }: {
  value?: string;
  onPick: (model: string) => void;
  disabled?: boolean;
  label?: string;
}) => {
  const ctx = useReady();
  const [busy, setBusy] = useState(false);
  if (!ctx?.features?.modelPicker) return null;
  const pick = async () => {
    setBusy(true);
    try {
      const current = modelRefOf(value);
      const picked = await host.pickModel(current ? { current } : undefined);
      if (picked) onPick(modelIdOf(picked));
    } catch (error) {
      await toast(host, 'error', `Could not open the model picker: ${error instanceof Error ? error.message : String(error)}`);
    } finally {
      setBusy(false);
    }
  };
  return <Button label={busy ? 'Choosing...' : label} variant="outline" size="sm" disabled={disabled || busy} onClick={() => { void pick(); }} />;
};

/** The model shown beside the picker: the current choice, or what a start inherits from Settings. */
export const ModelChoice = ({ role, models, value, fallback, onPick, onReset, resetLabel = 'Use Settings', disabled }: {
  role: 'plan' | 'build';
  models: readonly Choice[];
  /** `provider/model`, or empty for the inherited choice. */
  value: string;
  fallback: string;
  onPick: (model: string) => void;
  onReset?: () => void;
  resetLabel?: string;
  disabled?: boolean;
}) => (
  <div class="lin-model-choice">
    <div class="lin-model-label">{role === 'plan' ? 'Plan model' : 'Build model'}</div>
    <div class="lin-model-control">
      <span class="lin-model-current-value" title={value ? modelChoiceLabel(models, value) : fallback}>{value ? modelChoiceLabel(models, value) : fallback}</span>
      <PickModelButton value={value} onPick={onPick} disabled={disabled} />
      {value && onReset && <Button label={resetLabel} variant="ghost" size="sm" disabled={disabled} onClick={onReset} />}
    </div>
  </div>
);

/** The effort level for one start, or what Settings gives this folder when empty. */
export const EffortSelect = ({ role, value, defaultLabel, onChange, disabled }: {
  role: 'plan' | 'build';
  value: string;
  defaultLabel: string;
  onChange: (effort: string) => void;
  disabled?: boolean;
}) => (
  <Select
    label={role === 'plan' ? 'Plan effort' : 'Build effort'}
    value={value || DEFAULT_ID}
    options={effortOptions(value, defaultLabel)}
    disabled={disabled}
    onChange={(id) => onChange(id === DEFAULT_ID ? '' : id)}
  />
);

type Props = {
  role: 'plan' | 'build';
  /** The folder the session starts in: Settings are read for it. */
  directory: string | null;
  /** `provider/model`, or empty for the Settings choice. */
  value: string;
  onChange: (model: string) => void;
  /** Variant id such as high or max, or empty for the Settings choice. */
  effort?: string;
  onEffortChange?: (effort: string) => void;
  disabled?: boolean;
};

/** Nothing when the service cannot list models: the start then uses Settings, as before. */
export const ModelPick = ({ role, directory, value, onChange, effort, onEffortChange, disabled }: Props) => {
  const choices = useQuery(`start-choices:${directory ?? ''}`, () => fetchChoices(directory));
  if (!choices.data) return null;
  return (
    <div class="lin-model-pick">
      <ModelChoice
        role={role}
        models={choices.data.models}
        value={value}
        fallback={`From Settings: ${currentModelLabel(choices.data, role)}`}
        onPick={onChange}
        onReset={() => onChange('')}
        disabled={disabled}
      />
      {onEffortChange && (
        <EffortSelect
          role={role}
          value={effort ?? ''}
          defaultLabel={`From Settings: ${currentEffortLabel(choices.data, role)}`}
          onChange={onEffortChange}
          disabled={disabled}
        />
      )}
    </div>
  );
};
