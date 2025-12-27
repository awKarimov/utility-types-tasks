// Partial

//===== 1-masala =====//
type Food = {
  plov: string;
  shashlik: string;
  lagmon: string;
};
type FlexibleFood = Partial<Food>;

//===== 2-masala =====//
type Costume = {
  mask: string;
  cape: string;
  boots: string;
};

type FlexibleCostume = Partial<Costume>;

//===== 3-masala =====//
type Garden = {
  rose: number;
  tulip: number;
  sunflower: number;
};

type OptionalGarden = Partial<Garden>;

//===== 4-masala =====//
type TravelPlan = {
  paris: boolean;
  tokyo: boolean;
  newYork: boolean;
};

type FlexibleTravel = Partial<TravelPlan>;

//===== 5-masala =====//
type Books = {
  novel: string;
  biography: string;
  poetry: string;
};

type OptionalBooks = Partial<Books>;

//===== 6-masala =====//
type SportGear = {
  ball: string;
  racket: string;
  shoes: string;
};

type FlexibleGear = Partial<SportGear>;

//===== 7-masala =====//
type Colors = {
  red: string;
  blue: string;
  green: string;
};

type OptionalColors = Partial<Colors>;

//===== 8-masala =====//
type Instruments = {
  guitar: string;
  piano: string;
  violin: string;
};

type FlexibleInstruments = Partial<Instruments>;

//===== 9-masala =====//
type Movies = {
  action: string;
  comedy: string;
  drama: string;
};

type OptionalMovies = Partial<Movies>;

//===== 10-masala =====//
type Animals = {
  cat: string;
  dog: string;
  bird: string;
};

type FlexibleAnimals = Partial<Animals>;
