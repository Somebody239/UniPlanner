export class University {
  public readonly id: string;
  public name: string;
  public country: string;
  public imageUrl?: string;
  public avgGpa: number;
  public avgSat: number;
  public avgAct: number;
  public acceptanceRate: number;
  public majorsOffered: string[];
  public extracurricularExpectations?: Record<string, unknown>;
  public tuition: number;
  public readonly createdAt: Date;

  constructor(params: {
    id: string;
    name: string;
    country: string;
    imageUrl?: string;
    avgGpa: number;
    avgSat: number;
    avgAct: number;
    acceptanceRate: number;
    majorsOffered: string[];
    extracurricularExpectations?: Record<string, unknown>;
    tuition: number;
    createdAt: Date;
  }) {
    this.id = params.id;
    this.name = params.name;
    this.country = params.country;
    this.imageUrl = params.imageUrl;
    this.avgGpa = params.avgGpa;
    this.avgSat = params.avgSat;
    this.avgAct = params.avgAct;
    this.acceptanceRate = params.acceptanceRate;
    this.majorsOffered = params.majorsOffered;
    this.extracurricularExpectations = params.extracurricularExpectations;
    this.tuition = params.tuition;
    this.createdAt = params.createdAt;
  }

  public get selectivityTier(): 'Highly Selective' | 'Selective' | 'Moderately Selective' | 'Less Selective' {
    if (this.acceptanceRate <= 10) return 'Highly Selective';
    if (this.acceptanceRate <= 30) return 'Selective';
    if (this.acceptanceRate <= 60) return 'Moderately Selective';
    return 'Less Selective';
  }
}

export class UserTarget {
  public readonly id: string;
  public readonly userId: string;
  public readonly universityId: string;
  public reasonForInterest?: string;
  public readonly createdAt: Date;

  constructor(params: {
    id: string;
    userId: string;
    universityId: string;
    reasonForInterest?: string;
    createdAt: Date;
  }) {
    this.id = params.id;
    this.userId = params.userId;
    this.universityId = params.universityId;
    this.reasonForInterest = params.reasonForInterest;
    this.createdAt = params.createdAt;
  }
}
