export type TrendingItem = {
  id: string | number;
  img: string;
  link: string;
};

export type Internship = {
  id: string | number;
  title: string;
  hint: string;
  category: string;
  img: string;
  img2?: string;
  country: string;
  salary: number;
  time: string;
  publication: string;
  skills: string[];
};

export type Job = {
  id: string | number;
  title: string;
  hint: string;
  category: string;
  img: string;
  country: string;
  salary: number;
  minSalary: number;
  maxSalary: number;
  publication: string;
  experience: string;
  skills: string[];
};

export type Course = {
  id: string | number;
  img: string;
  img2?: string;
  time: number;
  rate: number;
  title: string;
  student: string | number;
  category?: string;
  link?: string;
};

export type BigCourse = {
  id: string | number;
  img: string;
  img2?: string;
  title: string;
  hint: string;
  time: number;
  price: string;
  offer: string;
  backGroundColor?: string;
};

export type OpportunityFilters = {
  q?: string;
  country?: string;
  salary_gte?: number | string;
  category?: string;
};

export type UserAccount = {
  id?: string | number;
  username: string;
  email: string;
  password?: string;
  accessToken?: string;
};
