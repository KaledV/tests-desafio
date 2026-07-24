import { Injectable } from '@nestjs/common';
import { Cities } from './cities.constant';

const DEFAULT_LIMIT = 10;
const MAX_LIMIT = 50;

@Injectable()
export class CitiesService {
  public search(search: string, limit?: string): string[] {
    const normalizedSearch = search.toLowerCase();

    const matches = Cities.CITIES.filter((city) =>
      city.toLowerCase().includes(normalizedSearch),
    );

    const parsedLimit = parseInt(limit as string, 10) || DEFAULT_LIMIT;
    const finalLimit = parsedLimit > MAX_LIMIT ? MAX_LIMIT : parsedLimit;

    return matches
      .sort(
        (a, b) =>
          a.toLowerCase().indexOf(normalizedSearch) -
          b.toLowerCase().indexOf(normalizedSearch),
      )
      .slice(0, finalLimit);
  }
}