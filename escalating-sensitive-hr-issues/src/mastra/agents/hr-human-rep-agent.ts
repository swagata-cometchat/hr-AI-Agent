export const hrHumanRepAgent = {
  name: 'HR Human Representative',
  answer: async (issue: string) => {
    return `A trained HR representative will reach out shortly regarding: "${issue}". Please prepare any documentation or chronology you can share. Your concern will be handled confidentially.`;
  },
};