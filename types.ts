
export type InvitationType = 'wedding' | 'birthday' | 'graduation' | 'party' | 'other';

export interface Profile {
  name: string;
  fullName: string;
  parentFather: string;
  parentMother: string;
  photoUrl: string;
  igUsername?: string;
}

export interface BankAccount {
  bankName: string;
  accountNumber: string;
  accountHolder: string;
}

export interface Message {
  id: string;
  name: string;
  text: string;
  attendance: 'hadir' | 'tidak' | 'ragu';
  guestCount: number;
  timestamp: string;
}

export interface InvitationData {
  type: InvitationType;
  title: string;
  hostName: string;
  guestOfHonor: string; // Used for "The Wedding of..."
  bride: Profile;
  groom: Profile;
  date: string;
  time: string;
  receptionTime: string;
  location: string;
  description: string;
  themeColor: string;
  fontFamily: string;
  imageUrl?: string;
  musicUrl: string;
  gallery: string[];
  bankAccounts: BankAccount[];
  ucapan: Message[];
}

export interface Template {
  id: string;
  name: string;
  bgColor: string;
  textColor: string;
  accentColor: string;
  fontClass: string;
}
