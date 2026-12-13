import { createFileRoute, Link } from "@tanstack/react-router";
import { EssayLayout } from "@/components/essay-layout";

export const Route = createFileRoute("/till-spark")({
  head: () => ({
    meta: [
      { title: "The Till Spark: Standing at the Register — Extropy Engine" },
      {
        name: "description",
        content:
          "The Till Spark, explained in full: at the register, the till reads your record of verified work, and part of the ticket never rings in cash. Born in the sale, burned in the sale, with worked examples and the math.",
      },
      { property: "og:title", content: "The Till Spark — Extropy Engine" },
      {
        property: "og:description",
        content:
          "EP is computed once, at the moment of a sale, from your global standing and your local coupling at that door. It is never held, never saved, and never paid out by anyone.",
      },
    ],
  }),
  component: TillSparkPage,
});

function TillSparkPage() {
  return (
    <EssayLayout backTo="/" backLabel="Extropy Engine" kicker="The Till Spark" title="The spark at the register">
      <p>
        Picture $40 of groceries on the belt. Milk, eggs, bread, the usual. The cashier scans,
        the total lands, and at an ordinary register that is the end of the story: the number is
        the number, and either your card covers it or it does not.
      </p>
      <p>
        A till running the Extropy Engine does one more thing before it asks for money. It is not
        checking a balance, and it is not checking a credit score. It is reading the public record
        of work you have finished in your own community, the loops that were written down,
        measured, and closed, and it asks a narrower question: how much of this ticket has this
        person already covered, in verified work, at this door and on this street? Where that
        record is real, part of the ticket never has to ring in cash. That part is the spark.
      </p>

      <h2 className="font-display pt-4 text-2xl text-fg">Born in the sale, burned in the sale</h2>
      <p>
        The spark is not a thing you have. Nobody carries an EP balance, nobody saves sparks up,
        and nobody can hand one to the person behind them in line. The till computes EP once, at
        the moment of this sale, out of two numbers that already exist: your XP, which is global,
        and your coupling at this specific door, which is local. The result applies to this ticket
        and only this ticket. When the sale closes, the spark is gone. It was born in the sale and
        it burns in the sale.
      </p>
      <p>
        The merchant is not donating the difference, and no fund pays it back. The store receives
        the fiat remainder, the cash that rings for the rest of the ticket, and that is the whole
        settlement. There is no protocol treasury standing behind the till reimbursing anyone. The
        spark is a recognition, computed at the counter, not a payment routed from somewhere else.
      </p>

      <h2 className="font-display pt-4 text-2xl text-fg">Three people at the same till</h2>
      <p>
        Same store, same $40 ticket, three different records. The numbers below are worked
        examples off the published formula, not real records. No till has rung yet.
      </p>
      <p>
        <strong className="text-fg">The regular.</strong> She closes loops on her street: fence
        lines cleared, rides given, a roof patch measured and written down. Say her XP remaining
        is 40. At her grocery the house is carrying well and knows her, so her coupling at this
        door, L, comes out at about 0.61. The spark is 40 × 0.61, plus the small floor term,
        about 24.5 against the ticket. The cap on this ticket is the ticket times the house cap,
        $32, so the spark stands: roughly $24 of the ticket is covered by the spark and the rest,
        about $16, rings in cash. Her standing did that. It was earned loop by loop, in public,
        and anyone can walk the record it came from.
      </p>
      <p>
        <strong className="text-fg">The stranger.</strong> He is driving through with the same XP
        of 40 earned three states away. XP is the global number, it travels with him, and the till
        can read it. But coupling is local or it is nothing: this door does not know him, the
        town web has no read on him, and his L at this register comes out near zero. His spark is
        a rounding error, and effectively the whole ticket rings in cash. His standing is real. It
        just has no grip here, because grip is built where the work happened.
      </p>
      <p>
        <strong className="text-fg">The one who only takes.</strong> He shops at this store every
        week and has for a year, and in that year he has closed nothing, posted nothing, and been
        written into no loop on this street. The till does not remember last visit's answer and
        reuse it. It recomputes against the current state: more taken, nothing contributed, a
        coupling that has been sliding toward zero. His spark is smaller than the regular's by
        the whole distance between their records, and if he starts closing loops on this street
        next week, the number starts moving the other way. There is no permanent class here. There
        is only the current state of the record.
      </p>

      <h2 className="font-display pt-4 text-2xl text-fg">The math, as the letter key states it</h2>
      <p>
        Two formulas do the work. The first builds the coupling for this one ticket:
      </p>
      <p className="font-mono text-[14px] text-primary">L = clip(H_cap · S · κ · CT_W · β, 0, 1)</p>
      <ul className="list-none space-y-2 p-0">
        <li>H_cap — this till, this window. How much remainder this house can carry, set automatically from its signed cash.</li>
        <li>S — you, at this house. Whether they know you here.</li>
        <li>κ — whether this door still speaks the language. 1 on it, 0 if they left it.</li>
        <li>CT_W — the local number: how your contribution landed on the community web that reads it.</li>
        <li>β — the proof riding on this ticket, skill or on-duty standing that applies here.</li>
      </ul>
      <p>The second formula turns standing and coupling into the spark:</p>
      <p className="font-mono text-[14px] text-primary">
        EP = XP · L + λ · L
        <br />
        Spark on a ticket = min(EP, ticket × H_cap)
      </p>
      <p>
        XP is the global number, a receipt for verified work that counts everywhere. CT is the
        local number, how a contribution landed where it happened; it feeds the coupling, and it
        is not the coupling. L is neither of them: L is this ticket, at this door, right now. And
        EP is none of the three. EP is what this one sale makes out of them, and it does not
        survive the sale.
      </p>
      <p>
        λ is the floor term, default 0.15. It is small on purpose. XP leaks as time passes, and
        without the floor, a thin or leaked XP could erase a real local coupling entirely. The
        floor says the local fact, that this house knows this person and the web reads their
        work, counts for something even when the global number has faded.
      </p>
      <p>
        The full letter key is on the{" "}
        <Link to="/key" className="text-primary hover:underline">
          key page
        </Link>
        , the mint and the leaks are on the{" "}
        <Link to="/math" className="text-primary hover:underline">
          meter math page
        </Link>
        , and the long-form coupling is in{" "}
        <a href="/docs/METER-MATH.md" className="text-primary hover:underline">
          METER-MATH.md
        </a>
        . If anything on this page disagrees with the letter key, the letter key wins.
      </p>

      <h2 className="font-display pt-4 text-2xl text-fg">The other side of the counter</h2>
      <p>
        The door is not one-way. When the grocer buys from the distributor and the farm stand,
        those tills run the same computation on the store's own record, and the store's sparks
        fire there. Recognition travels up the supply chain one real transaction at a time, and
        it gets smaller at each remove, because coupling decays with distance. Nobody in the chain
        is funding anybody else's spark. Each door just reads the record of the one standing at
        it.
      </p>

      <h2 className="font-display pt-4 text-2xl text-fg">What the spark is not</h2>
      <ul className="list-none space-y-2 p-0">
        <li>
          <strong className="text-fg">Not loyalty points.</strong> A punch card pays you later for
          buying now, and the whole point of a punch card is the balance you carry. The spark
          carries nothing. Later does not exist for it.
        </li>
        <li>
          <strong className="text-fg">Not a wallet.</strong> There is no EP account, no stored
          value, no savings being routed to the register. A number is computed, applied, and gone.
        </li>
        <li>
          <strong className="text-fg">Not a discount somebody funds.</strong> The store does not
          eat it and a treasury does not repay it. The merchant receives the fiat remainder, and
          the spark was never money in anyone's hands.
        </li>
        <li>
          <strong className="text-fg">Not cash, and not cashable.</strong> XP cannot be cashed
          out. There is no cash-out in the protocol; it is not a move that exists, for anyone, at
          any door.
        </li>
        <li>
          <strong className="text-fg">Not transferable.</strong> Standing is earned by the one who
          did the work, and the spark it makes at a register belongs to that sale and dies with it.
        </li>
      </ul>

      <h2 className="font-display pt-4 text-2xl text-fg">Where it stands today</h2>
      <p>
        No till has rung yet. The Till Spark is a published mechanism in a public spec, Codex
        v2.1 with engineering spec v3.5, and this page describes the design, not a result. The
        test that would put the first till in a real store is what the dollar funds: voluntary
        patronage at a dollar a month or twelve a year, which gates nothing and buys nothing
        extra. The full pitch is on the{" "}
        <Link to="/dollar" className="text-primary hover:underline">
          dollar page
        </Link>
        .
      </p>
    </EssayLayout>
  );
}
