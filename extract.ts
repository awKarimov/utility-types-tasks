// Extract

//===== 1-masala =====//

type FoodUnion = "plov" | "shashlik" | "lagmon" | "samsa";

type OnlyPlovShashlik = Extract<FoodUnion, "plov" | "shashlik">;

//===== 2-masala =====//

type CostumeUnion = "mask" | "cape" | "belt" | "boots";

type OnlyMaskCape = Extract<CostumeUnion, "mask" | "cape">;

//===== 3-masala =====//

type FlowerUnion = "rose" | "tulip" | "sunflower" | "daisy";

type OnlyRoseTulip = Extract<FlowerUnion, "rose" | "tulip">;

//===== 4-masala =====//

type TravelUnion = "paris" | "tokyo" | "newYork" | "london";

type OnlyParisTokyo = Extract<TravelUnion, "paris" | "tokyo">;

//===== 5-masala =====//

type BookUnion = "novel" | "poetry" | "biography" | "history";

type OnlyNovelPoetry = Extract<BookUnion, "novel" | "poetry">;

//===== 6-masala =====//

type GearUnion = "ball" | "racket" | "shoes" | "gloves";

type OnlyBallRacket = Extract<GearUnion, "ball" | "racket">;

//===== 7-masala =====//

type ColorUnion = "red" | "blue" | "green" | "yellow";

type OnlyRedBlue = Extract<ColorUnion, "red" | "blue">;

//===== 8-masala =====//

type InstrumentUnion = "guitar" | "piano" | "violin" | "drum";

type OnlyGuitarPiano = Extract<InstrumentUnion, "guitar" | "piano">;

//===== 9-masala =====//

type MovieUnion = "comedy" | "drama" | "action" | "sciFi";

type OnlyComedyDrama = Extract<MovieUnion, "comedy" | "drama">;

//===== 10-masala =====//

type PetUnion = "cat" | "dog" | "bird" | "fish";

type OnlyCatDog = Extract<PetUnion, "cat" | "dog">;
