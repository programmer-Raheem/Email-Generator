import { EmployeeData } from "@/types/employee";

/**
 * Merges custom employee data over default values.
 * Keeps the default value if the custom value is empty or undefined.
 */
export const mergeEmployeeData = (defaultData: EmployeeData, customData?: EmployeeData): EmployeeData => {
  if (!customData) return defaultData;
  const merged = { ...defaultData };

  (Object.keys(defaultData) as Array<keyof EmployeeData>).forEach((key) => {
    const customValue = customData[key];
    if (
      customValue !== undefined &&
      customValue !== null &&
      customValue !== "" &&
      (Array.isArray(customValue) ? customValue.length > 0 : true)
    ) {
      if (key === "socialLinks" && Array.isArray(customValue)) {
        const defaultSocials = defaultData.socialLinks || [];
        merged.socialLinks = defaultSocials.map((defaultSocial, idx) => {
          const customSocial = customValue[idx];
          if (!customSocial) return defaultSocial;
          return {
            platform: customSocial.platform || defaultSocial.platform,
            iconUrl: customSocial.iconUrl || defaultSocial.iconUrl,
            profileUrl: customSocial.profileUrl || defaultSocial.profileUrl,
          };
        });
      } else {
        (merged as any)[key] = customValue;
      }
    }
  });

  return merged;
};
