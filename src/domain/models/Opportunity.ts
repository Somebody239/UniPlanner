export class Opportunity {
  public readonly id: string;
  public title: string;
  public description?: string;
  public eligibility?: Record<string, unknown>;
  public imageUrl?: string;
  public link?: string;
  public readonly createdAt: Date;

  constructor(params: {
    id: string;
    title: string;
    description?: string;
    eligibility?: Record<string, unknown>;
    imageUrl?: string;
    link?: string;
    createdAt: Date;
  }) {
    this.id = params.id;
    this.title = params.title;
    this.description = params.description;
    this.eligibility = params.eligibility;
    this.imageUrl = params.imageUrl;
    this.link = params.link;
    this.createdAt = params.createdAt;
  }
}
