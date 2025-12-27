//Readonly

//===== 1-masala =====//
type Recipe = {
  soup: string;
  salad: string;
  dessert: string;
};

type LockedRecipe = Readonly<Recipe>;

//===== 2-masala =====//
type Library = {
  fiction: string;
  nonFiction: string;
  science: string;
};

type FixedLibrary = Readonly<Library>;

//===== 3-masala =====//
type Plants = {
  cactus: number;
  fern: number;
  orchid: number;
};

type LockedPlants = Readonly<Plants>;

//===== 4-masala =====//
type Maps = {
  europe: boolean;
  asia: boolean;
  africa: boolean;
};

type FixedMap = Readonly<Maps>;

//===== 5-masala =====//
type Lessons = {
  math: string;
  history: string;
  biology: string;
};

type LockedLessons = Readonly<Lessons>;

//===== 6-masala =====//
type Gear = {
  dumbbell: string;
  yogaMat: string;
  gloves: string;
};

type FixedGear = Readonly<Gear>;

//===== 7-masala =====//
type Palette = {
  yellow: string;
  purple: string;
  orange: string;
};

type LockedPalette = Readonly<Palette>;

//===== 8-masala =====//
type MusicTools = {
  drum: string;
  flute: string;
  trumpet: string;
};

type FixedMusicTools = Readonly<MusicTools>;

//===== 9-masala =====//
type Films = {
  thriller: string;
  romance: string;
  sciFi: string;
};

type LockedFilms = Readonly<Films>;

//===== 10-masala =====//
type Pets = {
  hamster: string;
  rabbit: string;
  fish: string;
};

type FixedPets = Readonly<Pets>;
