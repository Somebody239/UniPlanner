export class Achievement {
  public readonly id: string;
  public readonly userId: string;
  public title: string;
  public description?: string;
  public category?: string;
  public awardedBy?: string;
  public dateAwarded?: Date;
  public readonly createdAt: Date;

  constructor(params: {
    id: string;
    userId: string;
    title: string;
    description?: string;
    category?: string;
    awardedBy?: string;
    dateAwarded?: Date;
    createdAt: Date;
  }) {
    this.id = params.id;
    this.userId = params.userId;
    this.title = params.title;
    this.description = params.description;
    this.category = params.category;
    this.awardedBy = params.awardedBy;
    this.dateAwarded = params.dateAwarded;
    this.createdAt = params.createdAt;
  }
}
