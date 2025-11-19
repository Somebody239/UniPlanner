import { UniversityService } from '../services/UniversityService'
import { University } from '../models/University'

export class UniversityViewModel {
  private readonly service: UniversityService

  constructor() {
    this.service = new UniversityService()
  }

  public getAllUniversities(): University[] {
    return this.service.getUniversities()
  }

  public getHighlighted(limit = 4): University[] {
    return this.service.getHighlightedUniversities(limit)
  }
}
