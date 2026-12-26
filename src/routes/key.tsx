import { createFileRoute } from "@tanstack/react-router";
import { EssayLayout } from "@/components/essay-layout";
import { SymbolKeyFull } from "@/components/symbol-key";
import { symbolKey } from "@/content/symbol-key";

export const Route = createFileRoute("/key")({
  head: () => ({
    meta: [
      { title: "Letter Key: Reading the Receipts — Extropy Engine" }, { name: "description", content: "The letter key for reading Extropy Engine records: what each letter and meter on a receipt means, so anyone can read the record without a guide." },
    ],
  }),
  component: KeyPage,
});

function KeyPage() {
  return (
    <EssayLayout backTo="/" backLabel="Extropy Engine" kicker={symbolKey.kicker} title={symbolKey.title}>
      <SymbolKeyFull />
      <p>
        A new inspection can reduce uncertainty about a gate that still works. Count the
        measured change in knowledge separately from the repair. F applies to repeat work.
        {" "}<a href="/math#inspection" className="text-primary underline">See the gate example →</a>
      </p>
    </EssayLayout>
  );
}
