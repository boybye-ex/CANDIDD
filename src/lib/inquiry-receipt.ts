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
