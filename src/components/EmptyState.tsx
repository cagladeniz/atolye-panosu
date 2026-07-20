interface Props {
  message: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({ message, actionLabel, onAction }: Props) {
  return (
    <div className="border border-dashed border-line rounded-lg py-16 px-6 text-center">
      <p className="text-paper/60 mb-4">{message}</p>
      {actionLabel && onAction && (
        <button
          onClick={onAction}
          className="text-sm bg-mustard text-ink font-medium px-4 py-2 rounded-full hover:brightness-95"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
