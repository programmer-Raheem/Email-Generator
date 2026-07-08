import React from "react";
import { Card } from "@/components/ui/Card";
import { TemplateOne } from "@/templates/templateOne";
import { TemplateTwo } from "@/templates/templateTwo";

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
      {/* Template One: Modern Minimalist */}
      <Card
        selected={selectedTemplate === "template-1"}
        onClick={() => onSelectTemplate("template-1")}
      >
        {selectedTemplate === "template-1" && (
          <div className="absolute top-4 right-4 text-primary bg-primary-container p-1 rounded-full flex items-center justify-center">
            <span
              className="material-symbols-outlined text-[18px]"
              data-icon="check"
              style={{ fontVariationSettings: "'wght' 700" }}
            >
              check
            </span>
          </div>
        )}
        <div className="mb-stack-md text-left">
          <h3 className="font-headline-md text-headline-md text-on-surface">Modern Minimalist</h3>
          <p className="font-label-md text-label-md text-on-surface-variant">
            Focus on visual balance and clarity
          </p>
        </div>
        <TemplateOne mode="card" />
      </Card>

      {/* Template Two: Classic Corporate */}
      <Card
        selected={selectedTemplate === "template-2"}
        onClick={() => onSelectTemplate("template-2")}
      >
        {selectedTemplate === "template-2" && (
          <div className="absolute top-4 right-4 text-primary bg-primary-container p-1 rounded-full flex items-center justify-center">
            <span
              className="material-symbols-outlined text-[18px]"
              data-icon="check"
              style={{ fontVariationSettings: "'wght' 700" }}
            >
              check
            </span>
          </div>
        )}
        <div className="mb-stack-md text-left">
          <h3 className="font-headline-md text-headline-md text-on-surface">Classic Corporate</h3>
          <p className="font-label-md text-label-md text-on-surface-variant">
            Traditional layout emphasizing structure
          </p>
        </div>
        <TemplateTwo mode="card" />
      </Card>
    </div>
  );
};
