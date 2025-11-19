export type TestType = 'SAT' | 'ACT' | 'AP' | 'IB' | 'TOEFL' | 'IELTS' | 'Other';

export class StandardizedScore {
  public readonly id: string;
  public readonly userId: string;
  public readonly testType: TestType;
  public score: number;
  public sectionScores?: Record<string, number>;
  public readonly dateTaken?: Date;
  public readonly createdAt: Date;

  constructor(params: {
    id: string;
    userId: string;
    testType: TestType;
    score: number;
    sectionScores?: Record<string, number>;
    dateTaken?: Date;
    createdAt: Date;
  }) {
    this.id = params.id;
    this.userId = params.userId;
    this.testType = params.testType;
    this.score = params.score;
    this.sectionScores = params.sectionScores;
    this.dateTaken = params.dateTaken;
    this.createdAt = params.createdAt;
  }
}
