export interface EmployeeDetails {
  name: string;
  role: string;
  email: string;
  phone: string;
  ext?: string;
  mobile?: string;
  location?: string;
  companyName?: string;
  avatarUrl?: string;
  socials?: {
    website?: string;
    linkedin?: string;
  };
}
