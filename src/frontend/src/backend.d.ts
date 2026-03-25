import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type CountryId = string;
export interface CountryData {
    culturalHighlights: Array<string>;
    keyFacts: Array<string>;
    name: string;
    languages: Array<string>;
    history: string;
    featuredStories: Array<Story>;
    capital: string;
    population: bigint;
}
export interface Story {
    title: string;
    description: string;
    category: CultureCategory;
}
export enum CultureCategory {
    art = "art",
    music = "music",
    food = "food",
    history = "history",
    tradition = "tradition"
}
export interface backendInterface {
    addOrUpdateCountry(countryId: CountryId, data: CountryData): Promise<void>;
    getAllCountries(): Promise<Array<CountryData>>;
    getCountry(countryId: CountryId): Promise<CountryData>;
    getStoriesByCategory(countryId: CountryId, category: CultureCategory): Promise<Array<Story>>;
}
