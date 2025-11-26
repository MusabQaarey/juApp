export interface Announcement {
  id: number;
  title: string;
  content: string;
  priority: boolean;
  faculty: string;
  department: string;
  batch: string;
  image?: string | null;
  author: string;
  time: string;
  createdAt?: Date;
}

export type AnnouncementFormState = {
  title: string;
  content: string;
  priority: boolean;
  faculty: string;
  department: string;
  batch: string;
  image: string | null;
};

export type DepartmentsMap = {
  [key: string]: string[];
};



