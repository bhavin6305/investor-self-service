export interface Nominee {
  name: string;
  relationship: string;
  sharePercentage: number;
  dob: string;
}

export interface SipDetails {
  schemeName: string;
  sipAmount: number;
  sipDate: string;
  mandateStatus: "FAILED" | "ACTIVE" | "PENDING_VERIFICATION";
  failureReason: string;
  bankName: string;
  accountNo: string;
  ifscCode: string;
}

export interface KycDetails {
  kycStatus: "SUSPENDED" | "VERIFIED" | "PENDING_OTP" | "INCOMPLETE";
  pan: string;
  panAadhaarLinked: boolean;
  address: string;
}

export interface Statement {
  id: string;
  type: string;
  period: string;
  status: string;
  size: string;
  downloadUrl?: string;
}

export interface InvestorState {
  investorName: string;
  accountNumber: string;
  email: string;
  phone: string;
  sipDetails: SipDetails;
  kycDetails: KycDetails;
  nominees: Nominee[];
  statementsList: Statement[];
  liveAdvisorConnected: boolean;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}
