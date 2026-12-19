import { lessonSkillLevels } from '@/lib/forms/schemas';

export const contactValues = {
  name: 'Jan Kowalski',
  email: 'jan@example.com',
  message: 'Dzień dobry'
};

export const lessonValues = {
  name: 'Anna Nowak',
  email: 'anna@example.com',
  phone: '600700800',
  childName: 'Ola Nowak',
  age: '9',
  skills: lessonSkillLevels[0],
  message: '',
  kind: 'group'
};
