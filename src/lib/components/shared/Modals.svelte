<script lang="ts">
    import type { Snippet } from "svelte";

    interface Props {
        showModal?: boolean;
        header?: Snippet;
        children?: Snippet;
        footer?: Snippet;
        ariaLabel?: string;
        closeLabel?: string;
    }

    let {
        showModal = $bindable(false),
        header,
        children,
        footer,
        ariaLabel = "Modal dialog",
        closeLabel = "close modal",
    }: Props = $props();

    let dialog: HTMLDialogElement | undefined = $state();
    const headerId = $props.id();

    $effect(() => {
        if (!dialog) return;
        if (showModal && !dialog.open) {
            dialog.showModal();
        } else if (!showModal && dialog.open) {
            dialog.close();
        }
    });

    // Fallback light-dismiss for browsers without native <dialog closedby="any">
    $effect(() => {
        if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;

        const el = dialog;
        let pressedOutside = false;

        const isOutside = (e: PointerEvent) => {
            const rect = el.getBoundingClientRect();
            return (
                e.clientX < rect.left ||
                e.clientX > rect.right ||
                e.clientY < rect.top ||
                e.clientY > rect.bottom
            );
        };

        const onPointerDown = (e: PointerEvent) => {
            pressedOutside = isOutside(e);
        };

        const onPointerUp = (e: PointerEvent) => {
            if (pressedOutside && isOutside(e)) {
                el.close();
            }
            pressedOutside = false;
        };

        el.addEventListener("pointerdown", onPointerDown);
        el.addEventListener("pointerup", onPointerUp);

        return () => {
            el.removeEventListener("pointerdown", onPointerDown);
            el.removeEventListener("pointerup", onPointerUp);
        };
    });
</script>

<dialog
    bind:this={dialog}
    aria-labelledby={header ? headerId : undefined}
    aria-label={header ? undefined : ariaLabel}
    onclose={() => {
        if (dialog) dialog.returnValue = "";
        showModal = false;
    }}
    {...{ closedby: "any" } as Record<string, unknown>}
    class="m-auto w-[calc(100%-2rem)] max-w-lg rounded-3xl border border-border bg-card p-0 text-left text-content shadow-xl"
>
    <div class="p-6">
        {#if header}
            <div id={headerId} class="mb-4 text-lg font-bold">
                {@render header()}
            </div>
            <hr class="mb-4 border-border" />
        {/if}

        <div class="text-content-secondary">
            {@render children?.()}
        </div>

        <hr class="my-4 border-border" />

        <div class="flex justify-end gap-3">
            {#if footer}
                {@render footer()}
            {:else}
                <!-- svelte-ignore a11y_autofocus -->
                <button
                    type="button"
                    autofocus
                    onclick={() => dialog?.close()}
                    class="cursor-pointer rounded-xl border border-border bg-muted px-4 py-2 text-sm font-semibold text-content transition-colors hover:bg-border/60"
                >
                    {closeLabel}
                </button>
            {/if}
        </div>
    </div>
</dialog>

<style>
    dialog:modal {
        overscroll-behavior: contain;
        scrollbar-width: none;
    }

    @supports not (scrollbar-width: none) {
        dialog:modal::-webkit-scrollbar {
            display: none;
        }
    }

    dialog[open] {
        animation: zoom 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
    }

    dialog::backdrop {
        overflow: hidden;
        overscroll-behavior: contain;
        background: rgb(0 0 0 / 0.5);
        backdrop-filter: blur(2px);
    }

    dialog[open]::backdrop {
        animation: fade 0.2s ease-out;
    }

    @media (prefers-reduced-motion: reduce) {
        dialog[open],
        dialog[open]::backdrop {
            animation: none;
        }
    }

    @keyframes zoom {
        from {
            transform: scale(0.95);
        }
        to {
            transform: scale(1);
        }
    }

    @keyframes fade {
        from {
            opacity: 0;
        }
        to {
            opacity: 1;
        }
    }
</style>
