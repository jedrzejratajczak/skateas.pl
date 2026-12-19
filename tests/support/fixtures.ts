import { campSkills, lessonSkills } from '@/lib/forms/schemas';

export const contactValues = {
  name: 'Jan Kowalski',
  email: 'jan@example.com',
  message: 'Dzień dobry',
  consent: 'on'
};

export const lessonValues = {
  name: 'Anna Nowak',
  email: 'anna@example.com',
  phone: '600700800',
  childName: 'Ola Nowak',
  age: '9',
  skills: lessonSkills[0],
  message: '',
  consent: 'on',
  kind: 'group',
  group: 'Grupa od podstaw, Wtorek 16:30'
};

export const campValues = {
  name: 'Anna Nowak',
  email: 'anna@example.com',
  phone: '600700800',
  childName: 'Ola Nowak',
  age: '12',
  skills: campSkills[1],
  month: 'Lipiec',
  week: '06-10.07',
  message: 'Alergia na orzechy',
  consent: 'on'
};
