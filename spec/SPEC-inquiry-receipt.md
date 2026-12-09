# Spec: Inquiry receipt — V1

Status: proposed

## Objective

After a visitor successfully sends an inquiry, the success card repeats what they sent: the shoot type, the frame title when they chose one, and the email address they typed. The card still says it was sent and that a reply is coming.

The visitor is someone who already likes a frame and needs to leave a clear inquiry. Success is that they can read back the inquiry they just sent without opening their mail app.

## Current behavior

On success, `InquiryForm` replaces the form with a card that says “Sent.” and “Thanks — I’ll reply soon. Keep an eye on your inbox.” It then clears the form. The shoot type, frame, and email are not shown.

## New behavior

On success, before the form is cleared, keep the submitted shoot type, reference frame title, and email, and show them on the card:

- The heading stays **Sent.**
- A receipt line shows the shoot type. When a frame title was submitted, the line is `{shoot type} · {frame title}` (for example, `Portrait · Night Smile`). When no frame title was submitted, the line is only the shoot type, with no separator.
- The email they typed appears on its own line, unchanged.
- The existing thanks sentence stays: “Thanks — I’ll reply soon. Keep an eye on your inbox.”
- **Send another** returns the empty form. The receipt is not visible on that form.

A failed submit still shows the error and does not show a receipt.

## Tech stack

Next.js 16.3.0, React 19, TypeScript, the existing Zod inquiry schema. No new dependencies.

## Commands

```bash
pnpm exec tsc --noEmit
pnpm build
pnpm dev
node --test
```

There is no `pnpm test` script yet. The receipt text is a pure function tested with Node’s built-in test runner.

## Project structure

- `src/components/inquiry-form.tsx` — success card
- `src/lib/inquiry-receipt.ts` — pure receipt lines (new)
- `src/lib/inquiry-receipt.test.ts` — node:test cases (new)
- `spec/SPEC-inquiry-receipt.md` — this spec

## Code style

```ts
export function inquiryReceipt(input: {
  shootType: string;
  frameTitle: string;
  email: string;
}): { summary: string; email: string } {
  const frameTitle = input.frameTitle.trim();
  const summary = frameTitle
    ? `${input.shootType} · ${frameTitle}`
    : input.shootType;
  return { summary, email: input.email.trim() };
}
```

Named exports. The form renders `summary` and `email`. It does not assemble the separator itself.

## Testing strategy

Unit tests on `inquiryReceipt` only. No browser runner and no new test dependency.

- With a frame title, `summary` is `Portrait · Night Smile` and `email` is the trimmed address.
- With an empty or whitespace frame title, `summary` is `Portrait` and contains no `·`.
- Email whitespace is trimmed.

The form wiring is checked by reading the success card in the running dev server after the unit tests pass.

## Boundaries

- Always: failing test first, then the function, then the card. Run `node --test` and `pnpm exec tsc --noEmit` before commit.
- Ask first: a new test dependency, a change to Web3Forms, or a change to validation rules.
- Never: commit `.env.local` or the access key. Do not send a real inquiry as the test.

## Success criteria

- A successful Portrait inquiry that names Night Smile and `alex@example.com` shows **Sent.**, `Portrait · Night Smile`, `alex@example.com`, and the existing thanks sentence.
- A successful inquiry with no frame title shows the shoot type and the email, and does not show `·`.
- **Send another** shows the empty form and hides the receipt.
- A failed submit shows the error and hides the receipt.
- `node --test` and `pnpm exec tsc --noEmit` pass.

## Out of scope (deferred)

- More portfolio frames — deferred by request.
- Opening-image crop — a different change.
- A mailto fallback — a different change.
- Blog, CMS, booking calendar, payments, and a long About page — already out of product scope.

## Open questions

None. The receipt line is shoot type, then frame title when present, then the email on the next line.
