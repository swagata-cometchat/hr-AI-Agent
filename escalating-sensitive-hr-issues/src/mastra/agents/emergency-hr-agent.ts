export const emergencyHRAgent = {
  name: 'Emergency HR Services',
  assess: async (issue: string) => {
    return `URGENT HR ESCALATION: The reported issue ("${issue}") appears potentially critical. Immediately notify Senior HR leadership and Legal. Preserve all evidence, ensure safety of involved employees, and if there is any immediate risk contact security or emergency services. Maintain strict confidentiality.`;
  },
};