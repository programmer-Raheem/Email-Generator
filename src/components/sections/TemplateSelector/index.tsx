import React from "react";
import Image from "next/image";
import { Card } from "@/components/ui/Card";
import { templateImages } from "@/utils/templateImages";

export interface TemplateSelectorProps {
  selectedTemplate: string;
  onSelectTemplate: (id: string) => void;
}

export const TemplateSelector: React.FC<TemplateSelectorProps> = ({
  selectedTemplate,
  onSelectTemplate,
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-stack-lg">
      {/* Template Preston: Preston & Co (Production) */}
      <Card
        selected={selectedTemplate === "template-preston"}
        onClick={() => onSelectTemplate("template-preston")}
      >
        {selectedTemplate === "template-preston" && (
          <div className="absolute top-4 right-4 bg-primary p-1 rounded-full flex items-center justify-center">
            <span
              className="material-symbols-outlined text-[18px] text-white"
              data-icon="check"
              style={{ fontVariationSettings: "'wght' 700" }}
            >
              check
            </span>
          </div>
        )}
        <div className="mb-stack-md text-left">
          <h3 className="font-headline-md text-headline-md text-on-surface">Preston & Co</h3>
          <p className="font-label-md text-label-md text-on-surface-variant">
            Real estate signature with brand focus
          </p>
        </div>
        <div className="relative w-full h-48 rounded-lg overflow-hidden border border-outline-variant bg-surface">
          <Image
            src={templateImages.sophiePreston}
            alt="Preston & Co Template Preview"
            fill
            className="object-contain p-2"
            priority
          />
        </div>
      </Card>

      {/* Template Fox: Fox Alliance (Production) */}
      <Card
        selected={selectedTemplate === "template-fox"}
        onClick={() => onSelectTemplate("template-fox")}
      >
        {selectedTemplate === "template-fox" && (
          <div className="absolute top-4 right-4 bg-primary p-1 rounded-full flex items-center justify-center">
            <span
              className="material-symbols-outlined text-[18px] text-white"
              data-icon="check"
              style={{ fontVariationSettings: "'wght' 700" }}
            >
              check
            </span>
          </div>
        )}
        <div className="mb-stack-md text-left">
          <h3 className="font-headline-md text-headline-md text-on-surface">Fox Alliance</h3>
          <p className="font-label-md text-label-md text-on-surface-variant">
            Wealth advisors with social presence
          </p>
        </div>
        <div className="relative w-full h-48 rounded-lg overflow-hidden border border-outline-variant bg-surface">
          <Image
            src={templateImages.victoria}
            alt="Fox Alliance Template Preview"
            fill
            className="object-contain p-2"
            priority
          />
        </div>
      </Card>
    </div>
  );
};
