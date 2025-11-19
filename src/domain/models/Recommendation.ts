export type RecommendationType = 'gpa' | 'test_score' | 'extracurricular' | 'leadership' | 'achievement';

export class Recommendation {
  public readonly id: string;
  public readonly userId: string;
  public readonly type: RecommendationType;
  public source: string;
  public recommendation: string;
  public priority: 'high' | 'medium' | 'low';
  public readonly createdAt: Date;

  constructor(params: {
    id: string;
    userId: string;
    type: RecommendationType;
    source: string;
    recommendation: string;
    priority: 'high' | 'medium' | 'low';
    createdAt: Date;
  }) {
    this.id = params.id;
    this.userId = params.userId;
    this.type = params.type;
    this.source = params.source;
    this.recommendation = params.recommendation;
    this.priority = params.priority;
    this.createdAt = params.createdAt;
  }
}
