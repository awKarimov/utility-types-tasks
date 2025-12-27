//Omit

//===== 1-masala =====//

type FullMenu = {
  plov: string;
  shashlik: string;
  lagmon: string;
  samsa: string;
};

type NoLagmonMenu = Omit<FullMenu, "lagmon">;

//===== 2-masala =====//

type FullCostume = {
  mask: string;
  cape: string;
  belt: string;
  boots: string;
};

type NoCapeCostume = Omit<FullCostume, "cape">;

//===== 3-masala =====//

type FullGarden = {
  rose: number;
  tulip: number;
  sunflower: number;
  daisy: number;
};

type NoSunflowerGarden = Omit<FullGarden, "sunflower">;

//===== 4-masala =====//

type FullTravel = {
  paris: boolean;
  tokyo: boolean;
  newYork: boolean;
  london: boolean;
};

type NoNewYorkTravel = Omit<FullTravel, "newYork">;

//===== 5-masala =====//

type FullBooks = {
  novel: string;
  poetry: string;
  biography: string;
  history: string;
};

type NoHistoryBooks = Omit<FullBooks, "history">;

//===== 6-masala =====//

type FullGear = {
  ball: string;
  racket: string;
  shoes: string;
  gloves: string;
};

type NoGlovesGear = Omit<FullGear, "gloves">;

//===== 7-masala =====//

type FullPalette = {
  red: string;
  blue: string;
  green: string;
  yellow: string;
};

type NoYellowPalette = Omit<FullPalette, "yellow">;

//===== 8-masala =====//

type FullInstruments = {
  guitar: string;
  piano: string;
  violin: string;
  drum: string;
};

type NoDrumInstruments = Omit<FullInstruments, "drum">;

//===== 9-masala =====//

type FullMovies = {
  comedy: string;
  drama: string;
  action: string;
  sciFi: string;
};

type NoSciFiMovies = Omit<FullMovies, "sciFi">;

//===== 10-masala =====//

type FullPets = {
  cat: string;
  dog: string;
  bird: string;
  fish: string;
};

type NoFishPets = Omit<FullPets, "fish">;
