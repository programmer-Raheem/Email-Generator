import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

interface BottomNavigationProps {
  step: 1 | 2 | 3;
  backHref?: string;
  nextHref?: string;
  onBackClick?: () => void;
  onNextClick?: () => void;
  nextLabel?: string;
  backLabel?: string;
  isSidebarCollapsed?: boolean;
  statusText?: string;
  disableNext?: boolean;
  fullWidth?: boolean;
}

export const BottomNavigation: React.FC<BottomNavigationProps> = ({
  step,
  backHref,
  nextHref,
  onBackClick,
  onNextClick,
  nextLabel,
  backLabel,
  isSidebarCollapsed = false,
  statusText,
  disableNext = false,
  fullWidth = false,
}) => {
  const renderBackButton = () => {
    const label = backLabel || (step === 1 ? "Cancel" : "Back");
    const content = (
      <Button variant="outline" className="px-3 sm:px-6 h-10 sm:h-12" onClick={onBackClick}>
        {label}
      </Button>
    );

    if (backHref) {
      return <Link href={backHref} className="flex">{content}</Link>;
    }
    return content;
  };

  const renderNextButton = () => {
    const label = nextLabel || (step === 3 ? "Done" : "Next Step");
    const content = (
      <Button
        variant="primary"
        className="px-3 sm:px-6 h-10 sm:h-12 gap-1 sm:gap-2"
        onClick={onNextClick}
        disabled={disableNext}
      >
        {label}
        {step < 3 && (
          <span className="material-symbols-outlined text-[16px] sm:text-[20px]" data-icon="arrow_forward">
            arrow_forward
          </span>
        )}
      </Button>
    );

    if (nextHref && !disableNext) {
      return <Link href={nextHref} className="flex">{content}</Link>;
    }
    return content;
  };

  return (
    <footer
      className={`fixed bottom-0 right-0 h-20 bg-surface border-t border-outline-variant px-4 sm:px-container-padding flex items-center justify-between z-50 transition-all duration-300 ${
        fullWidth ? "left-0" : isSidebarCollapsed ? "md:left-20" : "md:left-64"
      } left-0`}
    >
      <div className="flex flex-col text-left">
        <span className="font-label-md text-[10px] sm:text-xs text-on-surface-variant uppercase tracking-wider">
          Step {step} of 3
        </span>
        {statusText && (
          <span className="font-body-md text-xs sm:text-sm text-on-surface font-semibold hidden sm:block">
            {statusText}
          </span>
        )}
      </div>
      <div className="flex items-center gap-2 sm:gap-stack-md">
        {renderBackButton()}
        {step < 3 && renderNextButton()}
      </div>
    </footer>
  );
};
