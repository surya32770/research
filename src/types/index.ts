export interface User {
  id: string;
  name: string;
  email: string;
  role: 'author' | 'reviewer' | 'editor' | 'admin';
  avatar?: string;
  created_at: string;
}

export interface Journal {
  id: string;
  title: string;
  description: string;
  image?: string;
  editor: string;
  submissions: number;
  accepted: number;
  rejected: number;
  pending: number;
  impact_factor?: number;
}

export interface Submission {
  id: string;
  title: string;
  author: string;
  journal: string;
  status: 'pending' | 'under_review' | 'accepted' | 'rejected' | 'revision_required';
  submitted_at: string;
  file_url?: string;
  abstract?: string;
}

export interface Author {
  id: string;
  name: string;
  email: string;
  institution: string;
  avatar?: string;
  submissions: number;
  publications: number;
}

export interface Reviewer {
  id: string;
  name: string;
  email: string;
  institution: string;
  expertise: string[];
  avatar?: string;
  reviews_completed: number;
  average_rating: number;
  status: 'active' | 'inactive';
}

export interface Review {
  id: string;
  submission_id: string;
  reviewer_id: string;
  overall_rating: number;
  originality: number;
  methodology: number;
  clarity: number;
  recommendation: 'accept' | 'minor_revision' | 'major_revision' | 'reject';
  comments: string;
  submitted_at: string;
}

export interface Notification {
  id: string;
  type: 'info' | 'success' | 'warning' | 'error';
  title: string;
  message: string;
  read: boolean;
  created_at: string;
}