// Visible marker for copy that must be reviewed by a qualified Indian privacy
// lawyer before publication. Search the codebase for "LegalReview" to find all.
export function LegalReview({ note }) {
  return (
    <span className="legal-review" title={note || "Draft wording: pending legal review"}>
      [LEGAL REVIEW]
    </span>
  );
}
