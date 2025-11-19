export type Semester = 'Fall' | 'Spring' | 'Summer' | 'Winter';

export class Course {
  public readonly id: string;
  public readonly userId: string;
  public name: string;
  public grade: number;
  public year: number;
  public semester: Semester;
  public readonly createdAt: Date;

  constructor(params: {
    id: string;
    userId: string;
    name: string;
    grade: number;
    year: number;
    semester: Semester;
    createdAt: Date;
  }) {
    this.id = params.id;
    this.userId = params.userId;
    this.name = params.name;
    this.grade = params.grade;
    this.year = params.year;
    this.semester = params.semester;
    this.createdAt = params.createdAt;
  }

  public get letterGrade(): string {
    if (this.grade >= 97) return 'A+';
    if (this.grade >= 93) return 'A';
    if (this.grade >= 90) return 'A-';
    if (this.grade >= 87) return 'B+';
    if (this.grade >= 83) return 'B';
    if (this.grade >= 80) return 'B-';
    if (this.grade >= 77) return 'C+';
    if (this.grade >= 73) return 'C';
    if (this.grade >= 70) return 'C-';
    if (this.grade >= 67) return 'D+';
    if (this.grade >= 63) return 'D';
    if (this.grade >= 60) return 'D-';
    return 'F';
  }
}
