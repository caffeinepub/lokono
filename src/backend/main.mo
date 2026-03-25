import Map "mo:core/Map";
import Text "mo:core/Text";
import Order "mo:core/Order";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";

actor {
  type CountryId = Text;
  type CultureCategory = {
    #music;
    #art;
    #tradition;
    #history;
    #food;
  };

  module CultureCategory {
    public func toText(category : CultureCategory) : Text {
      switch (category) {
        case (#music) { "music" };
        case (#art) { "art" };
        case (#tradition) { "tradition" };
        case (#history) { "history" };
        case (#food) { "food" };
      };
    };

    public func compare(cat1 : CultureCategory, cat2 : CultureCategory) : Order.Order {
      Text.compare(CultureCategory.toText(cat1), CultureCategory.toText(cat2));
    };
  };

  type Story = {
    title : Text;
    category : CultureCategory;
    description : Text;
  };

  module Story {
    public func compare(story1 : Story, story2 : Story) : Order.Order {
      Text.compare(story1.title, story2.title);
    };

    public func compareByCategory(story1 : Story, story2 : Story) : Order.Order {
      CultureCategory.compare(story1.category, story2.category);
    };
  };

  type CountryData = {
    name : Text;
    capital : Text;
    population : Nat;
    languages : [Text];
    culturalHighlights : [Text];
    history : Text;
    keyFacts : [Text];
    featuredStories : [Story];
  };

  module CountryData {
    public func compare(country1 : CountryData, country2 : CountryData) : Order.Order {
      Text.compare(country1.name, country2.name);
    };
  };

  let countries = Map.empty<CountryId, CountryData>();

  public shared ({ caller }) func addOrUpdateCountry(countryId : CountryId, data : CountryData) : async () {
    countries.add(countryId, data);
  };

  public query ({ caller }) func getCountry(countryId : CountryId) : async CountryData {
    switch (countries.get(countryId)) {
      case (null) { Runtime.trap("Country does not exist") };
      case (?country) { country };
    };
  };

  public query ({ caller }) func getAllCountries() : async [CountryData] {
    countries.values().toArray().sort();
  };

  public query ({ caller }) func getStoriesByCategory(countryId : CountryId, category : CultureCategory) : async [Story] {
    let country = switch (countries.get(countryId)) {
      case (null) { Runtime.trap("Country does not exist") };
      case (?c) { c };
    };
    country.featuredStories.filter(func(story) { story.category == category });
  };
};
