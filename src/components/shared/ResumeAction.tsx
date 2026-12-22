interface ResumeActionProps {
  placement: "desktop" | "drawer";
}

export function ResumeAction({ placement }: ResumeActionProps) {
  const statusId = `resume-unavailable-${placement}`;

  return (
    <span className="resume-action">
      <button
        type="button"
        className="navbar-resume"
        aria-disabled="true"
        aria-describedby={statusId}
      >
        <span>Resume</span>
        <span className="resume-status" aria-hidden="true">
          Unavailable
        </span>
      </button>
      <span id={statusId} className="sr-only">
        The resume PDF is not yet available.
      </span>
    </span>
  );
}
