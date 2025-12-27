//Pick

//===== 1-masala =====//

type FoodMenu = {
  plov: string;
  shashlik: string;
  lagmon: string;
  samsa: string;
};

type ShortMenu = Pick<FoodMenu, "plov" | "shashlik">;

//===== 2-masala =====//

type HeroCostume = {
  mask: string;
  cape: string;
  belt: string;
  boots: string;
};

type SelectedCostume = Pick<HeroCostume, "mask" | "cape">;

//===== 3-masala =====//

type Flowers = {
  rose: number;
  tulip: number;
  sunflower: number;
  daisy: number;
};

type ChosenFlowers = Pick<Flowers, "rose" | "tulip">;

//===== 4-masala =====//

type Destinations = {
  paris: boolean;
  tokyo: boolean;
  newYork: boolean;
  london: boolean;
};

type SelectedDestinations = Pick<Destinations, "paris" | "tokyo">;

//===== 5-masala =====//

type LibraryBooks = {
  novel: string;
  poetry: string;
  biography: string;
  history: string;
};

type ChosenBooks = Pick<LibraryBooks, "novel" | "poetry">;

//===== 6-masala =====//

type SportEquipment = {
  ball: string;
  racket: string;
  shoes: string;
  gloves: string;
};

type SelectedEquipment = Pick<SportEquipment, "ball" | "racket">;

//===== 7-masala =====//

type ColorPalette = {
  red: string;
  blue: string;
  green: string;
  yellow: string;
};

type ChosenColors = Pick<ColorPalette, "red" | "blue">;

//===== 8-masala =====//

type MusicInstruments = {
  guitar: string;
  piano: string;
  violin: string;
  drum: string;
};

type SelectedInstruments = Pick<MusicInstruments, "guitar" | "piano">;

//===== 9-masala =====//

type MovieList = {
  comedy: string;
  drama: string;
  action: string;
  sciFi: string;
};

type ChosenMovies = Pick<MovieList, "comedy" | "drama">;

//===== 10-masala =====//

type PetList = {
  cat: string;
  dog: string;
  bird: string;
  fish: string;
};

type ChosenPets = Pick<PetList, "cat" | "dog">;
