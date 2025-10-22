const guests = {
  ANTONY: {
    title: "General",
    region: "Rome",
    dietaryPreference: "Vegetarian",
    pastGifts: ["Golden Laurel", "Chariot"],
  },
  CICERO: {
    title: "Orator",
    region: "Arpinum",
    dietaryPreference: "Omnivore",
    pastGifts: ["Scroll of Proverbs", "Quill"],
  },
};
guests.BRUTUS = {
  title: "Senator",
  region: "Rome",
  dietaryPreference: "Vegan",
  pastGifts: ["Silver Dagger", "Marble Bust"],
};

guests.CICERO.pastGifts.push("Golden Lyre");

const regionAntony = guests.ANTONY.region;

delete guests.CICERO;

const generalProfile = guests.ANTONY;
generalProfile.region = "Egypt";

//Antony's region should update to "Egypt" in the "guests" object because "generalProfile" is referencing the same location as "guests"
