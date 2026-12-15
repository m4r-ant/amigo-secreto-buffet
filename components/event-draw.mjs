/**
 * Generates a one-to-one draw. Each permutation is equally likely before
 * rejecting self-assignments, so valid draws have equal probability.
 * @param {string[]} people
 * @param {string[]} dishes
 * @param {() => number} random
 */
export function drawEvent(people, dishes, random = Math.random) {
  if (people.length < 2 || new Set(people).size !== people.length || dishes.length === 0) {
    throw new Error("Se necesitan al menos dos participantes distintos y un plato.");
  }

  const recipients = [...people];
  do {
    for (let index = recipients.length - 1; index > 0; index--) {
      const other = Math.floor(random() * (index + 1));
      [recipients[index], recipients[other]] = [recipients[other], recipients[index]];
    }
  } while (recipients.some((person, index) => person === people[index]));

  return {
    gifts: people.map((giver, index) => ({ giver, recipient: recipients[index] })),
    buffet: dishes.map((dish, index) => ({ dish, participant: people[index % people.length] })),
  };
}
