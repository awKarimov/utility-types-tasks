// Required

//===== 1-masala =====//
type OptionalMenu = {
  plov?: string;
  shashlik?: string;
  lagmon?: string;
};

type FullOptionalMenu = Required<OptionalMenu>;

//===== 2-masala =====//
type OptionalCostume = {
  mask?: string;
  cape?: string;
  boots?: string;
};

type CompleteCostume = Required<OptionalCostume>;

//===== 3-masala =====//
type OptionalGarden = {
  rose?: number;
  tulip?: number;
  sunflower?: number;
};

type FullOptionalGarden = Required<OptionalGarden>;

//===== 4-masala =====//
type OptionalTravel = {
  paris?: boolean;
  tokyo?: boolean;
  newYork?: boolean;
};

type CompleteTravel = Required<OptionalTravel>;

//===== 5-masala =====//
type OptionalBooks = {
  novel?: string;
  poetry?: string;
  biography?: string;
};

type FullOptionalBooks = Required<OptionalBooks>;

//===== 6-masala =====//
type OptionalGear = {
  ball?: string;
  racket?: string;
  shoes?: string;
};

type CompleteGear = Required<OptionalGear>;

//===== 7-masala =====//
type OptionalPalette = {
  red?: string;
  blue?: string;
  green?: string;
};

type FullOptionalPalette = Required<OptionalPalette>;

//===== 8-masala =====//
type OptionalInstruments = {
  guitar?: string;
  piano?: string;
  violin?: string;
};

type CompleteInstruments = Required<OptionalInstruments>;

//===== 9-masala =====//
type OptionalMovies = {
  comedy?: string;
  drama?: string;
  action?: string;
};

type FullOptionalMovies = Required<OptionalMovies>;

//===== 10-masala =====//
type OptionalPets = {
  cat?: string;
  dog?: string;
  bird?: string;
};

type FullOptionalPets = Required<OptionalPets>;
