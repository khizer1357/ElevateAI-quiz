export type StageOption = {
    id: string;
    label: string;
  };
  
  export const stageOptions: StageOption[] = [
    { id: "highschool", label: "High school student" },
    { id: "university", label: "College/university student" },
    { id: "jobseeker", label: "Looking for a job" },
    { id: "exploring", label: "Exploring options" },
    { id: "switching", label: "Considering switching careers/fields" },
  ];
  