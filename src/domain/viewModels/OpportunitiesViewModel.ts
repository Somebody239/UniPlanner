import { OpportunityService } from '../services/OpportunityService'
import { Opportunity } from '../models/Opportunity'

export class OpportunitiesViewModel {
  private readonly service: OpportunityService

  constructor() {
    this.service = new OpportunityService()
  }

  public getOpportunities(): Opportunity[] {
    return this.service.getOpportunities()
  }
}
