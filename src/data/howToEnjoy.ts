export interface Serving { name: string; tag?: string; steps: string[] }
export interface Section { n: string; title: string; note?: string; intro?: string; items: Serving[] }

export const SMALL = "125ml";

export const SECTIONS: Section[] = [
  { n: "01", title: "Straight from the bottle", items: [
    { name: "The Daily Shot", tag: SMALL, steps: ["Chill and drink as a quick wellness shot.", "Best mid-morning or mid-afternoon.", "Optional: garnish with a thin slice of fresh ginger."] },
    { name: "The Sipping Bottle", tag: "350ml", steps: ["Serve chilled over ice.", "Sip slowly as a refreshing ginger drink.", "Ideal as an afternoon pick-me-up or after a meal."] },
  ] },
  { n: "02", title: "Warm and soothing", items: [
    { name: "Honey-Ginger Soother", steps: [`Pour ${SMALL} into a mug.`, "Warm gently (do not boil) to about 60–70°C.", "Optional: stir in a teaspoon of extra honey or a squeeze of lemon.", "Sip for throat comfort or on cold evenings."] },
    { name: "Turmeric Latte Twist", steps: [`Warm ${SMALL} with 100ml milk (dairy or plant-based).`, "Whisk until frothy.", "Optional: a pinch of cinnamon.", "A caffeine-free, warming alternative to coffee."] },
  ] },
  { n: "03", title: "Over ice", items: [
    { name: "Ginger on the Rocks", steps: [`Pour ${SMALL} or 350ml over a glass of ice.`, "Add a sprig of mint or a thin slice of fresh ginger."] },
    { name: "Ginger Fizz", tag: "Mocktail", steps: [`${SMALL} drink + 100ml sparkling water.`, "Serve over ice.", "Optional: a squeeze of lime."] },
  ] },
  { n: "04", title: "Cocktail & bar mixing", items: [
    { name: "The Honey Mule", steps: ["50ml vodka + 150ml Ginger Plus with Honey.", "Build over ice, stir.", "Optional: a squeeze of lime."] },
    { name: "Dark & Stormy Rose", steps: ["50ml dark rum + 150ml Ginger Plus with Turmeric.", "Lime wedge (optional).", "Over ice."] },
    { name: "Ginger Shot", tag: "Alcoholic", steps: ["60ml Ginger Plus + 30ml whiskey or rum.", "Serve as a chilled shot."] },
  ] },
  { n: "05", title: "In the kitchen", items: [
    { name: "Marinade or Glaze", steps: ["Use as a base for chicken, fish or tofu marinades.", "Reduce gently with soy sauce and garlic for a glaze."] },
    { name: "Salad Dressing", steps: ["Whisk with olive oil and a little mustard.", "A splash of vinegar works if you don't have citrus."] },
    { name: "Smoothie Booster", steps: [`Add ${SMALL} to a fruit smoothie for a ginger-honey kick.`] },
  ] },
  { n: "06", title: "Post-workout or evening wind-down", items: [
    { name: "Post-Workout Recovery Shot", steps: [`Drink ${SMALL} chilled after exercise.`, "Ginger may help with muscle soreness; honey provides quick carbs.", "Optional: a tiny pinch of sea salt."] },
    { name: "Evening Wind-Down", steps: [`Warm ${SMALL} gently and sip before bed.`, "A soothing, caffeine-free ritual."] },
  ] },
  { n: "07", title: "Adding cocoa powder at home", note: "Optional twist",
    intro: `Turn any ${SMALL} serving into a chocolate-ginger treat by stirring in unsweetened cocoa powder. Start with ½ teaspoon (1–1.5g) for a subtle note, or 1 teaspoon (2–3g) for a richer chocolate flavour.`,
    items: [
    { name: "Warm Cocoa-Ginger Soother", steps: [`Pour ${SMALL} into a mug.`, "Add 1 teaspoon cocoa powder.", "Warm gently and whisk until dissolved.", "Optional: a splash of milk."] },
    { name: "Iced Cocoa-Ginger Shot", steps: [`Pour ${SMALL} chilled drink into a glass.`, "Add ½ teaspoon cocoa powder.", "Stir or shake vigorously until dissolved.", "Serve as a quick shot."] },
    { name: "Cocoa-Ginger Fizz", tag: "Mocktail", steps: [`Stir ½ teaspoon cocoa powder into ${SMALL} drink until dissolved.`, "Top with 100ml sparkling water.", "Add ice."] },
    { name: "Cocoa-Ginger Latte", steps: [`Warm ${SMALL} with 100ml milk.`, "Whisk in 1 teaspoon cocoa powder.", "Froth if possible."] },
    { name: "Cocoa-Ginger Cocktail Mixer", steps: [`Stir ½ teaspoon cocoa powder into ${SMALL} drink.`, "Use as a mixer with 30ml whiskey or rum.", "Serve over ice."] },
  ] },
];
